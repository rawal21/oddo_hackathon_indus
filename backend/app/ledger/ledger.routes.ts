import { Router } from "express";
import * as ledgerController from "./ledger.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";

const router = Router();

router.use(authenticateJwt);

router.get("/", ledgerController.getHistory);

export default router;
