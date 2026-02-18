import React from 'react';
import { CheckCircle } from 'lucide-react';

interface PriceSectionProps {
  onCTA: () => void;
}

export default function PriceSection({ onCTA }: PriceSectionProps) {
  return (
    <section className="py-20 md:py-32 px-6 bg-luxury-dark relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-gold/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Main Content */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-display text-white mb-4">
            Attractive Price
          </h2>
          
          {/* Price */}
          <div className="my-8">
            <div className="text-6xl md:text-8xl font-display text-luxury-gold">
              ₹11,990
            </div>
            <p className="text-luxury-gold-light text-xl mt-2">per sq.ft*</p>
          </div>

          {/* Tagline */}
          <p className="text-2xl text-white font-light mb-12">
            Luxury that makes financial sense.
          </p>

          {/* Perfect For */}
          <div className="bg-luxury-gold/10 rounded-2xl p-10 mb-12 border border-luxury-gold/20">
            <h3 className="text-white font-display text-2xl mb-6">Perfect For</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: '👨‍👩‍👧‍👦', title: 'Family Living', desc: 'Your dream home awaits' },
                { icon: '📈', title: 'Long-Term Appreciation', desc: 'Smart investment choice' },
                { icon: '🏆', title: 'Legacy Ownership', desc: 'Generational wealth' }
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-5xl mb-3">{item.icon}</div>
                  <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                  <p className="text-luxury-gold-light/70 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={onCTA}
            className="btn-primary bg-luxury-gold text-luxury-dark shadow-2xl text-lg px-12 py-4 mb-6"
          >
            Unlock Best Offer
          </button>

          {/* Disclaimer */}
          <p className="text-luxury-gold-light/60 text-sm italic">
            *Prices subject to terms & conditions. Limited units available.
          </p>
        </div>
      </div>
    </section>
  );
}
