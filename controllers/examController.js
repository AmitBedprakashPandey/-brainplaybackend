import Exam from "../Model/Exam.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CREATE Exam
export const createExam = async (req, res) => {
  try {
    const exam = new Exam(req.body);
    if (req.file) {
      const pdfBase64 = req.file.buffer.toString("base64");
      exam.syllabusPdf = `data:${req.file.mimetype};base64,${pdfBase64}`;
    }
    await exam.save();
    res.status(201).json(exam);
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: err.message });
  }
};

export const getPdf = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam.syllabusPdf) {
      return res.status(404).json({ message: "Syllabus not found" });
    }

    const base64Data = exam.syllabusPdf.split(",")[1];
    const buffer = Buffer.from(base64Data, "base64");

    res.setHeader("Content-Disposition", "attachment; filename=syllabus.pdf");
    res.setHeader("Content-Type", "application/pdf"); 

    res.send(buffer);

    const filePath = path.join(__dirname, "..", exam.syllabusPdf);

    // res.download(filePath, "syllabus.pdf", (err) => {
    //   if (err) {
    //     console.error("Error downloading file:", err);
    //     res.status(500).json({ message: "Error downloading syllabus" });
    //   }
    // }); 
  } catch (error) { 
    res.status(500).json({ message: error.message });
  }
};

// READ - Get all exams
export const getExams = async (req, res) => {
  try {
    
    const exams = await Exam.find();
    res.json(exams);
  console.log(exams.length);
  
  } 
  catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAllExamsForWeb = async (req, res) => {
  try {
    
    const exams = await Exam.find();
      console.log(exams.length);
    res.json(exams);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ - Get single exam
export const getExam = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) return res.status(404).json({ error: "Exam not found" });
    res.json(exam);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE Exam
export const updateExam = async (req, res) => { 
  try {
    const exam = await Exam.findById(req.params.id); 
    console.log(req.body.examType);

    if (!exam) return res.status(404).json({ message: "Exam not found" });

    if (req.file) {
      const pdfBase64 = req.file.buffer.toString("base64");
      req.body.syllabusPdf = `data:${req.file.mimetype};base64,${pdfBase64}`;
    }

    const updated = await Exam.findByIdAndUpdate(req.params.id, req.body, { new: true });

    if (!updated) return res.status(404).json({ error: "Exam not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE Exam
export const deleteExam = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) return res.status(404).json({ message: "Exam not found" });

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
export const getExamsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const exams = await Exam.find({ category });
    res.json(exams);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get published exams
export const getPublishedExams = async (req, res) => {
  try {
    const exams = await Exam.find({ status: "published" });
    res.json(exams);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
