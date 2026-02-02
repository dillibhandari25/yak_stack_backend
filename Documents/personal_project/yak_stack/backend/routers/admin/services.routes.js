import { Router } from "express";
import {
  addCategory,
  addService,
  editCategory,
  editService,
  getCategories,
  getServices,
  removeCategory,
  removeService,
} from "../../controllers/services.controller.js";
import { verifyJWT } from "../../middleware/auth.middleware.js";
import { authorize } from "../../middleware/rbac.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import {
  categorySchema,
  serviceSchema,
} from "../../validators/services.validators.js";
import { PERMISSION } from "../../constants.js";

const router = Router();

router.use(verifyJWT, authorize([PERMISSION.MANAGE_SERVICES]));

router.get("/", getServices);
router.post("/", validate(serviceSchema), addService);
router.patch("/:id", validate(serviceSchema), editService);
router.delete("/:id", removeService);

router.get("/categories/list", getCategories);
router.post("/categories", validate(categorySchema), addCategory);
router.patch("/categories/:id", validate(categorySchema), editCategory);
router.delete("/categories/:id", removeCategory);

export default router;
