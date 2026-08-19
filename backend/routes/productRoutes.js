const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const Product = require("../models/Product");

const router = express.Router();

// @route   GET /api/products
// @desc    create a new product
// @access  Private/Admin
router.post("/", protect, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }

  try {
    const product = new Product({
      ...req.body,
      user: req.user._id,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET /api/products/best-sellers
// @desc    Get best-selling products (top 5 by rating)
// @access  Public
router.get("/best-sellers", async (req, res) => {
  try {
    const bestSellers = await Product.find().sort({ rating: -1 }).limit(5);

    res.json(bestSellers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/products/new-arrivals
// @desc    Get new arrivals (latest 5 products)
// @access  Public
router.get("/new-arrivals", async (req, res) => {
  try {
    const newArrivals = await Product.find().sort({ createdAt: -1 }).limit(10);

    res.json(newArrivals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/products/similar/:id
// @desc    Get similar products based on category and collection
// @access  Public
router.get("/similar/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const similarProducts = await Product.find({
      _id: { $ne: product._id },
      $or: [
        {
          category: product.category,
        },
        {
          collections: product.collections,
        },
      ],
    })
      .limit(4)
      .lean();

    res.status(200).json(similarProducts);
  } catch (error) {
    console.error("Similar products error:", error);

    res.status(500).json({
      message: "Failed to fetch similar products",
    });
  }
});
// @route   PUT /api/products/:id
// @desc    update a product
// @access  Private/Admin

router.put("/:id", protect, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }

  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    Object.assign(product, req.body);
    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/products/:id
// @desc    delete a product
// @access  Private/Admin
router.delete("/:id", protect, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }

  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product removed" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET /api/products
// @desc    Get all products with filters, search, sorting & pagination
// @access  Public

router.get("/", async (req, res) => {
  try {
    const {
      collections,
      category,
      gender,
      size,
      color,
      material,
      brand,
      search,
      minPrice,
      maxPrice,
      sortBy,
      page = 1,
      limit = 12,
    } = req.query;

    const filter = {};

    // Collections
    if (collections && collections.toLowerCase() !== "all") {
      filter.collections = collections;
    }

    // Category
    if (category && category.toLowerCase() !== "all") {
      filter.category = {
        $regex: `^${category}$`,
        $options: "i",
      };
    }

    // Gender
    if (gender && gender.toLowerCase() !== "all") {
      filter.gender = {
        $regex: `^${gender}$`,
        $options: "i",
      };
    }
console.log("Gender from request:", gender);
console.log("MongoDB filter:", filter);

    // Brand
    if (brand && brand.toLowerCase() !== "all") {
      filter.brand = brand;
    }

    // Material
    if (material && material.toLowerCase() !== "all") {
      filter.materials = {
        $in: material.split(","),
      };
    }
    // Sizes (supports multiple)
    if (size && size.toLowerCase() !== "all") {
      filter.sizes = {
        $in: size.split(","),
      };
    }

    // Colors (supports multiple)
    if (color && color.toLowerCase() !== "all") {
      filter.colors = {
        $in: color.split(","),
      };
    }

    // Price Range
    if (minPrice !== undefined && minPrice !== null && minPrice !== "null") {
      filter.price ??= {};
      filter.price.$gte = Number(minPrice);
    }

    if (maxPrice !== undefined && maxPrice !== null && maxPrice !== "null") {
      filter.price ??= {};
      filter.price.$lte = Number(maxPrice);
    }

    // Search by name
    if (search) {
      filter.$or = [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // Sorting
    let sort = {};

    switch (sortBy) {
      case "priceAsc":
        sort.price = 1;
        break;

      case "priceDesc":
        sort.price = -1;
        break;

      case "newest":
        sort.createdAt = -1;
        break;

      case "oldest":
        sort.createdAt = 1;
        break;

      case "nameAsc":
        sort.name = 1;
        break;

      case "nameDesc":
        sort.name = -1;
        break;

      default:
        sort.createdAt = -1;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const totalProducts = await Product.countDocuments(filter);

    const products = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(Number(limit))
      .lean();

    res.status(200).json({
      success: true,
      page: Number(page),
      totalPages: Math.ceil(totalProducts / limit),
      totalProducts,
      products,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
});

// @route   GET /api/products/:id
// @desc    Get a single product by ID
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
