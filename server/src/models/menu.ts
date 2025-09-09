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
    image: {
      type: String,
      trim: true,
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
