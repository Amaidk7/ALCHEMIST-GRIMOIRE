const mongoose = require('mongoose');

const doseLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  medicine: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Medicine',
    required: true,
  },
  scheduledTime: {
    type: String,
    required: true,
  },
  takenTime: {
    type: Date,
  },
  taken: {
    type: Boolean,
    default: false,
  },
  notes: {
    type: String,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('DoseLog', doseLogSchema);