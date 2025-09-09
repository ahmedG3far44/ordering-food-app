import { Types } from "mongoose";
import type { Request as ExpressRequest } from "express";

export interface IUser {
    _id?: string;
    email: string;
    password: string;
    restaurantName: string;
    ownerName: string;
    phone: string;
    address: string;
    createdAt?: Date;
    updatedAt?: Date;
  }
  
  export interface ICategory {
    _id?: string;
    name: string;
    description?: string;
    restaurantId: Types.ObjectId;
    isActive: boolean;
    createdAt?: Date;
    updatedAt?: Date;
  }
  
  export interface IAddOn {
    _id?: string;
    name: string;
    price: number;
    restaurantId: Types.ObjectId;
    category: string; // e.g., 'size', 'sauce', 'toppings'
    isActive: boolean;
    createdAt?: Date;
    updatedAt?: Date;
  }
  
  export interface IMenuItem {
    _id?: string;
    name: string;
    description: string;
    price: number;
    categoryId: Types.ObjectId;
    restaurantId: Types.ObjectId;
    image?: string;
    availableAddOns: Types.ObjectId[]; // Array of AddOn IDs
    isAvailable: boolean;
    createdAt?: Date;
    updatedAt?: Date;
  }
  
  export interface IOrderItem {
    menuItemId: Types.ObjectId;
    menuItemName: string;
    quantity: number;
    basePrice: number;
    addOns: {
      addOnId: Types.ObjectId;
      addOnName: string;
      price: number;
    }[];
    totalPrice: number;
  }
  
  export interface IOrder {
    _id?: string;
    restaurantId: Types.ObjectId;
    customerPhone: string;
    customerName?: string;
    items: IOrderItem[];
    subtotal: number;
    tax?: number;
    total: number;
    notes?: string;
    createdAt?: Date;
    updatedAt?: Date;
  }
  
  export interface AuthRequest extends ExpressRequest {
    user?: {
      userId: string;
      restaurantId: string;
    };
  }