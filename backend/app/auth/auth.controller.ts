import expressAsyncHandler from "express-async-handler";
import * as authService from "./auth.service";
import { createResponse } from "../common/dto/response.helper";
import type { Request, Response } from "express";

export const register = expressAsyncHandler(async (req: Request, res: Response) => {
  const result = await authService.register(req.body);
  res.send(createResponse(result, "User registered successfully"));
});

export const login = expressAsyncHandler(async (req: Request, res: Response) => {
  const result = await authService.login(req.body);
  res.send(createResponse(result, "Login successful"));
});

export const logout = expressAsyncHandler(async (req: Request, res: Response) => {
  // Logic to clear refresh token could be added here
  res.send(createResponse({}, "Logout successful"));
});

export const refreshToken = expressAsyncHandler(async (req: Request, res: Response) => {
  const { refreshToken } = req.body;
  const result = await authService.refresh(refreshToken);
  res.send(createResponse(result, "Token refreshed successfully"));
});

export const forgotPassword = expressAsyncHandler(async (req: Request, res: Response) => {
    const { email } = req.body;
    const result = await authService.forgotPassword(email);
    res.send(createResponse(result, "OTP sent successfully"));
});

export const verifyOtp = expressAsyncHandler(async (req: Request, res: Response) => {
    const { email, otp } = req.body;
    const result = await authService.verifyOtp(email, otp);
    res.send(createResponse(result, "OTP verified. Use resetToken to change password."));
});

export const resetPassword = expressAsyncHandler(async (req: Request, res: Response) => {
    const { resetToken, newPassword } = req.body;
    const result = await authService.resetPassword(resetToken, newPassword);
    res.send(createResponse(result, "Password reset successful"));
});