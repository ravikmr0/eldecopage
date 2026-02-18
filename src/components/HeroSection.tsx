import React from 'react';

interface HeroSectionProps {
  onCTA: () => void;
}

export default function HeroSection({ onCTA }: HeroSectionProps) {
  return (
    <section className="relative w-full min-h-[75vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=60&auto=format"
          alt="Luxury Green Views"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="space-y-3 animate-fade-in">
          {/* Logo/Brand */}
          <div className="inline-block px-4 py-2 bg-luxury-gold/20 rounded-full border border-luxury-gold/40">
            <span className="text-luxury-gold text-sm font-semibold tracking-wider">LUXURY LIVING</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl text-white font-display leading-tight">
            7 Peaks
            <br />
            <span className="text-luxury-gold">Oxyrich Residency</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-luxury-gold-light font-light max-w-2xl mx-auto">
            Not Just a Home. A Privileged Green Lifestyle.
          </p>

          {/* Subheading */}
          <p className="text-lg text-gray-200 max-w-xl mx-auto">
            Where luxury meets clean air, open skies & lasting value.
          </p>

          {/* Location */}
          <div className="flex items-center justify-center gap-2 text-luxury-gold-light">
            <span>📍</span>
            <span className="text-lg">Sector Omicron, Greater Noida</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-3">
            <button
              onClick={onCTA}
              className="btn-primary bg-luxury-gold hover:bg-luxury-gold text-luxury-dark shadow-2xl"
            >
              Get Best Price Now
            </button>
            <button className="btn-secondary border-luxury-gold-light text-luxury-gold-light hover:bg-luxury-gold-light/10">
              Schedule Site Visit
            </button>
          </div>

          {/* Urgency Text */}
          <p className="text-luxury-gold animate-pulse pt-1 font-semibold">
            Limited Units Available
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-luxury-gold-light text-sm">Scroll to explore</span>
          <svg className="w-6 h-6 text-luxury-gold-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
