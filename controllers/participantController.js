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
    // Create participant
    
    console.log(req.body);
    
    const newData= new Participant(req.body)

    await Participant.create(req.body);
    
    res.status(201).json(newData);
    } catch (err) {
      console.log(err);
      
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
   
    const updated = await Participant.findByIdAndUpdate(req.body._id,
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
exports.upateStatusParticipant = async (req, res) => {
  try {
    const {status,reason} = req.body
    
    const participant = await Participant.findByIdAndUpdate(
      req.params.id,
      { status:status,reason:reason },
      { new: true }
    );
    if (!participant)
      return res.status(404).json({ error: "Participant not found" });
    res.json(participant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getParticipantsForDashboard = async (req, res) => {
  try {
    const participants = await Participant.find();
    res.json(participants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.testmail=async(req,res)=>{
  return
}