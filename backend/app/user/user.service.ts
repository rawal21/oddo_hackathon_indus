import prisma from "@/common/service/database.service";
import createHttpError from "http-errors";
import type { IUser } from "./user.dto";

import bcrypt from "bcrypt";

export const getUserByEmail = async (email: string) => {
  if (!email) throw createHttpError(400, "Email is required");
  const user = await prisma.user.findUnique({
    where: { email },
  });
  return user as unknown as IUser;
}

export const getUserById = async (id: string, selectPassword = false) => {
    if (!id) throw createHttpError(400, "User id is required");
    const user = await prisma.user.findUnique({
      where: { id },
    });
    return user as unknown as IUser;
}

export const comparePassword = async (password: string, hash: string) => {
  return await bcrypt.compare(password, hash);
};

export const updatePassword = async (id: string, password: string) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  return await prisma.user.update({
    where: { id },
    data: { password: hashedPassword },
  });
};

export const updateUser = async (
  id: string,
  data: Partial<IUser>
): Promise<IUser> => {
  const result = await prisma.user.update({
    where: { id },
    data: data as any,
  });
  return result as unknown as IUser;
};

export const getAllUsers = async (): Promise<IUser[]> => {
    return await prisma.user.findMany() as unknown as IUser[];
};

export const createUser = async (data: Partial<IUser>) => {
  return await prisma.user.create({
    data: data as any,
  });
};