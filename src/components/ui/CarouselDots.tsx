'use client';

import { useEffect, useState } from 'react';
import { prefersReducedMotion } from './useScrollEdges';

/**
 * Position dots for a horizontal scroll-snap carousel. The carousel itself is plain CSS
 * (it swipes without JavaScript); this only follows its scroll position and lets a dot jump to
 * a slide. Slides are the scroller's element children, each one screen of the scroller wide.
 */
export default function CarouselDots({ targetId, count, label, tone = 'light', className = '' }: { targetId: string; count: number; label: string; tone?: 'light' | 'dark'; className?: string }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const scroller = document.getElementById(targetId);
        if (!scroller) return;
        let frame = 0;
        const onScroll = () => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                setIndex(Math.max(0, Math.min(count - 1, Math.round(scroller.scrollLeft / Math.max(1, scroller.clientWidth)))));
            });
        };
        scroller.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            scroller.removeEventListener('scroll', onScroll);
        };
    }, [targetId, count]);

    if (count < 2) return null;
    const dark = tone === 'dark';
    return (
        <div className={`flex items-center justify-center gap-1 ${className}`} role="group" aria-label={label}>
            {Array.from({ length: count }, (_, i) => (
                <button
                    key={i}
                    type="button"
                    aria-label={`Show photograph ${i + 1} of ${count}`}
                    aria-current={i === index ? 'true' : undefined}
                    onClick={() => {
                        const scroller = document.getElementById(targetId);
                        scroller?.scrollTo({ left: i * scroller.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
                    }}
                    className="grid h-6 min-w-6 place-items-center rounded-full"
                >
                    <span
                        aria-hidden="true"
                        className={`block h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${i === index ? `w-5 ${dark ? 'bg-white' : 'bg-navy'}` : `w-1.5 ${dark ? 'bg-white/45' : 'bg-gray-300'}`}`}
                    />
                </button>
            ))}
        </div>
    );
}
