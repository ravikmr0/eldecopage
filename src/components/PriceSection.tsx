import React from 'react';
import { CheckCircle } from 'lucide-react';

interface PriceSectionProps {
  onCTA: () => void;
}

export default function PriceSection({ onCTA }: PriceSectionProps) {
  return (
    <section className="py-8 md:py-12 px-6 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-gold/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Main Content */}
        <div className="text-center mb-8">
          <h2 className="text-5xl md:text-7xl font-display text-gray-900 mb-3">
            Attractive Price
          </h2>
          
          {/* Price */}
          <div className="my-5">
            <div className="text-6xl md:text-8xl font-display text-luxury-gold">
              ₹11,990
            </div>
            <p className="text-gray-600 text-xl mt-2">per sq.ft*</p>
          </div>

          {/* Tagline */}
          <p className="text-2xl text-gray-700 font-light mb-8">
            Luxury that makes financial sense.
          </p>

          {/* Payment Plan */}
          <div className="relative overflow-hidden rounded-3xl border border-luxury-gold/30 bg-gradient-to-br from-[#fff8e1] via-white to-[#f7efe1] p-6 md:p-8 shadow-xl mb-8">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-luxury-gold/20 blur-2xl" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0b4a2a] px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white">
                Most Attractive Payment Plan
              </div>
              <h3 className="mt-4 text-3xl md:text-4xl font-display text-gray-900">
                Now Pay Only 10%
              </h3>
              <p className="mt-2 text-gray-600">
                Fixed EMI for 36 months
              </p>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-luxury-gold/20 bg-white p-4 shadow-sm">
                  <p className="text-sm uppercase tracking-widest text-gray-500">1550 Sq.ft</p>
                  <p className="mt-2 text-2xl font-semibold text-[#0b4a2a]">Rs. 20,000/-*</p>
                </div>
                <div className="rounded-2xl border border-luxury-gold/20 bg-white p-4 shadow-sm">
                  <p className="text-sm uppercase tracking-widest text-gray-500">1850 Sq.ft</p>
                  <p className="mt-2 text-2xl font-semibold text-[#0b4a2a]">Rs. 25,000/-*</p>
                </div>
              </div>
            </div>
          </div>

          {/* Perfect For */}
          <div className="bg-luxury-gold/10 rounded-2xl p-6 md:p-7 mb-6 border border-luxury-gold/20">
            <h3 className="text-gray-900 font-display text-2xl mb-4">Perfect For</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { icon: '👨‍👩‍👧‍👦', title: 'Family Living', desc: 'Your dream home awaits' },
                { icon: '📈', title: 'Long-Term Appreciation', desc: 'Smart investment choice' },
                { icon: '🏆', title: 'Legacy Ownership', desc: 'Generational wealth' }
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-4xl mb-2">{item.icon}</div>
                  <h4 className="text-gray-900 font-semibold mb-1">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={onCTA}
            className="btn-primary bg-luxury-gold text-luxury-dark shadow-2xl text-lg px-12 py-4 mb-4"
          >
            Unlock Best Offer
          </button>

          {/* Disclaimer */}
          <p className="text-gray-500 text-sm italic">
            *Prices subject to terms & conditions. Limited units available.
          </p>
        </div>
      </div>
    </section>
  );
}
