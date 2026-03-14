import expressAsyncHandler from "express-async-handler";
import * as orderService from "./orders.service";
import type { Request , Response } from "express";
import createHttpError from "http-errors";
import { createResponse } from "@/common/dto/response.helper";

export const createOrder = expressAsyncHandler(async (req: Request, res: Response) => {
    const userId = req.user?.id; 
    const { items } = req.body;
    
    if (!items || !Array.isArray(items)) {
         throw createHttpError(400, "Invalid items data");
    }

    const order = await orderService.createOrder(userId as string, items);
    res.send(createResponse(order , "Order created successfully"));
});

export const getMyOrders = expressAsyncHandler(async (req: Request, res: Response) => {
    const userId = req.user?.id;
    const orders = await orderService.getMyOrders(userId as string);
    res.send(createResponse(orders , "Orders fetched successfully"));
});

export const getOrderById = expressAsyncHandler(async (req: Request, res: Response) => {
    const id = req.params.id;
    const order = await orderService.getOrderById(id);
    if (!order) {
        throw createHttpError(404, "Order not found");
    }
    
    const orderUserId = (order as any).userId;
    if (orderUserId !== req.user?.id?.toString()) {
        throw createHttpError(403, "Not authorized");
    }
    res.send(createResponse(order , "Order fetched successfully"));
});

export const cancelOrder = expressAsyncHandler(async (req: Request, res: Response) => {
    const id = req.params.id;
    const order = await orderService.getOrderById(id);
     if (!order) {
        throw createHttpError(404, "Order not found");
    }
    
    const orderUserId = (order as any).userId;
    if (orderUserId !== req.user?.id?.toString()) {
         throw createHttpError(403, "Not authorized");
    }

    const updatedOrder = await orderService.cancelOrder(id);
    res.send(createResponse(updatedOrder, "Order cancelled successfully"));
});

export const completeOrder = expressAsyncHandler(async (req: Request, res: Response) => {
    const id = req.params.id;
    const order = await orderService.getOrderById(id);
     if (!order) {
        throw createHttpError(404, "Order not found");
    }
    
    const orderUserId = (order as any).userId;
    if (orderUserId !== req.user?.id?.toString()) {
         throw createHttpError(403, "Not authorized");
    }

    const updatedOrder = await orderService.completeOrder(id);
    res.send(createResponse(updatedOrder, "Order completed successfully"));
});
