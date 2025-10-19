const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const cron = require('node-cron');

dotenv.config();
require('./jobs/reminderScheduler');

const authRoutes = require('./routes/auth');
const medicineRoutes = require('./routes/medicine');
const reminderRoutes = require('./routes/reminder');
const doseLogRoutes = require('./routes/doseLog');
const chatbotRoutes = require('./routes/chatbot');
const calendarRoutes = require('./routes/calendar');
const analyticsRoutes = require('./routes/analytics');

const errorHandler = require('./middleware/errorHandler');
const { startReminderCron } = require('./jobs/reminderCron');
const { startPredictionCron } = require('./jobs/predictionCron');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB connected successfully');
  // Start cron jobs after DB connection
  startReminderCron();
  startPredictionCron();
})
.catch((err) => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/medicine', medicineRoutes);
app.use('/api/reminder', reminderRoutes);
app.use('/api/doselog', doseLogRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/calendar', calendarRoutes);
app.use('/api/analytics', analyticsRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

module.exports = app;