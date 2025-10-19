import api from './api';

export const reminderService = {
  async getAllReminders() {
    const response = await api.get('/reminder');
    return response.data;
  },

  async createReminder(reminderData) {
    const response = await api.post('/reminder', reminderData);
    return response.data;
  },

  async updateReminder(id, reminderData) {
    const response = await api.put(`/reminder/${id}`, reminderData);
    return response.data;
  },

  async deleteReminder(id) {
    const response = await api.delete(`/reminder/${id}`);
    return response.data;
  },

  async getUpcomingReminders() {
    const response = await api.get('/reminder/upcoming');
    return response.data;
  }
};