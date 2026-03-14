import prisma from "@/common/service/database.service";
import createHttpError from "http-errors";

export const createOrder = async (userId: string, items: { product: string; quantity: number }[]) => {
    return await prisma.$transaction(async (tx) => {
        let totalAmount = 0;
        const orderItemsData = [];

        for (const item of items) {
            const product = await tx.product.findUnique({
                where: { id: item.product }
            });

            if (!product) {
                throw createHttpError(404, `Product not found: ${item.product}`);
            }
            if (product.quantity < item.quantity) {
                throw createHttpError(400, `Insufficient stock for product: ${product.name}`);
            }

            const price = product.price;
            totalAmount += price * item.quantity;

            orderItemsData.push({
                productId: item.product,
                quantity: item.quantity,
                price: price,
            });

            // Deduct stock
            await tx.product.update({
                where: { id: item.product },
                data: {
                    quantity: product.quantity - item.quantity,
                }
            });
        }

        const order = await tx.order.create({
            data: {
                userId: userId,
                totalAmount,
                items: {
                    create: orderItemsData
                }
            },
            include: {
                items: true
            }
        });

        return order;
    });
};

export const getMyOrders = async (userId: string) => {
    return await prisma.order.findMany({
        where: { userId },
        include: {
            items: {
                include: { product: true }
            }
        },
        orderBy: { createdAt: 'desc' }
    });
};

export const getOrderById = async (id: string) => {
    return await prisma.order.findUnique({
        where: { id },
        include: {
            items: {
                include: { product: true }
            },
            user: {
                select: { id: true, name: true, email: true }
            }
        }
    });
};

export const cancelOrder = async (orderId: string) => {
    return await prisma.order.update({
        where: { id: orderId },
        data: { status: 'cancelled' },
        include: {
            items: {
                include: { product: true }
            }
        }
    });
};

export const completeOrder = async (orderId: string) => {
    return await prisma.order.update({
        where: { id: orderId },
        data: { status: 'completed' },
        include: {
            items: {
                include: { product: true }
            }
        }
    });
};
