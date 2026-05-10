const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  phone: String,
  city: String,
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  },
  // ✅ FORGOT PASSWORD
  securityQuestion: { type: String, default: "" },
  securityAnswer:   { type: String, default: "" } // stored lowercase
});

// Hash password before saving
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return; // ✅ prevent double-hashing
  this.password = await bcrypt.hash(this.password, 10);
});

// Compare password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);