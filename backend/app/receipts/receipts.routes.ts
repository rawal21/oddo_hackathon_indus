import { Router } from "express";
import * as receiptController from "./receipts.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";

const router = Router();

router.use(authenticateJwt);

router.post("/", receiptController.createReceipt);
router.get("/", receiptController.getAllReceipts);
router.get("/:id", receiptController.getReceiptById);
router.put("/:id/validate", receiptController.validateReceipt);

export default router;
