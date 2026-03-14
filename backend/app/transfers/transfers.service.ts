import prisma from "@/common/service/database.service";
import { recordStockMovement } from "@/common/service/ledger.service";
import createHttpError from "http-errors";

export const createTransfer = async (data: {
    sourceLocationId: string;
    destinationLocationId: string;
    lines: { productId: string; quantity: number }[];
}) => {
    return await prisma.transfer.create({
        data: {
            fromLocationId: data.sourceLocationId,
            toLocationId: data.destinationLocationId,
            status: "DRAFT",
            items: {
                create: data.lines.map(line => ({
                    productId: line.productId,
                    quantity: line.quantity
                }))
            }
        },
        include: { items: true }
    });
};

export const getTransferById = async (id: string) => {
    return await prisma.transfer.findUnique({
        where: { id },
        include: { 
            items: {
                include: { product: true }
            }
        }
    });
};

export const getAllTransfers = async (status?: any) => {
    return await prisma.transfer.findMany({
        where: status ? { status } : {},
        include: { 
            items: true,
            fromLocation: { include: { warehouse: true } },
            toLocation: { include: { warehouse: true } }
        },
        orderBy: { createdAt: "desc" }
    });
};

/**
 * Validates a transfer:
 * 1. Checks sufficient stock at fromLocation
 * 2. Decreases from source, increases at destination
 */
export const validateTransfer = async (id: string) => {
    return await prisma.$transaction(async (tx) => {
        const transfer = await tx.transfer.findUnique({
            where: { id },
            include: { items: true }
        });

        if (!transfer) throw createHttpError(404, "Transfer not found");

        const fromLoc = await tx.location.findUnique({ where: { id: transfer.fromLocationId } });
        const toLoc = await tx.location.findUnique({ where: { id: transfer.toLocationId } });

        if (!fromLoc || !toLoc) throw createHttpError(400, "Invalid source or destination location");

        // 1. Check stock
        for (const item of transfer.items) {
            const stock = await tx.productStock.findUnique({
                where: {
                    productId_locationId: {
                        productId: item.productId,
                        locationId: transfer.fromLocationId
                    }
                }
            });

            if (!stock || stock.quantity < item.quantity) {
                throw createHttpError(400, `Insufficient stock for product ${item.productId} at source location`);
            }
        }

        // 2. Update status
        await tx.transfer.update({
            where: { id },
            data: { status: "DONE" }
        });

        // 3. Dual ledger entries
        for (const item of transfer.items) {
            await recordStockMovement(tx, {
                productId: item.productId,
                warehouseId: fromLoc.warehouseId,
                locationId: transfer.fromLocationId,
                type: "TRANSFER",
                quantity: -item.quantity,
                referenceId: transfer.id,
                referenceType: "TRANSFER",
                note: `Transfer OUT: ${transfer.id}`
            });

            await recordStockMovement(tx, {
                productId: item.productId,
                warehouseId: toLoc.warehouseId,
                locationId: transfer.toLocationId,
                type: "TRANSFER",
                quantity: item.quantity,
                referenceId: transfer.id,
                referenceType: "TRANSFER",
                note: `Transfer IN: ${transfer.id}`
            });
        }

        return { success: true };
    });
};
