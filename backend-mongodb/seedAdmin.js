const mongoose = require("mongoose");
const connectDB = require("./config/db"); // adjust path
const User = require("./models/user");
require('dotenv').config();
const bcrypt = require("bcryptjs");

const seedAdmin = async () => {
    try {
        await connectDB(); // 🔥 IMPORTANT

        const existingAdmin = await User.findOne({ username: "Admin" });

        if (existingAdmin) {
            console.log("Admin already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash("admin123", 10);

        await User.create({
            username: "Admin",
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin created successfully");

        mongoose.connection.close(); // optional cleanup
    } catch (error) {
        console.log("Error creating admin:", error);
    }
};

seedAdmin();