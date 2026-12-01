import { Router } from "express";
import {
  getAllProjects,
  getProjectById,
  createProject,
} from "../controllers/project.controller.ts";

export const projectRouter = Router();

projectRouter.get("/", getAllProjects);
projectRouter.get("/:projectId", getProjectById);
projectRouter.post("/", createProject);
