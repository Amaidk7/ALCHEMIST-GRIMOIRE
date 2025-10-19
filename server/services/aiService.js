const axios = require('axios');

exports.generateAIResponse = async (userMessage, chatHistory) => {
  try {
    // Mock AI responses for demo purposes
    const responses = [
      "🔮 The mystical forces suggest maintaining your current schedule for optimal wellness!",
      "✨ Based on your adherence patterns, you're doing wonderfully! Keep up the great work!",
      "🌟 I sense you might benefit from setting reminders 5 minutes earlier to improve adherence.",
      "💫 Your dedication to your health is admirable! The stars are aligned in your favor.",
      "🎪 Remember, consistency is the key to magical wellness. You're on the right path!",
      "🔮 Would you like me to analyze your weekly adherence trends?",
      "✨ I can help you optimize your medicine schedule. What time works best for you?",
      "🌟 Your wellness journey is progressing beautifully! Keep shining!",
    ];
    
    // Simple keyword-based response selection
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('help') || lowerMessage.includes('how')) {
      return "✨ I'm here to help! I can assist you with medicine schedules, adherence tracking, predictions, and wellness tips. What would you like to know?";
    } else if (lowerMessage.includes('forgot') || lowerMessage.includes('miss')) {
      return "🔮 Don't worry! Missing a dose occasionally happens. Try to take it as soon as you remember, unless it's almost time for your next dose. I can help set up better reminders!";
    } else if (lowerMessage.includes('predict') || lowerMessage.includes('future')) {
      return "💫 Based on your current adherence pattern, I predict you'll maintain excellent wellness this week! Keep following your schedule.";
    } else if (lowerMessage.includes('thank')) {
      return "🎪 You're very welcome! I'm always here to support your wellness journey!";
    }
    
    // Return random response for other messages
    return responses[Math.floor(Math.random() * responses.length)];
    
    // For production, you would use OpenAI API:
    /*
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are a mystical AI assistant helping users manage their medicines.' },
          ...chatHistory.map(msg => ({ role: msg.role, content: msg.content })),
          { role: 'user', content: userMessage }
        ],
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data.choices[0].message.content;
    */
  } catch (error) {
    console.error('AI Service Error:', error);
    return "✨ I'm having trouble connecting to the mystical realm right now. Please try again!";
  }
};