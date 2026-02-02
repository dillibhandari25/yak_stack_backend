import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import {
  listProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../services/projects.service.js";
import { logActivity } from "../services/activity.service.js";

const getProjects = asyncHandler(async (req, res) => {
  const result = await listProjects(req.query);
  res
    .status(200)
    .json(new ApiResponse({ data: result, message: "Projects fetched" }));
});

const addProject = asyncHandler(async (req, res) => {
  const project = await createProject(req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "project_created",
    target: project._id,
  });
  res
    .status(201)
    .json(new ApiResponse({ data: project, message: "Project created" }));
});

const editProject = asyncHandler(async (req, res) => {
  const project = await updateProject(req.params.id, req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "project_updated",
    target: project._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: project, message: "Project updated" }));
});

const removeProject = asyncHandler(async (req, res) => {
  const project = await deleteProject(req.params.id);
  await logActivity({
    adminId: req.user?._id,
    action: "project_deleted",
    target: project._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: project, message: "Project removed" }));
});

export { getProjects, addProject, editProject, removeProject };
