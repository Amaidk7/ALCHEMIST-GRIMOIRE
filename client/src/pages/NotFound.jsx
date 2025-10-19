import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="text-center text-white max-w-2xl">
        <div className="mb-8">
          <Sparkles className="mx-auto mb-6 text-yellow-300 animate-pulse" size={80} />
          <h1 className="text-9xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            404
          </h1>
          <h2 className="text-4xl font-bold mb-4">Page Not Found</h2>
          <p className="text-xl text-purple-200 mb-8">
            The mystical page you're looking for has vanished into thin air! 
            Perhaps it was just an illusion...
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full text-xl font-semibold hover:shadow-2xl transform hover:scale-105 transition inline-flex items-center justify-center gap-2"
          >
            <Home size={24} />
            Return to Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="bg-white/20 backdrop-blur text-white px-8 py-4 rounded-full text-xl font-semibold hover:bg-white/30 transform hover:scale-105 transition inline-flex items-center justify-center gap-2"
          >
            <ArrowLeft size={24} />
            Go Back
          </button>
        </div>

        <div className="mt-12 p-6 bg-white/10 backdrop-blur rounded-xl">
          <h3 className="text-xl font-bold mb-3">Quick Links</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/dashboard" className="text-purple-200 hover:text-white underline">
              Dashboard
            </Link>
            <span className="text-purple-400">•</span>
            <Link to="/login" className="text-purple-200 hover:text-white underline">
              Login
            </Link>
            <span className="text-purple-400">•</span>
            <Link to="/register" className="text-purple-200 hover:text-white underline">
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;