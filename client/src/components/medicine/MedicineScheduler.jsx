import React from 'react';
import { Clock, Calendar } from 'lucide-react';

const MedicineScheduler = ({ medicine }) => {
  return (
    <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-6 shadow-lg">
      <h3 className="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2">
        <Calendar className="text-purple-600" />
        {medicine.name} Schedule
      </h3>
      
      <div className="space-y-3">
        {medicine.times && medicine.times.map((time, index) => (
          <div key={index} className="bg-white rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="text-purple-600" size={20} />
              <div>
                <p className="font-semibold text-gray-800">{time}</p>
                <p className="text-sm text-gray-600">{medicine.dosage}</p>
              </div>
            </div>
            <div className="text-sm text-purple-600 font-semibold">
              {medicine.frequency}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicineScheduler;