const express = require("express");
const router = express.Router();
const authController = require("../controllers/AuthController");
const { verifyToken } = require("../controllers/MildelwarController/authMiddleware");

// Public routes
router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/forgot-password", authController.forgotPassword);
router.post("/verify-otp-reset", authController.verifyOTPAndReset);

// Protected route (for logout if you want server check)
router.post("/logout", verifyToken, authController.logout);

module.exports = router;
