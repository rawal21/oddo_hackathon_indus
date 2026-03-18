
import { body } from "express-validator";

export const createProduct = [
    body("name").isString().notEmpty().withMessage("Name is required"),
    body("sku").isString().notEmpty().withMessage("SKU is required"),
    body("price").isNumeric().withMessage("Price must be a number"),
    body("unitOfMeasure").isString().notEmpty().withMessage("Unit of measure is required"),
    body("reorderLevel").isNumeric().withMessage("Reorder level must be a number"),
    body("categoryId").optional().isString().withMessage("Category ID must be a string"),
];

export const updateProduct = [
    body("name").optional().isString().withMessage("Name must be a string"),
    body("sku").optional().isString().withMessage("SKU must be a string"),
    body("price").optional().isNumeric().withMessage("Price must be a number"),
    body("unitOfMeasure").optional().isString().withMessage("Unit of measure must be a string"),
    body("reorderLevel").optional().isNumeric().withMessage("Reorder level must be a number"),
    body("categoryId").optional().isString().withMessage("Category ID must be a string"),
    body("available").optional().isIn(['stock', 'out_of_stock']).withMessage("Invalid available status"),
];
