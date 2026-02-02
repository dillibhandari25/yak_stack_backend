import { Lead } from "../models/lead.model.js";
import { ApiError } from "../utils/apiError.js";
import { buildSort, parsePagination } from "../utils/queryHelper.js";

const listLeads = async (query) => {
  const { limit, skip } = parsePagination(query);
  const filter = {};
  if (query.status) filter.status = query.status;
  if (query.search) {
    filter.$text = { $search: query.search };
  }

  const [items, total] = await Promise.all([
    Lead.find(filter).sort(buildSort(query)).skip(skip).limit(limit),
    Lead.countDocuments(filter),
  ]);
  return { items, total };
};

const createLead = async (payload) => Lead.create(payload);

const updateLead = async (id, payload) => {
  const lead = await Lead.findByIdAndUpdate(id, payload, { new: true });
  if (!lead) throw new ApiError(404, "Lead not found");
  return lead;
};

const deleteLead = async (id) => {
  const lead = await Lead.findByIdAndDelete(id);
  if (!lead) throw new ApiError(404, "Lead not found");
  return lead;
};

export { listLeads, createLead, updateLead, deleteLead };
