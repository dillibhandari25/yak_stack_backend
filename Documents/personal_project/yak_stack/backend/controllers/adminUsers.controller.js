import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import {
  listAdmins,
  createAdmin,
  updateAdmin,
  deleteAdmin,
} from "../services/adminUsers.service.js";
import { logActivity } from "../services/activity.service.js";

const getAdmins = asyncHandler(async (req, res) => {
  const result = await listAdmins(req.query);
  res
    .status(200)
    .json(new ApiResponse({ data: result, message: "Admins fetched" }));
});

const addAdmin = asyncHandler(async (req, res) => {
  const admin = await createAdmin(req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "admin_created",
    target: admin._id,
  });
  res
    .status(201)
    .json(new ApiResponse({ data: admin, message: "Admin created" }));
});

const editAdmin = asyncHandler(async (req, res) => {
  const admin = await updateAdmin(req.params.id, req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "admin_updated",
    target: admin._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: admin, message: "Admin updated" }));
});

const removeAdmin = asyncHandler(async (req, res) => {
  const admin = await deleteAdmin(req.params.id);
  await logActivity({
    adminId: req.user?._id,
    action: "admin_deleted",
    target: admin._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: admin, message: "Admin removed" }));
});

export { getAdmins, addAdmin, editAdmin, removeAdmin };
