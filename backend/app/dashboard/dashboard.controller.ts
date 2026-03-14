import expressAsyncHandler from "express-async-handler";
import * as dashboardService from "./dashboard.service";
import { createResponse } from "@/common/dto/response.helper";
import type { Request, Response } from "express";

export const getStats = expressAsyncHandler(async (req: Request, res: Response) => {
    const stats = await dashboardService.getDashboardStats();
    res.send(createResponse(stats, "Dashboard statistics fetched successfully"));
});
