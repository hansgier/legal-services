import {MONTH_NAMES} from "@/components/ui/DatePickerField/constants.ts";

// Derives the initial view date from the selected value string.
// If a value exists, open the calendar on that month; otherwise default to today.


export const getInitialViewDate = (value: string): Date => {
    if (!value) return new Date();
    const [y, m] = value.split('-').map(Number);
    return new Date(y, m - 1, 1);
};

// Returns the number of days in a given month, accounting for leap years
export const getDaysInMonth = (year: number, month: number): number =>
    new Date(year, month + 1, 0).getDate();

// Returns the weekday index (0=Sun … 6=Sat) of the first day of a month —
// used to calculate how many leading blank cells the grid needs
export const getFirstDayOfMonth = (year: number, month: number): number =>
    new Date(year, month, 1).getDay();

// Returns the Tailwind classes for a single day button based on its state.
// Extracting this eliminates the deeply nested ternary chain from the JSX.
export const getDayClassName = (isSelected: boolean, isToday: boolean, isPast: boolean): string => {
    const base = 'relative w-full aspect-square flex items-center justify-center text-xs transition-colors duration-150';

    if (isSelected) return `${base} bg-gold text-navy font-semibold`;
    if (isToday)    return `${base} border border-cream/30 text-cream hover:bg-cream/10 cursor-pointer`;
    if (isPast)     return `${base} text-cream/20 cursor-not-allowed`;
    return `${base} text-cream/60 hover:bg-cream/10 hover:text-cream cursor-pointer`;
};

// Builds the accessible aria-label for a day button.
// Appended suffixes inform screen readers when a day is selected or today.
export const buildDayAriaLabel = (
    month: number,
    day: number,
    year: number,
    isSelected: boolean,
    isToday: boolean,
): string => {
    let label = `${MONTH_NAMES[month]} ${day}, ${year}`;
    if (isSelected) label += ', selected';
    if (isToday)    label += ', today';
    return label;
};