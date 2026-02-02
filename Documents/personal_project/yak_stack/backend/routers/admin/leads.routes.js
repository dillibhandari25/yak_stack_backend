import { Router } from "express";
import {
  addLead,
  editLead,
  exportLeads,
  getLeads,
  removeLead,
} from "../../controllers/leads.controller.js";
import { verifyJWT } from "../../middleware/auth.middleware.js";
import { authorize } from "../../middleware/rbac.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { leadSchema } from "../../validators/leads.validators.js";
import { PERMISSION } from "../../constants.js";

const router = Router();

router.use(verifyJWT, authorize([PERMISSION.MANAGE_LEADS]));

router.get("/", getLeads);
router.get("/export", exportLeads);
router.post("/", validate(leadSchema), addLead);
router.patch("/:id", validate(leadSchema), editLead);
router.delete("/:id", removeLead);

export default router;
