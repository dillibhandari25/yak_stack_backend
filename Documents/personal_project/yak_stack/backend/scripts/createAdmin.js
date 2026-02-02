import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../db/index.js";
import { AdminUser } from "../models/adminUser.model.js";

dotenv.config({ path: "./.env" });

const parseArgs = (argv) => {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const current = argv[i];
    if (!current.startsWith("--")) continue;
    const key = current.slice(2);
    const value = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : "";
    args[key] = value;
  }
  return args;
};

const run = async () => {
  const args = parseArgs(process.argv.slice(2));
  const name = args.name || "Admin User";
  const email = args.email;
  const password = args.password;
  const role = args.role || "Super Admin";

  if (!email || !password) {
    console.error("Usage: node scripts/createAdmin.js --email you@example.com --password yourpass [--name \"Admin User\"] [--role \"Super Admin\"]");
    process.exit(1);
  }

  await connectDB();

  const existing = await AdminUser.findOne({ email });
  if (existing) {
    console.log("Admin already exists:", email);
    await mongoose.disconnect();
    return;
  }

  const admin = await AdminUser.create({
    name,
    email,
    password,
    role,
    status: "active",
  });

  console.log("Admin created:", admin.email);
  await mongoose.disconnect();
};

run().catch((error) => {
  console.error("Failed to create admin:", error.message);
  process.exit(1);
});
