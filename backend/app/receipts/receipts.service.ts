import prisma from "@/common/service/database.service";
import { recordStockMovement } from "@/common/service/ledger.service";
import createHttpError from "http-errors";

export const createReceipt = async (data: {
    supplierId?: string;
    warehouseId?: string;
    targetLocationId?: string;
    items: { productId: string; quantity: number }[];
}) => {
    return await prisma.receipt.create({
        data: {
            supplierId: data.supplierId,
            warehouseId: data.warehouseId,
            targetLocationId: data.targetLocationId,
            status: "DRAFT",
            items: {
                create: data.items.map(item => ({
                    productId: item.productId,
                    quantity: item.quantity
                }))
            }
        },
        include: { items: true }
    });
};

export const getReceiptById = async (id: string) => {
    return await prisma.receipt.findUnique({
        where: { id },
        include: { 
            items: {
                include: { product: true }
            },
            targetLocation: true,
            warehouse: true,
            supplier: true
        }
    });
};

export const getAllReceipts = async (status?: any) => {
    return await prisma.receipt.findMany({
        where: status ? { status } : {},
        include: { 
            items: true,
            targetLocation: true,
            warehouse: true,
            supplier: true
        },
        orderBy: { createdAt: "desc" }
    });
};

/**
 * Validates a receipt:
 * 1. Sets status to DONE
 * 2. Increases ProductStock at the TARGET location
 * 3. Writes StockLedger entries
 */
export const validateReceipt = async (id: string, targetLocationId?: string) => {
    return await prisma.$transaction(async (tx) => {
        const receipt = await tx.receipt.findUnique({
            where: { id },
            include: { items: true }
        });

        if (!receipt) throw createHttpError(404, "Receipt not found");
        
        // Use provided targetLocationId or fallback to stored targetLocationId
        const finalTargetId = targetLocationId || receipt.targetLocationId;
        if (!finalTargetId) throw createHttpError(400, "Target location is required for validation and not set on receipt");

        const location = await tx.location.findUnique({
            where: { id: finalTargetId },
            select: { warehouseId: true }
        });
        if (!location) throw createHttpError(404, "Target location not found");

        // 1. Update status to DONE
        const updatedReceipt = await tx.receipt.update({
            where: { id },
            data: { status: "DONE" }
        });

        // 2. Process each line item
        for (const item of receipt.items) {
            await recordStockMovement(tx, {
                productId: item.productId,
                warehouseId: location.warehouseId,
                locationId: finalTargetId,
                type: "RECEIPT",
                quantity: item.quantity,
                referenceId: receipt.id,
                referenceType: "RECEIPT",
                note: `Receipt validation: ${receipt.id}`
            });
        }

        return updatedReceipt;
    });
};
