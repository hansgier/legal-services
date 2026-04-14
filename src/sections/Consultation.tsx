import { useState } from 'react';
import type React from 'react';
import { MapPin, Phone, Clock, Check, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { useRevealOnScroll } from '@/hooks';
import SelectField from '@/components/ui/SelectField';
import DatePickerField from '@/components/ui/DatePickerField';

// Contact form section with a two-column layout: benefits/info on the left,
// the form itself on the right in a navy card for visual contrast.
// Form submission is currently simulated — replace with a real API call.
const Consultation = () => {
  const sectionRef = useRevealOnScroll({ threshold: 0.1, staggerMs: 150 });

  // Controlled form state for validation and easy reset after submission
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    matter: '',
    date: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Simulates form submission with a 1.5s delay.
  // TODO: Replace setTimeout with actual API endpoint when backend is ready.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    toast.success('Consultation request submitted! We will contact you shortly.');
    setFormData({ name: '', phone: '', email: '', matter: '', date: '' });
    setIsSubmitting(false);
  };

  // Generic change handler for the three plain text inputs (name, phone, email).
  // The custom SelectField and DatePickerField use their own direct setters below.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Value propositions displayed alongside the form to reinforce why
  // users should fill it out (reduces form abandonment)
  const reasons = [
    'Free initial consultation with experienced attorneys',
    'Personalized legal strategy tailored to your case',
    'Transparent fee structure with no hidden costs',
  ];

  const practiceAreas = [
    'Criminal Defense',
    'Corporate Law',
    'Family Law',
    'Real Estate Law',
    'Immigration Law',
    'Personal Injury',
    'Other',
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-cream py-24 lg:py-32"
    >
      <div className="w-full px-6 lg:px-12 xl:px-24">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column — Info and benefits */}
          <div>
            <span
              className="reveal-item opacity-0 translate-y-6 transition-all duration-500 inline-block text-sm uppercase tracking-[0.2em] text-gold font-medium mb-4"
            >
              Book a Consultation
            </span>
            <h2
              className="reveal-item opacity-0 translate-y-6 transition-all duration-600 font-serif font-bold text-navy mb-6"
            >
              Ready to Discuss <span className="text-gold">Your Case?</span>
            </h2>
            <p
              className="reveal-item opacity-0 translate-y-6 transition-all duration-600 text-navy/75 text-lg leading-relaxed mb-10"
            >
              Schedule a free consultation with our experienced attorneys. We'll
              review your situation and provide clear guidance on your legal
              options.
            </p>

            {/* Value Propositions */}
            <div className="space-y-4 mb-10">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="reveal-item opacity-0 translate-y-6 transition-all duration-600 flex items-start gap-4"
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="shrink-0 w-6 h-6 bg-gold/20 flex items-center justify-center mt-0.5">
                    <Check size={14} className="text-gold" />
                  </div>
                  <span className="text-navy/80">{reason}</span>
                </div>
              ))}
            </div>

            {/* Contact Details */}
            <div
              className="reveal-item opacity-0 translate-y-6 transition-all duration-600 space-y-4 pt-8 border-t border-navy/10"
              style={{ transitionDelay: '700ms' }}
            >
              <div className="flex items-center gap-4">
                <MapPin size={20} className="text-gold" />
                <span className="text-navy/80">
                  3rd Floor, Legal Tower, Osmeña Blvd, Cebu City 6000, Philippines
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={20} className="text-gold" />
                <span className="text-navy/80">+63 32 8555 1234</span>
              </div>
              <div className="flex items-center gap-4">
                <Clock size={20} className="text-gold" />
                <span className="text-navy/80">Mon - Fri: 9:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>

          {/* Right Column — Form Card.*/}
          <div
            className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-navy p-8 lg:p-10 overflow-visible"
            style={{ transitionDelay: '400ms' }}
          >
            <h3 className="font-serif font-semibold text-2xl text-cream mb-8">
              Request a Consultation
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                  className="w-full text-sm bg-transparent border-0 border-b-2 border-cream/20 py-3 px-0 text-cream placeholder:text-cream/40 outline-none transition-colors duration-300"
                />
              </div>

              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                  className="w-full text-sm bg-transparent border-0 border-b-2 border-cream/20 py-3 px-0 text-cream placeholder:text-cream/40 focus:outline-none focus:border-gold transition-colors duration-300"
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="w-full text-sm bg-transparent border-0 border-b-2 border-cream/20 py-3 px-0 text-cream placeholder:text-cream/40 focus:outline-none focus:border-gold transition-colors duration-300"
                />
              </div>

              {/* Practice area — custom styled dropdown replaces the native <select> */}
              <div>
                <SelectField
                  options={practiceAreas}
                  value={formData.matter}
                  onChange={(val) => setFormData(prev => ({ ...prev, matter: val }))}
                  placeholder="Select Legal Matter"
                  required
                  aria-label="Legal matter"
                />
              </div>

              {/* Preferred date — custom calendar replaces the native date input */}
              <div>
                <DatePickerField
                  value={formData.date}
                  onChange={(val) => setFormData(prev => ({ ...prev, date: val }))}
                  placeholder="Select a Date"
                  required
                  aria-label="Preferred consultation date"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-gold text-navy font-medium transition-all duration-300 hover:bg-gold-light hover:shadow-gold-lg disabled:opacity-50 disabled:cursor-not-allowed mt-8"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-navy/30 border-t-navy rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Book Consultation
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Consultation;
