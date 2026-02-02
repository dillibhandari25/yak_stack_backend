import mongoose, { Schema } from "mongoose";

const leadSchema = new Schema(
  {
    name: String,
    email: String,
    company: String,
    phone: String,
    message: String,
    serviceInterest: String,
    status: {
      type: String,
      enum: ["new", "contacted", "converted"],
      default: "new",
    },
    notes: String,
    source: { type: String, default: "contact_form" },
  },
  { timestamps: true }
);

leadSchema.index({ name: "text", company: "text", email: "text" });

export const Lead = mongoose.model("Lead", leadSchema);
