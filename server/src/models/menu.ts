import { Schema, model } from "mongoose";
import { IMenuItem } from "../types";

const menuItemSchema = new Schema<IMenuItem>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      required: true,
      trim: true,
      default:
        "https://lh3.googleusercontent.com/gg-dl/AJfQ9KT0HvdYcxQAfzaw4oMi5Mm7cx6d6hBXNsUDIQNsJMaccfkkMj5lGfHMYXi5FfItPJdBGx5A8Eh7Gt5yxtixMACZ01ytN7hOHf-Pa4Kgjr3qAVNhKVh9JAGh2dKJwHiG0buxLgUEdIpV0_x1xS5y4Pd22xxhN1uY1WJDMeEZYEmHj9-ubA=s1024",
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    availableAddOns: [
      {
        type: Schema.Types.ObjectId,
        ref: "AddOn",
      },
    ],
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const MenuItem = model<IMenuItem>("MenuItem", menuItemSchema);
export default MenuItem;
