const express = require('express');
const {
  getAllReminders,
  createReminder,
  updateReminder,
  deleteReminder,
  getUpcomingReminders,
} = require('../controllers/reminderController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All routes below require authentication
router.use(protect);

// GET /api/reminders/upcoming
router.get('/upcoming', getUpcomingReminders);

// GET /api/reminders
// POST /api/reminders
router.route('/')
  .get(getAllReminders)
  .post(createReminder);

// PUT /api/reminders/:id
// DELETE /api/reminders/:id
router.route('/:id')
  .put(updateReminder)
  .delete(deleteReminder);

module.exports = router;
