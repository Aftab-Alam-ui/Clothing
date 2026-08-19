const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const { protect, admin } = require("../middleware/authMiddleware");

// ======================================================
// GET /api/admin/products
// Get all products
// Private/Admin
// ======================================================
router.get("/", protect, admin, async (req, res) => {
  try {
    const products = await Product.find({})
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

module.exports = router;