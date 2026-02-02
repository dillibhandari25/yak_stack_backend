import { ApiError } from "../utils/apiError.js";
import { logger } from "../utils/logger.js";

const errorMiddleware = (err, req, res, next) => {
  const statusCode = err instanceof ApiError ? err.statusCode : 500;
  const message =
    err instanceof ApiError ? err.message : "Internal server error";

  logger.error(message, {
    meta: {
      path: req.originalUrl,
      method: req.method,
      statusCode,
      stack: err.stack,
    },
  });
  if (process.env.NODE_ENV !== "production") {
    // Ensure stack is visible even if logger formatting is filtered.
    console.error(err.stack);
  }

  res.status(statusCode).json({
    success: false,
    message,
    errors: err?.errors || [],
    debug:
      process.env.NODE_ENV !== "production"
        ? {
            name: err?.name,
            stack: err?.stack,
          }
        : undefined,
  });
};

export { errorMiddleware };
