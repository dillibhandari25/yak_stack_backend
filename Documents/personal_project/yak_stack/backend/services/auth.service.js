import crypto from "crypto";
import jwt from "jsonwebtoken";
import { AdminUser } from "../models/adminUser.model.js";
import { RefreshToken } from "../models/refreshToken.model.js";
import { PasswordResetToken } from "../models/passwordResetToken.model.js";
import { ApiError } from "../utils/apiError.js";
import { parseDuration } from "../utils/time.js";

const generateAccessToken = (admin) =>
  jwt.sign(
    { _id: admin._id, email: admin.email, role: admin.role },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "1d" }
  );

const generateRefreshToken = (admin) =>
  jwt.sign({ _id: admin._id }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY || "10d",
  });

const loginAdmin = async ({ email, password }) => {
  const admin = await AdminUser.findOne({ email }).select("+password");
  if (!admin || admin.status !== "active") {
    throw new ApiError(401, "Invalid credentials");
  }

  const match = await admin.isPasswordCorrect(password);
  if (!match) {
    throw new ApiError(401, "Invalid credentials");
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const accessToken = generateAccessToken(admin);
  const refreshToken = generateRefreshToken(admin);
  const expiresAt = new Date(
    Date.now() +
    parseDuration(process.env.REFRESH_TOKEN_EXPIRY, 10 * 24 * 60 * 60 * 1000)
  );

  await RefreshToken.create({
    admin: admin._id,
    token: refreshToken,
    expiresAt,
  });

  return { token_type: admin.role, access_token: accessToken, refresh_token: refreshToken, expired_in: expiresAt };
};

const refreshSession = async (token) => {
  if (!token) {
    throw new ApiError(401, "Refresh token required");
  }

  const stored = await RefreshToken.findOne({ token, revokedAt: { $exists: false } });
  if (!stored) {
    throw new ApiError(401, "Invalid refresh token");
  }

  try {
    const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    const admin = await AdminUser.findById(decoded._id);
    if (!admin || admin.status !== "active") {
      throw new ApiError(401, "Invalid refresh token");
    }
    const accessToken = generateAccessToken(admin);
    return { admin, accessToken };
  } catch (error) {
    throw new ApiError(401, "Invalid refresh token");
  }
};

const revokeRefreshToken = async (token) => {
  if (!token) return;
  await RefreshToken.findOneAndUpdate(
    { token },
    { revokedAt: new Date() }
  );
};

const requestPasswordReset = async ({ email }) => {
  const admin = await AdminUser.findOne({ email });
  if (!admin || admin.status !== "active") {
    return { resetToken: null };
  }

  await PasswordResetToken.deleteMany({ admin: admin._id, usedAt: { $exists: false } });

  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  const expiresAt = new Date(
    Date.now() + parseDuration(process.env.RESET_TOKEN_EXPIRY, 60 * 60 * 1000)
  );

  await PasswordResetToken.create({
    admin: admin._id,
    tokenHash,
    expiresAt,
  });

  return { resetToken: rawToken };
};

const resetPassword = async ({ token, password }) => {
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  const resetRecord = await PasswordResetToken.findOne({
    tokenHash,
    usedAt: { $exists: false },
    expiresAt: { $gt: new Date() },
  });

  if (!resetRecord) {
    throw new ApiError(400, "Invalid or expired reset token");
  }

  const admin = await AdminUser.findById(resetRecord.admin).select("+password");
  if (!admin || admin.status !== "active") {
    throw new ApiError(400, "Invalid reset request");
  }

  admin.password = password;
  await admin.save();

  resetRecord.usedAt = new Date();
  await resetRecord.save();

  await RefreshToken.updateMany(
    { admin: admin._id, revokedAt: { $exists: false } },
    { revokedAt: new Date() }
  );

  return { admin };
};

export {
  loginAdmin,
  refreshSession,
  revokeRefreshToken,
  requestPasswordReset,
  resetPassword,
};
