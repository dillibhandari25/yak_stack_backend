import { Router } from "express";
import {
  publicCompanyProfile,
  publicServices,
  publicProjects,
  publicBlogs,
  publicBlogView,
  publicTeam,
  publicJobs,
  submitContact,
  subscribeNewsletter,
  submitJobApplication,
} from "../controllers/public.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { maintenanceGuard } from "../middleware/maintenance.middleware.js";
import {
  contactSchema,
  newsletterSchema,
  publicApplicationSchema,
} from "../validators/public.validators.js";

const router = Router();

router.use(maintenanceGuard);

router.get("/company", publicCompanyProfile);
router.get("/services", publicServices);
router.get("/projects", publicProjects);
router.get("/blogs", publicBlogs);
router.post("/blogs/:id/view", publicBlogView);
router.get("/team", publicTeam);
router.get("/jobs", publicJobs);

router.post("/contact", validate(contactSchema), submitContact);
router.post("/newsletter", validate(newsletterSchema), subscribeNewsletter);
router.post("/applications", validate(publicApplicationSchema), submitJobApplication);

export default router;
