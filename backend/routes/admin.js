const express = require("express");
const router = express.Router();
const adminAuth = require("../middleware/adminAuth");
const User = require("../models/User");
const Product = require("../models/Product");
const Job = require("../models/Job");
const Training = require("../models/Training");

// ==============================
// GET STATS
// ==============================
router.get("/stats", adminAuth, async (req, res) => {
  try {
    const totalUsers     = await User.countDocuments();
    const totalProducts  = await Product.countDocuments();
    const totalJobs      = await Job.countDocuments();
    const totalTrainings = await Training.countDocuments();

    res.json({ totalUsers, totalProducts, totalJobs, totalTrainings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// GET ALL USERS
// ==============================
router.get("/users", adminAuth, async (req, res) => {
  try {
    // ✅ Never send passwords to frontend
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// DELETE ANY USER
// ==============================
router.delete("/users/:id", adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    if (user.role === "admin") {
      return res.status(400).json({ error: "Cannot delete admin accounts" });
    }
    await user.deleteOne();
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// GET ALL PRODUCTS
// ==============================
router.get("/products", adminAuth, async (req, res) => {
  try {
    const products = await Product.find().populate("user", "name email");
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// DELETE ANY PRODUCT
// ==============================
router.delete("/products/:id", adminAuth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    await product.deleteOne();
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// GET ALL JOBS
// ==============================
router.get("/jobs", adminAuth, async (req, res) => {
  try {
    const jobs = await Job.find().populate("user", "name email");
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// DELETE ANY JOB
// ==============================
router.delete("/jobs/:id", adminAuth, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });
    await job.deleteOne();
    res.json({ message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// GET ALL TRAININGS
// ==============================
router.get("/trainings", adminAuth, async (req, res) => {
  try {
    const trainings = await Training.find().populate("user", "name email");
    res.json(trainings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// DELETE ANY TRAINING
// ==============================
router.delete("/trainings/:id", adminAuth, async (req, res) => {
  try {
    const training = await Training.findById(req.params.id);
    if (!training) return res.status(404).json({ error: "Training not found" });
    await training.deleteOne();
    res.json({ message: "Training deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;