import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="fixed bottom-28 md:bottom-8 right-6 z-30"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 bg-green-500 text-white font-semibold py-3 px-4 rounded-full shadow-2xl hover:shadow-3xl hover:scale-110 transition-all group"
      >
        <MessageCircle className="w-6 h-6" />
        {isHovered && (
          <span className="text-sm whitespace-nowrap animate-fade-in">Chat with us</span>
        )}
      </a>
    </div>
  );
}
