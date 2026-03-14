
import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";

dotenv.config();

const testConnection = async () => {
  console.log("Starting DB connection test...");
  console.log("DB URL:", process.env.DATABASE_URL);
  
  const prisma = new PrismaClient();
  
  try {
    console.log("Attempting to connect...");
    await prisma.$connect();
    console.log("Successfully connected to MySQL!");
    
    const users = await prisma.user.findMany({ take: 1 });
    console.log("Query result:", users);
  } catch (err) {
    console.error("Connection failed:", err);
  } finally {
    await prisma.$disconnect();
    console.log("Disconnected.");
  }
};

testConnection();
