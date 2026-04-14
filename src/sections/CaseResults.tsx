import React, { useEffect, useRef, useState } from 'react';
import { DollarSign, Scale, Users, Calendar, ArrowRight } from 'lucide-react';
import { scrollToSection } from '@/utils';
import { useRevealOnScroll } from '@/hooks';

// Stat definitions
const STATS_DATA = [
  { target: 4.2,  suffix: 'M', prefix: '₱', label: 'Largest Settlement', description: 'Personal injury case', icon: DollarSign },
  { target: 500,  suffix: '+', prefix: '',   label: 'Cases Won',          description: 'In the last 5 years',  icon: Scale      },
  { target: 98,   suffix: '%', prefix: '',   label: 'Success Rate',       description: 'Client satisfaction',  icon: Users      },
  { target: 25,   suffix: '+', prefix: '',   label: 'Years Experience',   description: 'Combined expertise',   icon: Calendar   },
];

type Stat = typeof STATS_DATA[0] & { value: number };

// Formats a stat's animated value for display.
const formatStatValue = (stat: Stat): string => {
  if (stat.prefix === '₱') {
    return `${stat.prefix}${stat.value.toFixed(1)}${stat.suffix}`;
  }
  return `${Math.round(stat.value)}${stat.suffix}`;
};

// Encapsulates the counter animation logic:
//   1. Holds the animated stat values in state.
//   2. Observes the section element; starts the animation once on first intersection.
//   3. Uses cubic ease-out so numbers decelerate naturally as they approach the target.
const useCounterAnimation = (sectionRef: React.RefObject<HTMLElement | null>) => {
  const [stats, setStats] = useState<Stat[]>(
    STATS_DATA.map((s) => ({ ...s, value: 0 }))
  );
  // Ref flag prevents re-triggering if the user scrolls past and back
  const hasStarted = useRef(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const runAnimation = () => {
      const DURATION = 2000;
      const STEPS    = 60;
      const INTERVAL = DURATION / STEPS;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        // Cubic ease-out: fast at first, decelerating toward the target value
        const easeOut = 1 - Math.pow(1 - step / STEPS, 3);
        setStats((prev) => prev.map((s) => ({ ...s, value: Math.round(s.target * easeOut * 10) / 10 })));

        if (step >= STEPS) {
          clearInterval(timer);
          // Snap to exact targets to eliminate any floating-point drift
          setStats((prev) => prev.map((s) => ({ ...s, value: s.target })));
        }
      }, INTERVAL);
    };

    // IntersectionObserver fires runAnimation once, then immediately disconnects
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [sectionRef]);

  return stats;
};

// Renders a single stat card: icon, animated counter value, label, and description.
// Extracted from the main component to eliminate the map-internal conditional
// (the divider line between cards) and reduce JSX depth.
interface StatCardProps {
  stat: Stat;
  index: number;
  total: number;
}

const StatCard = ({ stat, index, total }: StatCardProps) => (
  <div
    className="reveal-item opacity-0 translate-y-8 transition-all duration-600 text-center group relative"
    style={{ transitionDelay: `${400 + index * 150}ms` }}
  >
    {/* Icon container — border brightens and background tints on hover */}
    <div className="inline-flex items-center justify-center w-14 h-14 border border-gold/30 mb-6 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
      <stat.icon size={24} className="text-gold" strokeWidth={1.5} />
    </div>

    {/* Animated counter value in large serif gold numerals */}
    <div className="font-serif font-bold text-5xl lg:text-6xl text-gold mb-2">
      {formatStatValue(stat)}
    </div>

    <div className="text-cream font-medium mb-1">{stat.label}</div>
    <div className="text-cream/50 text-sm">{stat.description}</div>

    {/* Vertical gold divider between cards — hidden on the last card and on mobile */}
    {index < total - 1 && (
      <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-24 bg-linear-to-b from-transparent via-gold/30 to-transparent" />
    )}
  </div>
);

// Statistics section with animated counters that count up when scrolled into view.
// Uses a full-bleed background image (bg-2.webp) with a dark navy overlay for
// visual contrast — the same layering pattern as the Hero section.
const CaseResults = () => {
  const sectionRef = useRevealOnScroll({ threshold: 0.2, staggerMs: 150 });
  const stats = useCounterAnimation(sectionRef);

  return (
    <section
      id="results"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background image — bg-2.webp with a deep navy overlay */}
      <img
        src="/bg-2.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-navy/85" />

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-24">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="reveal-item opacity-0 translate-y-6 transition-all duration-500 inline-block text-sm uppercase tracking-[0.2em] text-gold font-medium mb-4">
            Case Results
          </span>
          <h2 className="reveal-item opacity-0 translate-y-6 transition-all duration-600 font-serif font-bold text-cream mb-6">
            Results That <span className="text-gold">Speak for Themselves</span>
          </h2>
          <p className="reveal-item opacity-0 translate-y-6 transition-all duration-600 text-cream/70 text-lg leading-relaxed">
            Our track record demonstrates our commitment to achieving the best
            possible outcomes for every client we serve.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 mb-16">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              stat={stat}
              index={index}
              total={stats.length}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="reveal-item opacity-0 translate-y-6 transition-all duration-600 text-center"
          style={{ transitionDelay: '1000ms' }}
        >
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollToSection('#contact'); }}
            className="inline-flex items-center gap-3 px-8 py-4 border-2 border-gold text-cream font-medium transition-all duration-300 hover:bg-gold hover:text-navy group"
          >
            View All Case Results
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Decorative gold accent lines */}
      <div className="absolute top-0 left-1/4 w-px h-32 bg-linear-to-b from-gold/20 to-transparent" />
      <div className="absolute top-0 right-1/4 w-px h-24 bg-linear-to-b from-gold/20 to-transparent" />
    </section>
  );
};

export default CaseResults;
