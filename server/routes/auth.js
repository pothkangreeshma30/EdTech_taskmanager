const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// SIGNUP (NO AUTH REQUIRED)
router.post("/signup", async (req, res) => {
  try {
    const { email, password, role, teacherId } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const newUser = new User({
      email,
      passwordHash: hashed,
      role,
      teacherId: role === "student" ? teacherId : null
    });

    await newUser.save();
    res.json({ message: "Signup success" });
  } catch (err) {
    res.status(500).json({ message: "Signup failed" });
  }
});

// LOGIN (NO AUTH REQUIRED)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);

    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
});

module.exports = router;
