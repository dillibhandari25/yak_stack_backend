import mongoose, { Schema } from "mongoose";

const activityLogSchema = new Schema(
  {
    admin: {
      type: Schema.Types.ObjectId,
      ref: "AdminUser",
    },
    action: {
      type: String,
      required: true,
    },
    target: String,
    metadata: Schema.Types.Mixed,
  },
  { timestamps: true }
);

export const ActivityLog = mongoose.model("ActivityLog", activityLogSchema);
