const express = require('express');
const controller = require('../controllers/schoolController');
const router = express.Router();
const apiKeyMiddleware = require("../controllers/MildelwarController/apiKeyMiddleware")
router.post('/save',apiKeyMiddleware, controller.createSchool);

router.post('/', controller.createSchool);
router.get('/', controller.getSchools);
router.get('/:id', controller.getSchool);
router.put('/:id', controller.updateSchool);
router.delete('/:id', controller.deleteSchool);
router.get('/status/:status', controller.getSchoolsByStatus);
router.get('/status/active', controller.getActiveSchools);

module.exports = router;