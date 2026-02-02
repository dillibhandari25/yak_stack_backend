import { Router } from "express";
import { addBlog, editBlog, getBlogs, removeBlog } from "../../controllers/blogs.controller.js";
import { verifyJWT } from "../../middleware/auth.middleware.js";
import { authorize } from "../../middleware/rbac.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { blogSchema } from "../../validators/blogs.validators.js";
import { PERMISSION } from "../../constants.js";

const router = Router();

router.use(verifyJWT, authorize([PERMISSION.MANAGE_BLOGS]));

router.get("/", getBlogs);
router.post("/", validate(blogSchema), addBlog);
router.patch("/:id", validate(blogSchema), editBlog);
router.delete("/:id", removeBlog);

export default router;
