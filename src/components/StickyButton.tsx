import React from 'react';
import { Phone } from 'lucide-react';

export default function StickyButton() {
  return (
    <a
      href="tel:+919818088374"
      className="fixed bottom-20 left-6 right-6 md:left-auto md:right-8 z-40 bg-luxury-gold text-luxury-dark font-semibold py-3 px-5 rounded-full shadow-2xl hover:shadow-3xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 max-w-xs mx-auto md:w-auto text-sm"
    >
      <Phone className="w-4 h-4" />
      Get Best Price
    </a>
  );
}
