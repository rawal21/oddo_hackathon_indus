import { Router } from "express";
import * as adjustmentController from "./adjustments.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";

const router = Router();

router.use(authenticateJwt);

router.post("/", adjustmentController.createAdjustment);
router.get("/", adjustmentController.getAllAdjustments);
router.get("/:id", adjustmentController.getAdjustmentById);
router.put("/:id/validate", adjustmentController.validateAdjustment);

export default router;
