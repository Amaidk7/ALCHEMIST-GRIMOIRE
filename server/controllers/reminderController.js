const Reminder = require('../models/Reminder');

// GET /api/reminders
exports.getAllReminders = async (req, res) => {
  try {
    const reminders = await Reminder.find({ user: req.user.id }).populate('medicine');
    res.json(reminders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/reminders
exports.createReminder = async (req, res) => {
  try {
    const { medicine, time, type, enabled } = req.body;

    if (!medicine || !time) {
      return res.status(400).json({ message: 'Medicine and time are required.' });
    }

    const isValidTime = /^([01]\d|2[0-3]):([0-5]\d)$/.test(time);
    if (!isValidTime) {
      return res.status(400).json({ message: 'Invalid time format. Use HH:mm (24-hour).' });
    }

    const reminder = await Reminder.create({
      user: req.user.id,
      medicine,
      time,
      type,
      enabled,
    });

    res.status(201).json(reminder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// PUT /api/reminders/:id
exports.updateReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }

    res.json(reminder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE /api/reminders/:id
exports.deleteReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }

    res.json({ message: 'Reminder deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/reminders/upcoming
exports.getUpcomingReminders = async (req, res) => {
  try {
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const reminders = await Reminder.find({
      user: req.user.id,
      enabled: true,
      time: { $gte: currentTime }
    })
      .sort({ time: 1 })
      .limit(5)
      .populate('medicine');

    res.json(reminders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
