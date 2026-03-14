
import { Router } from "express";
import * as orderController from "./orders.controller";
import * as orderValidation from "./orders.validation";
import { authenticateJwt } from "../common/middleware/auth.middleware";
import { catchError } from "../common/middleware/catch-error.middleware";

const router = Router();

router.post("/", authenticateJwt as any, orderValidation.createOrder, catchError, orderController.createOrder);
router.get("/my-orders", authenticateJwt as any, orderController.getMyOrders);
router.get("/:id", authenticateJwt as any, orderController.getOrderById);
router.patch("/:id/cancel", authenticateJwt as any, orderController.cancelOrder);
router.patch("/:id/complete", authenticateJwt as any, orderController.completeOrder);

export default router;
