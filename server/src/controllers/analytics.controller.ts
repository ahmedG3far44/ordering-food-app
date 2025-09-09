import { Response } from "express";
import { AuthRequest } from "../types";

import Order from "../models/order";

export const getAnalyticsDashboardData = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const restaurantId = req.user?.restaurantId;

    // Date ranges
    const today = new Date();
    const startOfToday = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );
    const startOfWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    // Total orders and revenue
    const totalOrders = await Order.countDocuments({ restaurantId });
    const totalRevenue = await Order.aggregate([
      { $match: { restaurantId: restaurantId } },
      { $group: { _id: null, total: { $sum: "$total" } } },
    ]);

    // Today's stats
    const todayOrders = await Order.countDocuments({
      restaurantId,
      createdAt: { $gte: startOfToday },
    });
    const todayRevenue = await Order.aggregate([
      { $match: { restaurantId, createdAt: { $gte: startOfToday } } },
      { $group: { _id: null, total: { $sum: "$total" } } },
    ]);

    // Weekly stats
    const weeklyOrders = await Order.countDocuments({
      restaurantId,
      createdAt: { $gte: startOfWeek },
    });
    const weeklyRevenue = await Order.aggregate([
      { $match: { restaurantId, createdAt: { $gte: startOfWeek } } },
      { $group: { _id: null, total: { $sum: "$total" } } },
    ]);

    // Monthly stats
    const monthlyOrders = await Order.countDocuments({
      restaurantId,
      createdAt: { $gte: startOfMonth },
    });
    const monthlyRevenue = await Order.aggregate([
      { $match: { restaurantId, createdAt: { $gte: startOfMonth } } },
      { $group: { _id: null, total: { $sum: "$total" } } },
    ]);

    // Most popular items
    const popularItems = await Order.aggregate([
      { $match: { restaurantId } },
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.menuItemId",
          name: { $first: "$items.menuItemName" },
          totalQuantity: { $sum: "$items.quantity" },
          totalRevenue: { $sum: "$items.totalPrice" },
        },
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 10 },
    ]);

    // Revenue by day (last 7 days)
    const dailyRevenue = await Order.aggregate([
      { $match: { restaurantId, createdAt: { $gte: startOfWeek } } },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
            day: { $dayOfMonth: "$createdAt" },
          },
          revenue: { $sum: "$total" },
          orders: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1, "_id.day": 1 } },
    ]);

    res.json({
      overview: {
        totalOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        todayOrders,
        todayRevenue: todayRevenue[0]?.total || 0,
        weeklyOrders,
        weeklyRevenue: weeklyRevenue[0]?.total || 0,
        monthlyOrders,
        monthlyRevenue: monthlyRevenue[0]?.total || 0,
      },
      popularItems,
      dailyRevenue,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching analytics", error });
  }
};

export const getDetailedAnalytics = async (req: AuthRequest, res: Response) => {
    try {
      const { startDate, endDate } = req.query;
      const restaurantId = req.user?.restaurantId;
      let dateFilter = {};
      if (startDate && endDate) {
        dateFilter = {
          createdAt: {
            $gte: new Date(startDate as string),
            $lte: new Date(endDate as string),
          },
        };
      }
      // Category performance
      const categoryPerformance = await Order.aggregate([
        { $match: { restaurantId, ...dateFilter } },
        { $unwind: "$items" },
        {
          $lookup: {
            from: "menuitems",
            localField: "items.menuItemId",
            foreignField: "_id",
            as: "menuItem",
          },
        },
        { $unwind: "$menuItem" },
        {
          $lookup: {
            from: "categories",
            localField: "menuItem.categoryId",
            foreignField: "_id",
            as: "category",
          },
        },
        { $unwind: "$category" },
        {
          $group: {
            _id: "$category._id",
            categoryName: { $first: "$category.name" },
            totalQuantity: { $sum: "$items.quantity" },
            totalRevenue: { $sum: "$items.totalPrice" },
            avgOrderValue: { $avg: "$items.totalPrice" },
          },
        },
        { $sort: { totalRevenue: -1 } },
      ]);
      // Hourly order distribution
      const hourlyDistribution = await Order.aggregate([
        { $match: { restaurantId, ...dateFilter } },
        {
          $group: {
            _id: { $hour: "$createdAt" },
            orders: { $sum: 1 },
            revenue: { $sum: "$total" },
          },
        },
        { $sort: { _id: 1 } },
      ]);
      // Average order value
      const avgOrderValue = await Order.aggregate([
        { $match: { restaurantId, ...dateFilter } },
        { $group: { _id: null, avgValue: { $avg: "$total" } } },
      ]);
      res.json({
        categoryPerformance,
        hourlyDistribution,
        avgOrderValue: avgOrderValue[0]?.avgValue || 0,
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error fetching detailed analytics", error });
    }
  }