const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");
const path = require("path");

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
const authRoutes     = require("./routes/auth");
const productRoutes  = require("./routes/product");
const jobRoutes      = require("./routes/job");
const trainingRoutes = require("./routes/training");
const adminRoutes    = require("./routes/admin"); // ✅ NEW

app.use("/auth",     authRoutes);
app.use("/products", productRoutes);
app.use("/jobs",     jobRoutes);
app.use("/training", trainingRoutes);
app.use("/admin",    adminRoutes);  // ✅ NEW

// Test route
app.get("/", (req, res) => {
  res.send("LocalConnect API Running ✅");
});

// Server start
app.listen(5000, () => console.log("Server running on port 5000"));