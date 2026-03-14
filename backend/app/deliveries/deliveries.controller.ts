import expressAsyncHandler from "express-async-handler";
import * as deliveryService from "./deliveries.service";
import { createResponse } from "@/common/dto/response.helper";
import type { Request, Response } from "express";
import createHttpError from "http-errors";

export const createDelivery = expressAsyncHandler(async (req: Request, res: Response) => {
    const delivery = await deliveryService.createDelivery(req.body);
    res.send(createResponse(delivery, "Delivery created successfully"));
});

export const getDeliveryById = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const delivery = await deliveryService.getDeliveryById(id);
    if (!delivery) throw createHttpError(404, "Delivery not found");
    res.send(createResponse(delivery, "Delivery fetched successfully"));
});

export const getAllDeliveries = expressAsyncHandler(async (req: Request, res: Response) => {
    const { status } = req.query;
    const deliveries = await deliveryService.getAllDeliveries(status as any);
    res.send(createResponse(deliveries, "Deliveries fetched successfully"));
});

export const validateDelivery = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const delivery = await deliveryService.validateDelivery(id);
    res.send(createResponse(delivery, "Delivery validated successfully"));
});
