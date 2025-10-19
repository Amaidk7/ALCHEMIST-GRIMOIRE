const express = require('express');
const {
  getAuthUrl,
  handleCallback,
  syncCalendar,
  addEvent,
} = require('../controllers/calendarController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/auth-url', protect, getAuthUrl);
router.get('/callback', handleCallback);
router.post('/sync', protect, syncCalendar);
router.post('/event', protect, addEvent);

module.exports = router;