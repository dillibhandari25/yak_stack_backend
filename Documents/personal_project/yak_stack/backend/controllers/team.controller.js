import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import {
  listTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from "../services/team.service.js";
import { logActivity } from "../services/activity.service.js";

const getTeam = asyncHandler(async (req, res) => {
  const result = await listTeamMembers(req.query);
  res
    .status(200)
    .json(new ApiResponse({ data: result, message: "Team fetched" }));
});

const addTeamMember = asyncHandler(async (req, res) => {
  const member = await createTeamMember(req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "team_member_created",
    target: member._id,
  });
  res
    .status(201)
    .json(new ApiResponse({ data: member, message: "Team member created" }));
});

const editTeamMember = asyncHandler(async (req, res) => {
  const member = await updateTeamMember(req.params.id, req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "team_member_updated",
    target: member._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: member, message: "Team member updated" }));
});

const removeTeamMember = asyncHandler(async (req, res) => {
  const member = await deleteTeamMember(req.params.id);
  await logActivity({
    adminId: req.user?._id,
    action: "team_member_deleted",
    target: member._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: member, message: "Team member removed" }));
});

export { getTeam, addTeamMember, editTeamMember, removeTeamMember };
