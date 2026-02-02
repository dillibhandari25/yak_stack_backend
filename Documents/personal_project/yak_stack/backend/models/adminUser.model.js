import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";

const adminUserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive", "suspended"],
      default: "active",
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    lastLoginAt: Date,
    passwordChangedAt: Date,
  },
  { timestamps: true }
);

adminUserSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
  this.passwordChangedAt = new Date();
});

adminUserSchema.methods.isPasswordCorrect = async function (password) {
  return bcrypt.compare(password, this.password);
};

export const AdminUser = mongoose.model("AdminUser", adminUserSchema);
