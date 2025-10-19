import React, { useState } from 'react';
import { useMedicine } from '../../hooks/useMedicine';
import { X, Plus } from 'lucide-react';

const MedicineForm = ({ onClose, editMedicine = null }) => {
  const { addMedicine, updateMedicine } = useMedicine();
  const [formData, setFormData] = useState(editMedicine || {
    name: '',
    dosage: '',
    frequency: '',
    times: [''],
    instructions: '',
  });

  const handleSubmit = async () => {
    if (!formData.name || !formData.dosage || !formData.frequency || formData.times.length === 0) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      if (editMedicine) {
        await updateMedicine(editMedicine._id, formData);
      } else {
        await addMedicine(formData);
      }
      onClose();
    } catch (error) {
      console.error('Error saving medicine:', error);
      alert('Failed to save medicine. Please try again.');
    }
  };

  const addTimeSlot = () => {
    setFormData({ ...formData, times: [...formData.times, ''] });
  };

  const updateTime = (index, value) => {
    const newTimes = [...formData.times];
    newTimes[index] = value;
    setFormData({ ...formData, times: newTimes });
  };

  const removeTime = (index) => {
    const newTimes = formData.times.filter((_, i) => i !== index);
    setFormData({ ...formData, times: newTimes });
  };

  return (
    <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 mb-6 shadow-xl border-2 border-purple-300">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl font-bold text-purple-900">
          {editMedicine ? 'Edit Elixir' : 'Brew New Elixir'}
        </h3>
        <button onClick={onClose} className="text-gray-600 hover:text-gray-800">
          <X size={24} />
        </button>
      </div>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Potion Name *"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full p-3 rounded-lg border-2 border-purple-300 focus:border-purple-600 outline-none"
        />

        <input
          type="text"
          placeholder="Dosage (e.g., 10ml) *"
          value={formData.dosage}
          onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
          className="w-full p-3 rounded-lg border-2 border-purple-300 focus:border-purple-600 outline-none"
        />

        <select
          value={formData.frequency}
          onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
          className="w-full p-3 rounded-lg border-2 border-purple-300 focus:border-purple-600 outline-none"
        >
          <option value="">Select Frequency *</option>
          <option value="Once daily">Once daily</option>
          <option value="2 times daily">2 times daily</option>
          <option value="3 times daily">3 times daily</option>
          <option value="4 times daily">4 times daily</option>
          <option value="Every 4 hours">Every 4 hours</option>
          <option value="Every 6 hours">Every 6 hours</option>
          <option value="Every 8 hours">Every 8 hours</option>
          <option value="As needed">As needed</option>
        </select>

        <div>
          <label className="block text-purple-900 font-semibold mb-2">Times: *</label>
          {formData.times.map((time, idx) => (
            <div key={idx} className="flex gap-2 mb-2">
              <input
                type="time"
                value={time}
                onChange={(e) => updateTime(idx, e.target.value)}
                className="flex-1 p-3 rounded-lg border-2 border-purple-300 focus:border-purple-600 outline-none"
              />
              {formData.times.length > 1 && (
                <button
                  onClick={() => removeTime(idx)}
                  className="px-4 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            onClick={addTimeSlot}
            className="text-purple-600 hover:text-purple-800 font-semibold flex items-center gap-1"
          >
            <Plus size={16} />
            Add Another Time
          </button>
        </div>

        <textarea
          placeholder="Special instructions (optional)"
          value={formData.instructions}
          onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
          className="w-full p-3 rounded-lg border-2 border-purple-300 focus:border-purple-600 outline-none"
          rows="3"
        />

        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition"
          >
            {editMedicine ? 'Update Potion' : 'Create Potion'}
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default MedicineForm;