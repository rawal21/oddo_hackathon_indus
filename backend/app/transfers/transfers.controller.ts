import expressAsyncHandler from "express-async-handler";
import * as transferService from "./transfers.service";
import { createResponse } from "@/common/dto/response.helper";
import type { Request, Response } from "express";
import createHttpError from "http-errors";

export const createTransfer = expressAsyncHandler(async (req: Request, res: Response) => {
    const transfer = await transferService.createTransfer(req.body);
    res.send(createResponse(transfer, "Transfer created successfully"));
});

export const getTransferById = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const transfer = await transferService.getTransferById(id);
    if (!transfer) throw createHttpError(404, "Transfer not found");
    res.send(createResponse(transfer, "Transfer fetched successfully"));
});

export const getAllTransfers = expressAsyncHandler(async (req: Request, res: Response) => {
    const { status } = req.query;
    const transfers = await transferService.getAllTransfers(status as any);
    res.send(createResponse(transfers, "Transfers fetched successfully"));
});

export const validateTransfer = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const transfer = await transferService.validateTransfer(id);
    res.send(createResponse(transfer, "Transfer validated successfully"));
});
