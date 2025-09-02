import express from "express";
import {
  createPayment,
  checkPaymentStatus,
  getPhonePeToken,
  webhool,
} from "../controllers/PhonePeController.js";

const router = express.Router();

router.post("/create", createPayment);

router.get("/status/:merchantOrderId", checkPaymentStatus);
router.get("/getPhonePeToken", getPhonePeToken);
router.post("/webhook", webhool);


export default router;
