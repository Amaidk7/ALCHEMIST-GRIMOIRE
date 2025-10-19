import React from 'react';
import { TrendingUp } from 'lucide-react';
import { useMedicine } from '../../hooks/useMedicine';

const TrendsChart = () => {
  const { doseLogs } = useMedicine();

  // Generate last 7 days data
  const weekData = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const dayLogs = doseLogs.filter(log => log.date === dateStr);
    const total = dayLogs.length;
    const taken = dayLogs.filter(log => log.taken).length;
    const rate = total > 0 ? Math.round((taken / total) * 100) : 0;
    
    weekData.push({
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      rate,
      taken,
      total,
    });
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl">
      <h3 className="text-2xl font-bold text-purple-900 mb-6 flex items-center gap-2">
        <TrendingUp className="text-purple-600" />
        Weekly Adherence Trends
      </h3>
      <div className="flex items-end justify-between h-48 gap-4">
        {weekData.map((data, i) => (
          <div key={i} className="flex-1 flex flex-col items-center">
            <div 
              className="w-full bg-gradient-to-t from-purple-600 to-pink-500 rounded-t-lg transition-all duration-500 hover:from-purple-500 hover:to-pink-400" 
              style={{ height: `${data.rate}%` }}
            />
            <p className="mt-2 text-sm font-semibold text-gray-700">{data.day}</p>
            <p className="text-xs text-gray-500">{data.rate}%</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendsChart;