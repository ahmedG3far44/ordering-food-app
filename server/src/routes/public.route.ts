import { Router } from "express";

import {
  createUserOrder,
  getMenuQrById,
  getRestaurantFullMenuById,
  getUserOrderById,
} from "../controllers/public.controller";

const router = Router();

// Create order (customer)
router.post("/order", createUserOrder);
// Get order by ID (for customer confirmation)
router.get("/order/:orderId", getUserOrderById);
// Get restaurant info and full menu by restaurant ID
router.get("/menu/:restaurantId", getRestaurantFullMenuById);
// Get menu qr Code by restaurant Id
router.get("/qr/:restaurantId", getMenuQrById);

export default router;
