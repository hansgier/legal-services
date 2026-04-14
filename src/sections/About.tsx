import { ArrowRight } from 'lucide-react';
import { scrollToSection } from '@/utils';
import { useRevealOnScroll } from '@/hooks';

// Firm overview section with a two-column layout: text on left,
// attorney portrait on right.
const About = () => {
  const sectionRef = useRevealOnScroll({ threshold: 0.2, staggerMs: 150 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-cream py-24 lg:py-32"
    >
      <div className="w-full px-6 lg:px-12 xl:px-24">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content — ordered second in markup but displayed first on desktop
              so text reads left-to-right naturally */}
          <div className="order-2 lg:order-1">
            <span
              className="reveal-item opacity-0 translate-y-6 transition-all duration-500 inline-block text-sm uppercase tracking-[0.2em] text-gold font-medium mb-4"
            >
              About Our Firm
            </span>

            <h2
              className="reveal-item opacity-0 translate-y-6 transition-all duration-600 font-serif font-bold text-navy mb-6"
            >
              Decades of Experience,
              <br />
              <span className="text-gold">Delivered with Integrity</span>
            </h2>

            <p
              className="reveal-item opacity-0 translate-y-6 transition-all duration-600 text-navy/75 text-lg leading-relaxed mb-8"
            >
              For over 25 years, we've stood as advocates for those seeking
              justice. Our approach combines time-honored legal wisdom with
              innovative strategies, ensuring every client receives personalized
              attention and uncompromising representation.
            </p>

            <p
              className="reveal-item opacity-0 translate-y-6 transition-all duration-600 text-navy/75 leading-relaxed mb-10"
            >
              We believe that exceptional legal counsel should be accessible,
              transparent, and tailored to your unique circumstances. Our team
              of dedicated attorneys brings diverse expertise across multiple
              practice areas, allowing us to serve as your comprehensive legal
              partner.
            </p>

            <a
              href="#attorneys"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#attorneys');
              }}
              className="reveal-item opacity-0 translate-y-6 transition-all duration-500 inline-flex items-center gap-3 text-navy font-medium gold-underline group"
            >
              Meet Our Team
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </a>
          </div>

          {/* Portrait Image — with decorative gold frame offset */}
          <div className="order-1 lg:order-2 relative">
            <div
              className="reveal-item opacity-0 scale-95 transition-all duration-1000 relative"
              style={{ transitionDelay: '300ms' }}
            >
              <div className="relative overflow-hidden">
                <img
                  src="/attorney-1.jpg"
                  alt="Senior Attorney"
                  className="w-full h-[500px] lg:h-[600px] object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                />
                {/* Gradient overlay to blend the image into the page */}
                <div className="absolute inset-0 bg-linear-to-t from-navy/30 to-transparent" />
              </div>

              {/* Gold frame — offset behind the image for a layered depth effect */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold -z-10" />

              {/* Experience badge — anchored to the bottom-left corner */}
              <div className="absolute -bottom-6 -left-6 bg-navy text-cream p-6 shadow-navy-lg">
                <div className="text-4xl font-serif font-bold text-gold mb-1">25+</div>
                <div className="text-sm uppercase tracking-wider">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
