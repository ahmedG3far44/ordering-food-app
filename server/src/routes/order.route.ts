import { Router } from "express";
import { authenticateToken } from "../middlewares/auth";

import {
  deleteOrderById,
  getAllOrders,
  getOrderById,
} from "../controllers/order.controller";

const router = Router();

// Get all orders for restaurant
router.get("/", authenticateToken, getAllOrders);
// Get single order
router.get("/:id", authenticateToken, getOrderById);
// Delete order
router.delete("/:id", authenticateToken, deleteOrderById);

export default router;
