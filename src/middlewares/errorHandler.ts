import { Request, Response, NextFunction } from "express";
import { logger } from "../lib/logger";

// global error-handling middleware

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  // 4 parameters
  logger.error({ err }, "Unhandled error");

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}
