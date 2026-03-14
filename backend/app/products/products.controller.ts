import expressAsyncHandler from "express-async-handler";
import * as productService from "./products.service";
import { createResponse } from "@/common/dto/response.helper";
import type { Request, Response } from "express";

export const createProduct = expressAsyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id;
  const result = await productService.createProduct({
    ...req.body,
    ownerId: userId as string
  });
  res.send(createResponse(result, "Product created successfully"));
});

export const getProducts = expressAsyncHandler(async (req: Request, res: Response) => {
  const { page, limit } = req.query;
  const products = await productService.getAllProducts(
    Number(page) || 1,
    Number(limit) || 10
  );
  res.send(createResponse(products, "Products fetched successfully"));
});

export const getProductById = expressAsyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await productService.getProductById(id);
  res.send(createResponse(result, "Product fetched successfully"));
});

export const updateProduct = expressAsyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await productService.updateProduct(id, req.body);
  res.send(createResponse(result, "Product updated successfully"));
});

export const deleteProduct = expressAsyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await productService.softDeleteProduct(id);
  res.send(createResponse(result, "Product deleted successfully"));
});

export const getStockByLocation = expressAsyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await productService.getProductStockByLocation(id);
    res.send(createResponse(result, "Stock by location fetched successfully"));
});