const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const User = require("../models/User");

mongoose.connect(process.env.MONGO_URI);

async function createAdmin() {
  await User.deleteOne({ email: "admin@gmail.com" });

  const hashedPassword = await bcrypt.hash("admin123", 10);

  await User.create({
    name: "Admin",
    email: "admin@gmail.com",
    password: hashedPassword,
    role: "Admin",
  });

  console.log("✅ Admin created successfully");
  process.exit();
}

createAdmin();
