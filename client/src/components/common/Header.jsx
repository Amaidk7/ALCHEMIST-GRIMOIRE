import React, { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Sparkles, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useAuth();
  const [time, setTime] = useState(new Date());
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="bg-gradient-to-r from-purple-900 via-purple-800 to-pink-900 text-white p-6 shadow-2xl border-b-4 border-yellow-400">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Sparkles className="text-yellow-300" />
            Alchemist's Grand Grimoire
            <Sparkles className="text-yellow-300" />
          </h1>
          <p className="text-purple-200 text-sm mt-1">Mystical Medicine Management for the Great Sky Circus</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xl font-semibold">{user?.name || 'User'}</p>
            <p className="text-sm text-purple-200">{time.toLocaleTimeString()}</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-white/20 hover:bg-white/30 p-3 rounded-full transition"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;