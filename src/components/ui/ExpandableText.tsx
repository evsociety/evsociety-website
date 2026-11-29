'use client';

import { useId, useState, type ReactNode } from 'react';

/**
 * Below 1024 px, shows the first lines of a long paragraph with a Read more button; the whole
 * text is always in the page (and read in full by screen readers). From 1024 px up it is a plain
 * paragraph with no button.
 */
export default function ExpandableText({ children, className = '', clampClass = 'max-lg:line-clamp-3', buttonClassName = '' }: { children: ReactNode; className?: string; clampClass?: string; buttonClassName?: string }) {
    const [open, setOpen] = useState(false);
    const id = useId();
    return (
        <>
            <p id={id} className={`${className} ${open ? '' : clampClass}`}>{children}</p>
            <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className={`lg:hidden ${buttonClassName}`}>
                {open ? 'Show less' : 'Read more'}
            </button>
        </>
    );
}
