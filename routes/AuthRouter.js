import express from "express";
import * as authController from "../controllers/AuthController.js";
import { verifyToken } from "../controllers/MildelwarController/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/forgot-password", authController.forgotPassword);
router.post("/verify-otp-reset", authController.verifyOTPAndReset);

// Protected route (for logout if you want server check)
router.post("/logout", verifyToken, authController.logout);

export default router;
