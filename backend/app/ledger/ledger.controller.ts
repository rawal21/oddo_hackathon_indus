import expressAsyncHandler from "express-async-handler";
import * as ledgerService from "./ledger.service";
import { createResponse } from "@/common/dto/response.helper";
import type { Request, Response } from "express";

export const getHistory = expressAsyncHandler(async (req: Request, res: Response) => {
    const history = await ledgerService.getFullLedger(req.query as any);
    res.send(createResponse(history, "Ledger history fetched successfully"));
});
