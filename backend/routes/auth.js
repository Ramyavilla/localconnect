const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// ==============================
// SIGNUP
// ==============================
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, phone, city, securityQuestion, securityAnswer } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    if (!securityQuestion || !securityAnswer) {
      return res.status(400).json({ message: "Please set a security question and answer" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      name, email, password, phone, city,
      securityQuestion,
      securityAnswer: securityAnswer.trim().toLowerCase()
    });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "7d" }
    );

    res.json({ token, message: "Signup successful" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// LOGIN
// ==============================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Please enter email and password" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "7d" }
    );

    res.json({ token });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// FORGOT PASSWORD - STEP 1
// Get security question for email
// ==============================
router.post("/forgot/question", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Please enter your email" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "No account found with this email" });
    }

    if (!user.securityQuestion) {
      return res.status(400).json({ message: "This account has no security question set. Please contact admin." });
    }

    // Return the question (not the answer)
    res.json({ securityQuestion: user.securityQuestion });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// FORGOT PASSWORD - STEP 2
// Verify answer and reset password
// ==============================
router.post("/forgot/reset", async (req, res) => {
  try {
    const { email, securityAnswer, newPassword } = req.body;

    if (!email || !securityAnswer || !newPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "No account found with this email" });
    }

    // Compare answer case-insensitively
    const answerMatch = securityAnswer.trim().toLowerCase() === user.securityAnswer;
    if (!answerMatch) {
      return res.status(400).json({ message: "Wrong answer. Please try again." });
    }

    // Update password — pre("save") hook will hash it automatically
    user.password = newPassword;
    await user.save();

    res.json({ message: "Password reset successful! Please login with your new password." });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;