import mongoose, { Schema } from "mongoose";

const refreshTokenSchema = new Schema(
  {
    admin: {
      type: Schema.Types.ObjectId,
      ref: "AdminUser",
      required: true,
    },
    token: {
      type: String,
      required: true,
      unique: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    revokedAt: Date,
  },
  { timestamps: true }
);

refreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const RefreshToken = mongoose.model("RefreshToken", refreshTokenSchema);
