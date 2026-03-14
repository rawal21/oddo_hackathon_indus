import { Router } from "express";
import * as transferController from "./transfers.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";

const router = Router();

router.use(authenticateJwt);

router.post("/", transferController.createTransfer);
router.get("/", transferController.getAllTransfers);
router.get("/:id", transferController.getTransferById);
router.put("/:id/validate", transferController.validateTransfer);

export default router;
