import { Response } from "express";
import { AuthRequest } from "../types";

import MenuItem from "../models/menu";
import Category from "../models/category";

export const getAllMenuItems = async (req: AuthRequest, res: Response) => {
  try {
    const menuItems = await MenuItem.find({
      restaurantId: req.user?.restaurantId,
    })
      .populate("categoryId", "name")
      .populate("availableAddOns")
      .sort({ createdAt: -1 });

    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ message: "Error fetching menu items", error });
  }
};

export const getItemsByCategoryId = async (req: AuthRequest, res: Response) => {
  try {
    const categoryID = req.params.id;
    const items = await MenuItem.find({
      categoryId: {
        _id: categoryID,
      },
    })
      .populate("categoryId", "name")
      .populate("availableAddOns")
      .sort({ createdAt: -1 });

    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({
      message: "Error creating menu item",
      error: (error as Error).message,
    });
  }
};
export const createMenuItem = async (req: AuthRequest, res: Response) => {
  try {
    const { name, description, price, categoryId, image, availableAddOns } =
      req.body;
    // Verify category belongs to restaurant
    const category = await Category.findOne({
      _id: categoryId,
      restaurantId: req.user?.restaurantId,
    });

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    const menuItem = new MenuItem({
      name,
      description,
      price,
      categoryId,
      restaurantId: req.user?.restaurantId,
      image,
      availableAddOns: availableAddOns || [],
    });
    await menuItem.save();
    await menuItem.populate("categoryId availableAddOns");
    res.status(201).json(menuItem);
  } catch (error) {
    res.status(500).json({ message: "Error creating menu item", error });
  }
};
export const updateMenuItem = async (req: AuthRequest, res: Response) => {
  try {
    const {
      name,
      description,
      price,
      categoryId,
      image,
      availableAddOns,
      isAvailable,
    } = req.body;
    // If categoryId is provided, verify it belongs to restaurant
    if (categoryId) {
      const category = await Category.findOne({
        _id: categoryId,
        restaurantId: req.user?.restaurantId,
      });
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
    }
    const menuItem = await MenuItem.findOneAndUpdate(
      { _id: req.params.id, restaurantId: req.user?.restaurantId },
      {
        name,
        description,
        price,
        categoryId,
        image,
        availableAddOns,
        isAvailable,
      },
      { new: true }
    ).populate("categoryId availableAddOns");
    if (!menuItem) {
      return res.status(404).json({ message: "Menu item not found" });
    }
    res.json(menuItem);
  } catch (error) {
    res.status(500).json({ message: "Error updating menu item", error });
  }
};
export const deleteMenuItem = async (req: AuthRequest, res: Response) => {
  try {
    const menuItem = await MenuItem.findOneAndDelete({
      _id: req.params.id,
      restaurantId: req.user?.restaurantId,
    });
    if (!menuItem) {
      return res.status(404).json({ message: "Menu item not found" });
    }
    res.json({ message: "Menu item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting menu item", error });
  }
};
