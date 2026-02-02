import { ApiError } from "../utils/apiError.js";
import { buildSort, parsePagination } from "../utils/queryHelper.js";
import { Service } from "../models/service.model.js";
import { ServiceCategory } from "../models/serviceCategory.model.js";

const listServices = async (query) => {
  const { limit, skip } = parsePagination(query);
  const filter = {};
  if (query.status) filter.status = query.status;
  if (query.category) filter.category = query.category;
  if (query.search) filter.$text = { $search: query.search };

  const [items, total] = await Promise.all([
    Service.find(filter)
      .populate("category")
      .sort(buildSort(query))
      .skip(skip)
      .limit(limit),
    Service.countDocuments(filter),
  ]);

  return { items, total };
};

const createService = async (payload) => Service.create(payload);

const updateService = async (id, payload) => {
  const service = await Service.findByIdAndUpdate(id, payload, {
    new: true,
  });
  if (!service) throw new ApiError(404, "Service not found");
  return service;
};

const deleteService = async (id) => {
  const service = await Service.findByIdAndDelete(id);
  if (!service) throw new ApiError(404, "Service not found");
  return service;
};

const listCategories = async () => ServiceCategory.find().sort("name");

const createCategory = async (payload) => ServiceCategory.create(payload);

const updateCategory = async (id, payload) => {
  const category = await ServiceCategory.findByIdAndUpdate(id, payload, {
    new: true,
  });
  if (!category) throw new ApiError(404, "Category not found");
  return category;
};

const deleteCategory = async (id) => {
  const category = await ServiceCategory.findByIdAndDelete(id);
  if (!category) throw new ApiError(404, "Category not found");
  return category;
};

export {
  listServices,
  createService,
  updateService,
  deleteService,
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
