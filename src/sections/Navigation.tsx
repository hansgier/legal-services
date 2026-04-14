import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrolled } from '@/hooks';
import { navLinks, scrollToSection } from '@/utils';
import NavDesktopLinks from './NavDesktopLinks';
import NavMobileOverlay from './NavMobileOverlay';

// Fixed navigation bar that transitions from transparent (over the hero)
// to a solid cream background with blur once the user scrolls past 50px.
const Navigation = () => {
  const isScrolled = useScrolled();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handles both scrolling and closing the mobile menu in one action
  const handleNavClick = (href: string) => {
    scrollToSection(href);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'bg-cream/95 backdrop-blur-xl shadow-navy/10' : 'bg-transparent'
        }`}
        style={{ height: isScrolled ? '70px' : '80px' }}
      >
        <div className="w-full h-full px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className={`font-serif font-bold text-2xl transition-all duration-500 ${
              isScrolled ? 'text-navy scale-90' : 'text-cream'
            }`}
          >
            Justice &amp; Co.
          </a>

          <NavDesktopLinks
            links={navLinks}
            isScrolled={isScrolled}
            onNavClick={handleNavClick}
          />



          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 transition-colors duration-300 ${
              isScrolled ? 'text-navy' : 'text-cream'
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <NavMobileOverlay
        links={navLinks}
        isOpen={isMobileMenuOpen}
        onNavClick={handleNavClick}
      />
    </>
  );
};

export default Navigation;
