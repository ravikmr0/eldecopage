import React from 'react';
import { Shield, Award, Building2, CheckCircle } from 'lucide-react';

const trustBadges = [
  {
    icon: Shield,
    title: 'RERA Approved',
    subtitle: 'Legal compliance guaranteed'
  },
  {
    icon: Award,
    title: 'Trusted Developer',
    subtitle: '30+ Years Excellence'
  },
  {
    icon: Building2,
    title: 'Delivered Projects',
    subtitle: '50+ Successful Completions'
  },
  {
    icon: CheckCircle,
    title: 'Legacy Brand',
    subtitle: 'Industry Recognized'
  }
];

export default function TrustSection() {
  return (
    <section className="py-8 md:py-12 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-6">
          <h2 className="text-5xl md:text-6xl text-luxury-dark font-display mb-3">
            Why Choose 7 Peaks?
          </h2>
          <p className="text-xl text-gray-700">By Eldeco Group – A Name You Trust</p>
          <div className="w-20 h-1 bg-luxury-gold mx-auto mt-4"></div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {trustBadges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div
                key={index}
                className="group text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-luxury-gold"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-luxury-gold/10 rounded-full group-hover:bg-luxury-gold/20 transition-colors">
                    <Icon className="w-8 h-8 text-luxury-gold" />
                  </div>
                </div>
                <h3 className="text-xl font-display text-luxury-dark mb-2">{badge.title}</h3>
                <p className="text-gray-600 text-sm">{badge.subtitle}</p>
              </div>
            );
          })}
        </div>

        {/* Key Points */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-luxury-gold/20 shadow-lg">
          <h3 className="text-2xl md:text-3xl font-display text-gray-900 mb-5">
            Why Eldeco is Different
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { title: 'Premium Construction Quality', desc: 'International standards, local expertise' },
              { title: 'Proven Legacy', desc: 'Trusted for over 30 years in real estate' },
              { title: 'High Appreciation Potential', desc: 'Strategic location with growth prospects' },
              { title: 'Ideal for End-Use & Investment', desc: 'Versatile property for all stakeholders' }
            ].map((point, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-luxury-gold mt-1" />
                </div>
                <div>
                  <h4 className="text-gray-900 font-semibold mb-1">{point.title}</h4>
                  <p className="text-gray-600 text-sm">{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
