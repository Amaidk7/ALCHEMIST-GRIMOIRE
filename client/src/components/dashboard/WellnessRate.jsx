import React from 'react';
import { Activity } from 'lucide-react';
import { useMedicine } from '../../hooks/useMedicine';

const WellnessRate = () => {
  const { doseLogs } = useMedicine();
  const today = new Date().toISOString().split('T')[0];
  const todayLogs = doseLogs.filter(log => log.date === today);
  const takenCount = todayLogs.filter(log => log.taken).length;
  const totalCount = todayLogs.length;
  const adherenceRate = totalCount > 0 ? Math.round((takenCount / totalCount) * 100) : 0;

  return (
    <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold">Wellness Rate</h3>
        <Activity className="w-8 h-8" />
      </div>
      <div className="text-5xl font-bold mb-2">{adherenceRate}%</div>
      <p className="text-purple-100">Today's adherence</p>
      <div className="mt-4 bg-white/20 rounded-full h-3">
        <div 
          className="bg-yellow-300 h-3 rounded-full transition-all duration-500"
          style={{ width: `${adherenceRate}%` }}
        />
      </div>
    </div>
  );
};

export default WellnessRate;