import express from "express";
import { createOrder } from "../controllers/orderController";

const router = express.Router();

// Create order route
router.post("/create", createOrder);

export default router;
