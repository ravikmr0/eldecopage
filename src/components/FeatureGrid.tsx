import React, { useEffect, useRef, useState } from 'react';
import { BadgeCheck, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    image: '/exterior/v9.jpg',
    title: 'Ultra-Luxury Towers',
    location: 'Ultra-Luxury Green Residential Towers',
  },
  {
    image: '/exterior/v6.jpg',
    title: 'Luxury Residences',
    location: 'Elegant Luxury Residences',
  },
  {
    image: '/exterior/pool-view.jpg',
    title: 'Resort-Style Clubhouse',
    location: 'Resort-Style Pool & Clubhouse',
  },
  {
    image: '/exterior/c03.jpg',
    title: 'Skyline Living',
    location: 'Skyline Views & Serene Family Living',
  },
  {
    image: '/interior/yogaroom.jpg',
    title: 'Wellness Studio',
    location: 'Serene Luxury Yoga & Wellness Studio',
  },
  {
    image: '/interior/creche.jpg',
    title: 'Creche & Play',
    location: 'Serene Luxury Yoga & Wellness Studio',
  },
  {
    image: '/interior/dinning-omicron.jpeg',
    title: 'Luxury Dining',
    location: 'Elegant Contemporary Luxury Dining Space',
  },
  {
    image: '/interior/livingarea.jpeg',
    title: 'Kids Learning',
    location: 'Modern Creative Kids Play & Learning Space',
  },
  {
    image: '/interior/gym.jpg',
    title: 'Modern Fitness',
    location: 'Premium Modern Fitness & Training Center',
  },
];

function useInView(ref: React.RefObject<HTMLElement | null>, threshold = 0.1) {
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

function ProjectCard({
  project,
  index,
  inView,
  className = '',
}: {
  project: (typeof projects)[0];
  index: number;
  inView: boolean;
  className?: string;
}) {
  return (
    <div
      className={`group relative rounded-2xl overflow-hidden shadow-lg shadow-black/20 cursor-pointer transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
      style={{ transitionDelay: inView ? `${index * 100}ms` : '0ms' }}
    >
      {/* Image with zoom effect */}
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover scale-[1.02] group-hover:scale-110 transition-transform duration-700 ease-out"
      />

      {/* Dark gradient overlay at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

      {/* Content overlay - bottom left */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
        <h3 className="text-white font-display text-lg md:text-xl font-bold leading-tight mb-1.5 drop-shadow-lg">
          {project.title}
        </h3>
        <div className="flex items-center gap-1.5 text-luxury-gold-light/90">
          <BadgeCheck className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="text-sm font-medium">{project.location}</span>
        </div>
      </div>

      {/* Hover border glow */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-luxury-gold/40 transition-colors duration-500 pointer-events-none" />
    </div>
  );
}

export default function FeatureGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-luxury-gold/[0.06] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-emerald-500/[0.04] blur-3xl pointer-events-none" />

      <div className="relative z-10 py-8 md:py-10 px-5 md:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <div
            className={`text-center mb-6 md:mb-8 transition-all duration-1000 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-gray-900 leading-[1.05] mb-2">
              Premium{' '}
              <span className="bg-gradient-to-r from-luxury-gold via-yellow-300 to-luxury-gold bg-clip-text text-transparent">
                Residences
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
              Discover our curated portfolio of luxury living spaces, designed
              for those who appreciate the finest things in life.
            </p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <div className="w-12 h-[2px] bg-gradient-to-r from-transparent to-luxury-gold" />
              <div className="w-2 h-2 rounded-full bg-luxury-gold" />
              <div className="w-12 h-[2px] bg-gradient-to-l from-transparent to-luxury-gold" />
            </div>
          </div>

          {/* Auto-playing Carousel */}
          <div className="relative">
            <div className="relative h-[300px] sm:h-[420px] lg:h-[520px] rounded-3xl overflow-hidden">
              {projects.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={project.image}
                    className={`absolute inset-0 transition-all duration-1000 ease-out ${
                      isActive
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-[1.03] z-0'
                    }`}
                  >
                    <ProjectCard
                      project={project}
                      index={idx}
                      inView={inView}
                      className="h-full"
                    />
                  </div>
                );
              })}
            </div>

            {/* Minimal left/right controls */}
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() =>
                setActiveIndex((prev) =>
                  prev === 0 ? projects.length - 1 : prev - 1
                )
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full border border-white/40 bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
            >
              <ChevronLeft className="h-5 w-5 mx-auto" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % projects.length)
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full border border-white/40 bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
            >
              <ChevronRight className="h-5 w-5 mx-auto" />
            </button>

            {/* Minimal indicator controls (non-interactive) */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {projects.map((_, idx) => (
                <span
                  key={idx}
                  aria-hidden="true"
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    idx === activeIndex
                      ? 'w-6 bg-luxury-gold'
                      : 'w-2 bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          <div
            className={`text-center mt-4 md:mt-6 transition-all duration-1000 delay-700 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-gray-600 text-sm tracking-widest uppercase mt-4">
              Building Dreams Since 1985
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
