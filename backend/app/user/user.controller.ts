import * as userService from "./user.service";
import { createResponse } from "@/common/dto/response.helper";
import asyncHandler from "express-async-handler";
import { type Request, type Response } from "express";
import createHttpError from "http-errors";

export const getUser = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) throw createHttpError(401, "User not authenticated");
  const user = await userService.getUserById(userId);
  res.send(createResponse(user, "User found"));
});

export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) throw createHttpError(401, "User not authenticated");
  const user = await userService.getUserById(userId);
  const { password, ...userWithoutPassword } = user as any;
  res.send(createResponse(userWithoutPassword, "User profile fetched"));
});

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) throw createHttpError(401, "User not authenticated");

  const { name, email, password } = req.body;

  // Verify current password
  const user = await userService.getUserById(userId, true);
  const isMatch = await userService.comparePassword(password as string, user.password);
  if (!isMatch) throw createHttpError(401, "Invalid password");

  const updatedUser = await userService.updateUser(userId, { name, email });
  const { password: _, ...userWithoutPassword } = updatedUser as any;

  res.send(createResponse(userWithoutPassword, "Profile updated successfully"));
});

export const changePassword = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) throw createHttpError(401, "User not authenticated");

  const { oldPassword, newPassword } = req.body;

  const user = await userService.getUserById(userId, true);
  const isMatch = await userService.comparePassword(oldPassword as string, user.password);
  if (!isMatch) throw createHttpError(401, "Invalid old password");

  await userService.updatePassword(userId, newPassword);

  res.send(createResponse(null, "Password changed successfully"));
});
