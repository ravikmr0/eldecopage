import React from 'react';
import { Send } from 'lucide-react';

interface StickyButtonProps {
  onClick: () => void;
}

export default function StickyButton({ onClick }: StickyButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-8 left-6 right-6 md:left-auto md:right-8 z-40 bg-luxury-gold text-luxury-dark font-bold py-4 px-6 rounded-full shadow-2xl hover:shadow-3xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 max-w-xs mx-auto md:w-auto"
    >
      <Send className="w-5 h-5" />
      Get Best Price
    </button>
  );
}
