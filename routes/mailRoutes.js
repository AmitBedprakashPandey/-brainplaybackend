const express = require('express');
const router = express.Router();
const mailController = require('../controllers/mailController');

router.post('/:id/cancel', mailController.sendCancelEmail);
router.post('/:id/reject', mailController.sendRejectEmail);
router.post('/:id/postpone', mailController.sendPostponeEmail);
router.get("/test",mailController.testmail)
router.post('/bulk/cancel', mailController.bulkCancelEmail);
router.post('/bulk/postpone', mailController.bulkPostponeEmail);

module.exports = router;