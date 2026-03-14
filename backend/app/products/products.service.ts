import prisma from "@/common/service/database.service";
import { updateProductStockStatus } from "@/common/service/ledger.service";

export const createProduct = async (data: {
    name: string;
    sku: string;
    price: number;
    unitOfMeasure: string;
    reorderLevel: number;
    categoryId?: string;
    ownerId: string;
}) => {
    return await prisma.$transaction(async (tx) => {
        const product = await tx.product.create({
            data: {
                ...data,
                quantity: 0, // Initial stock should be managed via Ledger (Opening Stock Adjustment)
            },
        });

        // Initialize status correctly based on reorder level (even if 0)
        await updateProductStockStatus(tx, product.id);

        return product;
    });
};

export const getAllProducts = async (page: number = 1, limit: number = 10) => {
    const skip = (page - 1) * limit;
    return await prisma.product.findMany({
        where: { deletedAt: null },
        include: {
            category: true,
            stocks: {
                include: { location: { include: { warehouse: true } } }
            }
        },
        skip,
        take: limit,
        orderBy: { createdAt: "desc" }
    });
};

export const getProductById = async (id: string) => {
    return await prisma.product.findUnique({
        where: { id, deletedAt: null },
        include: {
            category: true,
            stocks: {
                include: { location: { include: { warehouse: true } } }
            }
        }
    });
};

export const updateProduct = async (id: string, data: any) => {
    return await prisma.product.update({
        where: { id },
        data,
    });
};

export const softDeleteProduct = async (id: string) => {
    return await prisma.product.update({
        where: { id },
        data: { deletedAt: new Date() },
    });
};

export const getProductStockByLocation = async (id: string) => {
    return await prisma.productStock.findMany({
        where: { productId: id },
        include: { location: { include: { warehouse: true } } }
    });
};