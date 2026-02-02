import { Router } from "express";
import {
  addAdmin,
  editAdmin,
  getAdmins,
  removeAdmin,
} from "../../controllers/adminUsers.controller.js";
import { verifyJWT } from "../../middleware/auth.middleware.js";
import { authorize } from "../../middleware/rbac.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import {
  createAdminSchema,
  updateAdminSchema,
} from "../../validators/adminUsers.validators.js";
import { PERMISSION } from "../../constants.js";

const router = Router();

router.use(verifyJWT, authorize([PERMISSION.MANAGE_ADMINS]));

router.get("/", getAdmins);
router.post("/", validate(createAdminSchema), addAdmin);
router.patch("/:id", validate(updateAdminSchema), editAdmin);
router.delete("/:id", removeAdmin);

export default router;
