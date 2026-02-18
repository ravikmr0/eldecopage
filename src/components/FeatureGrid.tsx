import React, { useEffect, useRef, useState } from 'react';
import { Eye, Wind, Users, ArrowUpDown, Home, Cpu } from 'lucide-react';

const features = [
  {
    icon: Eye,
    title: 'Rare 270° Open Green Views',
    description: 'Wake up to uninterrupted nature.',
    accent: 'from-emerald-400 to-teal-500',
  },
  {
    icon: Wind,
    title: 'Low AQI Zone',
    description: 'Cleaner air. Healthier life.',
    accent: 'from-sky-400 to-cyan-500',
  },
  {
    icon: Users,
    title: 'Only 4 Homes Per Floor',
    description: 'Maximum privacy. Minimum disturbance.',
    accent: 'from-violet-400 to-purple-500',
  },
  {
    icon: ArrowUpDown,
    title: '4 Private Lifts',
    description: 'No waiting. No sharing.',
    accent: 'from-amber-400 to-yellow-500',
  },
  {
    icon: Home,
    title: 'Spacious 3 & 4 BHK',
    description: 'Designed for elite comfort.',
    accent: 'from-rose-400 to-pink-500',
  },
  {
    icon: Cpu,
    title: 'Smart Architecture',
    description: 'Modern design meets functionality.',
    accent: 'from-indigo-400 to-blue-500',
  },
];

function useInView(ref: React.RefObject<HTMLElement | null>, threshold = 0.15) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return inView;
}

export default function FeatureGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80&auto=format"
          alt="Luxury Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e27]/90 via-[#0a0e27]/85 to-[#0a0e27]/95" />
      </div>

      {/* Decorative glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-luxury-gold/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 py-12 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div
            className={`text-center mb-10 transition-all duration-1000 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="inline-block px-5 py-2 mb-4 rounded-full bg-luxury-gold/10 border border-luxury-gold/30 text-luxury-gold text-xs font-semibold tracking-[0.25em] uppercase">
              Exclusive Privileges
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-white leading-[1.05] mb-4">
              Live Above
              <br />
              <span className="bg-gradient-to-r from-luxury-gold via-yellow-300 to-luxury-gold bg-clip-text text-transparent">
                the Ordinary
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              Every detail crafted for those who refuse to settle for anything
              less than extraordinary.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <div className="w-12 h-[2px] bg-gradient-to-r from-transparent to-luxury-gold" />
              <div className="w-2 h-2 rounded-full bg-luxury-gold" />
              <div className="w-12 h-[2px] bg-gradient-to-l from-transparent to-luxury-gold" />
            </div>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className={`group relative transition-all duration-700 ${
                    inView
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-12'
                  }`}
                  style={{
                    transitionDelay: inView ? `${index * 120}ms` : '0ms',
                  }}
                >
                  {/* Card */}
                  <div className="relative h-full p-6 md:p-8 rounded-3xl border border-white/[0.08] bg-white/[0.04] backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-white/[0.15] hover:bg-white/[0.07] hover:shadow-2xl hover:-translate-y-2">
                    {/* Gradient hover glow */}
                    <div
                      className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${feature.accent} opacity-0 group-hover:opacity-10 rounded-full blur-3xl transition-opacity duration-700`}
                    />

                    {/* Number watermark */}
                    <span className="absolute top-4 right-6 text-[80px] font-display font-bold text-white/[0.03] leading-none select-none">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    {/* Icon container */}
                    <div
                      className={`relative mb-5 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.accent} shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-500`}
                    >
                      <Icon
                        className="w-7 h-7 text-white"
                        strokeWidth={1.8}
                      />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl md:text-2xl font-display text-white mb-3 leading-tight group-hover:text-luxury-gold-light transition-colors duration-500">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-400 text-base leading-relaxed group-hover:text-gray-300 transition-colors duration-500">
                      {feature.description}
                    </p>

                    {/* Bottom accent line */}
                    <div className="mt-5 flex items-center gap-3">
                      <div
                        className={`h-[2px] w-8 bg-gradient-to-r ${feature.accent} group-hover:w-16 transition-all duration-500`}
                      />
                      <div
                        className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${feature.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom tagline */}
          <div
            className={`text-center mt-10 transition-all duration-1000 delay-700 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-gray-500 text-sm tracking-widest uppercase">
              Where Luxury Meets Nature
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
