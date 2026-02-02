import { Router } from "express";
import {
  dashboardStats,
  monthlyInquiries,
  popularContent,
  recentActivity,
} from "../../controllers/analytics.controller.js";
import { verifyJWT } from "../../middleware/auth.middleware.js";
import { authorize } from "../../middleware/rbac.middleware.js";
import { PERMISSION } from "../../constants.js";

const router = Router();

router.use(verifyJWT, authorize([PERMISSION.VIEW_ANALYTICS]));

router.get("/stats", dashboardStats);
router.get("/inquiries", monthlyInquiries);
router.get("/popular", popularContent);
router.get("/activity", recentActivity);

export default router;
