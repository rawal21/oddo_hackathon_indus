import * as userService from "../user/user.service";
import * as jwtService from "../common/service/jwt.service"
import bcrypt from "bcrypt";
import createError from "http-errors";
import { IRegisterDto } from "../auth/auth.dto";
import prisma from "@/common/service/database.service";
import { sendOTP } from "@/common/service/email.service";
import jwt from "jsonwebtoken";

const SALT_ROUNDS = 10;
const RESET_TOKEN_SECRET = process.env.JWT_SECRET || "reset_secret";

export const register = async (data: IRegisterDto & { role?: any }) => {
  const existing = await userService.getUserByEmail(data.email);
  if (existing) throw createError(409, "User already exists");

  const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);
  const user = await userService.createUser({ ...data, password: hashedPassword });
  const userPlain = user as any;
  const tokens = jwtService.createUserTokens(userPlain);
  await userService.updateUser(userPlain.id as string, { refreshToken: tokens.refreshToken });
  return { user: userPlain, tokens };
};

export const login = async (data: { email: string; password: string }) => {
    const user = await userService.getUserByEmail(data.email);
    if (!user) throw createError(401, "Invalid credentials");

    const isMatch = await bcrypt.compare(data.password, user.password!);
    if (!isMatch) throw createError(401, "Invalid credentials");

    const tokens = jwtService.createUserTokens(user);
    await userService.updateUser(user.id as string, { refreshToken: tokens.refreshToken });
    return { user, tokens };
}

export const refresh = async (refreshToken: string) => {
    const decoded = jwtService.verifyToken(refreshToken);
    const user = await userService.getUserById(decoded.id!, true);
    if (!user || user.refreshToken !== refreshToken) throw createError(401, "Invalid refresh token");

    const tokens = jwtService.createUserTokens(user);
    await userService.updateUser(user.id as string, { refreshToken: tokens.refreshToken });
    return tokens;
}

export const forgotPassword = async (email: string) => {
    const user = await userService.getUserByEmail(email);
    if (!user) throw createError(404, "User not found");

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    await prisma.user.update({
        where: { email },
        data: { otp, otpExpires }
    });

    await sendOTP(email, otp);
    return { message: "OTP sent to email" };
};

export const verifyOtp = async (email: string, otp: string) => {
    const user = await prisma.user.findFirst({
        where: {
            email,
            otp,
            otpExpires: { gt: new Date() }
        }
    });

    if (!user) throw createError(400, "Invalid or expired OTP");

    // Clear OTP and return a temporary reset token
    await prisma.user.update({
        where: { email },
        data: { otp: null, otpExpires: null }
    });

    const resetToken = jwt.sign({ email }, RESET_TOKEN_SECRET, { expiresIn: "15m" });
    return { resetToken };
}

export const resetPassword = async (resetToken: string, password: string) => {
    try {
        const decoded = jwt.verify(resetToken, RESET_TOKEN_SECRET) as any;
        const email = decoded.email;

        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
        await prisma.user.update({
            where: { email },
            data: {
                password: hashedPassword
            }
        });

        return { message: "Password reset successful" };
    } catch (error) {
        throw createError(400, "Invalid or expired reset token");
    }
};