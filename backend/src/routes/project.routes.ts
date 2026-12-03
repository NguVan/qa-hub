import { Router } from "express";
import {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/project.controller.ts";

export const projectRouter = Router();

projectRouter.get("/", getAllProjects);
projectRouter.get("/:projectId", getProjectById);
projectRouter.post("/", createProject);
projectRouter.patch("/:projectId", updateProject);
projectRouter.delete("/:projectId", deleteProject);