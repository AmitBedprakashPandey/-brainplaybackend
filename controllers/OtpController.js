import dotenv from "dotenv";
dotenv.config();
import OTP from "../Model/Otp.js";
import bcrypt from "bcrypt";
import nodemailer from "nodemailer";


const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  secure: true,
  port: process.env.SMTP_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});


// Send OTP
export const sendOtp = async (req, res) => {
  try {
    const { username, purpose } = req.body;

    if (!username)return res.status(400).json({ error: "Username/email required" });

    const otp = generateOtp();
    console.log("genrate otp",otp);
    
    const otpHash = await bcrypt.hash(otp, 10);

    const newData = new OTP({ purpose, otpHash, username });

    // Save OTP to DB
    await OTP.create(newData);

    const mailOptions = {
      from: `"InterschoolOSF Verification" <${process.env.EMAIL_USER}>`,
      to: username,
      subject: `🔐 Your OTP Code for Verification`,
      text: `Hi ${username}, your One-Time Password (OTP) is: ${otp}. This OTP will expire in 3 minutes.`,
      html: `<p>Hi ${username},</p>
              <p>Your One-Time Password (OTP) is:</p>
              <h2 style="color:#2c3e50;">${otp}</h2>
              <p>This OTP will expire in <strong>3 minutes</strong>. Please do not share it with anyone.</p>
              <br/>
              <small>If you did not request this, please ignore this email.</small>`,
    };

    await transporter.sendMail(mailOptions);
    
    res.json("OTP sent successfully");
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to send OTP" });
  }
};

// Verify OTP
export const verifyOtp = async (req, res) => {
  try {
    const { username, otp, purpose } = req.body;
          console.log(req.body);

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

    await new Promise((resolve) => setTimeout(resolve, 5000)); // 5-second delay
    await transporter.sendMail(mailOptions);

    // OTP verified → delete record
    await OTP.deleteOne({ _id: record._id });

    res.json({ message: "OTP verified successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to verify OTP" });
  }
};
