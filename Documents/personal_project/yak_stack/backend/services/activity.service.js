import { ActivityLog } from "../models/activityLog.model.js";

const logActivity = async ({ adminId, action, target, metadata }) =>
  ActivityLog.create({
    admin: adminId,
    action,
    target,
    metadata,
  });

export { logActivity };
