const express = require('express');
const {
  sendMessage,
  getChatHistory,
  clearChatHistory,
} = require('../controllers/chatbotController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/message', sendMessage);
router.get('/history', getChatHistory);
router.delete('/history', clearChatHistory);

module.exports = router;