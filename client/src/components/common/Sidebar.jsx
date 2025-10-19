import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Pill, Calendar, MessageSquare, TrendingUp, Star } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: Activity, path: '/dashboard' },
    { name: 'Medicines', icon: Pill, path: '/medicines' },
    { name: 'Calendar', icon: Calendar, path: '/calendar' },
    { name: 'Analytics', icon: TrendingUp, path: '/analytics' },
    { name: 'Fortune', icon: Star, path: '/fortune' },
    { name: 'Chat', icon: MessageSquare, path: '/chat' },
  ];

  return (
    <div className="bg-gradient-to-b from-purple-900 to-pink-900 text-white w-64 min-h-screen p-6">
      <div className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 p-3 rounded-lg transition ${
                isActive
                  ? 'bg-white/20 text-yellow-300'
                  : 'hover:bg-white/10 text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-semibold">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;