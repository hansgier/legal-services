import { Award, Scale, Trophy, BadgeCheck } from 'lucide-react';

// Horizontal strip of trust/credibility markers shown right after the hero.
// Positioned here because users need reassurance before investing time
// scrolling through the rest of the page.
const TrustBar = () => {
  const trustMarkers = [
    {
      icon: Award,
      label: 'IBP Certified',
      value: 'Certified',
    },
    {
      icon: Scale,
      label: '25+ Years',
      value: 'Experience',
    },
    {
      icon: Trophy,
      label: '500+ Cases',
      value: 'Won',
    },
    {
      icon: BadgeCheck,
      label: '98% Client',
      value: 'Satisfaction',
    },
  ];

  return (
    <section className="relative bg-cream py-8 border-y border-navy/10">
      <div className="w-full px-6 lg:px-12">
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
          {trustMarkers.map((marker, index) => (
            <div
              key={marker.label}
              className="flex items-center gap-3 group"
              style={{
                // Stagger each marker's entrance using the global fade-up keyframe
                animation: `fade-up 0.5s ease-out ${index * 100}ms forwards`,
                opacity: 0,
              }}
            >
              <marker.icon
                size={35}
                className="text-gold transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.5}
              />
              <div className="flex flex-col">
                <span className="text-md text-navy/60 uppercase tracking-wider">
                  {marker.label}
                </span>
                <span className="text-sm font-medium text-navy">
                  {marker.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
