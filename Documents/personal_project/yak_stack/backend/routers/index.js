import { Router } from "express";
import adminRoutes from "./admin/index.js";
import publicRoutes from "./public.routes.js";

const router = Router();

router.use("/admin", adminRoutes);
router.use("/public", publicRoutes);

export default router;
