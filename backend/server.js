const dotenv = require("dotenv");

// Load environment variables FIRST
dotenv.config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const checkoutRoutes = require("./routes/checkoutRoutes");
const orderRoutes = require("./routes/orderRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const subscribeRoutes = require("./routes/subscriberRoutes");

const adminRoutes = require("./routes/adminRoutes");
const productAdminRoutes = require("./routes/productAdminRoutes");
const adminOrderRoutes = require("./routes/adminOrderRoutes");

// ==========================================
// APP
// ==========================================

const app = express();

app.use(cors());
app.use(express.json());


const PORT =
  process.env.PORT || 3000;

// ==========================================
// DATABASE
// ==========================================

connectDB();

// ==========================================
// BASIC ROUTE
// ==========================================

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// ==========================================
// API ROUTES
// ==========================================

app.use(
  "/api/users",
  userRoutes
);

app.use(
  "/api/products",
  productRoutes
);

app.use(
  "/api/cart",
  cartRoutes
);

app.use(
  "/api/checkout",
  checkoutRoutes
);

app.use(
  "/api/orders",
  orderRoutes
);

app.use(
  "/api/upload",
  uploadRoutes
);

app.use(
  "/api",
  subscribeRoutes
);

// ==========================================
// ADMIN ROUTES
// ==========================================

app.use(
  "/api/admin/users",
  adminRoutes
);

app.use(
  "/api/admin/products",
  productAdminRoutes
);

app.use(
  "/api/admin/orders",
  adminOrderRoutes
);

// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => {
  console.log(
    `Server is running on port http://localhost:${PORT}`
  );
});