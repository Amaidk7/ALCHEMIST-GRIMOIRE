const Reminder = require('../models/Reminder');
const User = require('../models/User');
const { sendReminderEmail } = require('./emailService');

exports.sendNotification = async (reminder) => {
  try {
    const user = await User.findById(reminder.user);
    const medicine = reminder.medicine;
    
    if (reminder.type === 'email' || reminder.type === 'both') {
      await sendReminderEmail(user.email, medicine.name, reminder.time);
    }
    
    // Additional notification logic can be added here
    console.log(`Notification sent for ${medicine.name} at ${reminder.time}`);
  } catch (error) {
    console.error('Notification error:', error);
  }
};

exports.checkUpcomingReminders = async () => {
  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  
  const reminders = await Reminder.find({
    time: currentTime,
    enabled: true,
  }).populate('medicine user');
  
  for (const reminder of reminders) {
    await this.sendNotification(reminder);
  }
};