import type { NavLink } from '@/utils';

interface NavDesktopLinksProps {
  links: NavLink[];
  isScrolled: boolean;
  onNavClick: (href: string) => void;
}

// Renders the horizontal desktop nav links with staggered animation delays.
const NavDesktopLinks = ({ links, isScrolled, onNavClick }: NavDesktopLinksProps) => (
  <div className="hidden lg:flex items-center gap-10">
    {links.map((link, index) => (
      <a
        key={link.label}
        href={link.href}
        onClick={(e) => {
          e.preventDefault();
          onNavClick(link.href);
        }}
        className={`relative text-sm font-medium tracking-wide transition-colors duration-300 gold-underline ${
          isScrolled ? 'text-navy' : 'text-cream'
        }`}
        style={{ animationDelay: `${100 + index * 80}ms` }}
      >
        {link.label}
      </a>
    ))}
  </div>
);

export default NavDesktopLinks;
