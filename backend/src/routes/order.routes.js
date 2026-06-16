import express from "express";
import protect from "../middlewares/auth.middleware.js";
import { cancelOrder, createOrder, getSingleOrder, getUserOrder } from "../controllers/order.controller.js";


const router = express.Router();

router.post("/", protect, createOrder)
router.get("/", protect, getUserOrder)
router.get("/:id", protect, getSingleOrder)
router.patch("/:id", protect, cancelOrder)


export default router;