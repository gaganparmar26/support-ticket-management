require("dotenv").config();

const mongoose = require("mongoose");
const User = require("../models/User");
const { hashPassword } = require("../utils/auth");

const createAdmin = async () => {
  try {
    const { MONGODB_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } =
      process.env;

    if (!MONGODB_URI || !ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Required environment variables are missing");
    }

    if (ADMIN_PASSWORD.length < 8) {
      throw new Error("Admin password must be at least 8 characters");
    }

    await mongoose.connect(MONGODB_URI);

    const email = ADMIN_EMAIL.trim().toLowerCase();

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("Admin user already exists");
      return;
    }

    const hashedPassword = await hashPassword(ADMIN_PASSWORD);

    await User.create({
      name: ADMIN_NAME.trim(),
      email,
      password: hashedPassword,
    });

    console.log("Default admin user created successfully");
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();