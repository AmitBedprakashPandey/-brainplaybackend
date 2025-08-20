const express = require('express');
const controller = require('../controllers/examController');
const router = express.Router();
const multer = require('multer');
const path = require('path');

// ✅ Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/pdf"); // make sure uploads/ exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

router.post('/',upload.single("file"), controller.createExam);
router.get('/', controller.getExams);
router.get('/:id', controller.getExam);
router.get('/:id/pdf', controller.getPdf);
router.put('/:id', upload.single("file"),controller.updateExam);
router.delete('/:id', controller.deleteExam);
router.get('/category/:category', controller.getExamsByCategory);
router.get('/status/published', controller.getPublishedExams);

module.exports = router;