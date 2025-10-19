exports.calculateStreak = (doseLogs) => {
  if (!doseLogs || doseLogs.length === 0) return 0;
  
  const sortedLogs = doseLogs.sort((a, b) => new Date(b.date) - new Date(a.date));
  let streak = 0;
  
  for (const log of sortedLogs) {
    if (log.taken) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};

exports.formatMedicineSchedule = (medicine) => {
  return {
    id: medicine._id,
    name: medicine.name,
    dosage: medicine.dosage,
    times: medicine.times,
    nextDose: exports.getNextDose(medicine.times),
  };
};

exports.getNextDose = (times) => {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  
  for (const time of times.sort()) {
    const [hours, minutes] = time.split(':').map(Number);
    const timeMinutes = hours * 60 + minutes;
    
    if (timeMinutes > currentMinutes) {
      return time;
    }
  }
  
  return times[0];
};

exports.generateRandomColor = () => {
  const colors = [
    '#8B5CF6', '#EC4899', '#10B981', '#F59E0B', 
    '#EF4444', '#6366F1', '#8B5CF6', '#14B8A6'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};