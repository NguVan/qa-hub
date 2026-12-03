import type { Request, Response } from "express";
import * as testCaseService from "../services/test-case.service.ts";
import { isObjectId } from "../utils/object-id.ts";
export const getAllTestCases = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const testCases = await testCaseService.listTestCases();
  res.json({ success: true, message: "OK", data: testCases });
};

export const getTestCaseSummary = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const getTestCaseSummary = await testCaseService.getTestCaseSummary();
  res.json({ success: true, message: "OK", data: getTestCaseSummary });
};
export const getTestCaseById = async (
  req: Request<{ testCaseId: string }>,
  res: Response,
): Promise<void> => {
  const rawId = req.params.testCaseId;

  if (!isObjectId(rawId)) {
    res
      .status(400)
      .json({ success: false, message: "testCaseId must be a valid ObjectId" });
    return;
  }

  const testCase = await testCaseService.findTestCaseById(rawId);

  if (!testCase) {
    res
      .status(404)
      .json({ success: false, message: `Test case ${rawId} not found` });
    return;
  }

  res.json({ success: true, message: "OK", data: testCase });
};
