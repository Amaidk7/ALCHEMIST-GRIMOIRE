import React from 'react';
import { Star, TrendingUp, AlertCircle } from 'lucide-react';

const PredictionCard = ({ prediction }) => {
  const getIcon = () => {
    if (prediction.trend === 'excellent') return <Star className="text-yellow-300" />;
    if (prediction.trend === 'good') return <TrendingUp className="text-green-400" />;
    return <AlertCircle className="text-orange-400" />;
  };

  const getColor = () => {
    if (prediction.trend === 'excellent') return 'from-green-600 to-emerald-600';
    if (prediction.trend === 'good') return 'from-blue-600 to-indigo-600';
    if (prediction.trend === 'needs improvement') return 'from-yellow-600 to-orange-600';
    return 'from-red-600 to-rose-600';
  };

  return (
    <div className={`bg-gradient-to-r ${getColor()} rounded-xl p-6 text-white shadow-lg`}>
      <div className="flex items-center gap-3 mb-3">
        {getIcon()}
        <h3 className="text-xl font-bold capitalize">{prediction.trend}</h3>
      </div>
      <p className="text-3xl font-bold mb-2">{prediction.rate}%</p>
      <p className="text-sm opacity-90">{prediction.message}</p>
    </div>
  );
};

export default PredictionCard;