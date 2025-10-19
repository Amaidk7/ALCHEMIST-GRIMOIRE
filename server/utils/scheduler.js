exports.parseTime = (timeString) => {
  const [hours, minutes] = timeString.split(':').map(Number);
  const now = new Date();
  now.setHours(hours, minutes, 0, 0);
  return now;
};

exports.isTimeForReminder = (reminderTime) => {
  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  return currentTime === reminderTime;
};

exports.getNextReminderTime = (times) => {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  
  for (const time of times.sort()) {
    const [hours, minutes] = time.split(':').map(Number);
    const timeMinutes = hours * 60 + minutes;
    
    if (timeMinutes > currentMinutes) {
      return time;
    }
  }
  
  return times[0]; // Return first time if all times have passed
};