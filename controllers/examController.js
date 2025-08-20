const Exam = require("../Model/Exam");
const fs = require("fs");
const path = require("path");

// CREATE Exam
exports.createExam = async (req, res) => {
  try {
    const exam = new Exam(req.body);

    if (req.file) {
      exam.syllabusPdf = `/uploads/pdf/${req.file.filename}`;
    }
    await exam.save();
    res.status(201).json(exam);
  } catch (err) {
    console.log(err);

    res.status(400).json({ error: err.message });
  }
};

exports.getPdf = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam || !exam.syllabusPdf) {
      return res.status(404).json({ message: "Syllabus not found" });
    }
    // absolute file path
    const filePath = path.join(__dirname, "..", exam.syllabusPdf);

    res.download(filePath, "syllabus.pdf", (err) => {
      if (err) {
        console.error("Error downloading file:", err);
        res.status(500).json({ message: "Error downloading syllabus" });
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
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
    const exam = await Exam.findById(req.params.id);
    if (!exam) return res.status(404).json({ message: "Exam not found" });

    // If new file uploaded, delete old one
    if (req.file) {
      if (exam.syllabusPdf) {
        const oldPath = path.join(__dirname, "..", exam.syllabusPdf);

        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
          console.log("Deleted old PDF:", oldPath);
        } else {
          console.log("Old file not found:", oldPath);
        }
      }
      req.body.syllabusPdf = `/uploads/pdf/${req.file.filename}`;
    }

    const updated = await Exam.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) return res.status(404).json({ error: "Exam not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE Exam
exports.deleteExam = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) return res.status(404).json({ message: "Exam not found" });

    // Delete PDF file if exists
    if (exam.syllabusPdf) {
      const filePath = path.join(__dirname, "..", exam.syllabusPdf);
      fs.unlink(filePath, (err) => {
        if (err) res.json("Failed to delete PDF:", err.message);
      });
    }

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
