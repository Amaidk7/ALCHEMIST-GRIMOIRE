import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Activity, MessageSquare, TrendingUp, Calendar, Star, Shield } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-4 mb-6 animate-fade-in">
            <Sparkles className="text-yellow-300 animate-pulse" size={48} />
            <h1 className="text-6xl font-bold text-white">
              Alchemist's Grand Grimoire
            </h1>
            <Sparkles className="text-yellow-300 animate-pulse" size={48} />
          </div>
          
          <p className="text-2xl text-purple-200 mb-4">
            Mystical Medicine Management for the Great Sky Circus
          </p>
          
          <p className="text-lg text-purple-300 mb-8 max-w-2xl mx-auto">
            Track your wellness journey with magical precision. Never miss a dose with our intelligent reminder system and AI-powered assistance.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              to="/login"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full text-xl font-semibold hover:shadow-2xl transform hover:scale-105 transition"
            >
              Enter the Grimoire
            </Link>
            <Link
              to="/register"
              className="bg-white text-purple-900 px-8 py-4 rounded-full text-xl font-semibold hover:shadow-2xl transform hover:scale-105 transition"
            >
              Join the Circus
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-8 text-white transform hover:scale-105 transition">
            <Activity className="text-yellow-300 mb-4" size={48} />
            <h3 className="text-2xl font-bold mb-3">Track Wellness</h3>
            <p className="text-purple-200">
              Monitor your medicine adherence with magical precision and real-time analytics. See your progress at a glance.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-8 text-white transform hover:scale-105 transition">
            <MessageSquare className="text-yellow-300 mb-4" size={48} />
            <h3 className="text-2xl font-bold mb-3">AI Assistant</h3>
            <p className="text-purple-200">
              Chat with the Mystic Oracle for personalized health guidance, predictions, and wellness tips.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-8 text-white transform hover:scale-105 transition">
            <TrendingUp className="text-yellow-300 mb-4" size={48} />
            <h3 className="text-2xl font-bold mb-3">Smart Reminders</h3>
            <p className="text-purple-200">
              Never miss a dose with intelligent reminders via email, notifications, and calendar integration.
            </p>
          </div>
        </div>

        {/* Additional Features */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-white text-center">
            <Calendar className="text-yellow-300 mb-3 mx-auto" size={40} />
            <h4 className="text-lg font-bold mb-2">Calendar Sync</h4>
            <p className="text-sm text-purple-200">Integrate with Google Calendar</p>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-white text-center">
            <Star className="text-yellow-300 mb-3 mx-auto" size={40} />
            <h4 className="text-lg font-bold mb-2">Fortune Predictions</h4>
            <p className="text-sm text-purple-200">AI-powered wellness forecasts</p>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-white text-center">
            <Shield className="text-yellow-300 mb-3 mx-auto" size={40} />
            <h4 className="text-lg font-bold mb-2">Secure & Private</h4>
            <p className="text-sm text-purple-200">Your data is encrypted and safe</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center pb-8 text-purple-300">
        <p>✨ Made with magic for the Great Sky Circus ✨</p>
      </div>
    </div>
  );
};

export default Home;