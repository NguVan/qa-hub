import type { Request, Response } from "express";
import mongoose from "mongoose";
import * as projectService from "../services/project.service.ts";
import { isObjectId } from "../utils/object-id.ts";

const isDuplicateKeyError = (error: unknown): boolean =>
  error instanceof mongoose.mongo.MongoServerError && error.code === 11000;

export const createProject = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { name, description } = req.body ?? {};

  try {
    const project = await projectService.createProject({ name, description });
    res
      .status(201)
      .json({ success: true, message: "Project created", data: project });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      const errors = Object.values(error.errors).map((e) => ({
        field: e.path,
        message: e.message,
      }));
      res
        .status(400)
        .json({ success: false, message: "Validation failed", errors });
      return;
    }
    if (isDuplicateKeyError(error)) {
      res
        .status(409)
        .json({ success: false, message: `Project "${name}" already exists` });
      return;
    }
    throw error;
  }
};
export const getAllProjects = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const projects = await projectService.listProjects();
  res.json({ success: true, message: "OK", data: projects });
};
export const getProjectById = async (
  req: Request<{ projectId: string }>,
  res: Response,
): Promise<void> => {
  const rawId = req.params.projectId;
  if (!isObjectId(rawId)) {
    res
      .status(400)
      .json({ success: false, message: `projectId must be a valid ObjectId` });
    return;
  }
  const project = await projectService.findProjectById(rawId);
  if (!project) {
    res
      .status(404)
      .json({ success: false, message: `Project ${rawId} not found` });
    return;
  }
  res.json({ success: true, message: "OK", data: project });
};
export const updateProject = async (
  req: Request<{ projectId: string }>,
  res: Response,
): Promise<void> => {
  const rawId = req.params.projectId;
  if (!isObjectId(rawId)) {
    res.status(400).json({ success: false, message: "projectId must be a valid ObjectId" });
    return;
  }

  // ③ Tạo object update đặt TRƯỚC try (đoạn này không thể throw)
  const { name, description } = req.body ?? {};
  const update: { name?: string; description?: string } = {};
  if (name !== undefined) update.name = name;
  if (description !== undefined) update.description = description;

  // ② Không có field nào để sửa → 400, không cần gọi DB
  if (Object.keys(update).length === 0) {
    res.status(400).json({ success: false, message: "No fields to update" });
    return;
  }

  try {
    const project = await projectService.updateProject(rawId, update);

    // ① Không tìm thấy id → 404 (findByIdAndUpdate trả null)
    if (!project) {
      res.status(404).json({ success: false, message: `Project ${rawId} not found` });
      return;
    }

    res.json({ success: true, message: "Project updated", data: project });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      const errors = Object.values(error.errors).map((e) => ({
        field: e.path,
        message: e.message,
      }));
      res.status(400).json({ success: false, message: "Validation failed", errors });
      return;
    }
    if (isDuplicateKeyError(error)) {
      res.status(409).json({ success: false, message: `Project "${name}" already exists` });
      return;
    }
    throw error;
  }
};
export const deleteProject = async (
  req: Request<{ projectId: string }>,
  res: Response,
): Promise<void> => {
  const rawId = req.params.projectId;
  if (!isObjectId(rawId)) {
    res
      .status(400)
      .json({ success: false, message: `projectId must be a valid ObjectId` });
    return;
  }
  const project = await projectService.deleteProject(rawId);
  if (!project) {
    res
      .status(404)
      .json({ success: false, message: `Project ${rawId} not found` });
    return;
  }
  res.status(204).end();
};
