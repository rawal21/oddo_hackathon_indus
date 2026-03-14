import prisma from "@/common/service/database.service";
import { recordStockMovement } from "@/common/service/ledger.service";
import createHttpError from "http-errors";

export const createDelivery = async (data: {
    customerName?: string;
    customerReference?: string;
    warehouseId?: string;
    sourceLocationId?: string;
    items: { productId: string; quantity: number }[];
}) => {
    return await prisma.delivery.create({
        data: {
            customerName: data.customerName,
            customerReference: data.customerReference,
            warehouseId: data.warehouseId,
            sourceLocationId: data.sourceLocationId,
            status: "DRAFT",
            items: {
                create: data.items.map(item => ({
                    productId: item.productId,
                    locationId: data.sourceLocationId || "", // Validated by schema/controller
                    quantity: item.quantity
                }))
            }
        },
        include: { items: true }
    });
};

export const getDeliveryById = async (id: string) => {
    return await prisma.delivery.findUnique({
        where: { id },
        include: { 
            items: {
                include: { product: true, location: true }
            },
            warehouse: true,
            sourceLocation: true
        }
    });
};

export const getAllDeliveries = async (status?: any) => {
    return await prisma.delivery.findMany({
        where: status ? { status } : {},
        include: { 
            items: true,
            warehouse: true,
            sourceLocation: true
        },
        orderBy: { createdAt: "desc" }
    });
};

/**
 * Validates a delivery:
 * 1. Checks if sufficient stock exists at each location
 * 2. Sets status to DONE
 * 3. Decreases ProductStock at each specified location
 * 4. Writes StockLedger entries (negative quantity)
 */
export const validateDelivery = async (id: string) => {
    return await prisma.$transaction(async (tx) => {
        const delivery = await tx.delivery.findUnique({
            where: { id },
            include: { items: true }
        });

        if (!delivery) throw createHttpError(404, "Delivery not found");
        if (delivery.status !== "DRAFT" && delivery.status !== "READY") {
            throw createHttpError(400, "Only DRAFT or READY deliveries can be validated");
        }

        // 1. Check stock for each line
        for (const item of delivery.items) {
            const stock = await tx.productStock.findUnique({
                where: {
                    productId_locationId: {
                        productId: item.productId,
                        locationId: item.locationId
                    }
                }
            });

            if (!stock || stock.quantity < item.quantity) {
                throw createHttpError(400, `Insufficient stock for product ${item.productId} at location ${item.locationId}`);
            }
        }

        // 2. Update status to DONE
        const updatedDelivery = await tx.delivery.update({
            where: { id },
            data: { status: "DONE" }
        });

        // 3. Process each line item (decrease stock)
        for (const item of delivery.items) {
            const location = await tx.location.findUnique({
                where: { id: item.locationId },
                select: { warehouseId: true }
            });

            await recordStockMovement(tx, {
                productId: item.productId,
                warehouseId: location?.warehouseId || "", // This should be guaranteed by integrity
                locationId: item.locationId,
                type: "DELIVERY",
                quantity: -item.quantity,
                referenceId: delivery.id,
                referenceType: "DELIVERY",
                note: `Delivery validation: ${delivery.id}`
            });
        }

        return updatedDelivery;
    });
};
