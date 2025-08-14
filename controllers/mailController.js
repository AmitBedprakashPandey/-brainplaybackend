const nodemailer = require('nodemailer');
const Participant = require('../Model/Participant');

// Email setup (Gmail example)
const transporter = nodemailer.createTransport({
  host:process.env.SMPT_HOST,
  // service: 'gmail',
  secure:true,
  port:process.env.SMPT_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },tls: {
    rejectUnauthorized: false, // optional: bypass strict SSL check
  }
});

// Send and update DB helper
async function sendAndStoreMail(participant, subject, message, statusType) {
  await transporter.sendMail({
    from: `"BrainPlay Events" <${process.env.EMAIL_USER}>`,
    to: participant.emailAddress,
    subject,
    text: message
  });

  participant.mailHistory.push({
    subject,
    message,
    status: statusType,
    sentAt: new Date()
  });

  await participant.save();
  return participant;
}


// Registration success email
exports.sendRegistrationEmail = async (participant) => {
  const message = `Hello ${participant.fullName},\n\n` +
    `Thank you for registering for BrainPlay Events! We’re excited to see you participate.\n\n` +
    `Best regards,\nBrainPlay Team`;
  return sendAndStoreMail(participant, 'BrainPlay Registration Confirmation', message);
};

// Cancel email
exports.sendCancelEmail = async (req, res) => {
  try {
    const participant = await Participant.findById(req.params.id);
    if (!participant) return res.status(404).json({ error: 'Participant not found' });

    const message = `Hello ${participant.fullName},\n\n` +
      `We regret to inform you that your participation in BrainPlay Events has been canceled.\n\n` +
      `Best regards,\nBrainPlay Team`;

    await sendAndStoreMail(participant, 'Event Cancellation Notice', message);

    participant.status = 'canceled';
    await participant.save();

    res.json({ message: 'Cancel email sent', data: participant });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Reject email
exports.sendRejectEmail = async (req, res) => {
  try {
    const participant = await Participant.findById(req.params.id);
    if (!participant) return res.status(404).json({ error: 'Participant not found' });

    const message = `Hello ${participant.fullName},\n\n` +
      `We regret to inform you that your registration has been rejected.\n\n` +
      `Best regards,\nBrainPlay Team`;

    await sendAndStoreMail(participant, 'Registration Rejection Notice', message);

    participant.status = 'rejected';
    await participant.save();

    res.json({ message: 'Reject email sent', data: participant });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Postpone email
exports.sendPostponeEmail = async (req, res) => {
  try {
    const participant = await Participant.findById(req.params.id);
    if (!participant) return res.status(404).json({ error: 'Participant not found' });

    const message = `Hello ${participant.fullName},\n\n` +
      `We want to inform you that the event has been postponed. We’ll update you with the new date soon.\n\n` +
      `Best regards,\nBrainPlay Team`;

    await sendAndStoreMail(participant, 'Event Postponement Notice', message);

    res.json({ message: 'Postpone email sent', data: participant });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Bulk Postpone
exports.bulkPostponeEmail = async (req, res) => {
  try {
    const participants = await Participant.find();
    if (participants.length === 0) return res.status(404).json({ error: 'No participants found' });

    const message = `Hello,\n\nWe want to inform you that the event has been postponed. We’ll update you with the new date soon.\n\nBest regards,\nBrainPlay Team`;

    for (let p of participants) {
      await sendAndStoreMail(p, 'Event Postponement Notice', message, 'postpone');
    }

    res.json({ message: `Postpone emails sent to ${participants.length} participants` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Bulk Cancel
exports.bulkCancelEmail = async (req, res) => {
  try {
    const participants = await Participant.find({ status: { $ne: 'canceled' } });
    if (participants.length === 0) return res.status(404).json({ error: 'No participants to cancel' });

    const message = `Hello,\n\nWe regret to inform you that your participation in BrainPlay Events has been canceled.\n\nBest regards,\nBrainPlay Team`;

    for (let p of participants) {
      await sendAndStoreMail(p, 'Event Cancellation Notice', message, 'cancel');
      p.status = 'canceled';
      await p.save();
    }

    res.json({ message: `Cancel emails sent to ${participants.length} participants` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const mailOptions = {
  from:  process.env.EMAIL_USER, // sender address
  to: 'kumartechinfo92@gmial.com', // list of receivers
  subject: 'Test Email from Node.js', // Subject line
  text: 'Hello! This is a test email sent using Nodemailer.', // plain text body
  html: '<b>Hello! This is a test email sent using Nodemailer.</b>', // html body
};

exports.testmail= async (req,res)=>{
  transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log(error);
    
    res.json({error:"email not send"})
  } else {
    res.json({message:"email send"})
    console.log('Email sent: ' + info.response);
  }
});
}