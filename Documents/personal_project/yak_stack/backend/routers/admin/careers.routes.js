import { Router } from "express";
import {
  addJob,
  editJob,
  getJobs,
  removeJob,
  getApplications,
  addApplication,
  editApplication,
  removeApplication,
} from "../../controllers/careers.controller.js";
import { verifyJWT } from "../../middleware/auth.middleware.js";
import { authorize } from "../../middleware/rbac.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { applicationSchema, jobSchema } from "../../validators/careers.validators.js";
import { PERMISSION } from "../../constants.js";

const router = Router();

router.use(verifyJWT, authorize([PERMISSION.MANAGE_CAREERS]));

router.get("/", getJobs);
router.post("/", validate(jobSchema), addJob);
router.patch("/:id", validate(jobSchema), editJob);
router.delete("/:id", removeJob);

router.get("/applications/list", getApplications);
router.post("/applications", validate(applicationSchema), addApplication);
router.patch("/applications/:id", validate(applicationSchema), editApplication);
router.delete("/applications/:id", removeApplication);

export default router;
