const { sendEmail } = require('../config/email');

exports.sendReminderEmail = async (userEmail, medicineName, time) => {
  const subject = `Medicine Reminder: ${medicineName}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #8B5CF6;">🔮 Alchemist's Reminder</h2>
      <p>It's time to take your <strong>${medicineName}</strong>!</p>
      <p>Scheduled time: <strong>${time}</strong></p>
      <p>Stay healthy and keep up the great work! ✨</p>
      <hr style="border: 1px solid #E5E7EB;">
      <p style="color: #6B7280; font-size: 12px;">
        This is an automated reminder from Alchemist's Grand Grimoire
      </p>
    </div>
  `;
  
  await sendEmail(userEmail, subject, html);
};

exports.sendWelcomeEmail = async (userEmail, userName) => {
  const subject = 'Welcome to Alchemist\'s Grand Grimoire!';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #8B5CF6;">🎪 Welcome to the Circus, ${userName}!</h2>
      <p>Thank you for joining Alchemist's Grand Grimoire.</p>
      <p>We're here to help you manage your medicines with magical precision!</p>
      <p>Get started by adding your first elixir to your grimoire.</p>
      <p>Stay mystical! ✨</p>
    </div>
  `;
  
  await sendEmail(userEmail, subject, html);
};