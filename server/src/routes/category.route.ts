import { Router } from "express";
import { authenticateToken } from "../middlewares/auth";

import {
  createCategory,
  deleteCategory,
  getAllCategories,
  updateCategory,
} from "../controllers/category.controller";

const router = Router();

// Get all categories for restaurant
router.get("/", authenticateToken, getAllCategories);
// Create category
router.post("/", authenticateToken, createCategory);
// Update category
router.put("/:id", authenticateToken, updateCategory);
// Delete category
router.delete("/:id", authenticateToken, deleteCategory);

export default router;
