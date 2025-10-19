const { calendar } = require('../config/googleCalendar');

exports.createMedicineEvent = async (medicine, time) => {
  try {
    const event = {
      summary: `💊 ${medicine.name}`,
      description: `Take ${medicine.dosage} - ${medicine.instructions || 'No special instructions'}`,
      start: {
        dateTime: time,
        timeZone: 'UTC',
      },
      end: {
        dateTime: new Date(new Date(time).getTime() + 15 * 60000).toISOString(),
        timeZone: 'UTC',
      },
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'popup', minutes: 10 },
          { method: 'email', minutes: 30 },
        ],
      },
    };
    
    const response = await calendar.events.insert({
      calendarId: 'primary',
      resource: event,
    });
    
    return response.data;
  } catch (error) {
    console.error('Calendar Service Error:', error);
    throw error;
  }
};

exports.syncMedicineSchedule = async (medicines) => {
  try {
    const events = [];
    
    for (const medicine of medicines) {
      for (const time of medicine.times) {
        const event = await this.createMedicineEvent(medicine, time);
        events.push(event);
      }
    }
    
    return events;
  } catch (error) {
    console.error('Calendar Sync Error:', error);
    throw error;
  }
};