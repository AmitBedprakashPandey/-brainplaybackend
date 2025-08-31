import express from "express";
import { createPayment, checkPaymentStatus } from "../controllers/PhonePeController.js";

const router = express.Router();

// POST /api/phonepe/create
router.post("/create", createPayment);

// GET /api/phonepe/status/:merchantOrderId
router.get("/status/:merchantOrderId", checkPaymentStatus);

export default router;
