import { Router } from "express";
import { healthRouter } from "./health.routes";

export const apiRouter = Router();

// Alll routes are listed here

apiRouter.use(healthRouter);
