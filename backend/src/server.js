import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import pool from "./config/db.js";
import initDB from "./data/initDB.js";
import errorHandler from "./middlewares/error.middleware.js";
import userRoutes from "./routes/user.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import productRoutes from "./routes/product.routes.js";
import orderRoutes from "./routes/order.routes.js";
import adminRoutes from "./routes/admin.routes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

//middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

//test route
app.get("/health", async (req, res) => {
  try {
    const result = await pool.query("SELECT 1");

    res.status(200).json({
      success: true,
      message: "Database connected",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to connect database",
    });
  }
});

//routes
app.use("/api/auth", userRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/product", productRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/admin", adminRoutes);

//error handler
app.use(errorHandler);

//data init
// initDB();

//server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
