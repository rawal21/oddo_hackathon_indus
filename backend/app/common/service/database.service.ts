import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const initDB = async (): Promise<boolean> => {
  try {
    await prisma.$connect();
    console.log("Database Connected via Prisma (Native)!");
    return true;
  } catch (error) {
    console.error("Failed to connect to database:", error);
    throw error;
  }
};

export default prisma;