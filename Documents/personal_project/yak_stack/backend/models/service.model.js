import mongoose, { Schema } from "mongoose";

const serviceSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, unique: true },
    summary: String,
    content: String,
    category: { type: Schema.Types.ObjectId, ref: "ServiceCategory" },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    featured: { type: Boolean, default: false },
    coverImageUrl: String,
    seo: {
      title: String,
      description: String,
      keywords: [String],
    },
  },
  { timestamps: true }
);

serviceSchema.index({ title: "text", summary: "text" });

export const Service = mongoose.model("Service", serviceSchema);
