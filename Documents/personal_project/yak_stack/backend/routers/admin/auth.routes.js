import { Router } from "express";
import {
  forgotPassword,
  login,
  logout,
  me,
  refresh,
  resetPasswordHandler,
} from "../../controllers/auth.controller.js";
import { validate } from "../../middleware/validate.middleware.js";
import {
  forgotPasswordSchema,
  loginSchema,
  refreshSchema,
  resetPasswordSchema,
} from "../../validators/auth.validators.js";
import { verifyJWT } from "../../middleware/auth.middleware.js";
import { authLimiter } from "../../middleware/rateLimit.middleware.js";

const router = Router();

router.post("/login", authLimiter, validate(loginSchema), login);
router.post("/refresh", authLimiter, validate(refreshSchema), refresh);
router.post(
  "/forgot-password",
  authLimiter,
  validate(forgotPasswordSchema),
  forgotPassword
);
router.post(
  "/reset-password",
  authLimiter,
  validate(resetPasswordSchema),
  resetPasswordHandler
);
router.post("/logout", verifyJWT, logout);
router.get("/me", verifyJWT, me);

export default router;
