const cron = require('node-cron');
const User = require('../models/User');
const { predictAdherence, predictMissedDoses } = require('../services/predictionService');

exports.startPredictionCron = () => {
  // Run daily at 8 AM to generate predictions
  cron.schedule('0 8 * * *', async () => {
    console.log('Running daily predictions...');
    try {
      const users = await User.find({});
      
      for (const user of users) {
        const adherencePrediction = await predictAdherence(user._id);
        const missedDosesPrediction = await predictMissedDoses(user._id);
        
        console.log(`Predictions for ${user.name}:`, {
          adherence: adherencePrediction,
          missedDoses: missedDosesPrediction,
        });
        
        // You can send these predictions via email or notification
      }
    } catch (error) {
      console.error('Prediction cron error:', error);
    }
  });
  
  console.log('✅ Prediction cron job started');
};