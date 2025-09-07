import dotenv from "dotenv";
dotenv.config();
import nodemailer from "nodemailer";
import Participant from "../Model/Participant.js";
import { generateInvoiceHTML } from "./Template/invoiceTemplate.js";
import puppeteer from "puppeteer";
import FeesSendMailModel from "../Model/FeesSendMail.js";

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

export async function transporterVerify(req, res) {
  try {
    await transporter.verify();
    res.status(200).json("Server is ready to take our messages");
    console.log("Server is ready to take our messages");
  } catch (err) {
    res.status(403).json("Server is not ready to take our messages");
    console.error("Verification failed", err);
  }
}

export const fetchAllRecepit = async(req,res)=>{
  try {
    const data = await FeesSendMailModel.find()
    res.status(200).json(data)
  } catch (error) {
    console.log(error);    
    res.status(400).json("fetch all recepit failed")
  }
}

export const sendFeesRecepit = async (req, res) => {
  try {
    const newMail = new FeesSendMailModel(req.body);

    const participant = await Participant.findById(newMail.studentid);
    const data = new Participant(participant);

    // 1. Generate HTML
    const html = generateInvoiceHTML(data);

    // 2. Convert to PDF
    const browser = await puppeteer.launch({
           args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });
    const pdfBuffer = await page.pdf({ format: "A4", printBackground: true });
    await browser.close();

    await transporter
      .sendMail({
        from: `interschoolosf <${process.env.EMAIL_USER}>`,
        to: newMail.to,
        subject: newMail.subject,
        text: newMail.body,
        attachments: [
          {
            filename: "isof_fees.pdf",
            content: pdfBuffer,
            contentType: "application/pdf",
          },
        ],
      })
      .then(async (info) => {
        if(info.messageId){
          const mail =   await FeesSendMailModel.create(req.body)
          res.status(200).json(mail);
          console.log("Mail sent:", info.messageId);
        }
      })
      .catch((mailErr) => {
        res.status(400).json({ message: "Send email failed" });
        console.error("Error sending registration email:", mailErr);
      });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error sending invoice");
  }
};
