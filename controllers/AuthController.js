
const bcrypt = require('bcrypt');
const Otp = require('../Model/Otp');
const nodemailer = require('nodemailer');
const jwt = require('jsonwebtoken');
const User = require('../Model/UserModel');

// Register
exports.register = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ error: 'Username already exists' });

    const user = new User({ username, password, role });
    await user.save();

    res.json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token, username: user.username, role: user.role });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};


const transporter = nodemailer.createTransport({
  service: 'gmail', // or SMTP
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// 1. Request OTP
exports.forgotPassword = async (req, res) => {
  try {
    const { username } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ error: 'User not found' });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpHash = await bcrypt.hash(otp, 10);

    // Store in OTP collection
    await Otp.create({ username, otpHash, purpose: 'password_reset' });

    // Send email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: username,
      subject: 'Password Reset OTP',
      text: `Your OTP is: ${otp}. It expires in 15 minutes.`
    });

    res.json({ message: 'OTP sent to your email' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// 2. Verify OTP & Reset Password
exports.verifyOTPAndReset = async (req, res) => {
  try {
    const { username, otp, newPassword } = req.body;

    const otpRecord = await Otp.findOne({ username, purpose: 'password_reset' }).sort({ createdAt: -1 });
    if (!otpRecord) return res.status(400).json({ error: 'OTP not found or expired' });

    const isMatch = await bcrypt.compare(otp, otpRecord.otpHash);
    if (!isMatch) return res.status(400).json({ error: 'Invalid OTP' });

    // Update password
    const user = await User.findOne({ username });
    user.password = newPassword;
     // Log OTP success in mailHistory
    user.mailHistory.push({
      subject: 'Password Reset Successful',
      message: 'Your password has been successfully reset.',
      status: 'success'
    });

    await user.save();

    // Remove OTP after use
    await Otp.deleteMany({ username, purpose: 'password_reset' });

    res.json({ message: 'Password reset successful' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
