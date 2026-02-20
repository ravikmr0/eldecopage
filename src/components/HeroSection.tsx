import React from 'react';

interface HeroSectionProps {
  onCTA: () => void;
  onBestPrice: () => void;
}

export default function HeroSection({ onCTA, onBestPrice }: HeroSectionProps) {
  return (
    <section className="relative w-full overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-4 animate-fade-in lg:col-span-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0b4a2a]/20 bg-gradient-to-r from-[#0b4a2a] to-[#1f6a3f] px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-white shadow-md">
              <span className="inline-block h-2 w-2 rounded-full bg-[#f4c96b] shadow-[0_0_8px_rgba(244,201,107,0.8)]" />
              Upcoming 
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold tracking-wide text-green-800">
                ELDECO 7 PEAKS
              </p>
              <p className="text-gray-600">By Eldeco Group</p>
            </div>

            <div className="flex items-center gap-2 text-gray-700">
              <span className="text-sm uppercase tracking-widest text-gray-500">Location</span>
              <span className="text-lg font-medium">At Omicron, Greater Noida</span>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0e5132] text-white text-sm font-semibold tracking-wide">
              Best Discount, Prelaunch Offers
            </div>

            <div className="rounded-2xl bg-[#0b4a2a] text-white p-4 md:p-5 shadow-lg">
              <ul className="space-y-2 text-sm md:text-base">
                <li>Spread across 7.5 acres with 7 iconic towers + 30 floors</li>
                <li>Low-Density Living – Only 4 Apartments Per Floor</li>
                <li>7 Peaks of the World | 4-Side Open Diagonal Tower</li>
                <li> Unobstructed skyline views(low-rise plots)</li>
                <li> 100% apartments facing green belts</li>
                <li>RERA Approved: UPRERAPRJ106523/01/2026</li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-lg font-semibold text-gray-900">
                VRV Air Conditioned 3 & 4 BHK
              </p>
              <p className="text-gray-600">Luxury Apartments & Penthouses</p>
            </div>

            <div className="flex items-end gap-3">
              <span className="text-3xl md:text-4xl font-bold text-[#b08a2e]">Rs. 2.19* Cr</span>
              <span className="text-gray-600">onward</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
              <button
                onClick={onCTA}
                className="btn-primary bg-luxury-gold hover:bg-luxury-gold text-luxury-dark shadow-2xl"
              >
                Enquire Now
              </button>
              <button
                type="button"
                onClick={onBestPrice}
                className="btn-secondary border-luxury-gold text-luxury-dark hover:bg-luxury-gold/10"
              >
                Get Best Price
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative lg:col-span-3">
            <div className="absolute -inset-3 bg-gradient-to-br from-[#f1e3b0] to-transparent blur-2xl opacity-70" />
            <div className="relative rounded-[32px] overflow-hidden shadow-2xl">
              <img
                src="/exterior/v1.jpg"
                alt="Eldeco 7 Peaks towers at sunset"
                className="w-full h-[340px] sm:h-[420px] lg:h-[540px] object-cover scale-[1.09]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
