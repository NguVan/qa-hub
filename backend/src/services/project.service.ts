import { ProjectModel } from "../models/project.model.ts";

export const listProjects = async () => {
  return ProjectModel.find().select("-__v").lean();
};

export const findProjectById = async (id: string) => {
  return ProjectModel.findById(id).select("-__v").lean();
};

export const createProject = async (input: { name?: string; description?: string }) => {
  const project = await ProjectModel.create(input);
  return project.toObject({ versionKey: false });
};