import expressAsyncHandler from "express-async-handler";
import * as warehouseService from "./warehouse.service";
import { createResponse } from "@/common/dto/response.helper";
import type { Request, Response } from "express";
import createHttpError from "http-errors";

export const createWarehouse = expressAsyncHandler(async (req: Request, res: Response) => {
    const { name, address } = req.body;
    if (!name || !address) throw createHttpError(400, "Name and address are required");
    const warehouse = await warehouseService.createWarehouse({ name, address });
    res.send(createResponse(warehouse, "Warehouse created successfully"));
});

export const getAllWarehouses = expressAsyncHandler(async (req: Request, res: Response) => {
    const warehouses = await warehouseService.getAllWarehouses();
    res.send(createResponse(warehouses, "Warehouses fetched successfully"));
});

export const getWarehouseById = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const warehouse = await warehouseService.getWarehouseById(id);
    if (!warehouse) throw createHttpError(404, "Warehouse not found");
    res.send(createResponse(warehouse, "Warehouse fetched successfully"));
});

export const updateWarehouse = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const warehouse = await warehouseService.updateWarehouse(id, req.body);
    res.send(createResponse(warehouse, "Warehouse updated successfully"));
});

export const deleteWarehouse = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    await warehouseService.deleteWarehouse(id);
    res.send(createResponse({}, "Warehouse deleted successfully"));
});
