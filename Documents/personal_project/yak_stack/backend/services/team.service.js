import { TeamMember } from "../models/teamMember.model.js";
import { ApiError } from "../utils/apiError.js";
import { buildSort, parsePagination } from "../utils/queryHelper.js";

const listTeamMembers = async (query) => {
  const { limit, skip } = parsePagination(query);
  const filter = {};
  if (query.active) {
    filter.isActive = query.active === "true";
  }
  const [items, total] = await Promise.all([
    TeamMember.find(filter).sort(buildSort(query)).skip(skip).limit(limit),
    TeamMember.countDocuments(filter),
  ]);
  return { items, total };
};

const createTeamMember = async (payload) => TeamMember.create(payload);

const updateTeamMember = async (id, payload) => {
  const member = await TeamMember.findByIdAndUpdate(id, payload, { new: true });
  if (!member) throw new ApiError(404, "Team member not found");
  return member;
};

const deleteTeamMember = async (id) => {
  const member = await TeamMember.findByIdAndDelete(id);
  if (!member) throw new ApiError(404, "Team member not found");
  return member;
};

export { listTeamMembers, createTeamMember, updateTeamMember, deleteTeamMember };
