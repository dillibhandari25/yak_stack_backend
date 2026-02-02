import { ApiError } from "../utils/apiError.js";

const validate = (schema) => (req, _res, next) => {
  try {
    schema.parse({
      body: req.body,
      params: req.params,
      query: req.query,
    });
    next();
  } catch (error) {
    const issues = error?.errors?.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));
    next(new ApiError(400, "Validation failed", issues));
  }
};

export { validate };
