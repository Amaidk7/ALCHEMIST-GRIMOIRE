const DoseLog = require('../models/DoseLog');

exports.predictAdherence = async (userId) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const doseLogs = await DoseLog.find({
      user: userId,
      date: { $gte: thirtyDaysAgo },
    });
    
    const totalDoses = doseLogs.length;
    const takenDoses = doseLogs.filter(log => log.taken).length;
    const adherenceRate = totalDoses > 0 ? (takenDoses / totalDoses) * 100 : 0;
    
    let prediction = {
      rate: Math.round(adherenceRate),
      trend: 'stable',
      message: '',
    };
    
    if (adherenceRate >= 90) {
      prediction.trend = 'excellent';
      prediction.message = '🌟 Excellent! You\'re maintaining outstanding adherence!';
    } else if (adherenceRate >= 75) {
      prediction.trend = 'good';
      prediction.message = '✨ Good work! A few more consistent days will boost your wellness!';
    } else if (adherenceRate >= 50) {
      prediction.trend = 'needs improvement';
      prediction.message = '💫 You can do better! Try setting more reminders.';
    } else {
      prediction.trend = 'concerning';
      prediction.message = '🔮 Let\'s work together to improve your medicine routine!';
    }
    
    return prediction;
  } catch (error) {
    console.error('Prediction Service Error:', error);
    throw error;
  }
};

exports.predictMissedDoses = async (userId) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const doseLogs = await DoseLog.find({
      user: userId,
      date: { $gte: sevenDaysAgo },
    }).populate('medicine');
    
    const medicineStats = {};
    
    doseLogs.forEach(log => {
      const medId = log.medicine._id.toString();
      if (!medicineStats[medId]) {
        medicineStats[medId] = {
          name: log.medicine.name,
          total: 0,
          missed: 0,
        };
      }
      medicineStats[medId].total++;
      if (!log.taken) {
        medicineStats[medId].missed++;
      }
    });
    
    const riskyMedicines = Object.values(medicineStats)
      .filter(stat => stat.missed / stat.total > 0.3)
      .map(stat => stat.name);
    
    return {
      riskyMedicines,
      message: riskyMedicines.length > 0
        ? `⚠️ Pay extra attention to: ${riskyMedicines.join(', ')}`
        : '✨ All medicines are being taken consistently!',
    };
  } catch (error) {
    console.error('Prediction Error:', error);
    throw error;
  }
};