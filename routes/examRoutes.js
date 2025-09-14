import express from "express";
import * as controller from "../controllers/examController.js";
import multer from "multer";
import apiKeyAuth from "../controllers/MildelwarController/apiKeyMiddleware.js";
import {verifyToken } from "../controllers/MildelwarController/authMiddleware.js";

const router = express.Router();

// ✅ Multer memory storage (no local storage)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Routes
router.get("/get",controller.getAllExamsForWeb); // Get all exams for web

router.post("/", verifyToken, upload.single("file"), controller.createExam); // Create exam with PDF
router.get("/", verifyToken, controller.getExams); // Get all exams
router.get("/:id", verifyToken,  controller.getExam); // Get single exam
router.get("/:id/pdf", verifyToken,  controller.getPdf); // Download PDF directly
router.put("/:id", verifyToken,  upload.single("file"), controller.updateExam); // Update exam + optional PDF
router.delete("/:id", verifyToken,  controller.deleteExam); // Delete exam
router.get("/category/:category", verifyToken,  controller.getExamsByCategory); // Filter by category
router.get("/status/published", verifyToken,  controller.getPublishedExams); // Published exams

export default router;
