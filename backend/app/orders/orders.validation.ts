
import { body } from "express-validator";

export const createOrder = [
    body("items").isArray({ min: 1 }).withMessage("Items must be a non-empty array"),
    body("items.*.product").isMongoId().withMessage("Invalid product ID"),
    body("items.*.quantity").isInt({ min: 1 }).withMessage("Quantity must be a positive integer"),
];
