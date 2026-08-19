const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const { protect, admin } = require("../middleware/authMiddleware");

// ======================================================
// GET /api/admin/orders
// Get all orders
// Private/Admin
// ======================================================
router.get("/", protect, admin, async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const status = req.query.status;
    const paymentStatus = req.query.paymentStatus;
    const search = req.query.search || "";

    const filter = {};

    // Filter by order status
    if (status && status !== "all") {
      filter.status = status;
    }

    // Filter by payment status
    if (paymentStatus && paymentStatus !== "all") {
      filter.paymentStatus = paymentStatus;
    }

    // Search by Order ID
    if (search) {
      filter._id = {
        $regex: search,
        $options: "i",
      };
    }

    const totalOrders = await Order.countDocuments(filter);

    const orders = await Order.find(filter)
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      success: true,
      page,
      totalPages: Math.ceil(totalOrders / limit),
      totalOrders,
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
// PUT /api/admin/orders/:id
// Update order status
// Private/Admin
// ======================================================
router.put("/:id", protect, admin, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = [
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    // Validate status
    if (!status || !allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Update status
    order.status = status;

    // Automatically mark delivered
    if (status === "Delivered") {
      order.isDelivered = true;
      order.deliveredAt = new Date();
    }

    // If status changes from Delivered
    if (status !== "Delivered") {
      order.isDelivered = false;
      order.deliveredAt = undefined;
    }

    const updatedOrder = await order.save();

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order: updatedOrder,
    });
  } catch (error) {
    console.error(error);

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

// @route   DELETE /api/admin/orders/:id
// @desc    Delete an order
// @access  Private/Admin

router.delete("/:id", protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    await Order.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Order deleted successfully",
    });
  } catch (error) {
    console.error("Delete Order Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

module.exports = router;