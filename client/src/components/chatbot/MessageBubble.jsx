import React from 'react';
import { Sparkles } from 'lucide-react';

const MessageBubble = ({ message }) => {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex ${isAssistant ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[80%] p-3 rounded-2xl ${
        isAssistant 
          ? 'bg-purple-100 text-purple-900' 
          : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
      }`}>
        {isAssistant && (
          <div className="flex items-center gap-2 mb-1">
            <Sparkles size={14} className="text-purple-600" />
            <span className="text-xs font-semibold text-purple-600">Mystic Oracle</span>
          </div>
        )}
        <p className="text-sm leading-relaxed">{message.content}</p>
      </div>
    </div>
  );
};

export default MessageBubble;