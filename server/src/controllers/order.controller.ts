import { Response } from "express";
import { AuthRequest } from "../types";

import Order from "../models/order";

export const getAllOrders = async (req: AuthRequest, res: Response) => {
  try {
    const { page = 1, limit = 20, startDate, endDate } = req.query;
    let dateFilter = {};
    if (startDate && endDate) {
      dateFilter = {
        createdAt: {
          $gte: new Date(startDate as string),
          $lte: new Date(endDate as string),
        },
      };
    }
    const orders = await Order.find({
      restaurantId: req.user?.restaurantId,
      ...dateFilter,
    })
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));
    const totalOrders = await Order.countDocuments({
      restaurantId: req.user?.restaurantId,
      ...dateFilter,
    });
    res.json({
      orders,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(totalOrders / Number(limit)),
        totalOrders,
        limit: Number(limit),
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error });
  }
};
export const getOrderById = async (req: AuthRequest, res: Response) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      restaurantId: req.user?.restaurantId,
    });
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Error fetching order", error });
  }
};
export const deleteOrderById = async (req: AuthRequest, res: Response) => {
  try {
    const order = await Order.findOneAndDelete({
      _id: req.params.id,
      restaurantId: req.user?.restaurantId,
    });
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting order", error });
  }
};
