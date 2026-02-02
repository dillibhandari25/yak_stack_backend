import mongoose, { Schema } from "mongoose";

const jobApplicationSchema = new Schema(
  {
    job: { type: Schema.Types.ObjectId, ref: "JobPost", required: true },
    name: String,
    email: String,
    phone: String,
    resumeUrl: String,
    status: {
      type: String,
      enum: ["new", "review", "interview", "offer", "rejected"],
      default: "new",
    },
    notes: String,
  },
  { timestamps: true }
);

export const JobApplication = mongoose.model(
  "JobApplication",
  jobApplicationSchema
);
