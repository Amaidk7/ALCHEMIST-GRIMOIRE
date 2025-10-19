import React, { useState, useEffect } from 'react';
import { Bell, Plus } from 'lucide-react';
import ReminderCard from './ReminderCard';
import { reminderService } from '../../services/reminderService';

const ReminderManager = () => {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReminders();
  }, []);

  const fetchReminders = async () => {
    try {
      const data = await reminderService.getAllReminders();
      setReminders(data);
    } catch (error) {
      console.error('Error fetching reminders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await reminderService.deleteReminder(id);
      setReminders(reminders.filter(r => r._id !== id));
    } catch (error) {
      console.error('Error deleting reminder:', error);
    }
  };

  const handleToggle = async (id, enabled) => {
    try {
      await reminderService.updateReminder(id, { enabled });
      setReminders(reminders.map(r => 
        r._id === id ? { ...r, enabled } : r
      ));
    } catch (error) {
      console.error('Error updating reminder:', error);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-purple-900 flex items-center gap-2">
          <Bell className="text-purple-600" />
          Reminders
        </h2>
        <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full font-semibold hover:shadow-lg transition flex items-center gap-2">
          <Plus size={18} />
          Add Reminder
        </button>
      </div>

      {loading ? (
        <p className="text-center text-gray-600">Loading reminders...</p>
      ) : reminders.length === 0 ? (
        <p className="text-center text-gray-600">No reminders set up yet.</p>
      ) : (
        <div className="space-y-3">
          {reminders.map(reminder => (
            <ReminderCard
              key={reminder._id}
              reminder={reminder}
              onDelete={handleDelete}
              onToggle={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ReminderManager;