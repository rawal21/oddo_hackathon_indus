import expressAsyncHandler from "express-async-handler";
import * as supplierService from "./suppliers.service";
import { createResponse } from "@/common/dto/response.helper";
import type { Request, Response } from "express";

export const getAllSuppliers = expressAsyncHandler(async (req: Request, res: Response) => {
    const suppliers = await supplierService.getAllSuppliers();
    res.send(createResponse(suppliers, "Suppliers fetched successfully"));
});

export const createSupplier = expressAsyncHandler(async (req: Request, res: Response) => {
    const supplier = await supplierService.createSupplier(req.body);
    res.send(createResponse(supplier, "Supplier created successfully"));
});

export const updateSupplier = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const supplier = await supplierService.updateSupplier(id, req.body);
    res.send(createResponse(supplier, "Supplier updated successfully"));
});

export const deleteSupplier = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    await supplierService.softDeleteSupplier(id);
    res.send(createResponse(null, "Supplier deleted successfully"));
});
