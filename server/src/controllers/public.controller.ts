import { Request, Response } from "express";

import User from "../models/user";
import Category from "../models/category";
import MenuItem from "../models/menu";
import AddOn from "../models/addons";
import Order from "../models/order";

export const getRestaurantFullMenuById = async (
  req: Request,
  res: Response
) => {
  try {
    const { restaurantId } = req.params;
    // Get restaurant info
    const restaurant = await User.findById(restaurantId).select("-password");
    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }
    // Get categories with their menu items
    const categories = await Category.find({
      restaurantId,
      isActive: true,
    }).sort({ createdAt: 1 });

    const categoriesWithItems = await Promise.all(
      categories.map(async (category) => {
        const items = await MenuItem.find({
          categoryId: category._id,
          isAvailable: true,
        }).populate("availableAddOns");

        return {
          ...category.toObject(),
          items,
        };
      })
    );
    // Get all add-ons for this restaurant
    const addOns = await AddOn.find({
      restaurantId,
      isActive: true,
    }).sort({ category: 1, name: 1 });
    res.json({
      restaurant: {
        id: restaurant._id,
        name: restaurant.restaurantName,
        owner: restaurant.ownerName,
        phone: restaurant.phone,
        address: restaurant.address,
      },
      categories: categoriesWithItems,
      addOns,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching menu", error });
  }
};
export const createUserOrder = async (req: Request, res: Response) => {
  try {
    const { restaurantId, customerPhone, customerName, items, notes } =
      req.body;
    // Verify restaurant exists
    const restaurant = await User.findById(restaurantId);
    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }
    // Calculate totals
    let subtotal = 0;
    const orderItems = await Promise.all(
      items.map(async (item: any) => {
        const menuItem = await MenuItem.findById(item.menuItemId);
        if (!menuItem) {
          throw new Error(`Menu item ${item.menuItemId} not found`);
        }

        let itemTotal = menuItem.price * item.quantity;

        // Add add-on prices
        const addOnDetails = await Promise.all(
          item.addOns?.map(async (addOnId: string) => {
            const addOn = await AddOn.findById(addOnId);
            if (!addOn) {
              throw new Error(`Add-on ${addOnId} not found`);
            }
            itemTotal += addOn.price * item.quantity;
            return {
              addOnId,
              addOnName: addOn.name,
              price: addOn.price,
            };
          }) || []
        );

        subtotal += itemTotal;

        return {
          menuItemId: item.menuItemId,
          menuItemName: menuItem.name,
          quantity: item.quantity,
          basePrice: menuItem.price,
          addOns: addOnDetails,
          totalPrice: itemTotal,
        };
      })
    );

    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;

    const order = new Order({
      restaurantId,
      customerPhone,
      customerName,
      items: orderItems,
      subtotal,
      tax,
      total,
      notes,
    });

    await order.save();

    res.status(201).json({
      message: "Order created successfully",
      order: {
        id: order._id,
        restaurantName: restaurant.restaurantName,
        customerPhone: order.customerPhone,
        customerName: order.customerName,
        items: order.items,
        subtotal: order.subtotal,
        tax: order.tax,
        total: order.total,
        notes: order.notes,
        createdAt: order.createdAt,
      },
    });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({
      message: "Error creating order",
      error: (error as Error).message,
    });
  }
};
export const getUserOrderById = async (req: Request, res: Response) => {
  try {
    const order = await Order.findById(req.params.orderId).populate(
      "restaurantId",
      "restaurantName phone address"
    );
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Error fetching order", error });
  }
};

export const getMenuQrById = async (req: Request, res: Response) => {
  try {
    const params = req.params;
    const restaurantId = params.id;
    res.status(200).json({ data: restaurantId, message: "qr code" });
  } catch (error) {
    res.status(500).json({ message: "Error fetching order", error });
  }
};
