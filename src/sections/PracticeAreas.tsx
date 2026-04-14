import {
  Shield,
  Building2,
  Users,
  Home,
  Globe,
  HeartPulse,
  ArrowRight
} from 'lucide-react';
import { scrollToSection } from '@/utils';
import { useRevealOnScroll } from '@/hooks';

// Grid of practice area cards. Each card has a left border that transitions
// to gold on hover, providing a subtle directional cue.
const PracticeAreas = () => {
  const sectionRef = useRevealOnScroll({ threshold: 0.1, staggerMs: 100 });

  // Practice area data
  const practiceAreas = [
    {
      icon: Shield,
      title: 'Criminal Defense',
      description: 'Protecting your rights with vigorous defense strategies and unwavering advocacy in the courtroom.',
    },
    {
      icon: Building2,
      title: 'Corporate Law',
      description: 'Guiding businesses through complex legal landscapes with strategic counsel and transactional expertise.',
    },
    {
      icon: Users,
      title: 'Family Law',
      description: 'Compassionate counsel for lifes most personal matters, from divorce to custody and adoption.',
    },
    {
      icon: Home,
      title: 'Real Estate Law',
      description: 'Securing your property interests with precision in transactions, disputes, and development.',
    },
    {
      icon: Globe,
      title: 'Immigration Law',
      description: 'Navigating borders and bureaucracy with expertise to help you build your future in the Philippines.',
    },
    {
      icon: HeartPulse,
      title: 'Personal Injury',
      description: 'Fighting for fair compensation when youve been wronged due to negligence or misconduct.',
    },
  ];

  return (
    <section
      id="practice"
      ref={sectionRef}
      className="relative bg-cream py-24 lg:py-32"
    >
      <div className="w-full px-6 lg:px-12 xl:px-24">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className="reveal-item opacity-0 translate-y-6 transition-all duration-500 inline-block text-sm uppercase tracking-[0.2em] text-gold font-medium mb-4"
          >
            What We Do
          </span>
          <h2
            className="reveal-item opacity-0 translate-y-6 transition-all duration-600 font-serif font-bold text-navy mb-6"
          >
            Comprehensive Legal <span className="text-gold">Expertise</span>
          </h2>
          <p
            className="reveal-item opacity-0 translate-y-6 transition-all duration-600 text-navy/75 text-lg leading-relaxed"
          >
            From complex corporate matters to personal legal challenges, our
            diverse practice areas ensure you have the right expertise for every
            situation.
          </p>
        </div>

        {/* Practice Areas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {practiceAreas.map((area) => (
            <div
              key={area.title}
              className="reveal-item opacity-0 translate-y-2 transition-all duration-600 group relative bg-cream-dark border-l-4 border-transparent hover:border-gold p-8 shadow-navy/5 hover:shadow-navy-lg hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="mb-6">
                <area.icon
                  size={40}
                  className="text-gold transition-transform duration-500 group-hover:scale-110"
                  strokeWidth={1.5}
                />
              </div>

              {/* Content */}
              <h3 className="font-serif font-semibold text-2xl text-navy mb-4 group-hover:text-gold transition-colors duration-300">
                {area.title}
              </h3>
              <p className="text-navy/70 leading-relaxed mb-6">
                {area.description}
              </p>

              {/* Learn More Link */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="inline-flex items-center gap-2 text-sm font-medium text-navy group-hover:text-gold transition-colors duration-300"
              >
                Learn More
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              {/* Hover background effect — subtle gold gradient overlay */}
              <div className="absolute inset-0 bg-linear-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="reveal-item opacity-0 translate-y-6 transition-all duration-600 text-center mt-16"
          style={{ transitionDelay: '1000ms' }}
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#contact');
            }}
            className="inline-flex items-center gap-3 text-navy font-medium gold-underline group"
          >
            View All Practice Areas
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
