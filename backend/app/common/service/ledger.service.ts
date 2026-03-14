import prisma from "@/common/service/database.service";
import { OperationType, Prisma, StockStatus } from "@prisma/client";

interface LedgerEntry {
    productId: string;
    warehouseId: string;
    locationId: string; // Linked to Location now
    type: OperationType;
    quantity: number;
    referenceId: string;
    referenceType: string;
    note?: string;
}

/**
 * Updates the Product.stockStatus atomically based on total quantity.
 * MUST be called within a Prisma transaction.
 */
export const updateProductStockStatus = async (
    tx: Prisma.TransactionClient,
    productId: string
) => {
    // 1. Calculate total quantity across ALL locations for this product
    const stocks = await tx.productStock.findMany({
        where: { productId }
    });
    
    const totalQuantity = stocks.reduce((sum, s) => sum + s.quantity, 0);

    // 2. Fetch product reorder level
    const product = await tx.product.findUnique({
        where: { id: productId },
        select: { reorderLevel: true }
    });

    if (!product) return;

    // 3. Determine status
    let status: StockStatus = "NORMAL";
    if (totalQuantity === 0) {
        status = "OUT";
    } else if (totalQuantity <= product.reorderLevel) {
        status = "LOW";
    }

    // 4. Update product
    await tx.product.update({
        where: { id: productId },
        data: { 
            quantity: totalQuantity,
            stockStatus: status 
        }
    });

    // TODO: Trigger email alert if status is OUT (Module M14)
};

/**
 * Core engine for stock movements.
 * MUST be called within a Prisma transaction.
 */
export const recordStockMovement = async (
    tx: Prisma.TransactionClient,
    entry: LedgerEntry
) => {
    // 1. Fetch Product, Warehouse and Location info for the ledger
    const product = await tx.product.findUnique({
        where: { id: entry.productId },
        select: { sku: true, name: true }
    });
    
    const warehouse = await tx.warehouse.findUnique({
        where: { id: entry.warehouseId },
        select: { name: true }
    });

    const location = await tx.location.findUnique({
        where: { id: entry.locationId },
        select: { name: true }
    });

    if (!product || !warehouse || !location) {
        throw new Error("Product, Warehouse or Location not found for ledger entry");
    }

    // 2. Create the immutable ledger entry
    await tx.stockLedger.create({
        data: {
            productId: entry.productId,
            sku: product.sku,
            warehouseId: entry.warehouseId,
            warehouseName: warehouse.name,
            locationName: location.name,
            productName: product.name,
            type: entry.type,
            quantity: entry.quantity,
            referenceId: entry.referenceId,
            referenceType: entry.referenceType,
            note: entry.note
        } as any
    });

    // 3. Update or create the ProductStock (location-based)
    await tx.productStock.upsert({
        where: {
            productId_locationId: {
                productId: entry.productId,
                locationId: entry.locationId
            }
        },
        update: {
            quantity: {
                increment: entry.quantity
            }
        },
        create: {
            productId: entry.productId,
            locationId: entry.locationId,
            quantity: entry.quantity
        }
    });

    // 4. Update total quantity and stock status atomically
    await updateProductStockStatus(tx, entry.productId);
};
