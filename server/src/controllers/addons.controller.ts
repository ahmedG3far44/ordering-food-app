import { Response } from "express";
import { AuthRequest } from "../types";

import AddOn from "../models/addons";

export const getAllAddons = async (req: AuthRequest, res: Response) => {
  try {
    const addOns = await AddOn.find({
      restaurantId: req.user?.restaurantId,
    }).sort({ category: 1, name: 1 });

    res.json(addOns);
  } catch (error) {
    res.status(500).json({ message: "Error fetching add-ons", error });
  }
};
export const createAddOn = async (req: AuthRequest, res: Response) => {
  try {
    const { name, price, category } = req.body;

    const addOn = new AddOn({
      name,
      price,
      category,
      restaurantId: req.user?.restaurantId,
    });

    await addOn.save();
    res.status(201).json(addOn);
  } catch (error) {
    res.status(500).json({ message: "Error creating add-on", error });
  }
};
export const updateAddOnById = async (req: AuthRequest, res: Response) => {
  try {
    const { name, price, category, isActive } = req.body;

    const addOn = await AddOn.findOneAndUpdate(
      { _id: req.params.id, restaurantId: req.user?.restaurantId },
      { name, price, category, isActive },
      { new: true }
    );

    if (!addOn) {
      return res.status(404).json({ message: "Add-on not found" });
    }

    res.json(addOn);
  } catch (error) {
    res.status(500).json({ message: "Error updating add-on", error });
  }
};
export const deleteAddOnById = async (req: AuthRequest, res: Response) => {
  try {
    const addOn = await AddOn.findOneAndDelete({
      _id: req.params.id,
      restaurantId: req.user?.restaurantId,
    });

    if (!addOn) {
      return res.status(404).json({ message: "Add-on not found" });
    }

    res.json({ message: "Add-on deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting add-on", error });
  }
};
