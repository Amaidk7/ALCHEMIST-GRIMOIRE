const express = require('express');
const {
  getAdherenceStats,
  getTrendData,
} = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/adherence', getAdherenceStats);
router.get('/trends', getTrendData);

module.exports = router;