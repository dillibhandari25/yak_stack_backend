import { Project } from "../models/project.model.js";
import { ApiError } from "../utils/apiError.js";
import { buildSort, parsePagination } from "../utils/queryHelper.js";

const listProjects = async (query) => {
  const { limit, skip } = parsePagination(query);
  const filter = {};
  if (query.visibility) {
    filter.isVisible = query.visibility === "true";
  }
  if (query.search) {
    filter.$text = { $search: query.search };
  }

  const [items, total] = await Promise.all([
    Project.find(filter).sort(buildSort(query)).skip(skip).limit(limit),
    Project.countDocuments(filter),
  ]);
  return { items, total };
};

const createProject = async (payload) => Project.create(payload);

const updateProject = async (id, payload) => {
  const project = await Project.findByIdAndUpdate(id, payload, { new: true });
  if (!project) throw new ApiError(404, "Project not found");
  return project;
};

const deleteProject = async (id) => {
  const project = await Project.findByIdAndDelete(id);
  if (!project) throw new ApiError(404, "Project not found");
  return project;
};

export { listProjects, createProject, updateProject, deleteProject };
