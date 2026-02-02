import mongoose, { Schema } from "mongoose";

const projectSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, unique: true },
    summary: String,
    description: String,
    category: String,
    technologies: [String],
    clientName: String,
    testimonial: String,
    isVisible: { type: Boolean, default: true },
    mediaGallery: [String],
  },
  { timestamps: true }
);

projectSchema.index({ name: "text", summary: "text" });

export const Project = mongoose.model("Project", projectSchema);
