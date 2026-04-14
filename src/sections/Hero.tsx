import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { scrollToSection } from '@/utils';

// Full-viewport hero section with staggered text reveal animations.
const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px' }
    );

    // Observe individual reveal items (not the section) so each triggers independently
    const elements = contentRef.current?.querySelectorAll('.reveal-item');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen bg-navy flex items-center overflow-hidden"
    >
      {/* Background image */}
      <img
        src="/landingpage-bg.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Dark overlay — keeps text legible over the background image */}
      <div className="absolute inset-0 bg-linear-to-br from-navy/90 via-navy/80 to-navy-light/75" />

      {/* Floating gold particles — decorative ambient motion
          that reinforces the premium brand feel */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gold rounded-full animate-float"
            style={{
              // Each particle gets unique position, opacity, and timing
              // to avoid a mechanical/synchronized look
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              opacity: 0.4 + (i % 3) * 0.2,
              animationDelay: `${i * 2}s`,
              animationDuration: `${15 + i * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative z-10 w-full px-6 lg:px-12 xl:px-24 py-32"
      >
        <div className="max-w-5xl">
          {/* Headline — each line reveals independently via transitionDelay */}
          <h1 className="font-serif font-bold text-cream mb-8">
            <span
              className="reveal-item block opacity-0 translate-y-8 transition-all duration-700 ease-out"
              style={{ transitionDelay: '300ms' }}
            >
              Justice Demands
            </span>
            <span
              className="reveal-item block opacity-0 translate-y-8 transition-all duration-700 ease-out"
              style={{ transitionDelay: '500ms' }}
            >
              <span className="text-gold">Uncompromising</span> Counsel
            </span>
          </h1>

          {/* Subtext */}
          <p
            className="reveal-item opacity-0 translate-y-8 transition-all duration-600 ease-out text-cream/75 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
            style={{ transitionDelay: '800ms' }}
          >
            Where expertise meets unwavering dedication. We navigate the
            complexities of law to protect what matters most to you.
          </p>

          {/* CTAs */}
          <div
            className="reveal-item opacity-0 translate-y-8 transition-all duration-600 ease-out flex flex-col sm:flex-row gap-4"
            style={{ transitionDelay: '1100ms' }}
          >
            <button
              onClick={() => scrollToSection('#contact')}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gold text-navy font-medium transition-all duration-300 hover:bg-gold-light hover:shadow-gold-lg hover:scale-[1.03]"
            >
              Book Consultation
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
            <button
              onClick={() => scrollToSection('#practice')}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-gold text-cream font-medium transition-all duration-300 hover:bg-gold/10 hover:text-gold"
            >
              Explore Our Expertise
            </button>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
