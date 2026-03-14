import { Router } from "express";
import * as productController from "./products.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";

import * as productValidation from "./products.validation";
import { catchError } from "../common/middleware/catch-error.middleware";

const router = Router();

router.post("/", authenticateJwt as any, productValidation.createProduct, catchError, productController.createProduct);
router.get("/my-products", authenticateJwt as any, productController.getProducts);
router.get("/:id", productController.getProductById);
router.get("/", productController.getProducts);
router.put("/:id", authenticateJwt as any, productValidation.updateProduct, catchError, productController.updateProduct);
router.delete("/:id", authenticateJwt as any, productController.deleteProduct);

export default router;