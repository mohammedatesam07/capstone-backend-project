import express from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/errorHandler";
import { notFound } from "./middlewares/notFound";
import { apiRouter } from "./routes";

export function createApp() {
  const app = express(); //Creates Express application
  app.use(cors());
  app.use(express.json()); //express.json() returns the actual middleware function (req, res, next) => { ... } that reads and parses incoming JSON payloads.
  app.use(express.urlencoded({ extended: true })); // built-in middleware to parse incoming HTML form submissions, attach the parsed form fields onto req.body
  app.use("/api", apiRouter); // mounts all of your API routes under a single /api prefix
  app.use(notFound); // middleware that ends the request-response cycle instead of calling next()
  app.use(errorHandler); // checks fn.length = 4, treats as error handler middleware and only calls it when there is an error.

  return app;
}
