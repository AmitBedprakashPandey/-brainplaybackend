const Exam = require("../Model/Exam");

// CREATE Exam
exports.createExam = async (req, res) => {
  try {
    
    const exam = new Exam(req.body);
    await exam.save();
    console.log(exam);
    res.status(201).json({
      message: "Exam created successfully",
      data: exam,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// READ - Get all exams
exports.getExams = async (req, res) => {
  try {
    const exams = await Exam.find();
    res.json(exams);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ - Get single exam
exports.getExam = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) return res.status(404).json({ error: "Exam not found" });
    res.json(exam);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE Exam
exports.updateExam = async (req, res) => {
  try {
    const updated = await Exam.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "Exam not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE Exam
exports.deleteExam = async (req, res) => {
  try {
    const deleted = await Exam.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Exam not found" });
    res.json({ message: "Exam deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get exams by category
exports.getExamsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const exams = await Exam.find({ category });
    res.json(exams);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get published exams
exports.getPublishedExams = async (req, res) => {
  try {
    const exams = await Exam.find({ status: "published" });
    res.json(exams);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};