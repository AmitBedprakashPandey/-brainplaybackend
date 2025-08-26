const Exam = require("../Model/Exam");
const fs = require("fs");
const path = require("path");

// CREATE Exam
exports.createExam = async (req, res) => {
  try {
    const exam = new Exam(req.body);
    if (req.file) {
       const pdfBase64 = req.file.buffer.toString("base64");
      exam.syllabusPdf = `data:${req.file.mimetype};base64,${pdfBase64}`;
    }
    await exam.save();    
    res.status(201).json(2);
  } catch (err) {
    console.log(err);

    res.status(400).json({ error: err.message });
  }
};

exports.getPdf = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam.syllabusPdf) {
      return res.status(404).json({ message: "Syllabus not found" });
    }
    const base64Data = exam.syllabusPdf.split(",")[1];
     const buffer = Buffer.from(base64Data, "base64");

      res.setHeader("Content-Disposition", "attachment; filename=syllabus.pdf");
    res.setHeader("Content-Type", "application/pdf");

      // Send PDF buffer
    res.send(buffer);
    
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

exports.getAllExamsForWeb = async (req, res) => {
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

    console.log(req.body.examType);
    
    if (!exam) return res.status(404).json({ message: "Exam not found" });

    // If new file uploaded, delete old one
    if (req.file) {      
        // Replace PDF with new Base64
      const pdfBase64 = req.file.buffer.toString("base64");
      req.body.syllabusPdf = `data:${req.file.mimetype};base64,${pdfBase64}`;    
    }

    const updated = await Exam.findByIdAndUpdate(req.params.id, req.body, {new: true,});
    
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
