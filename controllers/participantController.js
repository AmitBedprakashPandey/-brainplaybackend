const sharp = require("sharp");
const Participant = require("../Model/Participant");
// Compress & Base64 conversion function (same as before)
async function bufferToBase64Max600KB(buffer, format) {
  let quality = 100;
  let outputBuffer = await sharp(buffer)
    .toFormat(format === "jpg" ? "jpeg" : format)
    .jpeg({ quality })
    .toBuffer();

  while (outputBuffer.length > 600 * 1024 && quality > 10) {
    quality -= 5;
    outputBuffer = await sharp(buffer)
      .toFormat(format === "jpg" ? "jpeg" : format)
      .jpeg({ quality })
      .toBuffer();
  }

  return `data:image/${format};base64,${outputBuffer.toString("base64")}`;
}

// CREATE & AUTO EMAIL
exports.registerParticipant = async (req, res) => {
  try {
    let profilePhotoBase64 = null;

    if (req.file) {
      const ext = req.file.originalname.split(".").pop().toLowerCase();
      profilePhotoBase64 = await bufferToBase64Max600KB(req.file.buffer, ext);
    }

    if (req.body.profilePhotoBase64) {
      const matches = req.body.profilePhotoBase64.match(
        /^data:image\/(jpeg|jpg|png);base64,(.+)$/
      );
      if (!matches)
        return res.status(400).json({ error: "Invalid Base64 image format" });

      const ext = matches[1];
      const base64Data = matches[2];
      const buffer = Buffer.from(base64Data, "base64");
      profilePhotoBase64 = await bufferToBase64Max600KB(buffer, ext);
    }

    // Create participant
    const participant = new Participant({
      fullName: req.body.fullName,
      emailAddress: req.body.emailAddress,
      age: req.body.age,
      class: req.body.class,
      category: req.body.category,
      schoolName: req.body.schoolName,
      profilePhoto: profilePhotoBase64,
      academicCompetitions: req.body.academicCompetitions || [],
      sportsTournaments: req.body.sportsTournaments || [],
      termsAccepted: req.body.termsAccepted,
    });

    await participant.save();

    await mailController.sendCancelEmail(participant);

    res
      .status(201)
      .json({
        message: "Registration successful and email sent",
        data: participant,
      });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// READ - Get all
exports.getParticipants = async (req, res) => {
  try {
    const participants = await Participant.find();
    res.json(participants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ - Get single
exports.getParticipant = async (req, res) => {
  try {
    const participant = await Participant.findById(req.params.id);
    if (!participant)
      return res.status(404).json({ error: "Participant not found" });
    res.json(participant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateParticipant = async (req, res) => {
  try {
    const updated = await Participant.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated)
      return res.status(404).json({ error: "Participant not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE
exports.deleteParticipant = async (req, res) => {
  try {
    const deleted = await Participant.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ error: "Participant not found" });
    res.json({ message: "Participant deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CANCEL
exports.cancelParticipant = async (req, res) => {
  try {
    const participant = await Participant.findByIdAndUpdate(
      req.params.id,
      { status: "canceled" },
      { new: true }
    );
    if (!participant)
      return res.status(404).json({ error: "Participant not found" });
    res.json({ message: "Participant canceled", data: participant });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// REJECT
exports.rejectParticipant = async (req, res) => {
  try {
    const participant = await Participant.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );
    if (!participant)
      return res.status(404).json({ error: "Participant not found" });
    res.json({ message: "Participant rejected", data: participant });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getParticipantsForDashboard = async (req, res) => {
  try {
    const participants = await Participant.find().lean();

    // Add latest email info
    const formatted = participants.map(p => {
      let latestMail = null;

      if (p.mailHistory && p.mailHistory.length > 0) {
        // Sort mailHistory by sentAt DESC
        latestMail = [...p.mailHistory].sort((a, b) => new Date(b.sentAt) - new Date(a.sentAt))[0];
      }

      return {
        ...p,
        latestMail // { subject, message, status, sentAt }
      };
    });

    // Sort participants by latest mail date DESC
    formatted.sort((a, b) => {
      const dateA = a.latestMail ? new Date(a.latestMail.sentAt) : 0;
      const dateB = b.latestMail ? new Date(b.latestMail.sentAt) : 0;
      return dateB - dateA;
    });

    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.testmail=async(req,res)=>{
  return
}