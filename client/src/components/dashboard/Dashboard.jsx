import React from 'react';
import WellnessRate from './WellnessRate';
import AdherenceChart from './AdherenceChart';
import TrendsChart from './TrendsChart';
import { useMedicine } from '../../hooks/useMedicine';
import { Activity, Sparkles, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const { medicines, doseLogs } = useMedicine();
  const today = new Date().toISOString().split('T')[0];
  const todayLogs = doseLogs.filter(log => log.date === today);
  const takenCount = todayLogs.filter(log => log.taken).length;
  const totalCount = todayLogs.length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      <WellnessRate />
      
      {/* Active Elixirs Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">Active Elixirs</h3>
          <Sparkles className="w-8 h-8" />
        </div>
        <div className="text-5xl font-bold mb-2">{medicines.length}</div>
        <p className="text-indigo-100">Potions in rotation</p>
        <div className="mt-4 flex gap-2">
          {medicines.slice(0, 5).map(med => (
            <div 
              key={med._id || med.id} 
              className="w-8 h-8 rounded-full" 
              style={{ backgroundColor: med.color }} 
            />
          ))}
        </div>
      </div>

      {/* Today's Doses Card */}
      <div className="bg-gradient-to-br from-pink-600 to-rose-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">Today's Doses</h3>
          <CheckCircle className="w-8 h-8" />
        </div>
        <div className="text-5xl font-bold mb-2">{takenCount}/{totalCount}</div>
        <p className="text-pink-100">Doses completed</p>
        <div className="mt-4 grid grid-cols-5 gap-1">
          {Array.from({ length: totalCount }).map((_, i) => (
            <div 
              key={i} 
              className={`h-2 rounded ${i < takenCount ? 'bg-yellow-300' : 'bg-white/30'}`}
            />
          ))}
        </div>
      </div>

      {/* Trends Chart */}
      <div className="lg:col-span-3">
        <TrendsChart />
      </div>
    </div>
  );
};

export default Dashboard;