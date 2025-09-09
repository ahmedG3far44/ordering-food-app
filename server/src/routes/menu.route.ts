import { Router } from "express";
import { authenticateToken } from "../middlewares/auth";

import {
  createMenuItem,
  deleteMenuItem,
  getAllMenuItems,
  getItemsByCategoryId,
  updateMenuItem,
} from "../controllers/menu.controller";

const router = Router();

// Get all menu items for restaurant
router.get("/", authenticateToken, getAllMenuItems);
// Get category items by category id
router.get("/:id", authenticateToken, getItemsByCategoryId);
// Create menu item
router.post("/", authenticateToken, createMenuItem);
// Update menu item
router.put("/:id", authenticateToken, updateMenuItem);
// Delete menu item
router.delete("/:id", authenticateToken, deleteMenuItem);

export default router;
