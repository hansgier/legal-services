import { useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import type { SelectFieldProps } from './types';
import {useClosePanel} from "@/hooks";

// Returns the Tailwind class string for a single option row based on its selection state.
const getOptionClassName = (isSelected: boolean): string => {
  const base = [
    'w-full flex items-center justify-between',
    'px-4 py-2.5 text-sm text-left',
    'transition-colors duration-150 cursor-pointer',
    'border-l-2',
  ].join(' ');

  // Selected: gold left bar + slightly brighter text
  // Unselected: transparent border, dims to muted cream until hovered
  const state = isSelected
    ? 'border-gold bg-cream/5 text-cream font-medium'
    : 'border-transparent text-cream/70 hover:bg-cream/10 hover:text-cream hover:border-gold/40';

  return `${base} ${state}`;
};

// Renders a single option row inside the dropdown panel.
// Extracted from the main component to reduce its JSX depth and branching.
interface OptionItemProps {
  option: string;
  isSelected: boolean;
  onSelect: (option: string) => void;
}

const OptionItem = ({ option, isSelected, onSelect }: OptionItemProps) => (
  <button
    type="button"
    role="option"
    aria-selected={isSelected}
    onClick={() => onSelect(option)}
    className={getOptionClassName(isSelected)}
  >
    <span>{option}</span>
    {/* Checkmark only appears on the currently selected option */}
    {isSelected && <Check size={14} className="text-gold flex-shrink-0" />}
  </button>
);

// Custom dropdown that replaces the native <select> element.
const SelectField = ({
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  required,
  'aria-label': ariaLabel,
}: SelectFieldProps) => {
  // Controls whether the dropdown panel is visible
  const [isOpen, setIsOpen] = useState(false);

  // Reference to the root container — used by useClosePanel to detect outside clicks
  const containerRef = useRef<HTMLDivElement>(null);

  // Closes the panel on outside click or Escape key press
  useClosePanel(containerRef, setIsOpen);

  // Propagates the selected value upward and closes the panel
  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
  };

  const hasValue = value !== '';

  // Trigger border and text colour change based on open/value state
  const triggerClassName = [
    'w-full flex items-center justify-between',
    'bg-transparent border-0 border-b-2 py-3 px-0',
    'text-left text-sm transition-colors duration-300 cursor-pointer focus:outline-none',
    isOpen ? 'border-gold' : 'border-cream/20',
    hasValue ? 'text-cream' : 'text-cream/40',
  ].join(' ');

  // Chevron rotates 180° to indicate the panel is open
  const chevronClassName = [
    'text-cream/40 flex-shrink-0 transition-transform duration-300',
    isOpen ? 'rotate-180' : 'rotate-0',
  ].join(' ');

  // Panel animates in via opacity + scale; pointer-events disabled while hidden
  const panelClassName = [
    'absolute left-0 right-0 z-50 mt-1',
    'bg-navy-light border border-cream/10',
    'shadow-[0_20px_60px_rgba(12,26,46,0.5)]',
    'overflow-hidden transition-all duration-200 origin-top',
    isOpen
      ? 'opacity-100 scale-y-100 pointer-events-auto'
      : 'opacity-0 scale-y-95 pointer-events-none',
  ].join(' ');

  return (
    // Relative container so the dropdown panel can be absolutely positioned below the trigger
    <div ref={containerRef} className="relative w-full">

      {/* --- Trigger Button --- */}
      {/* Styled to match the other underline inputs: transparent bg, bottom border only */}
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        aria-required={required}
        onClick={() => setIsOpen((prev) => !prev)}
        className={triggerClassName}
      >
        <span className='text-sm'>{hasValue ? value : placeholder}</span>
        {/* Chevron rotates 180° when the panel is open */}
        <ChevronDown size={16} className={chevronClassName} />
      </button>

      {/* --- Dropdown Panel --- */}
      {/* Scales in from the top edge with a fast expo-out easing to feel snappy */}
      <div
        role="listbox"
        aria-label={ariaLabel ?? placeholder}
        className={panelClassName}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        {options.map((option) => (
          <OptionItem
            key={option}
            option={option}
            isSelected={option === value}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
};

export default SelectField;
