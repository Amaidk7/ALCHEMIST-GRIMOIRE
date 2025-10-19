import React, { useState, useEffect } from 'react';
import { Star, Sparkles } from 'lucide-react';
import PredictionCard from './PredictionCard';

const MysticFortuneTeller = () => {
  const [prediction, setPrediction] = useState('');
  const [loading, setLoading] = useState(false);

  const predictions = [
    "🔮 The mystical forces foresee perfect adherence in your near future!",
    "✨ A forgotten dose approaches... Stay vigilant this evening!",
    "🌟 Your dedication will inspire others in the circus!",
    "💫 The stars align for a 100% adherence week ahead!",
    "🎪 The Great Sky Circus celebrates your wellness journey!",
    "🔮 I sense great discipline in your medicine routine. Continue this path!",
    "✨ The cosmic energies predict a breakthrough in your health this month!",
    "🌟 Your wellness aura shines brightly. Keep nurturing it!",
    "💫 The universe acknowledges your commitment to health!",
    "🎪 A magical week of perfect wellness awaits you!"
  ];

  const generatePrediction = () => {
    setLoading(true);
    setTimeout(() => {
      const randomPrediction = predictions[Math.floor(Math.random() * predictions.length)];
      setPrediction(randomPrediction);
      setLoading(false);
    }, 1500);
  };

  useEffect(() => {
    generatePrediction();
  }, []);

  return (
    <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 rounded-2xl p-8 text-white shadow-2xl mb-8 border-4 border-yellow-400">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
          <Star className="text-yellow-300 animate-pulse" />
          Mystic Fortune Teller
          <Star className="text-yellow-300 animate-pulse" />
        </h2>
        
        <div className="bg-white/10 backdrop-blur rounded-xl p-6 mb-6 min-h-[100px] flex items-center justify-center">
          {loading ? (
            <div className="flex items-center gap-3">
              <Sparkles className="text-yellow-300 animate-spin" size={32} />
              <p className="text-xl italic">Reading the stars...</p>
            </div>
          ) : (
            <p className="text-xl italic">{prediction}</p>
          )}
        </div>
        
        <button
          onClick={generatePrediction}
          disabled={loading}
          className="bg-yellow-400 text-purple-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transform hover:scale-105 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Consulting the Stars...' : 'Read My Fortune Again'}
        </button>
      </div>
    </div>
  );
};

export default MysticFortuneTeller;