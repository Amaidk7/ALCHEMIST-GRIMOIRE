import React from 'react';
import { useMedicine } from '../../hooks/useMedicine';

const AdherenceChart = () => {
  const { doseLogs } = useMedicine();
  
  // Calculate adherence by medicine
  const medicineAdherence = {};
  
  doseLogs.forEach(log => {
    const medId = log.medicine?._id || log.medicineId;
    if (!medicineAdherence[medId]) {
      medicineAdherence[medId] = {
        name: log.medicine?.name || 'Unknown',
        total: 0,
        taken: 0,
      };
    }
    medicineAdherence[medId].total++;
    if (log.taken) {
      medicineAdherence[medId].taken++;
    }
  });

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl">
      <h3 className="text-2xl font-bold text-purple-900 mb-4">Adherence by Medicine</h3>
      <div className="space-y-4">
        {Object.values(medicineAdherence).map((med, index) => {
          const rate = med.total > 0 ? Math.round((med.taken / med.total) * 100) : 0;
          return (
            <div key={index}>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-gray-700">{med.name}</span>
                <span className="text-purple-600">{rate}%</span>
              </div>
              <div className="bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 h-3 rounded-full transition-all"
                  style={{ width: `${rate}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdherenceChart;