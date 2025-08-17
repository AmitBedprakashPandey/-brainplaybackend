const express = require('express');
const controller = require('../controllers/paymentController');
const router = express.Router();

router.post('/', controller.createPayment);
router.get('/', controller.getPayments);
router.get('/:id', controller.getPayment);
router.put('/:id', controller.updatePayment);
router.delete('/:id', controller.deletePayment);
router.get('/status/:status', controller.getPaymentsByStatus);
router.get('/student/:studentId', controller.getPaymentsByStudent);
router.get('/school/:schoolId', controller.getPaymentsBySchool);

module.exports = router;