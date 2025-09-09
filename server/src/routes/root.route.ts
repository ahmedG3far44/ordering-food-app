import { Router } from "express";

import authRoutes from "./auth.route";
import categoryRoutes from "./category.route";
import addonRoutes from "./addons.route";
import menuRoutes from "./menu.route";
import orderRoutes from "./order.route";
import analyticsRoutes from "./analytics.route";
import publicRoutes from "./public.route";

const router = Router();

router.use("/auth", authRoutes);
router.use("/categories", categoryRoutes);
router.use("/addons", addonRoutes);
router.use("/menu", menuRoutes);
router.use("/orders", orderRoutes);
router.use("/analytics", analyticsRoutes);
router.use("/public", publicRoutes);

export default router;
