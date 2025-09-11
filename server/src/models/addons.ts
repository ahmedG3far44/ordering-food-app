import { Schema, model } from "mongoose";
import { IAddOn } from "../types";

const addOnSchema = new Schema<IAddOn>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
      trim: true,
      default:
        "https://lh3.googleusercontent.com/gg-dl/AJfQ9KTQQG5Zt6UY_fXPKaHvU8BE8fVOJK-_nNv46j85ptD7Acg4axqYm-jZOfVZdmdsDTrT2yMuZYtE3hsIRWW8y-H_KqgOVhUV_Lu6Tw_z9Whxsv_v-KWbFC_BQHJKtJZmNB3zqtyEMlTRs8dNU9nTIWn3Hon0D_1DBedKxGhjmgfnUY6r=s1024",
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
