const mongoose = require("mongoose");

const trainingSchema = new mongoose.Schema({
  title: String,
  description: String,
  duration: String,
  institute: String,
  trainer: String,       // ✅ ADDED - used by PostTraining.js and Training.js
  location: String,
  phone: String,
  cost: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true });

module.exports = mongoose.model("Training", trainingSchema);