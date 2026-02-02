import mongoose, { Schema } from "mongoose";

const mediaFileSchema = new Schema(
  {
    name: String,
    url: { type: String, required: true },
    type: String,
    size: Number,
    visibility: { type: String, enum: ["public", "private"], default: "public" },
  },
  { timestamps: true }
);

export const MediaFile = mongoose.model("MediaFile", mediaFileSchema);
