'use client';

import { useCallback, useEffect, useState, type RefObject } from 'react';

/**
 * Whether a horizontal scroller has more content to its left and right, for edge fades that tell
 * visitors a row of chips or links continues off screen. Both are false when nothing overflows.
 */
export function useScrollEdges(ref: RefObject<HTMLElement | null>) {
    const [edges, setEdges] = useState({ start: false, end: false });
    const update = useCallback(() => {
        const el = ref.current;
        if (!el) return;
        const start = el.scrollLeft > 4;
        const end = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
        setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    }, [ref]);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        update();
        el.addEventListener('scroll', update, { passive: true });
        const observer = new ResizeObserver(update);
        observer.observe(el);
        return () => {
            el.removeEventListener('scroll', update);
            observer.disconnect();
        };
    }, [ref, update]);

    return { ...edges, update };
}

export const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Scrolls a horizontal scroller (not the page) so that `item` sits in the middle of it */
export function centerInScroller(scroller: HTMLElement, item: HTMLElement) {
    const s = scroller.getBoundingClientRect();
    const i = item.getBoundingClientRect();
    const left = scroller.scrollLeft + (i.left - s.left) - (scroller.clientWidth - i.width) / 2;
    scroller.scrollTo({ left: Math.max(0, left), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}
