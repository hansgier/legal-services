export interface NavLink {
  label: string;
  href: string;
}

// Central nav link config — single source of truth for all navigation links.
export const navLinks: NavLink[] = [
  { label: 'Home',           href: '#hero' },
  { label: 'About',          href: '#about' },
  { label: 'Practice Areas', href: '#practice' },
  { label: 'Attorneys',      href: '#attorneys' },
  { label: 'Results',        href: '#results' },
  { label: 'Contact',        href: '#contact' },
];
