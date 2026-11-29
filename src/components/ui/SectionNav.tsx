'use client';

import { useEffect, useRef, useState } from 'react';
import { centerInScroller, useScrollEdges } from './useScrollEdges';

/**
 * "On this page" bar with a scroll-spy, for long program pages.
 *
 * From 1024 px up it renders exactly like InPageNav (same classes, same position). Below 1024 px it
 * sits under the compact 56 px header, shows which section you are in, keeps that link scrolled into
 * view, and fades the edges when more links continue off screen. Every link is a plain #anchor, so
 * it works without JavaScript and the browser's Back and Forward move between sections.
 */
export default function SectionNav({ items, label = 'On this page' }: { items: { id: string; label: string }[]; label?: string }) {
    const [active, setActive] = useState<string | null>(null);
    const listRef = useRef<HTMLOListElement>(null);
    const { start, end } = useScrollEdges(listRef);

    // The active section is the last one whose top has passed under the sticky bars
    useEffect(() => {
        let frame = 0;
        const measure = () => {
            frame = 0;
            const line = (listRef.current?.closest('nav')?.getBoundingClientRect().bottom ?? 120) + 24;
            let current: string | null = null;
            for (const { id } of items) {
                const section = document.getElementById(id);
                if (section && section.getBoundingClientRect().top <= line) current = id;
            }
            // At the very bottom the last, short sections can never reach the line
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = items[items.length - 1].id;
            setActive(current);
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(measure);
        };
        measure();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        window.addEventListener('hashchange', schedule);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            window.removeEventListener('hashchange', schedule);
        };
    }, [items]);

    // Keep the active link visible in the sideways-scrolling bar (phones and tablets only)
    useEffect(() => {
        const list = listRef.current;
        if (!list || !active || !window.matchMedia('(max-width: 1023px)').matches) return;
        const link = list.querySelector<HTMLElement>(`a[href="#${CSS.escape(active)}"]`);
        if (link) centerInScroller(list, link);
    }, [active]);

    return (
        <nav aria-label={label} className="sticky top-14 z-30 border-b border-gray-200 bg-white/95 backdrop-blur-sm lg:top-[72px]">
            <ol ref={listRef} className="container-custom flex gap-1 overflow-x-auto py-1 max-lg:[scrollbar-width:none] lg:py-2 max-lg:[&::-webkit-scrollbar]:hidden">
                {items.map((item) => {
                    const current = active === item.id;
                    return (
                        <li key={item.id} className="shrink-0">
                            <a
                                href={`#${item.id}`}
                                aria-current={current ? 'location' : undefined}
                                className={`block whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-primary-50 hover:text-primary motion-reduce:transition-none max-lg:py-3 ${current ? 'max-lg:bg-navy max-lg:text-white max-lg:hover:bg-navy max-lg:hover:text-white' : ''}`}
                            >
                                {item.label}
                            </a>
                        </li>
                    );
                })}
            </ol>
            {/* Edge fades: more links continue off screen */}
            <span aria-hidden="true" className={`pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white to-transparent transition-opacity duration-200 motion-reduce:transition-none lg:hidden ${start ? 'opacity-100' : 'opacity-0'}`} />
            <span aria-hidden="true" className={`pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent transition-opacity duration-200 motion-reduce:transition-none lg:hidden ${end ? 'opacity-100' : 'opacity-0'}`} />
        </nav>
    );
}
