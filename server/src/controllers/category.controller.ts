import { Response } from "express";
import { AuthRequest } from "../types";

import Category from "../models/category";
import MenuItem from "../models/menu";

export const getAllCategories = async (req: AuthRequest, res: Response) => {
  try {
    const categories = await Category.find({
      restaurantId: req.user?.restaurantId,
    }).sort({ createdAt: -1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Error fetching categories", error });
  }
};
export const createCategory = async (req: AuthRequest, res: Response) => {
  try {
    const { name, description } = req.body;
    const category = new Category({
      name,
      description,
      restaurantId: req.user?.restaurantId,
    });
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: "Error creating category", error });
  }
};
export const updateCategory = async (req: AuthRequest, res: Response) => {
  try {
    const { name, description, isActive } = req.body;
    const category = await Category.findOneAndUpdate(
      { _id: req.params.id, restaurantId: req.user?.restaurantId },
      { name, description, isActive },
      { new: true }
    );
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: "Error updating category", error });
  }
};
export const deleteCategory = async (req: AuthRequest, res: Response) => {
  try {
    // Check if category has menu items
    const menuItems = await MenuItem.find({ categoryId: req.params.id });
    if (menuItems.length > 0) {
      return res.status(400).json({
        message:
          "Cannot delete category with existing menu items. Please remove all items first.",
      });
    }
    const category = await Category.findOneAndDelete({
      _id: req.params.id,
      restaurantId: req.user?.restaurantId,
    });
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting category", error });
  }
};
