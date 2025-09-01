import dotenv from "dotenv";
dotenv.config()

import bcrypt from "bcrypt";
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";

import Otp from "../Model/Otp.js";
import User from "../Model/UserModel.js";
import BlacklistedToken from "../Model/BlacklistedToken.js";

// Mail transporter
const transporter = nodemailer.createTransport({
  service: "gmail", // or SMTP
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ================= Register =================
export const register = async (req, res) => {
  try {
    const { username, password, role } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required" });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ error: "Username already exists" });

    // Hash password if no pre-save hook
    const user = new User({ username, password, role });
    await user.save();

    res.json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

// ================= Login =================
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: "user not found" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, username: user.username, role: user.role });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

// ================= Forgot Password (Request OTP) =================
export const forgotPassword = async (req, res) => {
  try {
    const { username } = req.body;
    const user = await User.findOne({ username });

    if (!user) {
      return res.json({ message: "If this email exists, an OTP will be sent" });
    }

    await Otp.deleteMany({ username, purpose: "password_reset" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpHash = await bcrypt.hash(otp, 10);

    await Otp.create({
      username,
      otpHash,
      purpose: "password_reset",
      expiresAt: new Date(Date.now() + 15 * 60 * 1000),
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: username,
      subject: "Password Reset OTP",
      text: `Your OTP is: ${otp}. It expires in 15 minutes.`,
    });

    res.json({ message: "If this email exists, an OTP will be sent" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// ================= Verify OTP & Reset Password =================
export const verifyOTPAndReset = async (req, res) => {
  try {
    const { username, otp, newPassword } = req.body;

    const otpRecord = await Otp.findOne({ username, purpose: "password_reset" })
      .sort({ createdAt: -1 });

    if (!otpRecord) return res.status(400).json({ error: "OTP not found or expired" });

    if (otpRecord.expiresAt < Date.now()) {
      await Otp.deleteMany({ username, purpose: "password_reset" });
      return res.status(400).json({ error: "OTP expired" });
    }

    const isMatch = await bcrypt.compare(otp, otpRecord.otpHash);
    if (!isMatch) return res.status(400).json({ error: "Invalid OTP" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    const user = await User.findOneAndUpdate(
      { username },
      { password: hashedPassword, $push: { mailHistory: {
        subject: "Password Reset Successful",
        message: "Your password has been successfully reset.",
        status: "success"
      }}},
      { new: true }
    );

    await Otp.deleteMany({ username, purpose: "password_reset" });

    res.json({ message: "Password reset successful" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// ================= Logout =================
export const logout = async (req, res) => {
  try {
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // match JWT expiry
    await BlacklistedToken.create({ token: req.token, expiresAt });
    res.json({ message: "Logged out successfully" });
  } catch {
    res.status(500).json({ error: "Server error during logout" });
  }
};
