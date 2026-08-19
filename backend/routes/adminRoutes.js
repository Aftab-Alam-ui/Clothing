const express = require("express");
const router = express.Router();

const User = require("../models/User");
const {
  protect,
  admin,
} = require("../middleware/authMiddleware");

// ======================================================
// GET ALL USERS
// ======================================================
router.get("/", protect, admin, async (req, res) => {
  try {
    const users = await User.find({})
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error("GET USERS:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// ======================================================
// CREATE USER
// ======================================================
router.post("/", protect, admin, async (req, res) => {
  try {
    let {
      name,
      email,
      password,
      role,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message:
          "Name, email and password are required",
      });
    }

    email = email.toLowerCase().trim();

    const exists = await User.findOne({
      email,
    });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // Password hashing is handled in User model
    const user = await User.create({
      name: name.trim(),
      email,
      password,
      role: role || "customer",
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    console.error("CREATE USER:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// ======================================================
// UPDATE USER
// ======================================================
router.put("/:id", protect, admin, async (req, res) => {
  try {
    const {
      name,
      email,
      role,
    } = req.body;

    const user = await User.findById(
      req.params.id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (
      email &&
      email.toLowerCase() !== user.email
    ) {
      const exists =
        await User.findOne({
          email: email.toLowerCase(),
          _id: {
            $ne: user._id,
          },
        });

      if (exists) {
        return res.status(400).json({
          success: false,
          message:
            "Email already in use",
        });
      }
    }

    user.name = name || user.name;
    user.email =
      email?.toLowerCase() ||
      user.email;
    user.role = role || user.role;

    const updated =
      await user.save();

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      user: updated,
    });
  } catch (error) {
    console.error("UPDATE USER:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// ======================================================
// DELETE USER
// ======================================================
router.delete("/:id", protect, admin, async (req, res) => {
  try {
    const user = await User.findById(
      req.params.id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (
      user._id.toString() ===
      req.user._id.toString()
    ) {
      return res.status(400).json({
        success: false,
        message:
          "You cannot delete yourself",
      });
    }

    await User.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message:
        "User deleted successfully",
      userId: req.params.id,
    });
  } catch (error) {
    console.error("DELETE USER:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

module.exports = router;