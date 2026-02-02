import mongoose, { Schema } from "mongoose";

const settingsSchema = new Schema(
  {
    supportEmail: String,
    slaHours: String,
    smtpHost: String,
    smtpUser: String,
    maintenanceMode: { type: Boolean, default: false },
    featureFlags: {
      betaFeatures: { type: Boolean, default: false },
      autoBackups: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

export const Settings = mongoose.model("Settings", settingsSchema);
