const express = require('express');
const controller = require('../controllers/examController');
const router = express.Router();

router.post('/', controller.createExam);
router.get('/', controller.getExams);
router.get('/:id', controller.getExam);
router.put('/:id', controller.updateExam);
router.delete('/:id', controller.deleteExam);
router.get('/category/:category', controller.getExamsByCategory);
router.get('/status/published', controller.getPublishedExams);

module.exports = router;