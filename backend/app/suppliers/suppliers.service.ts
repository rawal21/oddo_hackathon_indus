import prisma from "@/common/service/database.service";

export const getAllSuppliers = async () => {
    return await prisma.supplier.findMany({
        where: { deletedAt: null },
        orderBy: { createdAt: "desc" }
    });
};

export const createSupplier = async (data: { name: string; contactEmail?: string; contactPhone?: string }) => {
    return await prisma.supplier.create({ data });
};

export const updateSupplier = async (id: string, data: any) => {
    return await prisma.supplier.update({
        where: { id },
        data
    });
};

export const softDeleteSupplier = async (id: string) => {
    return await prisma.supplier.update({
        where: { id },
        data: { deletedAt: new Date() }
    });
};
