import { ArrowRight } from 'lucide-react';
import { scrollToSection } from '@/utils';
import { useRevealOnScroll } from '@/hooks';

// Attorney team showcase with portrait cards. Photos start in grayscale
// and transition to full color on hover — a common pattern in professional
// services sites that adds visual polish without being distracting.
const AttorneyProfiles = () => {
  const sectionRef = useRevealOnScroll({ threshold: 0.1, staggerMs: 150 });

  const attorneys = [
    {
      image: '/attorney-1.jpg',
      name: 'Miguel Santos',
      title: 'Founding Partner',
      admission: '1995',
      quote: 'Every client deserves not just representation, but a champion who truly understands their story.',
    },
    {
      image: '/attorney-2.jpg',
      name: 'Elizabeth Chen',
      title: 'Senior Partner',
      admission: '2002',
      quote: 'The law is not just about winning cases—it is about restoring hope and protecting futures.',
    },
    {
      image: '/attorney-3.jpg',
      name: 'Jose Dela Cruz',
      title: 'Associate Partner',
      admission: '2010',
      quote: 'Innovation in legal strategy, grounded in time-honored principles of justice.',
    },
  ];

  return (
    <section
      id="attorneys"
      ref={sectionRef}
      className="relative bg-cream py-24 lg:py-32"
    >
      <div className="w-full px-6 lg:px-12 xl:px-24">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className="reveal-item opacity-0 translate-y-6 transition-all duration-500 inline-block text-sm uppercase tracking-[0.2em] text-gold font-medium mb-4"
          >
            Our Team
          </span>
          <h2
            className="reveal-item opacity-0 translate-y-6 transition-all duration-600 font-serif font-bold text-navy mb-6"
          >
            Meet Our <span className="text-gold">Attorneys</span>
          </h2>
          <p
            className="reveal-item opacity-0 translate-y-6 transition-all duration-600 text-navy/75 text-lg leading-relaxed"
          >
            Our team of distinguished attorneys brings decades of combined
            experience, unwavering dedication, and a proven track record of
            success.
          </p>
        </div>

        {/* Attorney Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {attorneys.map((attorney, index) => (
            <div
              key={attorney.name}
              className="reveal-item opacity-0 translate-y-10 transition-all duration-700 group"
              style={{ transitionDelay: `${400 + index * 150}ms` }}
            >
              {/* Portrait — grayscale by default, color on hover */}
              <div className="relative overflow-hidden mb-6">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={attorney.image}
                    alt={attorney.name}
                    className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                {/* Gold border appears on hover to frame the portrait */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold transition-colors duration-500 pointer-events-none" />
              </div>

              {/* Attorney Info */}
              <div className="space-y-3">
                <h3 className="font-serif font-semibold text-2xl text-navy group-hover:text-gold transition-colors duration-300">
                  {attorney.name}
                </h3>
                <p className="text-sm uppercase tracking-wider text-gold">
                  {attorney.title}
                </p>
                <p className="text-sm text-navy/60">
                 IBP Admission: {attorney.admission}
                </p>
                <blockquote className="text-navy/70 italic text-sm leading-relaxed border-l-2 border-gold/30 pl-4 mt-4">
                  &quot;{attorney.quote}&quot;
                </blockquote>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#contact');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-medium text-navy group-hover:text-gold transition-colors duration-300 mt-4"
                >
                  View Full Profile
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AttorneyProfiles;
