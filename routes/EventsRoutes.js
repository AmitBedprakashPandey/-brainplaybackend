const express = require('express');
const controller = require('../controllers/EventController');
const router = express.Router();
const apiKeyAuth = require('../controllers/MildelwarController/apiKeyMiddleware');


router.post('/', controller.createEvents);
router.get('/', controller.fetchEvents);
router.put('/:id', controller.updateEvents);
router.delete('/:id', controller.deleteEvents);
router.get('/get', apiKeyAuth, controller.fetchEventsForWeb); 


module.exports = router;
