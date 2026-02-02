import mongoose, { Schema } from "mongoose";

const newsletterSchema = new Schema(
  {
    email: { type: String, required: true, unique: true },
    status: { type: String, enum: ["subscribed", "unsubscribed"], default: "subscribed" },
  },
  { timestamps: true }
);

export const Newsletter = mongoose.model("Newsletter", newsletterSchema);
