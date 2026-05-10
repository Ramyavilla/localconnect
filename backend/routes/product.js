const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

// ==============================
// ADD PRODUCT
// ==============================
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const { title, description, price, category, city, phone } = req.body;

    if (!title || !price) {
      return res.status(400).json({ error: "Title and Price are required" });
    }

    let imagePath = "";
    if (req.file) {
      imagePath = "uploads/" + req.file.filename;
    }

    const product = new Product({
      title,
      description,
      price,
      category,
      city,
      phone,
      image: imagePath,
      user: req.user.id
    });

    await product.save();

    res.json(product);

  } catch (err) {
    console.log("Product Upload Error:", err);
    res.status(500).json({ error: err.message });
  }
});


// ==============================
// GET MY PRODUCTS (KEEP ONLY ONE)
// ==============================
router.get("/my", auth, async (req, res) => {
  try {
    const products = await Product.find({ user: req.user.id });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ==============================
// GET ALL PRODUCTS
// ==============================
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().populate("user", "name");
    res.json(products);
  } catch (err) {
    console.log("Fetch Products Error:", err);
    res.status(500).json({ error: err.message });
  }
});


// ==============================
// GET SINGLE PRODUCT
// ==============================
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("user", "name");

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ==============================
// DELETE PRODUCT
// ==============================
router.delete("/:id", auth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    if (product.user.toString() !== req.user.id) {
      return res.status(401).json({ error: "Not authorized" });
    }

    await product.deleteOne();

    res.json({ message: "Product deleted" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;