import { Request, Response, NextFunction } from "express";
import { logger } from "../lib/logger";

export function erroHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  logger.error({ err }, "Unhandled error");

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}
