import React from 'react';
import Header from '../components/common/Header';
import Dashboard from '../components/dashboard/Dashboard';
import MedicineList from '../components/medicine/MedicineList';
import MysticFortuneTeller from '../components/fortune-teller/MysticFortuneTeller';
import AIAssistant from '../components/chatbot/AIAssistant';
import CalendarSync from '../components/calendar/CalendarSync';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/common/Loader';

const DashboardPage = () => {
  const { loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <Header />
      
      <div className="max-w-7xl mx-auto p-6">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white mb-6 shadow-xl">
          <h2 className="text-2xl font-bold mb-2">Welcome to Your Grimoire! 🔮</h2>
          <p className="text-purple-100">
            Track your medicines, chat with the Mystic Oracle, and maintain perfect wellness.
          </p>
        </div>

        {/* Main Dashboard */}
        <Dashboard />

        {/* Fortune Teller */}
        <MysticFortuneTeller />

        {/* Grid Layout for Calendar and Medicine List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <MedicineList />
          </div>
          <div>
            <CalendarSync />
          </div>
        </div>
      </div>

      {/* Floating AI Assistant */}
      <AIAssistant />
    </div>
  );
};

export default DashboardPage;