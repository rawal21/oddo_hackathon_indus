import { Router } from "express";
import prisma from "@/common/service/database.service";
import { createResponse } from "@/common/dto/response.helper";
import { authenticateJwt } from "../common/middleware/auth.middleware";
import expressAsyncHandler from "express-async-handler";

const router = Router();

router.get("/", authenticateJwt, expressAsyncHandler(async (req, res) => {
    const alerts = await prisma.product.findMany({
        where: {
            stockStatus: { not: "NORMAL" },
            deletedAt: null
        },
        include: {
            category: true,
            stocks: { include: { location: true } }
        },
        orderBy: { updatedAt: "desc" }
    });
    res.send(createResponse(alerts, "Stock alerts fetched successfully"));
}));

export default router;
