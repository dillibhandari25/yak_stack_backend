import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import {
  listJobs,
  createJob,
  updateJob,
  deleteJob,
  listApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from "../services/careers.service.js";
import { logActivity } from "../services/activity.service.js";

const getJobs = asyncHandler(async (req, res) => {
  const result = await listJobs(req.query);
  res
    .status(200)
    .json(new ApiResponse({ data: result, message: "Jobs fetched" }));
});

const addJob = asyncHandler(async (req, res) => {
  const job = await createJob(req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "job_created",
    target: job._id,
  });
  res.status(201).json(new ApiResponse({ data: job, message: "Job created" }));
});

const editJob = asyncHandler(async (req, res) => {
  const job = await updateJob(req.params.id, req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "job_updated",
    target: job._id,
  });
  res.status(200).json(new ApiResponse({ data: job, message: "Job updated" }));
});

const removeJob = asyncHandler(async (req, res) => {
  const job = await deleteJob(req.params.id);
  await logActivity({
    adminId: req.user?._id,
    action: "job_deleted",
    target: job._id,
  });
  res.status(200).json(new ApiResponse({ data: job, message: "Job removed" }));
});

const getApplications = asyncHandler(async (req, res) => {
  const result = await listApplications(req.query);
  res
    .status(200)
    .json(new ApiResponse({ data: result, message: "Applications fetched" }));
});

const addApplication = asyncHandler(async (req, res) => {
  const application = await createApplication(req.body);
  res
    .status(201)
    .json(new ApiResponse({ data: application, message: "Application created" }));
});

const editApplication = asyncHandler(async (req, res) => {
  const application = await updateApplication(req.params.id, req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "application_updated",
    target: application._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: application, message: "Application updated" }));
});

const removeApplication = asyncHandler(async (req, res) => {
  const application = await deleteApplication(req.params.id);
  await logActivity({
    adminId: req.user?._id,
    action: "application_deleted",
    target: application._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: application, message: "Application removed" }));
});

export {
  getJobs,
  addJob,
  editJob,
  removeJob,
  getApplications,
  addApplication,
  editApplication,
  removeApplication,
};
