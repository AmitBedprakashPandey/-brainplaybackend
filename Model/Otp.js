const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema({
  username: { type: String, required: true }, // email or username
  otpHash: { type: String, required: true },
  purpose: { type: String, enum: ['password_reset', 'login'], default: 'password_reset' },
  createdAt: { type: Date, default: Date.now, expires: 900 } // auto-delete after 15 min
});

module.exports = mongoose.model('Otp', otpSchema);
