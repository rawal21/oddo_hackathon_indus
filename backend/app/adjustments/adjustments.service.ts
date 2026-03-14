import prisma from "@/common/service/database.service";
import { recordStockMovement } from "@/common/service/ledger.service";
import createHttpError from "http-errors";

/**
 * Creates a stock adjustment record in DRAFT status.
 */
export const createAdjustment = async (data: {
    productId: string;
    warehouseId: string;
    locationId: string;
    reason?: string;
    items?: { productId: string; quantity: number }[]; // Support multiple items if sent
}) => {
    // If frontend sends a single product adjustment (old style)
    if (data.productId && !data.items) {
        const stock = await prisma.productStock.findUnique({
            where: {
                productId_locationId: {
                    productId: data.productId,
                    locationId: data.locationId
                }
            }
        });
        const systemQty = stock?.quantity || 0;
        
        return await prisma.adjustment.create({
            data: {
                reference: `ADJ-${Date.now()}`,
                warehouseId: data.warehouseId,
                locationId: data.locationId,
                reason: data.reason || "Stock adjustment",
                status: "DRAFT",
                items: {
                    create: [{
                        productId: data.productId,
                        quantity: 0, // Placeholder, usually we adjust BY quantity now
                        systemQty,
                        countedQty: 0 // Will be handled in validation
                    }]
                }
            }
        });
    }

    // New multi-line support
    return await prisma.adjustment.create({
        data: {
            reference: `ADJ-${Date.now()}`,
            warehouseId: data.warehouseId,
            locationId: data.locationId,
            reason: data.reason || "Manual Adjustment",
            status: "DRAFT",
            items: {
                create: data.items?.map(item => ({
                    productId: item.productId,
                    quantity: item.quantity,
                    systemQty: 0, // Calculated on validation
                    countedQty: 0
                }))
            }
        }
    });
};

/**
 * Validates and applies stock changes.
 */
export const validateAdjustment = async (id: string) => {
    return await prisma.$transaction(async (tx) => {
        const adjustment = await tx.adjustment.findUnique({
            where: { id },
            include: { items: true }
        });

        if (!adjustment) throw createHttpError(404, "Adjustment not found");
        if (adjustment.status !== "DRAFT") throw createHttpError(400, "Only DRAFT adjustments can be validated");

        for (const line of adjustment.items) {
            // Update stock and record ledger for each line
            await recordStockMovement(tx, {
                productId: line.productId,
                warehouseId: adjustment.warehouseId,
                locationId: adjustment.locationId,
                type: "ADJUSTMENT",
                quantity: line.quantity,
                referenceId: adjustment.id,
                referenceType: "ADJUSTMENT",
                note: adjustment.reason
            });
        }

        return await tx.adjustment.update({
            where: { id },
            data: { status: "DONE" },
            include: { items: { include: { product: true } }, warehouse: true, location: true }
        });
    });
};

export const getAdjustmentById = async (id: string) => {
    return await prisma.adjustment.findUnique({
        where: { id },
        include: { 
            items: { include: { product: true } },
            warehouse: true,
            location: true
        }
    });
};

export const getAllAdjustments = async (page: number = 1, limit: number = 20) => {
    const skip = (page - 1) * limit;
    return await prisma.adjustment.findMany({
        skip,
        take: limit,
        include: { warehouse: true, location: true, items: true },
        orderBy: { createdAt: "desc" }
    });
};
