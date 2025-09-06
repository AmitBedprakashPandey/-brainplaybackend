import dotenv from "dotenv";
dotenv.config();
import nodemailer from "nodemailer";
import Participant from "../Model/Participant.js";
import { generateInvoiceHTML } from "./Template/invoiceTemplate.js";
import puppeteer from "puppeteer";
import FeesSendMail from "../Model/FeesSendMail.js";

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

// Send and update DB helper
export async function sendAndStoreMail(
  participant,
  subject,
  message,
  statusType
) {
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
export const sendRegistrationEmail = async (req, res) => {
  const newMail = new FeesSendMail(req.body);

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
    const newMail = new FeesSendMail(req.body);
    const participant = await Participant.findById(newMail.studentid);
    const data = new Participant(participant);

    // Example invoice data
    // const participant = {
    //   fullName: "Amit Kumar",
    //   fatherName: "Rajesh Kumar",
    //   motherName: "Sunita Devi",
    //   dateOfBirth: "04-09-2005",
    //   aadharNumber: "123456789012",
    //   addressLine1: "123 Main Street",
    //   addressLine2: "Near City Mall",
    //   city: "Lucknow",
    //   state: "Uttar Pradesh",
    //   pinCode: "226001",
    //   primaryPhone: "9876543210",
    //   alternatePhone: "9123456780",
    //   fatherPhone: "9876543210",
    //   motherPhone: "9123456780",
    //   email: "amit.kumar@example.com",
    //   gender: "Male",
    //   schoolId: "SCH001",
    //   schoolName: "Delhi Public School",
    //   principalName: "Mr. Sharma",
    //   schoolContactNumber: "0522-123456",
    //   schoolEmail: "principal@dpslucknow.edu",
    //   schoolAddressLine1: "Sector 10, Gomti Nagar",
    //   schoolAddressLine2: "Near City Park",
    //   schoolCity: "Lucknow",
    //   schoolState: "Uttar Pradesh",
    //   schoolPinCode: "226010",
    //   profilePhotoBase64: null,
    //   sportsEvents: [
    //     {
    //       _id: "68b48dc6a9605427e09c8c80",
    //       title: "Cricket Tournament",
    //       description: "Reach before time at the venue on scheduled date.",
    //       category: "sports",
    //       startDate: "2025-12-13",
    //       endDate: "2025-12-20",
    //       registrationDeadline: "2025-10-10",
    //       venue: "Updated Soon",
    //       price: 799,
    //       organizer: "Vishal Kapal",
    //       organizerEmail: "info@interschoolosf.in",
    //       requirements: "Sports wear, Cricket kit, Water Bottle etc.",
    //       prizes: "Trophies, Medals and Cash Prize For Winners",
    //       status: "upcoming",
    //       ageGroups: ["under-12", "under-14", "under-16"],
    //       participationType: "team",
    //       genderRestriction: ["male"],
    //       sportsCategory: "Team Sports",
    //       createdAt: new Date(1756663238193),
    //       updatedAt: new Date(1756933973872),
    //       __v: 0,
    //     },
    //   ],
    //   examsEvents: [
    //     {
    //       _id: "68b490f5a9605427e09c8cfc",
    //       title: "Mathematics",
    //       description:
    //         "The Mathematics Olympiad is a competitive exam designed to challenge young minds and enhance problem-solving skills. It goes beyond regular school curriculum",
    //       duration: "120",
    //       totalQuestions: "50",
    //       perQuestionMarks: "2",
    //       negativeMarks: "0",
    //       price: "349",
    //       subject: "Maths",
    //       passingMarks: "50",
    //       totalMarks: "100",
    //       lastregistereddate: new Date("2025-11-15T00:00:00.000Z"),
    //       examDate: new Date("2025-11-09T00:00:00.000Z"),
    //       status: true,
    //       createdAt: new Date("2025-08-31T18:14:13.802Z"),
    //       updatedAt: new Date("2025-09-03T20:44:48.733Z"),
    //       __v: 0,
    //     },{
    //       _id: "68b490f5a9605427e09cdfdgd8cfc",
    //       title: "Essay writing",
    //       description:
    //         "The Mathematics Olympiad is a competitive exam designed to challenge young minds and enhance problem-solving skills. It goes beyond regular school curriculum",
    //       duration: "120",
    //       totalQuestions: "50",
    //       perQuestionMarks: "2",
    //       negativeMarks: "0",
    //       price: "349",
    //       subject: "Essay writing",
    //       passingMarks: "50",
    //       totalMarks: "100",
    //       lastregistereddate: new Date("2025-11-15T00:00:00.000Z"),
    //       examDate: new Date("2025-11-09T00:00:00.000Z"),
    //       status: true,
    //       createdAt: new Date("2025-08-31T18:14:13.802Z"),
    //       updatedAt: new Date("2025-09-03T20:44:48.733Z"),
    //       __v: 0,
    //     }
    //   ],
    //   type: "school",
    //   initituteName: "ABC Coaching Institute",
    //   intituteHead: "Ravi Shankar",
    //   classStandard: "10",
    //   class: "A",
    //   status: "pending",
    //   reason: "",
    //   agree: true,
    //   orderId: "ORD123456",
    //   book: "book",
    // };

    // 1. Generate HTML
    const html = generateInvoiceHTML(data);

    // 2. Convert to PDF
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });
    const pdfBuffer = await page.pdf({ format: "A4", printBackground: true });
    await browser.close();

    // // 4. Send Email
    await transporter.sendMail({
      from: `interschoolosf <${process.env.EMAIL_USER}>`,
      to: newMail.to,
      subject: newMail.subject ? newMail.subject :"Registration Fees PDF",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5;">
          <h2 style="color: #4CAF50;">Registration Successful 🎉</h2>
          <p>Hello <strong>${newMail.studentname}</strong>,</p>
          <p>Your registration was successful! Welcome to our platform.</p>
          <p style="margin-top: 20px;">Best regards,<br><b>The Interschoolosf Team</b></p>
        </div>
`,
      attachments: [
        {
          filename: "isof_fees.pdf",
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    });

    res.send(html);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error sending invoice");
  }
};
