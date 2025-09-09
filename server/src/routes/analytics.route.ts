import { Router } from "express";
import { authenticateToken } from "../middlewares/auth";
import { getAnalyticsDashboardData, getDetailedAnalytics } from "../controllers/analytics.controller";

const router = Router();

// Get analytics dashboard data
router.get("/dashboard", authenticateToken, getAnalyticsDashboardData);
// Get detailed analytics
router.get("/detailed", authenticateToken, getDetailedAnalytics);

export default router;
