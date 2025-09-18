import express from "express";
import * as controller from "../controllers/examController.js";
import multer from "multer";

const router = express.Router();

// ✅ Multer memory storage (no local storage)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Routes
router.get("/get",controller.getAllExamsForWeb); // Get all exams for web

router.post("/",  upload.single("file"), controller.createExam); // Create exam with PDF
router.get("/",  controller.getExams); // Get all exams
router.get("/:id",   controller.getExam); // Get single exam
router.get("/:id/pdf",   controller.getPdf); // Download PDF directly
router.put("/:id",   upload.single("file"), controller.updateExam); // Update exam + optional PDF
router.delete("/:id",   controller.deleteExam); // Delete exam
router.get("/category/:category",   controller.getExamsByCategory); // Filter by category
router.get("/status/published",   controller.getPublishedExams); // Published exams

export default router;
