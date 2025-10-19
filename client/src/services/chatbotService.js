import api from './api';

export const chatbotService = {
  async sendMessage(message) {
    const response = await api.post('/chatbot/message', { message });
    return response.data;
  },

  async getChatHistory() {
    const response = await api.get('/chatbot/history');
    return response.data;
  },

  async clearChatHistory() {
    const response = await api.delete('/chatbot/history');
    return response.data;
  }
};