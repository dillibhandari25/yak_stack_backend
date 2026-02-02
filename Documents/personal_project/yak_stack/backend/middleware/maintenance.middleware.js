import { Settings } from "../models/settings.model.js";
import { ApiError } from "../utils/apiError.js";

const maintenanceGuard = async (req, _res, next) => {
  const settings = await Settings.findOne();
  if (settings?.maintenanceMode) {
    return next(new ApiError(503, "System is under maintenance"));
  }
  next();
};

export { maintenanceGuard };
