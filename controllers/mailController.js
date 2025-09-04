import dotenv from "dotenv";
dotenv.config()
import nodemailer from "nodemailer";
import Participant from "../Model/Participant.js";
import { generateInvoiceHTML } from "./Template/invoiceTemplate.js";
import puppeteer from "puppeteer";

// Email setup (Gmail example)
export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  secure: true,
  port: process.env.SMTP_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function transporterVerify(req,res) {
  try {
  await transporter.verify();
  res.status(200).json("Server is ready to take our messages")
  console.log("Server is ready to take our messages");
} catch (err) {
  res.status(403).json("Server is not ready to take our messages")
  console.error("Verification failed", err);
}
}

// Send and update DB helper
export async function sendAndStoreMail(participant, subject, message, statusType) {
  await transporter.sendMail({
    from: `"Interschoolosf Events" <${process.env.EMAIL_USER}>`,
    to: participant.emailAddress,
    subject,
    text: message,
  });

  participant.mailHistory.push({
    subject,
    message,
    status: statusType,
    sentAt: new Date(),
  });

  await participant.save();
  return participant;
}

// Registration success email
export const sendRegistrationEmail = async (participant) => {
  const message =
    `Hello ${participant.fullName},\n\n` +
    `Thank you for registering for InterschoolOsf Events! We’re excited to see you participate.\n\n` +
    `Best regards,\nInterschoolosf Team`;
  return sendAndStoreMail(
    participant,
    "InterschoolOsf Registration Confirmation",
    message
  );
};

// Cancel email
export const sendCancelEmail = async (req, res) => {
  try {
    const participant = await Participant.findById(req.params.id);
    if (!participant)
      return res.status(404).json({ error: "Participant not found" });

    const message =
      `Hello ${participant.fullName},\n\n` +
      `We regret to inform you that your participation in Interschoolosf Events has been canceled.\n\n` +
      `Best regards,\nBrainPlay Team`;

    await sendAndStoreMail(participant, "Event Cancellation Notice", message);

    participant.status = "canceled";
    await participant.save();

    res.json({ message: "Cancel email sent", data: participant });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Reject email
export const sendRejectEmail = async (req, res) => {
  try {
    const participant = await Participant.findById(req.params.id);
    if (!participant)
      return res.status(404).json({ error: "Participant not found" });

    const message =
      `Hello ${participant.fullName},\n\n` +
      `We regret to inform you that your registration has been rejected.\n\n` +
      `Best regards,\nBrainPlay Team`;

    await sendAndStoreMail(
      participant,
      "Registration Rejection Notice",
      message
    );

    participant.status = "rejected";
    await participant.save();

    res.json({ message: "Reject email sent", data: participant });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Postpone email
export const sendPostponeEmail = async (req, res) => {
  try {
    const participant = await Participant.findById(req.params.id);
    if (!participant)
      return res.status(404).json({ error: "Participant not found" });

    const message =
      `Hello ${participant.fullName},\n\n` +
      `We want to inform you that the event has been postponed. We’ll update you with the new date soon.\n\n` +
      `Best regards,\nBrainPlay Team`;

    await sendAndStoreMail(participant, "Event Postponement Notice", message);

    res.json({ message: "Postpone email sent", data: participant });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Bulk Postpone
export const bulkPostponeEmail = async (req, res) => {
  try {
    const participants = await Participant.find();
    if (participants.length === 0)
      return res.status(404).json({ error: "No participants found" });

    const message = `Hello,\n\nWe want to inform you that the event has been postponed. We’ll update you with the new date soon.\n\nBest regards,\nBrainPlay Team`;

    for (let p of participants) {
      await sendAndStoreMail(
        p,
        "Event Postponement Notice",
        message,
        "postpone"
      );
    }

    res.json({
      message: `Postpone emails sent to ${participants.length} participants`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Bulk Cancel
export const bulkCancelEmail = async (req, res) => {
  try {
    const participants = await Participant.find({
      status: { $ne: "canceled" },
    });
    if (participants.length === 0)
      return res.status(404).json({ error: "No participants to cancel" });

    const message = `Hello,\n\nWe regret to inform you that your participation in Interschoolosf Events has been canceled.\n\nBest regards,\nBrainPlay Team`;

    for (let p of participants) {
      await sendAndStoreMail(p, "Event Cancellation Notice", message, "cancel");
      p.status = "canceled";
      await p.save();
    }

    res.json({
      message: `Cancel emails sent to ${participants.length} participants`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const testmail = async (req, res) => {
  try {
    // Example invoice data
    const invoiceData = {
      id: 12345,
      date: new Date().toLocaleDateString(),
      customer: "Amit Pandey",
      items: [
        { name: "Product A", qty: 2, price: 500 },
        { name: "Product B", qty: 1, price: 1200 },
      ],
    };

    // 1. Generate HTML
    const html = generateInvoiceHTML(invoiceData);

    // 2. Convert to PDF
    // const browser = await puppeteer.launch();
    // const page = await browser.newPage();
    // await page.setContent(html, { waitUntil: "networkidle0" });
    // const pdfBuffer = await page.pdf({ format: "A4", printBackground: true });
    // await browser.close();

    // // 4. Send Email
    // await transporter.sendMail({
    //   from: `"Your Company" <${process.env.EMAIL_USER}>`,
    //   to: "kumartechinfo92@gmail.com",
    //   subject: "Invoice PDF",
    //   text: "Please find attached your invoice.",
    //   attachments: [
    //     {
    //       filename: "invoice.pdf",
    //       content: pdfBuffer,
    //       contentType: "application/pdf",
    //     },
    //   ],
    // });

    res.send(html);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error sending invoice");
  }
};
