const express = require("express");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

//helper function to get a cart by user Id or guest Id
const getCart = async (userId, guestId) => {
  if (userId) {
    return await Cart.findOne({ user: userId });
  } else if (guestId) {
    return await Cart.findOne({ guestId });
  }
  return null;
};

//@route POST /api/cart
//@desc Add a product to the cart for guest or logged in user
//@access Public

router.post("/", async (req, res) => {
  const { productId, quantity, size, color, guestId, userId } = req.body;
  try {
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    //Determined if the user is logged in or guest
    let cart = await getCart(userId, guestId);

    //if cart exists ,update it
    if (cart) {
      const productIndex = cart.products.findIndex(
        (p) =>
          p.productId.toString() === productId &&
          p.size === size &&
          p.color === color,
      );
      if (productIndex > -1) {
        //if the product already exists, update the quantity
        cart.products[productIndex].quantity += quantity;
      } else {
        //add new product
        cart.products.push({
          productId,
          name: product.name,
          image: product.image?.[0]?.url || "",
          price: product.price,
          size,
          color,
          quantity,
        });
      }
      //Recalculate the total price
      cart.totalPrice = cart.products.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
      );
      await cart.save();
      return res.status(200).json(cart);
    } else {
      //create a new cart for the guest or user
      const newCart = await Cart.create({
        user: userId ? userId : undefined,
        guestId: guestId ? guestId : "guest_" + new Date().getTime(),
        products: [
          {
            productId,
            name: product.name,
            image: product.image?.[0]?.url || "",
            price: product.price,
            size,
            color,
            quantity,
          },
        ],
        totalPrice: product.price * quantity,
      });
      return res.status(201).json(newCart);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "server error" });
  }
});

// @route   PUT /api/cart
// @desc    Update product quantity in the cart for a guest or logged-in user
// @access  Public

router.put("/", async (req, res) => {
  const { productId, quantity, size, color, guestId, userId } = req.body;

  try {
    // Validate quantity
    if (quantity < 1) {
      return res.status(400).json({
        message: "Quantity must be at least 1",
      });
    }

    // Find cart
    const cart = await getCart(userId, guestId);

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    // Find product inside cart
    const productIndex = cart.products.findIndex(
      (item) =>
        item.productId.toString() === String(productId) &&
        item.size === size &&
        item.color === color,
    );

    if (productIndex === -1) {
      return res.status(404).json({
        message: "Product not found in cart",
      });
    }

    // Update quantity
    cart.products[productIndex].quantity = quantity;

    // Recalculate total price
    cart.totalPrice = cart.products.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );

    await cart.save();

    return res.status(200).json(cart);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// @route   DELETE /api/cart
// @desc    Remove a product from the cart for a guest or logged-in user
// @access  Public

router.delete("/", async (req, res) => {
  const { productId, size, color, guestId, userId } = req.body;

  try {
    // Find cart
    const cart = await getCart(userId, guestId);

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    // Find the product
    const productIndex = cart.products.findIndex(
      (item) =>
        item.productId.toString() === String(productId) &&
        item.size === size &&
        item.color === color,
    );

    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    // Remove the product
    cart.products.splice(productIndex, 1);

    // Recalculate total price
    cart.totalPrice = cart.products.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );

    // Optional: Delete cart if empty
    if (cart.products.length === 0) {
      await Cart.findByIdAndDelete(cart._id);

      return res.status(200).json({
        products: [],
        totalPrice: 0,
      });
    }

    await cart.save();

    return res.status(200).json(cart);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// @route   GET /api/cart
// @desc    Get cart for guest or logged-in user
// @access  Public

router.get("/", async (req, res) => {
  try {
    const { guestId, userId } = req.query;

    const cart = await getCart(userId, guestId);

    if (!cart) {
      return res.status(200).json({
        products: [],
        totalPrice: 0,
      });
    }

    // Don't populate products.productId
    // Cart already contains name, image and price.

    return res.status(200).json(cart);
  } catch (error) {
    console.error("Get cart error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// @route   POST /api/cart/merge
// @desc    Merge guest cart into user cart after login
// @access  Public

router.post("/merge", async (req, res) => {
  try {
    const { guestId, userId } = req.body;

    if (!guestId || !userId) {
      return res.status(400).json({
        success: false,
        message: "guestId and userId are required",
      });
    }

    const guestCart = await Cart.findOne({ guestId });
    const userCart = await Cart.findOne({ user: userId });

    // Nothing to merge
    if (!guestCart) {
      return res.status(200).json(
        userCart || {
          products: [],
          totalPrice: 0,
        },
      );
    }

    // User has no cart
    if (!userCart) {
      guestCart.user = userId;
      guestCart.guestId = undefined;

      guestCart.totalPrice = guestCart.products.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      );

      await guestCart.save();

      return res.status(200).json(guestCart);
    }

    // Merge products
    guestCart.products.forEach((guestItem) => {
      const existingIndex = userCart.products.findIndex(
        (item) =>
          item.productId.toString() === guestItem.productId.toString() &&
          item.size === guestItem.size &&
          item.color === guestItem.color,
      );

      if (existingIndex > -1) {
        userCart.products[existingIndex].quantity += guestItem.quantity;
      } else {
        userCart.products.push(guestItem);
      }
    });

    // Recalculate total
    userCart.totalPrice = userCart.products.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );

    await userCart.save();

    // Delete guest cart
    await Cart.findByIdAndDelete(guestCart._id);

    return res.status(200).json(userCart);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

module.exports = router;
