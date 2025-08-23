const bcrypt = require('bcrypt');
const Otp = require('../Model/Otp');
const nodemailer = require('nodemailer');
const jwt = require('jsonwebtoken');
const User = require('../Model/UserModel');
const BlacklistedToken = require('../Model/BlacklistedToken');
// Mail transporter
const transporter = nodemailer.createTransport({
  service: 'gmail', // or SMTP
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// ================= Register =================
exports.register = async (req, res) => {
  try {
    const { username, password, role } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ error: 'Username already exists' });

    // Hash password if no pre-save hook
    const user = new User({ username, password, role });

    await user.save();

    res.json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// ================= Login =================
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    console.log(req.body);
    
    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: 'user not found' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({ token, username: user.username, role: user.role });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// ================= Forgot Password (Request OTP) =================
exports.forgotPassword = async (req, res) => {
  try {
    const { username } = req.body;
    const user = await User.findOne({ username });

    // For security, respond success even if user doesn't exist
    if (!user) {
      return res.json({ message: 'If this email exists, an OTP will be sent' });
    }

    // Remove any existing OTPs
    await Otp.deleteMany({ username, purpose: 'password_reset' });

    // Create OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpHash = await bcrypt.hash(otp, 10);

    await Otp.create({
      username,
      otpHash,
      purpose: 'password_reset',
      expiresAt: new Date(Date.now() + 15 * 60 * 1000) // 15 mins
    });

    // Send email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: username,
      subject: 'Password Reset OTP',
      text: `Your OTP is: ${otp}. It expires in 15 minutes.`
    });

    res.json({ message: 'If this email exists, an OTP will be sent' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// ================= Verify OTP & Reset Password =================
exports.verifyOTPAndReset = async (req, res) => {
  try {
    const { username, otp, newPassword } = req.body;

    const otpRecord = await Otp.findOne({ username, purpose: 'password_reset' })
      .sort({ createdAt: -1 });

    if (!otpRecord) return res.status(400).json({ error: 'OTP not found or expired' });

    // Check if expired
    if (otpRecord.expiresAt < Date.now()) {
      await Otp.deleteMany({ username, purpose: 'password_reset' });
      return res.status(400).json({ error: 'OTP expired' });
    }

    const isMatch = await bcrypt.compare(otp, otpRecord.otpHash);
    if (!isMatch) return res.status(400).json({ error: 'Invalid OTP' });

    // Update password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const user = await User.findOneAndUpdate(
      { username },
      { password: hashedPassword, $push: { mailHistory: {
        subject: 'Password Reset Successful',
        message: 'Your password has been successfully reset.',
        status: 'success'
      }}},
      { new: true }
    );

    // Remove OTP
    await Otp.deleteMany({ username, purpose: 'password_reset' });

    res.json({ message: 'Password reset successful' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// ================= Logout =================
exports.logout = async (req, res) => {
  try {
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // match JWT expiry (1 day)
    await BlacklistedToken.create({ token: req.token, expiresAt });
    res.json({ message: 'Logged out successfully' });
  } catch {
    res.status(500).json({ error: 'Server error during logout' });
  }
};
