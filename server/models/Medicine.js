const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Please provide medicine name'],
    trim: true,
  },
  dosage: {
    type: String,
    required: [true, 'Please provide dosage'],
  },
  frequency: {
    type: String,
    required: [true, 'Please provide frequency'],
  },
  times: [{
    type: String,
    required: true,
  }],
  color: {
    type: String,
    default: '#8B5CF6',
  },
  instructions: {
    type: String,
  },
  startDate: {
    type: Date,
    default: Date.now,
  },
  endDate: {
    type: Date,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Medicine', medicineSchema);