import expressAsyncHandler from "express-async-handler";
import * as categoryService from "./category.service";
import { createResponse } from "@/common/dto/response.helper";
import type { Request, Response } from "express";
import createHttpError from "http-errors";

export const createCategory = expressAsyncHandler(async (req: Request, res: Response) => {
    const { name } = req.body;
    if (!name) throw createHttpError(400, "Category name is required");
    const category = await categoryService.createCategory(name);
    res.send(createResponse(category, "Category created successfully"));
});

export const getAllCategories = expressAsyncHandler(async (req: Request, res: Response) => {
    const categories = await categoryService.getAllCategories();
    res.send(createResponse(categories, "Categories fetched successfully"));
});

export const updateCategory = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name } = req.body;
    if (!name) throw createHttpError(400, "Category name is required");
    const category = await categoryService.updateCategory(id, name);
    res.send(createResponse(category, "Category updated successfully"));
});

export const deleteCategory = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    await categoryService.deleteCategory(id);
    res.send(createResponse({}, "Category deleted successfully"));
});
