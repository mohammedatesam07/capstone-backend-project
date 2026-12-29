import express from "express";
import { erroHandler } from "./middlewares/errorHandler";

function createApp() {
  const app = express(); //Creates Express application

  app.use(express.json()); //express.json() returns the actual middleware function (req, res, next) => { ... } that reads and parses incoming JSON payloads.

  app.use(erroHandler);
}
