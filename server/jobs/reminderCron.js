const cron = require('node-cron');
const { checkUpcomingReminders } = require('../services/notificationService');

exports.startReminderCron = () => {
  // Run every minute to check for reminders
  cron.schedule('* * * * *', async () => {
    console.log('Checking for reminders...');
    try {
      await checkUpcomingReminders();
    } catch (error) {
      console.error('Reminder cron error:', error);
    }
  });
  
  console.log('✅ Reminder cron job started');
};