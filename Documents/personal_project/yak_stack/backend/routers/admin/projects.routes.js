import { Router } from "express";
import {
  addProject,
  editProject,
  getProjects,
  removeProject,
} from "../../controllers/projects.controller.js";
import { verifyJWT } from "../../middleware/auth.middleware.js";
import { authorize } from "../../middleware/rbac.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { projectSchema } from "../../validators/projects.validators.js";
import { PERMISSION } from "../../constants.js";

const router = Router();

router.use(verifyJWT, authorize([PERMISSION.MANAGE_PROJECTS]));

router.get("/", getProjects);
router.post("/", validate(projectSchema), addProject);
router.patch("/:id", validate(projectSchema), editProject);
router.delete("/:id", removeProject);

export default router;
