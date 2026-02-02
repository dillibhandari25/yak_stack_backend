import mongoose, { Schema } from "mongoose";

const serviceCategorySchema = new Schema(
  {
    name: { type: String, required: true },
    description: String,
    slug: { type: String, unique: true },
  },
  { timestamps: true }
);

export const ServiceCategory = mongoose.model(
  "ServiceCategory",
  serviceCategorySchema
);
