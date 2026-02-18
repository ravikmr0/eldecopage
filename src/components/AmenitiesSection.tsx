import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';

const amenities = [
  {
    image: 'https://images.unsplash.com/photo-1576610616656-570f080e2203?w=600&q=60&auto=format',
    title: '4 Resort-Style Swimming Pools',
    category: 'Aquatic'
  },
  {
    image: 'https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=600&q=60&auto=format',
    title: 'Curated Open Rooftop Areas',
    category: 'Outdoor'
  },
  {
    image: 'https://images.unsplash.com/photo-1584622614875-2953ed46f221?w=600&q=60&auto=format',
    title: 'Premium Club & Wellness Spaces',
    category: 'Wellness'
  },
  {
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=60&auto=format',
    title: 'Secure Basement Parking',
    category: 'Parking'
  }
];

export default function AmenitiesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-32 px-6 bg-luxury-dark">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl text-white font-display mb-4">
            Experience Resort-Style Living
          </h2>
          <p className="text-luxury-gold-light text-lg">Amenities designed for ultimate comfort</p>
          <div className="w-20 h-1 bg-luxury-gold mx-auto mt-6"></div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {amenities.map((item, index) => (
            <div
              key={index}
              className="relative h-72 rounded-xl overflow-hidden group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300"></div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <p className="text-sm text-luxury-gold-light mb-2">{item.category}</p>
                <h3 className="text-xl font-display leading-tight">{item.title}</h3>
              </div>

              {/* Hover Icon */}
              {hoveredIndex === index && (
                <div className="absolute top-4 right-4 bg-luxury-gold text-luxury-dark p-2 rounded-full animate-fade-in">
                  <ChevronRight className="w-5 h-5" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Highlights */}
        <div className="bg-luxury-green/10 rounded-2xl p-8 md:p-12 border border-luxury-gold/20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              '✔ 4 Resort-Style Pools',
              '✔ Viv AC Indoor Comfort',
              '✔ Premium Wellness Spaces',
              '✔ Secure Basement Parking',
              '✔ Curated Rooftop Terraces'
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <span className="text-luxury-gold text-lg">•</span>
                <span className="text-luxury-gold-light font-medium">{item.slice(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
