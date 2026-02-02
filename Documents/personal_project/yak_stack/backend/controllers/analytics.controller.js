import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import {
  getDashboardStats,
  getMonthlyInquiries,
  getPopularContent,
  getRecentActivity,
} from "../services/analytics.service.js";

const dashboardStats = asyncHandler(async (_req, res) => {
  const stats = await getDashboardStats();
  res
    .status(200)
    .json(new ApiResponse({ data: stats, message: "Stats fetched" }));
});

const monthlyInquiries = asyncHandler(async (_req, res) => {
  const stats = await getMonthlyInquiries();
  res
    .status(200)
    .json(new ApiResponse({ data: stats, message: "Monthly inquiries fetched" }));
});

const popularContent = asyncHandler(async (_req, res) => {
  const content = await getPopularContent();
  res
    .status(200)
    .json(new ApiResponse({ data: content, message: "Popular content fetched" }));
});

const recentActivity = asyncHandler(async (_req, res) => {
  const activity = await getRecentActivity();
  res
    .status(200)
    .json(new ApiResponse({ data: activity, message: "Activity fetched" }));
});

export { dashboardStats, monthlyInquiries, popularContent, recentActivity };
