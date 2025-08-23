const express = require('express');
const controller = require('../controllers/examController');
const router = express.Router();
const multer = require('multer');
const apiKeyAuth = require('../controllers/MildelwarController/apiKeyMiddleware');
const authMiddleware = require('../controllers/MildelwarController/authMiddleware').verifyToken;
// ✅ Multer memory storage (no local storage)
const storage = multer.memoryStorage();
const upload = multer({ storage });





// Routes
router.get('/get', apiKeyAuth, controller.getAllExamsForWeb);                                     // Get all exams for web

router.post('/',upload.single("file"),authMiddleware, controller.createExam);           // Create exam with PDF
router.get('/',authMiddleware, controller.getExams);                                     // Get all exams
router.get('/:id',authMiddleware, controller.getExam);                                    // Get single exam
router.get('/:id/pdf',authMiddleware, controller.getPdf);                                 // Download PDF directly
router.put('/:id',authMiddleware,upload.single("file"), controller.updateExam);          // Update exam + optional PDF
router.delete('/:id',authMiddleware, controller.deleteExam);                              // Delete exam
router.get('/category/:category',authMiddleware, controller.getExamsByCategory);          // Filter by category
router.get('/status/published',authMiddleware, controller.getPublishedExams);             // Published exams

module.exports = router;
