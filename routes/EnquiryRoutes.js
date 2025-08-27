const express = require('express');
const controller = require('../controllers/EnquiryController');
const router = express.Router();
const apiKeyAuth = require('../controllers/MildelwarController/apiKeyMiddleware');

router.post('/save', apiKeyAuth, controller.createEnquiry);

router.post('/', controller.createEnquiry);
router.get('/', controller.fetchEnquiry);
router.put('/:id', controller.updateEnquiry);
router.delete('/:id', controller.deleteEnquiry);


module.exports = router;
