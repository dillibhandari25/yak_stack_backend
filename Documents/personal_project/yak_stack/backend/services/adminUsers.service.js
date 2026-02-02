import { AdminUser } from "../models/adminUser.model.js";
import { ApiError } from "../utils/apiError.js";
import { buildSort, parsePagination } from "../utils/queryHelper.js";

const listAdmins = async (query) => {
  const { limit, skip } = parsePagination(query);
  const filter = {};
  if (query.search) {
    filter.$or = [
      { name: new RegExp(query.search, "i") },
      { email: new RegExp(query.search, "i") },
    ];
  }
  if (query.role) {
    filter.role = query.role;
  }
  if (query.status) {
    filter.status = query.status;
  }
  const [items, total] = await Promise.all([
    AdminUser.find(filter).sort(buildSort(query)).skip(skip).limit(limit),
    AdminUser.countDocuments(filter),
  ]);
  return { items, total };
};

const createAdmin = async (payload) => {
  const exists = await AdminUser.findOne({ email: payload.email });
  if (exists) {
    throw new ApiError(409, "Admin with this email already exists");
  }
  return AdminUser.create(payload);
};

const updateAdmin = async (id, payload) => {
  const admin = await AdminUser.findByIdAndUpdate(id, payload, {
    new: true,
  });
  if (!admin) {
    throw new ApiError(404, "Admin not found");
  }
  return admin;
};

const deleteAdmin = async (id) => {
  const admin = await AdminUser.findByIdAndDelete(id);
  if (!admin) {
    throw new ApiError(404, "Admin not found");
  }
  return admin;
};

export { listAdmins, createAdmin, updateAdmin, deleteAdmin };
