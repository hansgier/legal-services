// Formats a Date object into ISO "YYYY-MM-DD" — the value format stored in form state
export const toISO = (date: Date): string => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
};

// Formats an ISO string into a human-readable trigger label.
// e.g. "2026-04-20" → "Apr 20, 2026"
export const formatDisplay = (iso: string): string => {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-PH', {
        month: 'short', day: 'numeric', year: 'numeric',
    });
};