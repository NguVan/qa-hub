import express from "express";
import { healthRouter } from "./routes/health.routes.ts";
import { testCaseRouter } from "./routes/test-case.routes.ts";
import { notFoundHandler } from "./middlewares/not-found.ts";
import { projectRouter } from "./routes/project.routes.ts";

export const app = express();

app.use(express.json());

app.use("/api/health", healthRouter);
app.use("/api/test-cases", testCaseRouter);
app.use("/api/projects", projectRouter);

app.use(notFoundHandler);
