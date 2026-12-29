import dotenv from "dotenv";

dotenv.config(); // Reads your .env file and copies its key-value pairs into Node's process.env object.

export const env = {
  port: Number(process.env.PORT ?? 4000),
  isProduction: (process.env.NODE_ENV ?? "development") === "production",
  nodeEnv: process.env.NODE_ENV ?? "development", //Stores the raw environment name ("development", "test", or "production")
  logLevel: process.env.LOG_LEVEL ?? "info",
} as const; //const assertion that marks every property on env as readonly
