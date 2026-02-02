import { Router } from "express";
import { getProfile, updateProfile } from "../../controllers/company.controller.js";
import { verifyJWT } from "../../middleware/auth.middleware.js";
import { authorize } from "../../middleware/rbac.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { companyProfileSchema } from "../../validators/company.validators.js";
import { PERMISSION } from "../../constants.js";

const router = Router();

router.use(verifyJWT, authorize([PERMISSION.MANAGE_COMPANY]));

router.get("/", getProfile);
router.put("/", validate(companyProfileSchema), updateProfile);

export default router;
