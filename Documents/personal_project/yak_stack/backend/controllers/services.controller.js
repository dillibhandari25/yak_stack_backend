import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import {
  listServices,
  createService,
  updateService,
  deleteService,
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../services/services.service.js";
import { logActivity } from "../services/activity.service.js";

const getServices = asyncHandler(async (req, res) => {
  const result = await listServices(req.query);
  res
    .status(200)
    .json(new ApiResponse({ data: result, message: "Services fetched" }));
});

const addService = asyncHandler(async (req, res) => {
  const service = await createService(req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "service_created",
    target: service._id,
  });
  res
    .status(201)
    .json(new ApiResponse({ data: service, message: "Service created" }));
});

const editService = asyncHandler(async (req, res) => {
  const service = await updateService(req.params.id, req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "service_updated",
    target: service._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: service, message: "Service updated" }));
});

const removeService = asyncHandler(async (req, res) => {
  const service = await deleteService(req.params.id);
  await logActivity({
    adminId: req.user?._id,
    action: "service_deleted",
    target: service._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: service, message: "Service removed" }));
});

const getCategories = asyncHandler(async (_req, res) => {
  const categories = await listCategories();
  res
    .status(200)
    .json(new ApiResponse({ data: categories, message: "Categories fetched" }));
});

const addCategory = asyncHandler(async (req, res) => {
  const category = await createCategory(req.body);
  res
    .status(201)
    .json(new ApiResponse({ data: category, message: "Category created" }));
});

const editCategory = asyncHandler(async (req, res) => {
  const category = await updateCategory(req.params.id, req.body);
  res
    .status(200)
    .json(new ApiResponse({ data: category, message: "Category updated" }));
});

const removeCategory = asyncHandler(async (req, res) => {
  const category = await deleteCategory(req.params.id);
  res
    .status(200)
    .json(new ApiResponse({ data: category, message: "Category removed" }));
});

export {
  getServices,
  addService,
  editService,
  removeService,
  getCategories,
  addCategory,
  editCategory,
  removeCategory,
};
