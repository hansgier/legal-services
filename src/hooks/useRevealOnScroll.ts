import { useEffect, useRef } from 'react';

/**
 * Observes a section element and staggers the `.animate-in` class onto
 * child `.reveal-item` elements when the section scrolls into view.
 *
 * Consolidates the IntersectionObserver pattern that was previously
 * duplicated across every section component. The observer disconnects
 * automatically on unmount to prevent memory leaks.
 *
 * @param options.threshold - How much of the section must be visible (0-1). Default: 0.1
 * @param options.staggerMs - Delay in ms between each child's animation. Default: 150
 * @returns A ref to attach to the section's root element
 */
export function useRevealOnScroll(options?: {
  threshold?: number;
  staggerMs?: number;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const threshold = options?.threshold ?? 0.1;
  const staggerMs = options?.staggerMs ?? 150;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Find all elements marked for reveal and stagger their animations
            const elements = entry.target.querySelectorAll('.reveal-item');
            elements.forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('animate-in');
              }, i * staggerMs);
            });
          }
        });
      },
      { threshold }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [threshold, staggerMs]);

  return sectionRef;
}
