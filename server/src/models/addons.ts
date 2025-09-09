import { Schema, model } from "mongoose";
import { IAddOn } from "../types";

const addOnSchema = new Schema<IAddOn>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const AddOn = model<IAddOn>("AddOn", addOnSchema);
export default AddOn;
