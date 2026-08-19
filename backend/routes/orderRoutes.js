const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const { protect } = require("../middleware/authMiddleware");

// ======================================================
// GET /api/orders/my-orders
// Get logged-in user's orders
// Private
// ======================================================
router.get("/my-orders", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// ======================================================
// GET /api/orders/:id
// Get order details by ID
// Private
// ======================================================
router.get("/:id", protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("orderItems.productId", "name images price");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // User can only access their own order
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view this order",
      });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    console.error(error);

    // Invalid MongoDB ObjectId
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid Order ID",
      });
    }

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});



module.exports = router;