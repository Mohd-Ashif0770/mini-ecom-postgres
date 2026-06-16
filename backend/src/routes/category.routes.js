import express from "express";
import validate from "../middlewares/validate.middleware.js";
import protect from "../middlewares/auth.middleware.js";
import { createCategory, getCategory } from "../controllers/category.controller.js";

const router = express.Router();

router.post("/", protect, createCategory)
router.get("/", getCategory)

export default router;
