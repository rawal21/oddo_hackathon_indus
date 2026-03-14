import { Router } from "express";
import * as dashboardController from "./dashboard.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";

const router = Router();

router.get("/stats", authenticateJwt, dashboardController.getStats);

export default router;
