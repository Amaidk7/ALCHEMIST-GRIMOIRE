const cron = require('node-cron');
const Reminder = require('../models/Reminder');  // <-- Corrected path (one level up)
const User = require('../models/User');          // If you need User model, also one level up

// Example email sender utility (make sure you have this implemented)
// const sendEmail = require('../utils/sendEmail');

cron.schedule('* * * * *', async () => {
  try {
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}`;

    // Find reminders for current time, enabled and populate user & medicine details
    const reminders = await Reminder.find({
      time: currentTime,
      enabled: true,
    })
      .populate('user')
      .populate('medicine');

    for (const reminder of reminders) {
      const userEmail = reminder.user.email;
      const medicineName = reminder.medicine.name;

      // Example: Send email if type is email or both
      if (reminder.type === 'email' || reminder.type === 'both') {
        // await sendEmail({
        //   to: userEmail,
        //   subject: `Medicine Reminder: ${medicineName}`,
        //   text: `It's time to take your medicine: ${medicineName}`,
        // });
        console.log(`Send email to ${userEmail} to take ${medicineName}`);
      }

      // TODO: Add push notification or other reminder methods here
    }
  } catch (error) {
    console.error('Error running reminder scheduler:', error);
  }
});
