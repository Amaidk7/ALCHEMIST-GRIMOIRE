const ChatHistory = require('../models/ChatHistory');
const { generateAIResponse } = require('../services/aiService');

exports.sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    
    let chatHistory = await ChatHistory.findOne({ user: req.user.id });
    if (!chatHistory) {
      chatHistory = await ChatHistory.create({
        user: req.user.id,
        messages: [],
      });
    }
    
    chatHistory.messages.push({
      role: 'user',
      content: message,
    });
    
    const aiResponse = await generateAIResponse(message, chatHistory.messages);
    
    chatHistory.messages.push({
      role: 'assistant',
      content: aiResponse,
    });
    
    await chatHistory.save();
    
    res.json({
      message: aiResponse,
      timestamp: new Date(),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getChatHistory = async (req, res) => {
  try {
    const chatHistory = await ChatHistory.findOne({ user: req.user.id });
    res.json(chatHistory || { messages: [] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.clearChatHistory = async (req, res) => {
  try {
    await ChatHistory.findOneAndUpdate(
      { user: req.user.id },
      { messages: [] },
      { upsert: true }
    );
    res.json({ message: 'Chat history cleared' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};