import React, { useState } from 'react';

export default function FloatingWhatsApp() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="fixed bottom-8 right-6 z-30"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <a
        href="https://wa.me/919818088374?text=Hello,%20I%20am%20interested%20in%20your%20property"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 rounded-full shadow-2xl hover:shadow-3xl hover:scale-110 transition-all group"
      >
        <img 
          src="/assets/whatsapp-logo.webp" 
          alt="WhatsApp" 
          className="w-14 h-14 rounded-full"
        />
        {isHovered && (
          <span className="text-xs whitespace-nowrap animate-fade-in text-white font-semibold px-3">Chat with us</span>
        )}
      </a>
    </div>
  );
}
