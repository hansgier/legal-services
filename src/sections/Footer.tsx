import { Linkedin, Twitter, Facebook } from 'lucide-react';
import {navLinks, scrollToSection} from '@/utils';

// Site footer with a 4-column grid: brand, navigation, practice areas,
// and contact info.
const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Placeholder links — these would point to actual legal pages in production
  const legalLinks = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ];

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ];

  return (
    <footer className="relative bg-navy pt-20 pb-8">
      {/* Gold shimmer divider — animated gradient line at the top */}
      <div className="absolute top-0 left-0 right-0 h-px">
        <div className="w-full h-full animate-shimmer bg-linear-to-r from-transparent via-gold to-transparent bg-[length:200%_100%]" />
      </div>

      <div className="w-full px-6 lg:px-12 xl:px-24">
        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
              className="inline-block font-serif font-bold text-2xl text-cream mb-4 hover:text-gold transition-colors duration-300"
            >
              Justice &amp; Co.
            </a>
            <p className="text-cream/60 text-sm leading-relaxed mb-6">
              Justice delivered with integrity. Over 25 years of unwavering
              commitment to our clients and the pursuit of legal excellence.
            </p>
            {/* Social Icons — rotate and scale on hover for playful interaction */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 border border-cream/20 flex items-center justify-center text-cream/60 hover:border-gold hover:bg-gold hover:text-navy transition-all duration-300 hover:rotate-[10deg] hover:scale-110"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-serif font-semibold text-lg text-cream mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-cream/60 text-sm hover:text-gold hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas Column */}
          <div>
            <h4 className="font-serif font-semibold text-lg text-cream mb-6">
              Practice Areas
            </h4>
            <ul className="space-y-3">
              {[
                'Criminal Defense',
                'Corporate Law',
                'Family Law',
                'Real Estate Law',
                'Immigration Law',
                'Personal Injury',
              ].map((area) => (
                <li key={area}>
                  <a
                    href="#practice"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#practice');
                    }}
                    className="text-cream/60 text-sm hover:text-gold hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {area}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-serif font-semibold text-lg text-cream mb-6">
              Contact Us
            </h4>
            <div className="space-y-4 text-sm">
              <p className="text-cream/60">
                 3rd Floor, Legal Tower, Osmeña Blvd
                <br />
                 Cebu City 6000, Philippines
              </p>
              <p className="text-cream/60">
                <span className="text-cream/40">Phone:</span>{' '}
                <a href="tel:+6332855512340" className="hover:text-gold transition-colors duration-300">
                   +63 32 8555 1234
                 </a>
              </p>
              <p className="text-cream/60">
                <span className="text-cream/40">Email:</span>{' '}
                <a href="mailto:info@justiceco.com" className="hover:text-gold transition-colors duration-300">
                  info@justiceco.com
                </a>
              </p>
              <p className="text-cream/60">
                <span className="text-cream/40">Hours:</span>
                <br />
                Mon - Fri: 9:00 AM - 6:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cream/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cream/40 text-sm text-center md:text-left">
              &copy; {currentYear} Justice &amp; Co. All rights reserved.
            </p>

            <div className="flex items-center gap-6">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-cream/40 text-sm hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Legal disclaimer — IBP Code of Professional Responsibility */}
          <p className="text-cream/30 text-xs text-center mt-6">
            This firm is registered with the Integrated Bar of the Philippines (IBP). Past results do not guarantee similar outcomes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
