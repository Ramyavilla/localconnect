const express = require("express");
const router = express.Router();
const Training = require("../models/Training");
const auth = require("../middleware/auth");

// ==============================
// GET MY TRAININGS — MUST be before /:id
// ==============================
router.get("/my", auth, async (req, res) => {
  try {
    const trainings = await Training.find({ user: req.user.id });
    res.json(trainings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// ADD TRAINING
// ==============================
router.post("/", auth, async (req, res) => {
  try {
    // ✅ FIXED: added trainer to destructuring (was missing — that's why trainer wasn't saving)
    const { title, description, duration, trainer, institute, location, phone, cost } = req.body;

    const training = new Training({
      title,
      description,
      duration,
      trainer,    // ✅ NOW SAVED
      institute,
      location,
      phone,
      cost,
      user: req.user.id
    });

    await training.save();
    res.json(training);

  } catch (err) {
    console.log("Training Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// GET ALL TRAININGS
// ==============================
router.get("/", async (req, res) => {
  try {
    const trainings = await Training.find().populate("user", "name");
    res.json(trainings);
  } catch (err) {
    console.log("Fetch Training Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ==============================
// DELETE TRAINING
// ==============================
router.delete("/:id", auth, async (req, res) => {
  try {
    const training = await Training.findById(req.params.id);
    if (!training) return res.status(404).json({ error: "Training not found" });
    if (training.user.toString() !== req.user.id) {
      return res.status(401).json({ error: "Not authorized" });
    }
    await training.deleteOne();
    res.json({ message: "Training deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;