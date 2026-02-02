import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import {
  getCompanyProfile,
  upsertCompanyProfile,
} from "../services/company.service.js";
import { logActivity } from "../services/activity.service.js";

const getProfile = asyncHandler(async (_req, res) => {
  const profile = await getCompanyProfile();
  res
    .status(200)
    .json(new ApiResponse({ data: profile, message: "Company profile fetched" }));
});

const updateProfile = asyncHandler(async (req, res) => {
  const profile = await upsertCompanyProfile(req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "company_profile_updated",
    target: profile?._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: profile, message: "Company profile updated" }));
});

export { getProfile, updateProfile };
