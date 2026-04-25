const db = require('../config/db');
const bcrypt = require('bcryptjs');

// REGISTER (optional but useful)
exports.register = async (req, res) => {
  const { username, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO Users (username, password) VALUES (?, ?)";
  db.query(sql, [username, hashedPassword], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "User registered" });
  });
};

// LOGIN
exports.login = (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM Users WHERE username = ?";
  db.query(sql, [username], async (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(401).json({ message: "User not found" });
    }

    const user = results[0];

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({ message: "Wrong password" });
    }

    // ✅ Create session
    req.session.user = {
      id: user.userId,
      username: user.username
    };

    res.json({ message: "Login successful" });
  });
};

// LOGOUT
exports.logout = (req, res) => {
  req.session.destroy();
  res.json({ message: "Logged out" });
};