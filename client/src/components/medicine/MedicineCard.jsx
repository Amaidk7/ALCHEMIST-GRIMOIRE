import React, { useState } from 'react';
import { Trash2, Clock, Sparkles, Edit2 } from 'lucide-react';

const MedicineCard = ({ medicine, onDelete, onLog }) => {
  const [showTimes, setShowTimes] = useState(false);

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${medicine.name}?`)) {
      onDelete(medicine._id || medicine.id);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow p-6 border-2 border-purple-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
            style={{ backgroundColor: medicine.color || '#8B5CF6' }}
          >
            <Sparkles className="text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{medicine.name}</h3>
            <p className="text-purple-600 font-semibold">{medicine.dosage}</p>
          </div>
        </div>
        <button
          onClick={handleDelete}
          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition"
        >
          <Trash2 size={20} />
        </button>
      </div>
      
      <div className="space-y-2">
        <p className="text-gray-600 flex items-center gap-2">
          <Clock size={16} className="text-purple-500" />
          {medicine.frequency}
        </p>

        {medicine.instructions && (
          <p className="text-sm text-gray-600 italic">
            {medicine.instructions}
          </p>
        )}
        
        <button
          onClick={() => setShowTimes(!showTimes)}
          className="text-purple-600 hover:text-purple-800 text-sm font-semibold"
        >
          {showTimes ? 'Hide' : 'Show'} Schedule
        </button>
        
        {showTimes && (
          <div className="mt-3 space-y-2">
            {medicine.times && medicine.times.map((time, idx) => (
              <div key={idx} className="flex items-center justify-between bg-purple-50 p-3 rounded-lg">
                <span className="font-semibold text-purple-900">{time}</span>
                <button
                  onClick={() => onLog(medicine._id || medicine.id, time, true)}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1 rounded-full text-sm hover:from-purple-700 hover:to-pink-700 transition"
                >
                  Mark Taken
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicineCard;