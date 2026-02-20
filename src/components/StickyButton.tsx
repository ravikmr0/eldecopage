import React from 'react';
import { IndianRupee } from 'lucide-react';

interface StickyButtonProps {
  onBestPrice: () => void;
}

export default function StickyButton({ onBestPrice }: StickyButtonProps) {
  return (
    <button
      type="button"
      onClick={onBestPrice}
      className="fixed bottom-20 right-6 z-40 bg-luxury-gold text-luxury-dark font-semibold py-3 px-5 rounded-full shadow-2xl hover:shadow-3xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 text-sm"
    >
      <IndianRupee className="w-4 h-4" />
      Get Best Price
    </button>
  );
}
