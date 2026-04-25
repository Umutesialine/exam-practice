const User = require('../models/user');
const bcrypt = require('bcryptjs');

const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const checkUser = await User.findOne({ username });

        if (!checkUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, checkUser.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        req.session.user = {
            id: checkUser._id,
            username: checkUser.username,
            role: checkUser.role
        };

        return res.json({ message: "User logged in successfully" });

    } catch (error) {
        console.error("User not logged in:", error);
        return res.status(500).json({ message: "Server error" });
    }
};

module.exports = login;