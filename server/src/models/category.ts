import { Schema, model } from "mongoose";
import { ICategory } from "../types";

const categorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    image: {
      type: String,
      required: true,
      trim: true,
      default:"https://lh3.googleusercontent.com/gg-dl/AJfQ9KQ6Cas_W4owObhPFraBKFCRun-zQQ1F3CZLKEboFdQEeQZ9ClgtCPhZluViPj7oE500Znb-ySpg3uZXDnDl_zKSa1akg7BN0xV68VRsrLYc87V0UhiQjx_un3KI-d4OVb35nO4V3ZwHsQlmBqOsuQgZ2sBxS7FNhcGQczT67EMSerp97g=s1024",
    },
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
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

const Category = model<ICategory>("Category", categorySchema);
export default Category; 
