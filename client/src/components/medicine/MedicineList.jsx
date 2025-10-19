import React, { useState } from 'react';
import { Plus, Sparkles } from 'lucide-react';
import { useMedicine } from '../../hooks/useMedicine';
import MedicineCard from './MedicineCard';
import MedicineForm from './MedicineForm';

const MedicineList = () => {
  const { medicines, deleteMedicine, logDose } = useMedicine();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-purple-900 flex items-center gap-2">
          <Sparkles className="text-purple-600" />
          Your Magical Elixirs
        </h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition flex items-center gap-2"
        >
          <Plus size={20} />
          Add New Potion
        </button>
      </div>

      {showForm && <MedicineForm onClose={() => setShowForm(false)} />}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {medicines.map(medicine => (
          <MedicineCard
            key={medicine._id || medicine.id}
            medicine={medicine}
            onDelete={deleteMedicine}
            onLog={logDose}
          />
        ))}
      </div>

      {medicines.length === 0 && !showForm && (
        <div className="text-center py-12">
          <Sparkles className="text-purple-300 mx-auto mb-4" size={64} />
          <p className="text-xl text-gray-600">No elixirs yet. Add your first potion!</p>
        </div>
      )}
    </div>
  );
};

export default MedicineList;