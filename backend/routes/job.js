const express = require("express");
const router = express.Router();
const Job = require("../models/Job");
const auth = require("../middleware/auth");

// ==============================
// GET MY JOBS — ⚠️ MUST be BEFORE /:id
// ==============================
router.get("/my", auth, async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.user.id });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// POST JOB (Protected)
// ==============================
router.post("/", auth, async (req, res) => {
  try {
    const { title, description, salary, company, location, phone } = req.body;

    if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }

    const job = new Job({
      title,
      description,
      salary,
      company,
      location,
      phone,
      user: req.user.id,
    });

    await job.save();
    res.json(job);
  } catch (err) {
    console.log("Job create error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// GET ALL JOBS
// ==============================
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find().populate("user", "name");
    res.json(jobs);
  } catch (err) {
    console.log("Fetch jobs error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// GET SINGLE JOB
// ==============================
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("user", "name");
    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// DELETE JOB
// ==============================
router.delete("/:id", auth, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }
    if (job.user.toString() !== req.user.id) {
      return res.status(401).json({ error: "Not authorized" });
    }
    await job.deleteOne();
    res.json({ message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;