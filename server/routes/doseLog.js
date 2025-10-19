const express = require('express');
const {
  getAllDoseLogs,
  createDoseLog,
  updateDoseLog,
  getDoseLogsByDate,
} = require('../controllers/doseLogController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/date-range', getDoseLogsByDate);

router.route('/')
  .get(getAllDoseLogs)
  .post(createDoseLog);

router.route('/:id')
  .put(updateDoseLog);

module.exports = router;