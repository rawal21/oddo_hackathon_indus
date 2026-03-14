import dotenv from "dotenv";
import process from "process";
import path from "path";

export const loadConfig = () => {
  const env = process.env.NODE_ENV ?? "local";
  const filepath = path.join(process.cwd(), `.env.${env}`);
  const fallbackPath = path.join(process.cwd(), ".env.local");
  
  dotenv.config({ path: filepath });
  dotenv.config({ path: fallbackPath }); // Fallback to local if test/other is missing or partial

};