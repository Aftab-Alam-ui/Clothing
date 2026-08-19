const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Product = require("./models/Product");
const User = require("./models/User");
const Cart = require("./models/Cart");
const products = require("./data/products");

dotenv.config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    await Cart.deleteMany({});

    console.log("Old data cleared");

    // Create default admin user
    const createdUser = await User.create({
      name: "Admin User",
      email: "admin@gmail.com",
      password: "123456",
      role: "admin",
    });

    console.log("Admin user created");

    // Get admin ID
    const userID = createdUser._id;

    // Transform products according to Product schema
    const sampleProducts = products.map((product) => {
      return {
        name: product.name,
        description: product.description,

        price: product.price,
        discountPrice: product.discountPrice,

        countInStock: product.countInStock,

        sku: product.sku,

        category: product.category,
        brand: product.brand,

        sizes: product.sizes,
        colors: product.colors,

        // IMPORTANT: schema uses "collections"
        collections: product.collections,

        // IMPORTANT: schema uses "materials" array
        materials: product.material
          ? [product.material]
          : product.materials || [],

        // IMPORTANT: schema expects Men / Women / unisex
        gender:
          product.gender === "Men"
            ? "Men"
            : product.gender === "Women"
              ? "Women"
              : "unisex",

        // IMPORTANT: schema uses "image"
        image: product.images || product.image || [],

        isFeatured: product.isFeatured || false,
        isPublished:
          product.isPublished !== undefined
            ? product.isPublished
            : true,

        rating: product.rating || 0,
        numReviews: product.numReviews || 0,

        tags: product.tags || [],

        user: userID,

        metaTitle: product.metaTitle || "",
        metaDescription: product.metaDescription || "",
        metaKeywords: product.metaKeywords || [],

        dimensions: product.dimensions || {},

        weight: product.weight || undefined,
      };
    });

    // Insert products
    const createdProducts = await Product.insertMany(sampleProducts);

    console.log(
      `${createdProducts.length} products seeded successfully`
    );

    console.log("Admin ID:", userID);

    await mongoose.connection.close();

    process.exit(0);
  } catch (error) {
    console.error("=================================");
    console.error("ERROR SEEDING DATA");
    console.error("=================================");
    console.error(error);

    await mongoose.connection.close();

    process.exit(1);
  }
};

seedData();