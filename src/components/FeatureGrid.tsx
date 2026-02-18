import React, { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';

const projects = [
  {
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80&auto=format',
    title: 'Eldeco La Vida Bella',
    location: 'Sector 12, Greater Noida',
  },
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80&auto=format',
    title: 'Eldeco Accolade',
    location: 'Sector 2, Sohna Road',
  },
  {
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80&auto=format',
    title: 'Eldeco Eden Park',
    location: 'Rai Bareilly Road, Lucknow',
  },
  {
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80&auto=format',
    title: 'Eldeco City Dreams',
    location: 'IIM Road, Lucknow',
  },
  {
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80&auto=format',
    title: 'Eldeco Eternia',
    location: 'Sitapur Road, Lucknow',
  },
  {
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80&auto=format',
    title: 'Eldeco Greens',
    location: 'Gomti Nagar, Lucknow',
  },
  {
    image: 'https://images.unsplash.com/photo-1600566753086-00f18f8e0437?w=600&q=80&auto=format',
    title: 'Eldeco Utopia',
    location: 'Sector 93A, Noida',
  },
  {
    image: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=600&q=80&auto=format',
    title: 'Eldeco Aamantran',
    location: 'Sector 119, Noida',
  },
  {
    image: 'https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?w=600&q=80&auto=format',
    title: 'Eldeco County',
    location: 'Sector 19, Greater Noida',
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
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
      />

      {/* Dark gradient overlay at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

      {/* Content overlay - bottom left */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
        <h3 className="text-white font-display text-lg md:text-xl font-bold leading-tight mb-1.5 drop-shadow-lg">
          {project.title}
        </h3>
        <div className="flex items-center gap-1.5 text-luxury-gold-light/90">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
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

  const featuredLarge = projects[0];
  const featuredRight = projects.slice(1, 3);
  const gridProjects = projects.slice(3);

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#070b1e]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e27] via-[#070b1e] to-[#0a0e27]" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-luxury-gold/[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-emerald-500/[0.03] blur-3xl pointer-events-none" />

      <div className="relative z-10 py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <div
            className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="inline-block px-5 py-2 mb-4 rounded-full bg-luxury-gold/10 border border-luxury-gold/30 text-luxury-gold text-xs font-semibold tracking-[0.25em] uppercase">
              Our Projects
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-white leading-[1.05] mb-4">
              Premium{' '}
              <span className="bg-gradient-to-r from-luxury-gold via-yellow-300 to-luxury-gold bg-clip-text text-transparent">
                Residences
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              Discover our curated portfolio of luxury living spaces, designed
              for those who appreciate the finest things in life.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <div className="w-12 h-[2px] bg-gradient-to-r from-transparent to-luxury-gold" />
              <div className="w-2 h-2 rounded-full bg-luxury-gold" />
              <div className="w-12 h-[2px] bg-gradient-to-l from-transparent to-luxury-gold" />
            </div>
          </div>

          {/* Featured Layout: Large left + 2 stacked right */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6 mb-5 md:mb-6">
            {/* Large featured image - spans 2 columns and 2 rows on desktop */}
            <div className="lg:col-span-2 lg:row-span-2">
              <ProjectCard
                project={featuredLarge}
                index={0}
                inView={inView}
                className="h-[300px] sm:h-[400px] lg:h-full min-h-[300px] lg:min-h-[500px]"
              />
            </div>

            {/* Two stacked images on the right */}
            {featuredRight.map((project, idx) => (
              <div key={idx}>
                <ProjectCard
                  project={project}
                  index={idx + 1}
                  inView={inView}
                  className="h-[250px] sm:h-[240px] lg:h-[240px]"
                />
              </div>
            ))}
          </div>

          {/* Uniform Grid - remaining projects */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {gridProjects.map((project, idx) => (
              <ProjectCard
                key={idx}
                project={project}
                index={idx + 3}
                inView={inView}
                className="h-[250px] sm:h-[260px]"
              />
            ))}
          </div>

          {/* Bottom CTA */}
          <div
            className={`text-center mt-12 md:mt-16 transition-all duration-1000 delay-700 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-luxury-gold to-yellow-500 text-luxury-dark font-semibold rounded-xl shadow-lg shadow-luxury-gold/20 hover:shadow-luxury-gold/40 hover:-translate-y-1 transition-all duration-300 text-sm tracking-wide uppercase">
              View All Projects
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
            <p className="text-gray-500 text-sm tracking-widest uppercase mt-6">
              Building Dreams Since 1985
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
