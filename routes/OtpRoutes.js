import express from "express";
import * as controller from "../controllers/OtpController.js";

const router = express.Router();

router.post("/send-otp", controller.sendOtp);
router.post("/verify-otp", controller.verifyOtp);

export default router;
