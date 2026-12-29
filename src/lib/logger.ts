import pino from "pino";
import { env } from "../config/env";

// Initializes the Pino logger
export const logger = pino({
  level: env.logLevel, //LOG_LEVEL=info in your .env file, you are telling Pino: "Record info, warn, error, and fatal logs, and ignore debug and trace logs.
  transport: env.isProduction
    ? undefined
    : {
        target: "pino-pretty",
        options: {
          colorize: true, //Highlights log levels in colors (INFO in green, WARN in yellow, ERROR in red)
          translateTime: "SYS:standard",
        },
      },
});

// Pino records what happens inside your Node.js app (server startups, incoming API requests, database queries, and errors) as clean, fast JSON logs
// so you can debug issues and monitor your server in production without slowing it down.
