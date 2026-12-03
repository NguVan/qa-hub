import { ProjectModel } from "../models/project.model.ts";

export const listProjects = async () => {
  return ProjectModel.find().select("-__v").lean();
};

export const findProjectById = async (id: string) => {
  return ProjectModel.findById(id).select("-__v").lean();
};

export const createProject = async (input: {
  name?: string;
  description?: string;
}) => {
  const project = await ProjectModel.create(input);
  return project.toObject({ versionKey: false });
};
export const updateProject = async (
  id: string,
  input: { name?: string; description?: string },
) => {
  return ProjectModel.findByIdAndUpdate(id, input, {
    returnDocument: "after",
    runValidators: true,
  })
    .select("-__v")
    .lean();
};

export const deleteProject = async (id: string) => {
  return ProjectModel.findByIdAndDelete(id).lean();
};
