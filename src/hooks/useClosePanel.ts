import React, {useEffect} from "react";

// Merges outside-click and Escape-key detection into a single effect.
// Both listeners serve the same intent (close the panel when focus moves away)
// so combining them reduces effect count and makes the intent explicit.
export const useClosePanel = (
    containerRef: React.RefObject<HTMLDivElement | null>,
    setIsOpen: (open: boolean) => void,
) => {
    useEffect(() => {
        const handleMouseDown = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpen(false);
        };

        document.addEventListener('mousedown', handleMouseDown);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousedown', handleMouseDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [containerRef, setIsOpen]);
};
