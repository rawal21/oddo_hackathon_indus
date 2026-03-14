import prisma from "@/common/service/database.service";

export const getDashboardStats = async () => {
    const totalProducts = await prisma.product.count({
        where: { deletedAt: null }
    });
    
    // Fetch products to calculate low stock and out of stock
    const products = await prisma.product.findMany({
        where: { deletedAt: null },
        select: { quantity: true, reorderLevel: true }
    });
    
    const lowStockCount = products.filter(p => p.quantity < p.reorderLevel).length;
    const outOfStockCount = products.filter(p => p.quantity === 0).length;

    // Use models directly instead of old stockOperation
    const pendingReceipts = await prisma.receipt.count({
        where: {
            status: { in: ["DRAFT", "READY"] }
        }
    });

    const pendingDeliveries = await prisma.delivery.count({
        where: {
            status: { in: ["DRAFT", "WAITING", "READY"] }
        }
    });

    const scheduledTransfers = await prisma.transfer.count({
        where: {
            status: { in: ["DRAFT", "READY", "WAITING"] }
        }
    });

    const recentOperations = await prisma.stockLedger.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        include: {
            product: {
                select: { name: true }
            }
        }
    });

    const formattedOperations = recentOperations.map((op: any) => ({
        id: op.id,
        type: op.type,
        status: "DONE", // Ledger entries are always "DONE"
        productName: op.product.name,
        quantity: op.quantity,
        date: op.createdAt
    }));

    // Format data for Recharts BarChart (name/value)
    // We group by type from formattedOperations
    const moveTypes = ["IN", "OUT", "ADJUSTMENT", "TRANSFER"];
    const recentMovements = moveTypes.map(type => ({
        name: type,
        value: formattedOperations.filter((op: any) => op.type === type).length
    }));

    return {
        totalProducts,
        lowStockItems: lowStockCount,
        outOfStockItems: outOfStockCount,
        pendingReceipts,
        pendingDeliveries,
        scheduledTransfers,
        recentMovements
    };
};
