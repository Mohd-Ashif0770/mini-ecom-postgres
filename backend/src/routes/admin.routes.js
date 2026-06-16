import express from "express";
import protect from "../middlewares/auth.middleware.js";
import admin from "../middlewares/admin.middleware.js";
import { getAllOrders } from "../controllers/admin.controller.js";


const router = express.Router();

router.get("/order", protect, admin, getAllOrders)


export default router;