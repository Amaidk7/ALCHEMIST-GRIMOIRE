import React, { useState, useEffect } from 'react';
import { Calendar, Clock, CheckCircle } from 'lucide-react';
import { useMedicine } from '../../hooks/useMedicine';

const CalendarSync = () => {
  const { medicines } = useMedicine();
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  useEffect(() => {
    generateUpcomingEvents();
  }, [medicines]);

  const generateUpcomingEvents = () => {
    const events = [];
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    medicines.forEach(medicine => {
      medicine.times?.forEach(time => {
        const [hours, minutes] = time.split(':').map(Number);
        const timeInMinutes = hours * 60 + minutes;
        
        if (timeInMinutes > currentTime) {
          events.push({
            medicine: medicine.name,
            time: time,
            dosage: medicine.dosage,
            color: medicine.color,
          });
        }
      });
    });

    events.sort((a, b) => {
      const [aHours, aMinutes] = a.time.split(':').map(Number);
      const [bHours, bMinutes] = b.time.split(':').map(Number);
      return (aHours * 60 + aMinutes) - (bHours * 60 + bMinutes);
    });

    setUpcomingEvents(events.slice(0, 5));
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl">
      <h3 className="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2">
        <Calendar className="text-purple-600" />
        Today's Schedule
      </h3>

      {upcomingEvents.length === 0 ? (
        <div className="text-center py-8">
          <CheckCircle className="text-green-500 mx-auto mb-3" size={48} />
          <p className="text-gray-600">All doses for today are complete!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {upcomingEvents.map((event, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 p-3 rounded-lg border-l-4"
              style={{ borderLeftColor: event.color }}
            >
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: event.color + '20' }}
              >
                <Clock size={20} style={{ color: event.color }} />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{event.medicine}</p>
                <p className="text-sm text-gray-600">{event.dosage}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-purple-600">{event.time}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CalendarSync;