import { useRef, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import type { DatePickerFieldProps } from './types';
import {formatDisplay, toISO, buildDayAriaLabel,
  getDayClassName,
  getDaysInMonth,
  getFirstDayOfMonth, getInitialViewDate, DAY_LABELS, MONTH_NAMES} from "@/components/ui/DatePickerField/index.ts";
import {useClosePanel} from "@/hooks";

// --- Sub-components ---

// Renders the month navigation bar at the top of the calendar panel:
// prev/next arrow buttons flanking the current "Month YYYY" label.
interface CalendarHeaderProps {
  month: number;
  year: number;
  onPrev: () => void;
  onNext: () => void;
}

const CalendarHeader = ({ month, year, onPrev, onNext }: CalendarHeaderProps) => {
  // Shared class string for the two nav arrow buttons
  const navBtnClass = 'w-7 h-7 flex items-center justify-center text-cream/50 hover:text-gold hover:bg-cream/10 transition-colors duration-150 cursor-pointer';

  return (
    <div className="flex items-center justify-between mb-4">
      <button type="button" onClick={onPrev} aria-label="Previous month" className={navBtnClass}>
        <ChevronLeft size={16} />
      </button>

      {/* Serif font ties the calendar label to the brand heading style */}
      <span className="font-serif text-cream text-sm font-semibold tracking-wide">
        {MONTH_NAMES[month]} {year}
      </span>

      <button type="button" onClick={onNext} aria-label="Next month" className={navBtnClass}>
        <ChevronRight size={16} />
      </button>
    </div>
  );
};

// Renders the day-of-week header row and the full 7-column day grid.
// Extracted from the main component to isolate the grid-building logic
// and eliminate the nested map + ternary complexity from DatePickerField.
interface DayGridProps {
  year: number;
  month: number;
  todayISO: string;
  selectedISO: string;
  onDaySelect: (day: number) => void;
}

const DayGrid = ({ year, month, todayISO, selectedISO, onDaySelect }: DayGridProps) => {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayIndex = getFirstDayOfMonth(year, month);

  // Leading blank cells align day 1 with the correct weekday column
  const blanks = Array(firstDayIndex).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <>
      {/* Day-of-week labels: single letters, muted to stay visually subordinate */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_LABELS.map((label, i) => (
          <div key={i} className="text-center text-xs text-cream/30 uppercase tracking-wider py-1">
            {label}
          </div>
        ))}
      </div>

      {/* Day grid — 7 columns, blank cells offset the first day */}
      <div className="grid grid-cols-7 gap-y-0.5">
        {blanks.map((_, i) => <div key={`blank-${i}`} />)}

        {days.map((day) => {
          const dayISO = toISO(new Date(year, month, day));
          const isSelected = dayISO === selectedISO;
          const isToday    = dayISO === todayISO;
          // Past dates are disabled — consultations can only be booked in the future
          const isPast     = dayISO < todayISO;

          return (
            <button
              key={day}
              type="button"
              disabled={isPast}
              onClick={() => !isPast && onDaySelect(day)}
              aria-label={buildDayAriaLabel(month, day, year, isSelected, isToday)}
              aria-pressed={isSelected}
              className={getDayClassName(isSelected, isToday, isPast)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </>
  );
};

// --- Component ---

// Custom calendar date picker for the dark navy form card.
// The calendar panel opens upward (bottom-full) since this field sits at the
// bottom of the form — a downward panel would overlap the submit button.
const DatePickerField = ({
  value,
  onChange,
  placeholder = 'Select a Date',
  required,
  'aria-label': ariaLabel,
}: DatePickerFieldProps) => {
  const [isOpen, setIsOpen] = useState(false);

  // Tracks which month/year is currently displayed in the grid
  const [viewDate, setViewDate] = useState<Date>(() => getInitialViewDate(value));

  // Root container ref — passed to useClosePanel for outside-click detection
  const containerRef = useRef<HTMLDivElement>(null);

  // Today's ISO string — used to mark today's cell and disable past dates
  const todayISO = toISO(new Date());

  // Single effect handles both outside-click and Escape-key dismissal
  useClosePanel(containerRef, setIsOpen);

  const prevMonth = () =>
    setViewDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1));

  const nextMonth = () =>
    setViewDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1));

  // Converts the clicked day number to an ISO string, propagates it, and closes the panel
  const handleDaySelect = (day: number) => {
    onChange(toISO(new Date(viewDate.getFullYear(), viewDate.getMonth(), day)));
    setIsOpen(false);
  };

  const hasValue = value !== '';

  // Trigger border turns gold when the panel is open, matching :focus on text inputs
  const triggerClassName = [
    'w-full flex items-center justify-between',
    'bg-transparent border-0 border-b-2 py-3 px-0',
    'text-left text-sm transition-colors duration-300 cursor-pointer focus:outline-none',
    isOpen  ? 'border-gold'   : 'border-cream/20',
    hasValue ? 'text-cream'   : 'text-cream/40',
  ].join(' ');

  // Panel opens upward; origin-bottom ensures the scale animation grows from the trigger edge
  const panelClassName = [
    'absolute left-0 right-0 z-50 bottom-full mb-1 p-4',
    'bg-navy-light border border-cream/10',
    'shadow-[0_-8px_60px_rgba(12,26,46,0.6)]',
    'transition-all duration-200 origin-bottom',
    isOpen
      ? 'opacity-100 scale-y-100 pointer-events-auto'
      : 'opacity-0 scale-y-95 pointer-events-none',
  ].join(' ');

  return (
    <div ref={containerRef} className="relative w-full">

      {/* --- Trigger Button --- */}
      {/* Underline-only style matches all other inputs in the navy form card */}
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={ariaLabel ?? placeholder}
        aria-required={required}
        onClick={() => setIsOpen((prev) => !prev)}
        className={triggerClassName}
      >
        <span className='text-sm'>{hasValue ? formatDisplay(value) : placeholder}</span>
        {/* Calendar icon is always gold — signals this is a date input */}
        <CalendarDays size={16} className="text-gold shrink-0" />
      </button>

      {/* --- Calendar Panel --- */}
      <div
        role="dialog"
        aria-label="Date picker"
        className={panelClassName}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <CalendarHeader
          month={viewDate.getMonth()}
          year={viewDate.getFullYear()}
          onPrev={prevMonth}
          onNext={nextMonth}
        />
        <DayGrid
          year={viewDate.getFullYear()}
          month={viewDate.getMonth()}
          todayISO={todayISO}
          selectedISO={value}
          onDaySelect={handleDaySelect}
        />
      </div>
    </div>
  );
};

export default DatePickerField;
