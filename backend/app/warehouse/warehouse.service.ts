import prisma from "@/common/service/database.service";

export const createWarehouse = async (data: { name: string; address: string }) => {
    return await prisma.warehouse.create({
        data,
    });
}

export const getAllWarehouses = async () => {
    return await prisma.warehouse.findMany();
}

export const getWarehouseById = async (id: string) => {
    return await prisma.warehouse.findUnique({
        where: { id },
    });
}

export const updateWarehouse = async (id: string, data: { name?: string; address?: string }) => {
    return await prisma.warehouse.update({
        where: { id },
        data,
    });
}

export const deleteWarehouse = async (id: string) => {
    return await prisma.warehouse.delete({
        where: { id },
    });
}
