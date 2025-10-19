const DoseLog = require('../models/DoseLog');
const Medicine = require('../models/Medicine');

exports.getAdherenceStats = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const doseLogs = await DoseLog.find({
      user: req.user.id,
      date: {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      },
    });
    
    const totalDoses = doseLogs.length;
    const takenDoses = doseLogs.filter(log => log.taken).length;
    const adherenceRate = totalDoses > 0 ? (takenDoses / totalDoses) * 100 : 0;
    
    res.json({
      totalDoses,
      takenDoses,
      missedDoses: totalDoses - takenDoses,
      adherenceRate: Math.round(adherenceRate),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTrendData = async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 7;
    const trends = [];
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      
      const nextDate = new Date(date);
      nextDate.setDate(nextDate.getDate() + 1);
      
      const doseLogs = await DoseLog.find({
        user: req.user.id,
        date: {
          $gte: date,
          $lt: nextDate,
        },
      });
      
      const total = doseLogs.length;
      const taken = doseLogs.filter(log => log.taken).length;
      const rate = total > 0 ? Math.round((taken / total) * 100) : 0;
      
      trends.push({
        date: date.toISOString().split('T')[0],
        rate,
        taken,
        total,
      });
    }
    
    res.json(trends);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};