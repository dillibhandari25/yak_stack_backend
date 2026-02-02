import mongoose, { Schema } from "mongoose";

const jobPostSchema = new Schema(
  {
    title: { type: String, required: true },
    location: String,
    type: String,
    description: String,
    responsibilities: [String],
    requirements: [String],
    status: { type: String, enum: ["open", "closed"], default: "open" },
    department: String,
  },
  { timestamps: true }
);

export const JobPost = mongoose.model("JobPost", jobPostSchema);
