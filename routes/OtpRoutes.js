const express = require('express');
const controller = require('../controllers/OtpController');
const router = express.Router();


router.post("/send-otp", controller.sendOtp);
router.post("/verify-otp", controller.verifyOtp );

module.exports = router;
