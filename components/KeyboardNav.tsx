import { useEffect, useCallback } from 'react';
import { NAV_ITEMS } from '../constants';

interface KeyboardNavProps {
    onEscape?: () => void;
}

const KeyboardNav: React.FC<KeyboardNavProps> = ({ onEscape }) => {
    const sectionIds = NAV_ITEMS.map(item => item.id);

    const getCurrentSectionIndex = useCallback(() => {
        let currentIndex = 0;
        for (let i = 0; i < sectionIds.length; i++) {
            const el = document.getElementById(sectionIds[i]);
            if (el) {
                const rect = el.getBoundingClientRect();
                if (rect.top <= 200) {
                    currentIndex = i;
                }
            }
        }
        return currentIndex;
    }, [sectionIds]);

    const scrollToIndex = useCallback((index: number) => {
        const clamped = Math.max(0, Math.min(index, sectionIds.length - 1));
        const el = document.getElementById(sectionIds[clamped]);
        if (el) {
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
    }, [sectionIds]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Ignore if user is typing in an input
            const tag = (e.target as HTMLElement).tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

            switch (e.key) {
                case 'ArrowDown':
                case 'j':
                    e.preventDefault();
                    scrollToIndex(getCurrentSectionIndex() + 1);
                    break;
                case 'ArrowUp':
                case 'k':
                    e.preventDefault();
                    scrollToIndex(getCurrentSectionIndex() - 1);
                    break;
                case 'Home':
                    e.preventDefault();
                    scrollToIndex(0);
                    break;
                case 'End':
                    e.preventDefault();
                    scrollToIndex(sectionIds.length - 1);
                    break;
                case 'Escape':
                    onEscape?.();
                    break;
                default:
                    // Number keys 1-7 for direct section jump
                    const num = parseInt(e.key);
                    if (num >= 1 && num <= 7) {
                        e.preventDefault();
                        // Skip 'home' (index 0), so section 1 = index 1
                        scrollToIndex(num);
                    }
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [getCurrentSectionIndex, scrollToIndex, onEscape, sectionIds.length]);

    return null; // Headless component
};

export default KeyboardNav;
