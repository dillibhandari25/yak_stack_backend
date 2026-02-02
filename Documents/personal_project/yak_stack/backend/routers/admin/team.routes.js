import { Router } from "express";
import {
  addTeamMember,
  editTeamMember,
  getTeam,
  removeTeamMember,
} from "../../controllers/team.controller.js";
import { verifyJWT } from "../../middleware/auth.middleware.js";
import { authorize } from "../../middleware/rbac.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { teamSchema } from "../../validators/team.validators.js";
import { PERMISSION } from "../../constants.js";

const router = Router();

router.use(verifyJWT, authorize([PERMISSION.MANAGE_TEAM]));

router.get("/", getTeam);
router.post("/", validate(teamSchema), addTeamMember);
router.patch("/:id", validate(teamSchema), editTeamMember);
router.delete("/:id", removeTeamMember);

export default router;
