import { Router } from "express";
import authRoutes from "./auth.routes.js";
import adminUsersRoutes from "./adminUsers.routes.js";
import companyRoutes from "./company.routes.js";
import servicesRoutes from "./services.routes.js";
import projectsRoutes from "./projects.routes.js";
import blogsRoutes from "./blogs.routes.js";
import leadsRoutes from "./leads.routes.js";
import teamRoutes from "./team.routes.js";
import careersRoutes from "./careers.routes.js";
import mediaRoutes from "./media.routes.js";
import settingsRoutes from "./settings.routes.js";
import analyticsRoutes from "./analytics.routes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/admins", adminUsersRoutes);
router.use("/company", companyRoutes);
router.use("/services", servicesRoutes);
router.use("/projects", projectsRoutes);
router.use("/blogs", blogsRoutes);
router.use("/leads", leadsRoutes);
router.use("/team", teamRoutes);
router.use("/careers", careersRoutes);
router.use("/media", mediaRoutes);
router.use("/settings", settingsRoutes);
router.use("/analytics", analyticsRoutes);

export default router;
