import React from 'react';
import { Sparkles } from 'lucide-react';

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <div className="text-center">
        <Sparkles className="text-purple-600 animate-spin mx-auto mb-4" size={48} />
        <p className="text-xl text-purple-900 font-semibold">Loading magical grimoire...</p>
      </div>
    </div>
  );
};

export default Loader;