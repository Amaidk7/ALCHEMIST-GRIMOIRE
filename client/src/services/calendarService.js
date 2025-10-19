import api from './api';

export const calendarService = {
  async syncWithGoogleCalendar(accessToken) {
    const response = await api.post('/calendar/sync', { accessToken });
    return response.data;
  },

  async getCalendarEvents() {
    const response = await api.get('/calendar/events');
    return response.data;
  },

  async addEventToCalendar(eventData) {
    const response = await api.post('/calendar/event', eventData);
    return response.data;
  }
};