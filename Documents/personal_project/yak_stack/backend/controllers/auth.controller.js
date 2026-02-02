import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import {
  loginAdmin,
  refreshSession,
  revokeRefreshToken,
  requestPasswordReset,
  resetPassword,
} from "../services/auth.service.js";

const login = asyncHandler(async (req, res) => {
  const { token_type, access_token, refresh_token, expired_in } = await loginAdmin(req.body);

  res
    .status(200)
    .cookie("accessToken", access_token, {
      httpOnly: true,
      sameSite: "lax",
    })
    .cookie("refreshToken", refresh_token, {
      httpOnly: true,
      sameSite: "lax",
    })
    .json(
      new ApiResponse({
        data: { token_type, access_token, refresh_token, expired_in },
        message: "Login successful",
      })
    );
});

const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken || req.body.refreshToken;
  const { admin, accessToken } = await refreshSession(token);
  res
    .status(200)
    .cookie("accessToken", accessToken, {
      httpOnly: true,
      sameSite: "lax",
    })
    .json(
      new ApiResponse({
        data: { admin, accessToken },
        message: "Session refreshed",
      })
    );
});

const logout = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken || req.body.refreshToken;
  await revokeRefreshToken(token);
  res
    .clearCookie("accessToken")
    .clearCookie("refreshToken")
    .status(200)
    .json(new ApiResponse({ message: "Logged out" }));
});

const fetchProfile = asyncHandler(async (req, res) => {
  res.status(200).json(
    new ApiResponse({
      data: req.user,
      message: "Profile fetched",
    })
  );
});

const forgotPassword = asyncHandler(async (req, res) => {
  const { resetToken } = await requestPasswordReset(req.body);
  res.status(200).json(
    new ApiResponse({
      data: { resetToken },
      message: "If the account exists, reset instructions were sent",
    })
  );
});

const resetPasswordHandler = asyncHandler(async (req, res) => {
  await resetPassword(req.body);
  res.status(200).json(
    new ApiResponse({
      message: "Password updated",
    })
  );
});

export { login, refresh, logout, fetchProfile, forgotPassword, resetPasswordHandler };
