import { Router } from "express";
import { getAnalytics } from "../controllers/analytics.controller.js";
import { protect, allowRoles } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", protect, allowRoles("admin", "superadmin"), getAnalytics);

export default router;
