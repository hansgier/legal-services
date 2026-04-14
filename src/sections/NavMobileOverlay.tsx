import type { NavLink } from '@/utils';

interface NavMobileOverlayProps {
  links: NavLink[];
  isOpen: boolean;
  onNavClick: (href: string) => void;
}

// Fullscreen navy backdrop that slides in on mobile, with staggered link entrance animations.
const NavMobileOverlay = ({ links, isOpen, onNavClick }: NavMobileOverlayProps) => (
  <div
    className={`fixed inset-0 z-40 bg-navy/98 backdrop-blur-xl transition-all duration-500 lg:hidden ${
      isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
    }`}
  >
    <div className="flex flex-col items-center justify-center h-full gap-8">
      {links.map((link, index) => (
        <a
          key={link.label}
          href={link.href}
          onClick={(e) => {
            e.preventDefault();
            onNavClick(link.href);
          }}
          className="text-cream text-2xl font-serif font-medium transition-all duration-300 hover:text-gold"
          style={{
            // Stagger link appearances when the menu opens
            opacity: isOpen ? 1 : 0,
            transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: `${index * 100}ms`,
          }}
        >
          {link.label}
        </a>
      ))}

      {/* Book Consultation CTA — appears after all nav links */}
      <a
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          onNavClick('#contact');
        }}
        className="mt-4 px-8 py-4 bg-gold text-navy font-medium transition-all duration-300 hover:bg-gold-light"
        style={{
          opacity: isOpen ? 1 : 0,
          transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
          transitionDelay: '600ms',
        }}
      >
        Book Consultation
      </a>
    </div>
  </div>
);

export default NavMobileOverlay;
