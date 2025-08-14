const express = require('express');
const multer = require('multer');
const controller = require('../controllers/participantController');
const router = express.Router();
const authController = require('../controllers/AuthController')

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter(req, file, cb) {
    if (!file.originalname.match(/\.(jpg|jpeg|png)$/i)) {
      return cb(new Error('Only .jpg, .jpeg, or .png images are allowed'));
    }
    cb(null, true);
  }
});

router.post('/register', authController.register); // for adding new admins/staff
router.post('/login', authController.login);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.verifyOTPAndReset);

router.post('/register', upload.single('profilePhoto'), controller.registerParticipant);
router.get('/', controller.getParticipants);
router.get('/:id', controller.getParticipant);
router.put('/:id', controller.updateParticipant);
router.delete('/:id', controller.deleteParticipant);
router.patch('/:id/cancel', controller.cancelParticipant);
router.patch('/:id/reject', controller.rejectParticipant);
router.get('/dashboard', controller.getParticipantsForDashboard);




module.exports = router;
