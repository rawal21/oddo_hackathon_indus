import { Router } from "express";
import * as deliveryController from "./deliveries.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";

const router = Router();

router.use(authenticateJwt);

router.post("/", deliveryController.createDelivery);
router.get("/", deliveryController.getAllDeliveries);
router.get("/:id", deliveryController.getDeliveryById);
router.put("/:id/validate", deliveryController.validateDelivery);

export default router;
