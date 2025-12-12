const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const eventsController = require('../controllers/eventsController');

router.get('/', auth, eventsController.getEvents);
router.post('/', auth, eventsController.createEvent);
router.put('/:id', auth, eventsController.updateEvent);
router.delete('/:id', auth, eventsController.deleteEvent);

module.exports = router;
