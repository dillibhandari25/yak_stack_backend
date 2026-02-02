import { Router } from "express";
import { addMedia, editMedia, getMedia, removeMedia } from "../../controllers/media.controller.js";
import { verifyJWT } from "../../middleware/auth.middleware.js";
import { authorize } from "../../middleware/rbac.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { mediaSchema } from "../../validators/media.validators.js";
import { upload } from "../../middleware/multer.middleware.js";
import { PERMISSION } from "../../constants.js";

const router = Router();

router.use(verifyJWT, authorize([PERMISSION.MANAGE_MEDIA]));

router.get("/", getMedia);
router.post("/", upload.single("file"), validate(mediaSchema), addMedia);
router.patch("/:id", validate(mediaSchema), editMedia);
router.delete("/:id", removeMedia);

export default router;
