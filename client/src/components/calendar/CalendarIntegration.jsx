import React, { useState } from 'react';
import { Calendar, RefreshCw, CheckCircle } from 'lucide-react';
import { calendarService } from '../../services/calendarService';

const CalendarIntegration = () => {
  const [syncing, setSyncing] = useState(false);
  const [synced, setSynced] = useState(false);

  const handleSync = async () => {
    setSyncing(true);
    try {
      await calendarService.syncWithGoogleCalendar();
      setSynced(true);
      setTimeout(() => setSynced(false), 3000);
    } catch (error) {
      console.error('Sync error:', error);
      alert('Failed to sync with calendar. Please try again.');
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-purple-900 flex items-center gap-2">
          <Calendar className="text-purple-600" />
          Calendar Integration
        </h2>
        {synced && (
          <div className="flex items-center gap-2 text-green-600">
            <CheckCircle size={20} />
            <span className="font-semibold">Synced!</span>
          </div>
        )}
      </div>

      <p className="text-gray-600 mb-4">
        Sync your medicine schedule with Google Calendar to get reminders on all your devices.
      </p>

      <button
        onClick={handleSync}
        disabled={syncing}
        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition flex items-center gap-2 disabled:opacity-50"
      >
        <RefreshCw size={20} className={syncing ? 'animate-spin' : ''} />
        {syncing ? 'Syncing...' : 'Sync with Google Calendar'}
      </button>

      <div className="mt-6 p-4 bg-purple-50 rounded-lg">
        <h3 className="font-semibold text-purple-900 mb-2">Features:</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>✅ Automatic event creation for each dose</li>
          <li>✅ Reminders 10 minutes before each dose</li>
          <li>✅ Two-way sync with your calendar</li>
          <li>✅ Works across all your devices</li>
        </ul>
      </div>
    </div>
  );
};

export default CalendarIntegration;