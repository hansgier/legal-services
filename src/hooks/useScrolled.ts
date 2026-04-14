import { useState, useEffect } from 'react';

/**
 * Returns true once the page has scrolled past the given threshold (default 50 px).
 * Uses a passive scroll listener so it does not block the main thread.
 * Extracted from Navigation to keep the component focused on rendering.
 */
export function useScrolled(threshold = 50): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Threshold prevents the nav from flickering on minor scrolls
      setIsScrolled(window.scrollY > threshold);
    };

    // Passive listener improves scroll performance on mobile
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isScrolled;
}
