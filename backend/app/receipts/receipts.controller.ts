import expressAsyncHandler from "express-async-handler";
import * as receiptService from "./receipts.service";
import { createResponse } from "@/common/dto/response.helper";
import type { Request, Response } from "express";
import createHttpError from "http-errors";

export const createReceipt = expressAsyncHandler(async (req: Request, res: Response) => {
    const receipt = await receiptService.createReceipt(req.body);
    res.send(createResponse(receipt, "Receipt created successfully"));
});

export const getReceiptById = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const receipt = await receiptService.getReceiptById(id);
    if (!receipt) throw createHttpError(404, "Receipt not found");
    res.send(createResponse(receipt, "Receipt fetched successfully"));
});

export const getAllReceipts = expressAsyncHandler(async (req: Request, res: Response) => {
    const { status } = req.query;
    const receipts = await receiptService.getAllReceipts(status as any);
    res.send(createResponse(receipts, "Receipts fetched successfully"));
});

export const validateReceipt = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const warehouseId = req.body?.warehouseId;
    const receipt = await receiptService.validateReceipt(id, warehouseId);
    res.send(createResponse(receipt, "Receipt validated successfully"));
});
