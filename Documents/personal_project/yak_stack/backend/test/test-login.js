import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";

import { AdminUser } from "../models/adminUser.model.js";
import { RefreshToken } from "../models/refreshToken.model.js";
import { loginAdmin } from "../services/auth.service.js";
import { DB_NAME, ROLE } from "../constants.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

dotenv.config({ path: path.join(projectRoot, ".env") });

const TEST_ADMIN_EMAIL = process.env.TEST_LOGIN_EMAIL || "login-test@yakstack.local";
const TEST_ADMIN_PASSWORD = process.env.TEST_LOGIN_PASSWORD || "LoginTest@1234";
const TEST_ADMIN_NAME = "Login Tester";
const TEST_ADMIN_ROLE = ROLE.SUPER_ADMIN;

const ensureDbConnection = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not defined in .env");
  }
  const dbName = process.env.MONGODB_DB_NAME || DB_NAME;
  await mongoose.connect(uri, { dbName });
};

const seedAdmin = async () => {
  await AdminUser.deleteOne({ email: TEST_ADMIN_EMAIL });
  return AdminUser.create({
    name: TEST_ADMIN_NAME,
    email: TEST_ADMIN_EMAIL,
    role: TEST_ADMIN_ROLE,
    status: "active",
    password: TEST_ADMIN_PASSWORD,
  });
};

const cleanup = async ({ adminId, refreshToken }) => {
  if (refreshToken) {
    await RefreshToken.deleteMany({ token: refreshToken });
  }
  if (adminId) {
    await AdminUser.deleteOne({ _id: adminId });
  }
};

const testLogin = async () => {
  let adminDoc;
  let loginResult;
  let connected = false;

  try {
    await ensureDbConnection();
    connected = true;
    adminDoc = await seedAdmin();

    loginResult = await loginAdmin({
      email: TEST_ADMIN_EMAIL,
      password: TEST_ADMIN_PASSWORD,
    });

    const { admin, accessToken, refreshToken } = loginResult;
    const storedToken = await RefreshToken.findOne({ token: refreshToken });

    console.log("✅ Login test succeeded");
    console.log(`  • admin: ${admin.email} (${admin.role})`);
    console.log(`  • access token length: ${accessToken.length}`);
    console.log(`  • refresh token stored: ${Boolean(storedToken)}`);
    if (admin.lastLoginAt) {
      console.log(`  • lastLoginAt: ${admin.lastLoginAt.toISOString()}`);
    }

    if (!storedToken) {
      throw new Error("Refresh token was not persisted");
    }
  } finally {
    if (connected) {
      await cleanup({
        adminId: adminDoc?._id,
        refreshToken: loginResult?.refreshToken,
      });
      await mongoose.disconnect();
    }
  }
};

testLogin().catch((error) => {
  console.error("❌ Login test failed:", error);
  process.exit(1);
});
