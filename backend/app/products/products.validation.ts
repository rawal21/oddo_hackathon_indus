
import { body } from "express-validator";

export const createProduct = [
    body("name").isString().notEmpty().withMessage("Name is required"),
    body("price").isNumeric().withMessage("Price must be a number"),
    body("quantity").isNumeric().withMessage("Quantity must be a number"),
];

export const updateProduct = [
    body("name").optional().isString().withMessage("Name must be a string"),
    body("price").optional().isNumeric().withMessage("Price must be a number"),
    body("quantity").optional().isNumeric().withMessage("Quantity must be a number"),
    body("available").optional().isIn(['stock', 'out_of_stock']).withMessage("Invalid available status"),
];
