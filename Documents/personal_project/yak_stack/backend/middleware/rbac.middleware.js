import { ApiError } from "../utils/apiError.js";
import { ROLE_PERMISSIONS } from "../constants.js";

const authorize = (requiredPermissions = []) => (req, _res, next) => {
  const user = req.user;
  if (!user) {
    return next(new ApiError(401, "Unauthorized request"));
  }

  if (user.role === "Super Admin") {
    return next();
  }

  const allowed = ROLE_PERMISSIONS[user.role] || [];
  const hasAccess = requiredPermissions.every((permission) =>
    allowed.includes(permission)
  );

  if (!hasAccess) {
    return next(new ApiError(403, "Access denied"));
  }

  next();
};

export { authorize };
