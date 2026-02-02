import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { getSettings, updateSettings } from "../services/settings.service.js";
import { logActivity } from "../services/activity.service.js";

const getSystemSettings = asyncHandler(async (_req, res) => {
  const settings = await getSettings();
  res
    .status(200)
    .json(new ApiResponse({ data: settings, message: "Settings fetched" }));
});

const updateSystemSettings = asyncHandler(async (req, res) => {
  const settings = await updateSettings(req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "settings_updated",
    target: settings?._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: settings, message: "Settings updated" }));
});

export { getSystemSettings, updateSystemSettings };
