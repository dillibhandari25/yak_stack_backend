import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { getCompanyProfile } from "../services/company.service.js";
import { listServices } from "../services/services.service.js";
import { listProjects } from "../services/projects.service.js";
import { listBlogs, incrementViewCount } from "../services/blogs.service.js";
import { listTeamMembers } from "../services/team.service.js";
import { listJobs, createApplication } from "../services/careers.service.js";
import { createLead } from "../services/leads.service.js";
import { Newsletter } from "../models/newsletter.model.js";

const publicCompanyProfile = asyncHandler(async (_req, res) => {
  const profile = await getCompanyProfile();
  res
    .status(200)
    .json(new ApiResponse({ data: profile, message: "Company profile fetched" }));
});

const publicServices = asyncHandler(async (req, res) => {
  const result = await listServices({ ...req.query, status: "published" });
  res
    .status(200)
    .json(new ApiResponse({ data: result, message: "Services fetched" }));
});

const publicProjects = asyncHandler(async (req, res) => {
  const result = await listProjects({ ...req.query, visibility: "true" });
  res
    .status(200)
    .json(new ApiResponse({ data: result, message: "Projects fetched" }));
});

const publicBlogs = asyncHandler(async (req, res) => {
  const result = await listBlogs({ ...req.query, status: "published" });
  res.status(200).json(new ApiResponse({ data: result, message: "Blogs fetched" }));
});

const publicBlogView = asyncHandler(async (req, res) => {
  const blog = await incrementViewCount(req.params.id);
  res
    .status(200)
    .json(new ApiResponse({ data: blog, message: "View tracked" }));
});

const publicTeam = asyncHandler(async (req, res) => {
  const result = await listTeamMembers({ ...req.query, active: "true" });
  res
    .status(200)
    .json(new ApiResponse({ data: result, message: "Team fetched" }));
});

const publicJobs = asyncHandler(async (req, res) => {
  const result = await listJobs({ ...req.query, status: "open" });
  res.status(200).json(new ApiResponse({ data: result, message: "Jobs fetched" }));
});

const submitContact = asyncHandler(async (req, res) => {
  const lead = await createLead({ ...req.body, source: "contact_form" });
  res
    .status(201)
    .json(new ApiResponse({ data: lead, message: "Inquiry received" }));
});

const subscribeNewsletter = asyncHandler(async (req, res) => {
  const subscription = await Newsletter.findOneAndUpdate(
    { email: req.body.email },
    { email: req.body.email, status: "subscribed" },
    { upsert: true, new: true }
  );
  res
    .status(201)
    .json(new ApiResponse({ data: subscription, message: "Subscribed" }));
});

const submitJobApplication = asyncHandler(async (req, res) => {
  const application = await createApplication(req.body);
  res
    .status(201)
    .json(new ApiResponse({ data: application, message: "Application submitted" }));
});

export {
  publicCompanyProfile,
  publicServices,
  publicProjects,
  publicBlogs,
  publicBlogView,
  publicTeam,
  publicJobs,
  submitContact,
  subscribeNewsletter,
  submitJobApplication,
};
