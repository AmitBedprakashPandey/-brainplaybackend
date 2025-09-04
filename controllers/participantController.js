import sharp from "sharp";
import Participant from "../Model/Participant.js";
import { transporter } from "../controllers/mailController.js";
import { generateInvoiceHTML } from "./Template/invoiceTemplate.js";
import puppeteer from "puppeteer";
// Compress & Base64 conversion function

// CREATE & AUTO EMAIL
export const registerParticipant = async (req, res) => {
  try {
    const newData = new Participant(req.body);
    await Participant.create(req.body);

    res.status(201).json(newData);

    const html = generateInvoiceHTML(newData);

    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });
    const pdfBuffer = await page.pdf({ format: "A4", printBackground: true });
    await browser.close();

    transporter
      .sendMail({
        from: `Interschoolosf <${process.env.EMAIL_USER}>`,
        to: newData.email,
        subject: `Interschoolosf in registration successfully`,
        html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5;">
          <h2 style="color: #4CAF50;">Registration Successful 🎉</h2>
          <p>Hello <strong>${newData.fullName}</strong>,</p>
          <p>Your registration was successful! Welcome to our platform.</p>
          <p style="margin-top: 20px;">Best regards,<br><b>The Interschoolosf Team</b></p>
        </div>
      `,
        attachments: [
          {
            filename: "IOSF-Invoice.pdf",
            content: pdfBuffer,
            contentType: "application/pdf",
          },
        ],
      })
      .then((info) => {
        console.log("Mail sent:", info.messageId);
      })
      .catch((mailErr) => {
        console.error("Error sending registration email:", mailErr);
      });
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: err.message });
  }
};

// READ - Get all
export const getParticipants = async (req, res) => {
  try {
    const participants = await Participant.find();
    res.json(participants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ - Get single
export const getParticipant = async (req, res) => {
  try {
    const participant = await Participant.findById(req.params.id);
    if (!participant) {
      return res.status(404).json({ error: "Participant not found" });
    }
    res.json(participant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
export const updateParticipant = async (req, res) => {
  try {
    const updated = await Participant.findByIdAndUpdate(
      req.body._id,
      req.body,
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ error: "Participant not found" });
    }
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE
export const deleteParticipant = async (req, res) => {
  try {
    const deleted = await Participant.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Participant not found" });
    }
    res.json({ message: "Participant deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CANCEL
export const cancelParticipant = async (req, res) => {
  try {
    const participant = await Participant.findByIdAndUpdate(
      req.params.id,
      { status: "canceled" },
      { new: true }
    );
    if (!participant) {
      return res.status(404).json({ error: "Participant not found" });
    }
    res.json({ message: "Participant canceled", data: participant });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// REJECT / STATUS UPDATE
export const upateStatusParticipant = async (req, res) => {
  try {
    const { status, reason } = req.body;
    const participant = await Participant.findByIdAndUpdate(
      req.params.id,
      { status, reason },
      { new: true }
    );
    if (!participant) {
      return res.status(404).json({ error: "Participant not found" });
    }
    res.json(participant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Dashboard
export const getParticipantsForDashboard = async (req, res) => {
  try {
    const participants = await Participant.find();
    res.json(participants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Test mail
export const testmail = async (req, res) => {
  return;
};
