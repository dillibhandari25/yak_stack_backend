import { JobPost } from "../models/jobPost.model.js";
import { JobApplication } from "../models/jobApplication.model.js";
import { ApiError } from "../utils/apiError.js";
import { buildSort, parsePagination } from "../utils/queryHelper.js";

const listJobs = async (query) => {
  const { limit, skip } = parsePagination(query);
  const filter = {};
  if (query.status) filter.status = query.status;

  const [items, total] = await Promise.all([
    JobPost.find(filter).sort(buildSort(query)).skip(skip).limit(limit),
    JobPost.countDocuments(filter),
  ]);
  return { items, total };
};

const createJob = async (payload) => JobPost.create(payload);

const updateJob = async (id, payload) => {
  const job = await JobPost.findByIdAndUpdate(id, payload, { new: true });
  if (!job) throw new ApiError(404, "Job not found");
  return job;
};

const deleteJob = async (id) => {
  const job = await JobPost.findByIdAndDelete(id);
  if (!job) throw new ApiError(404, "Job not found");
  return job;
};

const listApplications = async (query) => {
  const { limit, skip } = parsePagination(query);
  const filter = {};
  if (query.status) filter.status = query.status;
  if (query.job) filter.job = query.job;

  const [items, total] = await Promise.all([
    JobApplication.find(filter)
      .populate("job", "title")
      .sort(buildSort(query))
      .skip(skip)
      .limit(limit),
    JobApplication.countDocuments(filter),
  ]);
  return { items, total };
};

const createApplication = async (payload) => JobApplication.create(payload);

const updateApplication = async (id, payload) => {
  const application = await JobApplication.findByIdAndUpdate(id, payload, {
    new: true,
  });
  if (!application) throw new ApiError(404, "Application not found");
  return application;
};

const deleteApplication = async (id) => {
  const application = await JobApplication.findByIdAndDelete(id);
  if (!application) throw new ApiError(404, "Application not found");
  return application;
};

export {
  listJobs,
  createJob,
  updateJob,
  deleteJob,
  listApplications,
  createApplication,
  updateApplication,
  deleteApplication,
};
