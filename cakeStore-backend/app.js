// external modules
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";

// local modules
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import storeRoutes from "./routes/storeRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import orderRoutes from "./routes/ordersRoutes.js";
import adminOrderRoutes from "./routes/adminOrdersRoutes.js";
import adminProductRoutes from "./routes/adminProductRoutes.js";
import adminStatsRoutes from "./routes/adminStatsRoutes.js";
import adminUserRoutes from "./routes/adminUserRoutes.js";
import bannerRoutes from "./routes/bannerRoutes.js";
import adminNotificationRoutes from "./routes/adminNotificationRoutes.js";

dotenv.config();

const app = express();

// ---------- MIDDLEWARE ----------
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(morgan("dev"));

// ---------- BASE ROUTE ----------
app.get("/", (req, res) => {
  res.send("Bakery API v1 is running 🚀");
});

// ---------- HEALTH CHECK ----------
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

// ---------- API v1 ----------
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/products", storeRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/user/orders", orderRoutes);
app.use("/api/v1/banners", bannerRoutes);

// ---------- ADMIN ----------
app.use("/api/v1/admin/orders", adminOrderRoutes);
app.use("/api/v1/admin/products", adminProductRoutes);
app.use("/api/v1/admin/stats", adminStatsRoutes);
app.use("/api/v1/admin/users", adminUserRoutes);
app.use("/api/v1/admin/notifications", adminNotificationRoutes);

// ---------- SERVER ----------
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () =>
      console.log(`Server running at http://localhost:${PORT}`),
    );
  } catch (error) {
    console.error(
      "Unable to start server because MongoDB connection failed. Check MONGODB_URI, credentials, and network access:",
      error.message,
    );
    process.exit(1);
  }
};

startServer();
