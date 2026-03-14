import expressAsyncHandler from "express-async-handler";
import * as adjustmentService from "./adjustments.service";
import { createResponse } from "@/common/dto/response.helper";
import type { Request, Response } from "express";

export const createAdjustment = expressAsyncHandler(async (req: Request, res: Response) => {
    const adjustment = await adjustmentService.createAdjustment(req.body);
    res.send(createResponse(adjustment, "Stock adjustment applied successfully"));
});

export const getAllAdjustments = expressAsyncHandler(async (req: Request, res: Response) => {
    const { page, limit } = req.query;
    const adjustments = await adjustmentService.getAllAdjustments(
        Number(page) || 1,
        Number(limit) || 20
    );
    res.send(createResponse(adjustments, "Adjustments fetched successfully"));
});

export const getAdjustmentById = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const adjustment = await adjustmentService.getAdjustmentById(id);
    res.send(createResponse(adjustment, "Adjustment details fetched"));
});

export const validateAdjustment = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const adjustment = await adjustmentService.validateAdjustment(id);
    res.send(createResponse(adjustment, "Adjustment applied successfully"));
});
