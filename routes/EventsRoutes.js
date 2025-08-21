const express = require('express');
const controller = require('../controllers/EventController');
const router = express.Router();



router.post('/', controller.createEvents);
router.get('/', controller.fetchEvents);
router.put('/:id', controller.updateEvents);
router.delete('/:id', controller.deleteEvents);



module.exports = router;
