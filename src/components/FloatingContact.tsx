import React, { useState } from 'react';
import { MessageCircle, X, Phone } from 'lucide-react';

const FloatingContact: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/9423083602', '_blank');
  };

  return (
    <div className="fixed bottom-8 left-8 z-50">
      {/* Expanded menu */}
      {isExpanded && (
        <div className="mb-4 space-y-3">
          <button
            onClick={handleWhatsAppClick}
            className="flex items-center space-x-3 bg-green-500 hover:bg-green-400 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium">WhatsApp</span>
          </button>
          
          <button
            onClick={() => window.open('tel:+919423083602', '_blank')}
            className="flex items-center space-x-3 bg-blue-500 hover:bg-blue-400 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            <span className="text-sm font-medium">Call</span>
          </button>
        </div>
      )}

      {/* Main floating button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-14 h-14 bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-300 hover:to-blue-400 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center ${
          isExpanded ? 'rotate-45' : ''
        }`}
        aria-label="Contact options"
      >
        {isExpanded ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>
    </div>
  );
};

export default FloatingContact; 