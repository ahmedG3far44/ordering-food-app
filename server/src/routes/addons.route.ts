import { Router } from "express";
import { authenticateToken } from "../middlewares/auth";

import {
  createAddOn,
  deleteAddOnById,
  getAllAddons,
  updateAddOnById,
} from "../controllers/addons.controller";

const router = Router();

// Get all add-ons for restaurant
router.get("/", authenticateToken, getAllAddons);
// Create add-on
router.post("/", authenticateToken, createAddOn);
// Update add-on
router.put("/:id", authenticateToken, updateAddOnById);
// Delete add-on
router.delete("/:id", authenticateToken, deleteAddOnById);

export default router;
