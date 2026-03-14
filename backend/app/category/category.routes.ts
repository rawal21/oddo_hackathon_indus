import { Router } from "express";
import * as categoryController from "./category.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";

const router = Router();

router.use(authenticateJwt);

router.post("/", categoryController.createCategory);
router.get("/", categoryController.getAllCategories);
router.put("/:id", categoryController.updateCategory);
router.delete("/:id", categoryController.deleteCategory);

export default router;
