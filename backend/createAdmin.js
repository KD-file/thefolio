// backend/createAdmin.js
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Check if admin already exists
    const adminExists = await User.findOne({ email: "admin@thefolio.com" });

    if (adminExists) {
      console.log("Admin already exists:", adminExists.email);
      await mongoose.disconnect();
      return;
    }

    // Create admin user
    const admin = await User.create({
      name: "Admin",
      email: "admin@thefolio.com",
      password: "admin123",
      role: "admin",
      status: "active",
    });

    console.log("Admin created successfully!");
    console.log("Email: admin@thefolio.com");
    console.log("Password: admin123");

    await mongoose.disconnect();
  } catch (error) {
    console.error("Error creating admin:", error);
  }
};

createAdmin();
