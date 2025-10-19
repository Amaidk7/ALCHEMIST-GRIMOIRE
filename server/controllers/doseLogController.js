const DoseLog = require('../models/DoseLog');

exports.getAllDoseLogs = async (req, res) => {
  try {
    const doseLogs = await DoseLog.find({ user: req.user.id })
      .populate('medicine')
      .sort({ date: -1 });
    res.json(doseLogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createDoseLog = async (req, res) => {
  try {
    const doseLog = await DoseLog.create({
      ...req.body,
      user: req.user.id,
      takenTime: req.body.taken ? new Date() : null,
    });
    res.status(201).json(doseLog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateDoseLog = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.body.taken && !req.body.takenTime) {
      updateData.takenTime = new Date();
    }
    
    const doseLog = await DoseLog.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      updateData,
      { new: true }
    );
    
    if (!doseLog) {
      return res.status(404).json({ message: 'Dose log not found' });
    }
    
    res.json(doseLog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getDoseLogsByDate = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const doseLogs = await DoseLog.find({
      user: req.user.id,
      date: {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      },
    }).populate('medicine');
    
    res.json(doseLogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};