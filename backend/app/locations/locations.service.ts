import prisma from "@/common/service/database.service";
import { LocationType } from "@prisma/client";
import createHttpError from "http-errors";

export const getLocationsByWarehouse = async (warehouseId: string) => {
    return await prisma.location.findMany({
        where: { warehouseId },
        orderBy: { name: "asc" }
    });
};

export const getAllLocations = async () => {
    return await prisma.location.findMany();
};

export const createLocation = async (data: { name: string; warehouseId: string; type: LocationType }) => {
    return await prisma.location.create({ data });
};

export const updateLocation = async (id: string, data: any) => {
    return await prisma.location.update({
        where: { id },
        data
    });
};

export const deleteLocation = async (id: string) => {
    // Guard: Check if stock exists at this location
    const stockCount = await prisma.productStock.count({
        where: { 
            locationId: id,
            quantity: { gt: 0 }
        }
    });

    if (stockCount > 0) {
        throw createHttpError(400, "Cannot delete location with existing stock");
    }

    return await prisma.location.delete({
        where: { id }
    });
};
