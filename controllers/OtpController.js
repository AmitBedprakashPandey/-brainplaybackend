const OTP = require("../Model/Otp");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");

// Utility: Generate 6-digit OTP

const transporter = nodemailer.createTransport({
  host: process.env.SMPT_HOST,
  secure: true,
  port: process.env.SMPT_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const generateOtp = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

// Send OTP
exports.sendOtp = async (req, res) => {
  try {
    const { username, purpose } = req.body;

    if (!username)
      return res.status(400).json({ error: "Username/email required" });

    const otp = generateOtp();
    const otpHash = await bcrypt.hash(otp, 10);

    const newData = new OTP({ purpose, otpHash, username });

    // Save OTP to DB
    await OTP.create(newData);

    const mailOptions = {
      from: `"InterschoolOSF Verification" <${process.env.EMAIL_USER}>`,
      to: username,
      subject: `🔐 Your OTP Code for Verification`,
      text: `Hi ${username}, your One-Time Password (OTP) is: ${otp}. This OTP will expire in 3 minutes.`,
      html: `
    <p>Hi ${username},</p>
    <p>Your One-Time Password (OTP) is:</p>
    <h2 style="color:#2c3e50;">${otp}</h2>
    <p>This OTP will expire in <strong>3 minutes</strong>. Please do not share it with anyone.</p>
    <br/>
    <small>If you did not request this, please ignore this email.</small>
  `,
    };

    await transporter.sendMail(mailOptions);

    // Optional: Send OTP via email (Nodemailer)
    console.log(`OTP for ${username}: ${otp}`);
    // sendEmail(username, otp); // Implement your email function

    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to send OTP" });
  }
};

// Verify OTP
exports.verifyOtp = async (req, res) => {
  try {
    const { username, otp, purpose } = req.body;

    
    if (!username || !otp)
      return res.status(400).json({ error: "Username and OTP required" });

    const record = await OTP.findOne({ username, purpose });
    if (!record)
      return res.status(400).json({ error: "OTP not found or expired" });

    const isValid = await bcrypt.compare(otp, record.otpHash);
    if (!isValid) return res.status(400).json({ error: "Invalid OTP" });

    const mailOptions = {
      from: `"InterschoolOSF Verification" <${process.env.EMAIL_USER}>`,
      to: username,
      subject: `✅ ${username}, your verification is complete!`,
      text: `Hi ${username}, your account has been successfully verified. Welcome aboard!`,
      html: `
    <p>Hi ${username},</p>
    <p>Your account has been successfully verified.</p>
    <p>We’re excited to have you on board!</p>
    <br/>
    <small>If this wasn't you, please contact our support team immediately.</small>
  `,
    };
console.log("OTP verification passed, preparing to send email...");
    await new Promise((resolve) => setTimeout(resolve, 5000)); // 2-second delay
    console.log("Delay done, sending email...");
    await transporter.sendMail(mailOptions);
console.log("Email sent successfully");
    // OTP verified → delete record
    await OTP.deleteOne({ _id: record._id });
    console.log("Deleted OTP record");
console.log("verifyed");

    res.json({ message: "OTP verified successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to verify OTP" });
  }
};
