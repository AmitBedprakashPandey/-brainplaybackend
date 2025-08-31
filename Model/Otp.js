import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  username: { type: String, required: true }, // email or username
  otpHash: { type: String, required: true },
  purpose: { type: String, enum: ["password_reset", "login", "otp"], default: "otp" },
  createdAt: { type: Date, default: Date.now, expires: 180 } // auto-delete after 3 minutes
});

export default mongoose.model("Otp", otpSchema);
