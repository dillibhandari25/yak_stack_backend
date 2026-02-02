import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { Parser } from "json2csv";
import {
  listLeads,
  createLead,
  updateLead,
  deleteLead,
} from "../services/leads.service.js";
import { logActivity } from "../services/activity.service.js";

const getLeads = asyncHandler(async (req, res) => {
  const result = await listLeads(req.query);
  res
    .status(200)
    .json(new ApiResponse({ data: result, message: "Leads fetched" }));
});

const addLead = asyncHandler(async (req, res) => {
  const lead = await createLead(req.body);
  res
    .status(201)
    .json(new ApiResponse({ data: lead, message: "Lead created" }));
});

const editLead = asyncHandler(async (req, res) => {
  const lead = await updateLead(req.params.id, req.body);
  await logActivity({
    adminId: req.user?._id,
    action: "lead_updated",
    target: lead._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: lead, message: "Lead updated" }));
});

const removeLead = asyncHandler(async (req, res) => {
  const lead = await deleteLead(req.params.id);
  await logActivity({
    adminId: req.user?._id,
    action: "lead_deleted",
    target: lead._id,
  });
  res
    .status(200)
    .json(new ApiResponse({ data: lead, message: "Lead removed" }));
});

const exportLeads = asyncHandler(async (req, res) => {
  const result = await listLeads(req.query);
  const parser = new Parser({
    fields: ["name", "email", "company", "phone", "status", "createdAt"],
  });
  const csv = parser.parse(result.items);
  res.header("Content-Type", "text/csv");
  res.attachment("leads.csv");
  res.send(csv);
});

export { getLeads, addLead, editLead, removeLead, exportLeads };
