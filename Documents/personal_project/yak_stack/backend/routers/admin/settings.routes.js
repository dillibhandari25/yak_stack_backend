import { Router } from "express";
import { getSystemSettings, updateSystemSettings } from "../../controllers/settings.controller.js";
import { verifyJWT } from "../../middleware/auth.middleware.js";
import { authorize } from "../../middleware/rbac.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { settingsSchema } from "../../validators/settings.validators.js";
import { PERMISSION } from "../../constants.js";

const router = Router();

router.use(verifyJWT, authorize([PERMISSION.MANAGE_SETTINGS]));

router.get("/", getSystemSettings);
router.put("/", validate(settingsSchema), updateSystemSettings);

export default router;
