const express = require("express");
const router = express.Router();

const Razorpay = require("razorpay");
const crypto = require("crypto");

const Checkout = require("../models/Checkout");
const Cart = require("../models/Cart");
const Order = require("../models/Order");

const { protect } = require("../middleware/authMiddleware");

// =====================================================
// RAZORPAY CONFIGURATION
// =====================================================

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// =====================================================
// CREATE CHECKOUT
// POST /api/checkout
// =====================================================

router.post("/", protect, async (req, res) => {
  try {
    const { checkoutItems, shippingAddress, paymentMethod, totalPrice } =
      req.body;

    // -----------------------------------------
    // VALIDATE CHECKOUT ITEMS
    // -----------------------------------------

    if (!checkoutItems || checkoutItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No checkout items found",
      });
    }

    // -----------------------------------------
    // VALIDATE SHIPPING ADDRESS
    // -----------------------------------------

    if (!shippingAddress) {
      return res.status(400).json({
        success: false,
        message: "Shipping address is required",
      });
    }

    // -----------------------------------------
    // VALIDATE PAYMENT METHOD
    // -----------------------------------------

    if (!paymentMethod) {
      return res.status(400).json({
        success: false,
        message: "Payment method is required",
      });
    }

    // -----------------------------------------
    // VALIDATE TOTAL PRICE
    // -----------------------------------------

    const parsedTotalPrice = Number(totalPrice);

    if (Number.isNaN(parsedTotalPrice) || parsedTotalPrice <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid total price",
      });
    }

    // -----------------------------------------
    // CREATE CHECKOUT
    // -----------------------------------------

    const checkout = await Checkout.create({
      user: req.user._id,

      checkoutItems,

      shippingAddress,

      paymentMethod,

      totalPrice: parsedTotalPrice,

      isPaid: false,

      paymentStatus: "pending",

      isFinalized: false,
    });

    return res.status(201).json({
      success: true,
      message: "Checkout session created successfully",

      checkout,
    });
  } catch (error) {
    console.error("CREATE CHECKOUT ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// =====================================================
// CREATE RAZORPAY ORDER
//
// POST /api/checkout/:id/razorpay/create-order
// =====================================================

router.post("/:id/razorpay/create-order", protect, async (req, res) => {
  try {
    // -----------------------------------------
    // FIND CHECKOUT
    // -----------------------------------------

    const checkout = await Checkout.findById(req.params.id);

    if (!checkout) {
      return res.status(404).json({
        success: false,
        message: "Checkout not found",
      });
    }

    // -----------------------------------------
    // CHECK USER
    // -----------------------------------------

    if (checkout.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    // -----------------------------------------
    // CHECK ALREADY PAID
    // -----------------------------------------

    if (checkout.isPaid) {
      return res.status(400).json({
        success: false,
        message: "Checkout has already been paid",
      });
    }

    // -----------------------------------------
    // CHECK ALREADY FINALIZED
    // -----------------------------------------

    if (checkout.isFinalized) {
      return res.status(400).json({
        success: false,
        message: "Checkout has already been finalized",
      });
    }

    // -----------------------------------------
    // CONVERT INR TO PAISE
    // -----------------------------------------

    const amountInPaise = Math.round(Number(checkout.totalPrice) * 100);

    if (!amountInPaise || amountInPaise <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid checkout amount",
      });
    }

    console.log("RAZORPAY AMOUNT:", amountInPaise);

    // -----------------------------------------
    // CREATE RAZORPAY ORDER
    // -----------------------------------------

    const razorpayOrder = await razorpay.orders.create({
      amount: amountInPaise,

      currency: "INR",

      receipt: `checkout_${checkout._id}`,

      notes: {
        checkoutId: checkout._id.toString(),

        userId: req.user._id.toString(),
      },
    });

    console.log("RAZORPAY ORDER CREATED:", razorpayOrder.id);

    // -----------------------------------------
    // SAVE RAZORPAY ORDER ID
    // -----------------------------------------

    checkout.razorpayOrderId = razorpayOrder.id;

    checkout.paymentDetails = {
      paymentMethod: "Razorpay",

      razorpayOrderId: razorpayOrder.id,
    };

    await checkout.save();

    // -----------------------------------------
    // RESPONSE
    // -----------------------------------------

    return res.status(201).json({
      success: true,

      message: "Razorpay order created successfully",

      order: {
        id: razorpayOrder.id,

        amount: razorpayOrder.amount,

        currency: razorpayOrder.currency,
      },

      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("RAZORPAY CREATE ORDER ERROR:");

    console.error("STATUS:", error.response?.status);

    console.error("DATA:", error.response?.data);

    console.error("MESSAGE:", error.message);

    return res.status(500).json({
      success: false,

      message: "Failed to create Razorpay order",

      error: error.response?.data || error.message,
    });
  }
});

// =====================================================
// VERIFY RAZORPAY PAYMENT
//
// POST /api/checkout/:id/razorpay/verify
// =====================================================

router.post("/:id/razorpay/verify", protect, async (req, res) => {
  try {
    // -----------------------------------------
    // FIND CHECKOUT
    // -----------------------------------------

    const checkout = await Checkout.findById(req.params.id);

    if (!checkout) {
      return res.status(404).json({
        success: false,
        message: "Checkout not found",
      });
    }

    // -----------------------------------------
    // CHECK USER
    // -----------------------------------------

    if (checkout.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    // -----------------------------------------
    // CHECK ALREADY PAID
    // -----------------------------------------

    if (checkout.isPaid) {
      return res.status(400).json({
        success: false,
        message: "Checkout has already been paid",
      });
    }

    // -----------------------------------------
    // GET RAZORPAY RESPONSE
    // -----------------------------------------

    const { razorpay_payment_id, razorpay_order_id, razorpay_signature } =
      req.body;

    // -----------------------------------------
    // VALIDATE PAYMENT DATA
    // -----------------------------------------

    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,

        message: "Incomplete Razorpay payment details",
      });
    }

    // -----------------------------------------
    // VERIFY ORDER ID
    // -----------------------------------------

    if (checkout.razorpayOrderId !== razorpay_order_id) {
      return res.status(400).json({
        success: false,

        message: "Razorpay order ID mismatch",
      });
    }

    // -----------------------------------------
    // GENERATE SIGNATURE
    // -----------------------------------------

    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${checkout.razorpayOrderId}|${razorpay_payment_id}`)
      .digest("hex");

    // -----------------------------------------
    // TIMING SAFE SIGNATURE COMPARISON
    // -----------------------------------------

    const receivedSignature = Buffer.from(razorpay_signature, "utf8");

    const expectedSignature = Buffer.from(generatedSignature, "utf8");

    if (receivedSignature.length !== expectedSignature.length) {
      return res.status(400).json({
        success: false,

        message: "Invalid Razorpay payment signature",
      });
    }

    const signatureValid = crypto.timingSafeEqual(
      expectedSignature,
      receivedSignature,
    );

    if (!signatureValid) {
      return res.status(400).json({
        success: false,

        message: "Invalid Razorpay payment signature",
      });
    }

    // -----------------------------------------
    // PAYMENT VERIFIED
    // -----------------------------------------

    checkout.isPaid = true;

    checkout.paymentStatus = "paid";

    checkout.paidAt = new Date();

    checkout.paymentDetails = {
      paymentMethod: "Razorpay",

      razorpayOrderId: checkout.razorpayOrderId,

      razorpayPaymentId: razorpay_payment_id,

      razorpaySignature: razorpay_signature,
    };

    await checkout.save();

    console.log("RAZORPAY PAYMENT VERIFIED:", razorpay_payment_id);

    // -----------------------------------------
    // RESPONSE
    // -----------------------------------------

    return res.status(200).json({
      success: true,

      message: "Razorpay payment verified successfully",

      checkout,
    });
  } catch (error) {
    console.error("RAZORPAY VERIFY ERROR:", error);

    return res.status(500).json({
      success: false,

      message: "Failed to verify Razorpay payment",
    });
  }
});

// =====================================================
// FINALIZE CHECKOUT
// CREATE FINAL ORDER
//
// POST /api/checkout/:id/finalize
// =====================================================

router.post("/:id/finalize", protect, async (req, res) => {
  try {
    const checkout = await Checkout.findById(req.params.id);

    if (!checkout) {
      return res.status(404).json({
        success: false,
        message: "Checkout not found",
      });
    }

    // -----------------------------------------
    // CHECK USER
    // -----------------------------------------

    if (checkout.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    // -----------------------------------------
    // CHECK ALREADY FINALIZED
    // -----------------------------------------

    if (checkout.isFinalized) {
      return res.status(400).json({
        success: false,

        message: "Checkout already finalized",
      });
    }

    // -----------------------------------------
    // CHECK PAYMENT
    // -----------------------------------------

    if (!checkout.isPaid) {
      return res.status(400).json({
        success: false,

        message: "Payment not completed",
      });
    }

    // -----------------------------------------
    // CREATE FINAL ORDER
    // -----------------------------------------

    const order = await Order.create({
      user: checkout.user,

      orderItems: checkout.checkoutItems,

      shippingAddress: checkout.shippingAddress,

      paymentMethod: checkout.paymentMethod,

      totalPrice: checkout.totalPrice,

      isPaid: checkout.isPaid,

      paidAt: checkout.paidAt,

      paymentStatus: checkout.paymentStatus,

      paymentDetails: checkout.paymentDetails,

      status: "Processing",
    });

    // -----------------------------------------
    // MARK CHECKOUT FINALIZED
    // -----------------------------------------

    checkout.isFinalized = true;

    checkout.finalizedAt = new Date();

    await checkout.save();

    // -----------------------------------------
    // CLEAR CART
    // -----------------------------------------

    await Cart.findOneAndUpdate(
      {
        user: req.user._id,
      },
      {
        products: [],

        totalPrice: 0,
      },
    );

    // -----------------------------------------
    // RESPONSE
    // -----------------------------------------

    return res.status(201).json({
      success: true,

      message: "Order created successfully",

      order,
    });
  } catch (error) {
    console.error("FINALIZE CHECKOUT ERROR:", error);

    return res.status(500).json({
      success: false,

      message: "Server Error",
    });
  }
});

module.exports = router;
