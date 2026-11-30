import { TestCaseModel } from "../models/test-case.model.ts";
import { getSummary } from "../utils/summary.ts";

export const listTestCases = async () => {
  return TestCaseModel.find().select("-__v").lean();
};

export const findTestCaseById = async (id: string) => {
  return TestCaseModel.findById(id).select("-__v").lean();
};

export const getTestCaseSummary = async () => {
  const testCases = await TestCaseModel.find().select("status").lean();
  return getSummary(testCases);
};