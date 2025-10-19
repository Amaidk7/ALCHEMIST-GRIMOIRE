import React from 'react';
import { Clock, Trash2, Bell, BellOff } from 'lucide-react';

const ReminderCard = ({ reminder, onDelete, onToggle }) => {
  return (
    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-full ${reminder.enabled ? 'bg-purple-600' : 'bg-gray-400'}`}>
          {reminder.enabled ? (
            <Bell className="text-white" size={20} />
          ) : (
            <BellOff className="text-white" size={20} />
          )}
        </div>
        <div>
          <p className="font-semibold text-gray-800">
            {reminder.medicine?.name || 'Medicine'}
          </p>
          <p className="text-sm text-gray-600 flex items-center gap-1">
            <Clock size={14} />
            {reminder.time}
          </p>
          <p className="text-xs text-gray-500">{reminder.type}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onToggle(reminder._id, !reminder.enabled)}
          className={`px-4 py-2 rounded-lg font-semibold transition ${
            reminder.enabled
              ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              : 'bg-purple-600 text-white hover:bg-purple-700'
          }`}
        >
          {reminder.enabled ? 'Disable' : 'Enable'}
        </button>
        <button
          onClick={() => onDelete(reminder._id)}
          className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default ReminderCard;