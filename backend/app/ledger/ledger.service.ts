import prisma from "@/common/service/database.service";

export const getFullLedger = async (filters: {
    productId?: string;
    warehouseId?: string;
    type?: any;
    dateFrom?: string;
    dateTo?: string;
    search?: string;
    page?: number;
    limit?: number;
}) => {
    const { page = 1, limit = 20 } = filters;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (filters.productId) where.productId = filters.productId;
    if (filters.warehouseId) where.warehouseId = filters.warehouseId;
    if (filters.type) where.type = filters.type;
    
    if (filters.dateFrom || filters.dateTo) {
        where.createdAt = {};
        if (filters.dateFrom) where.createdAt.gte = new Date(filters.dateFrom);
        if (filters.dateTo) where.createdAt.lte = new Date(filters.dateTo);
    }

    if (filters.search) {
        where.sku = { contains: filters.search, mode: "insensitive" };
    }

    const [data, total] = await Promise.all([
        prisma.stockLedger.findMany({
            where,
            skip,
            take: limit,
            orderBy: { createdAt: "desc" },
            include: {
                product: { select: { name: true, sku: true } },
                warehouse: { select: { name: true } }
            }
        }),
        prisma.stockLedger.count({ where })
    ]);

    return {
        data,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        }
    };
};
