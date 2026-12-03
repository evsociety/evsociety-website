'use client';

import { Fragment, useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { Expand } from 'lucide-react';
import GalleryImage from '@/components/gallery/GalleryImage';
import PhotoLightbox from '@/components/gallery/PhotoLightbox';
import type { GPhoto } from '@/lib/gallery/types';
import type { WorkshopGroup, WorkshopPhoto } from '@/data/programs/space-innovation/astroforge';

// Marks the history entry pushed when the viewer opens, so the device's Back button closes it
const VIEWER_STATE = 'workshopViewer';
const viewerEntry = () => Boolean((window.history.state as Record<string, unknown> | null)?.[VIEWER_STATE]);

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const dayLabel = (iso: string | null) => (iso ? dateFormat.format(new Date(`${iso}T00:00:00Z`)) : null);

// Tile widths for the srcset (row height × shape, up to 1.8× when a line is short). The 800 px
// thumbnail covers tiles on 2–3× phones; the full 2048 px file loads in the viewer.
const SIZES = {
    wide: '(min-width: 1280px) 420px, (min-width: 1024px) 34vw, (min-width: 640px) 40vw, 64vw',
    tall: '(min-width: 1280px) 240px, (min-width: 1024px) 20vw, (min-width: 640px) 26vw, 50vw',
};

/**
 * A team's photo gallery, styled after the 2026 competition gallery: filter chips, justified rows of
 * uncropped photographs, and the same full-screen viewer (swipe, pinch to zoom, Back closes it).
 */
export default function WorkshopGallery({
    photos,
    groups,
    teamName,
}: {
    photos: WorkshopPhoto[];
    groups: { id: WorkshopGroup; label: string }[];
    teamName: string;
}) {
    const [group, setGroup] = useState<WorkshopGroup | 'all'>('all');
    const [viewer, setViewer] = useState<{ items: WorkshopPhoto[]; index: number } | null>(null);
    const origin = useRef<{ opener: HTMLElement | null; photoId: string; scrollY: number } | null>(null);
    const lastViewed = useRef<string | null>(null);
    const viewerOpen = useRef(false);

    const shown = group === 'all' ? photos : photos.filter((p) => p.group === group);
    const counts = new Map(groups.map((g) => [g.id, photos.filter((p) => p.group === g.id).length]));

    // `from` is the tapped tile: Safari does not focus a button when it is tapped
    const open = (index: number, event: MouseEvent<HTMLButtonElement>) => {
        origin.current = { opener: event.currentTarget, photoId: shown[index].id, scrollY: window.scrollY };
        if (!viewerEntry()) window.history.pushState({ ...(window.history.state ?? {}), [VIEWER_STATE]: true }, '', window.location.href);
        setViewer({ items: shown, index });
    };
    // Every way of closing goes through Back when the viewer added a history entry
    const close = useCallback(() => {
        if (viewerEntry()) window.history.back();
        else setViewer(null);
    }, []);

    useEffect(() => {
        viewerOpen.current = Boolean(viewer);
    }, [viewer]);

    // Back (or the viewer's close button) leaves the viewer's history entry: close it without
    // asking Next.js to restore the page, which has not changed
    useEffect(() => {
        const onPop = (event: PopStateEvent) => {
            if (viewerOpen.current && !viewerEntry()) {
                event.stopImmediatePropagation();
                setViewer(null);
            }
        };
        window.addEventListener('popstate', onPop, { capture: true });
        return () => window.removeEventListener('popstate', onPop, { capture: true });
    }, []);

    // On closing: the same place and focus, or the tile of the photograph last viewed
    useEffect(() => {
        if (viewer) {
            lastViewed.current = viewer.items[viewer.index].id;
            return;
        }
        const from = origin.current;
        if (!from) return;
        origin.current = null;
        const tileFor = (id: string) => document.querySelector<HTMLElement>(`[data-photo-id="${CSS.escape(id)}"]`);
        const viewedId = lastViewed.current;
        // One frame later: WebKit moves focus to <body> itself after an open dialog leaves the page
        const frame = requestAnimationFrame(() => {
            const moved = viewedId && viewedId !== from.photoId ? tileFor(viewedId) : null;
            if (moved) {
                moved.focus({ preventScroll: true });
                const r = moved.getBoundingClientRect();
                if (r.top < 120 || r.bottom > window.innerHeight) moved.scrollIntoView({ block: 'center' });
            } else {
                if (Math.abs(window.scrollY - from.scrollY) > 2) window.scrollTo(0, from.scrollY);
                (from.opener?.isConnected ? from.opener : tileFor(from.photoId))?.focus({ preventScroll: true });
            }
        });
        return () => cancelAnimationFrame(frame);
    }, [viewer]);

    const groupLabel = useCallback((id: WorkshopGroup) => groups.find((g) => g.id === id)?.label ?? 'Workshop', [groups]);
    const describe = useCallback(
        (photo: GPhoto) => {
            const p = photo as WorkshopPhoto;
            const day = dayLabel(p.date);
            return { eyebrow: groupLabel(p.group), source: `${day ? `${day} · ` : ''}Photograph supplied by EV Society` };
        },
        [groupLabel],
    );

    // Chips as in the 2026 competition gallery; 44 px tall on touch screens
    const chip = (active: boolean) =>
        `inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm font-medium ring-1 transition-colors motion-reduce:transition-none lg:min-h-9 lg:px-3.5 ${
            active ? 'bg-primary text-white ring-primary' : 'bg-white text-gray-700 ring-gray-300 hover:text-primary hover:ring-primary'
        }`;
    const count = (active: boolean) => `tabular-nums text-xs ${active ? 'text-white/80' : 'text-gray-500'}`;

    return (
        <div>
            {/* Phones: one sideways-scrolling row that bleeds to the screen edge; wider screens wrap */}
            <div role="group" aria-label="Show photographs" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
                <button type="button" aria-pressed={group === 'all'} onClick={() => setGroup('all')} className={chip(group === 'all')}>
                    All <span className={count(group === 'all')}>{photos.length}</span>
                </button>
                {groups.map((g) => (
                    <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => setGroup(g.id)} className={chip(group === g.id)}>
                        {g.label} <span className={count(group === g.id)}>{counts.get(g.id)}</span>
                    </button>
                ))}
            </div>
            <p className="sr-only" aria-live="polite">
                {shown.length} photographs shown
            </p>

            {/* Justified rows, as in the 2026 competition gallery: each photograph keeps its own shape
                (nothing is cropped), a line's photographs share one height, and every line but the last
                fills the width (the ::after filler holds the last one back).
                Phones (below 640 px): two photographs per line, sharing it in proportion to their shapes,
                so every line is exactly full width on any screen; a last odd photograph takes a line alone. */}
            <ul className="mt-5 flex flex-wrap gap-x-2 after:grow-[999] after:content-[''] max-sm:after:hidden sm:mt-6 sm:gap-x-3 [--row-h:170px] lg:[--row-h:210px] xl:[--row-h:230px]">
                {shown.map((photo, index) => {
                    const ratio = photo.w / photo.h;
                    const day = dayLabel(photo.date);
                    const lastAlone = index === shown.length - 1 && index % 2 === 0;
                    return (
                        <Fragment key={photo.id}>
                        <li
                            className={`relative mb-2 min-w-0 sm:mb-3 max-sm:basis-0! max-sm:max-w-none! ${lastAlone ? 'max-sm:mx-auto max-sm:max-w-[75%]!' : ''}`}
                            // Grow with the line to keep it justified, but never past 1.8x, so a photograph left alone on a line stays a sensible size
                            style={{ flexGrow: ratio, flexBasis: `calc(var(--row-h) * ${ratio.toFixed(4)})`, maxWidth: `calc(var(--row-h) * ${(ratio * 1.8).toFixed(4)})` }}
                        >
                            <button
                                type="button"
                                data-photo-id={photo.id}
                                onClick={(event) => open(index, event)}
                                className="group relative block w-full overflow-hidden rounded-lg bg-navy text-left focus-visible:outline-offset-4 max-md:rounded-md max-md:transition-transform max-md:duration-150 max-md:active:scale-[0.98] max-md:motion-reduce:active:scale-100"
                            >
                                <span className="block" style={{ paddingBottom: `${(photo.h / photo.w) * 100}%` }} />
                                <GalleryImage
                                    photo={photo}
                                    sizes={photo.h > photo.w ? SIZES.tall : SIZES.wide}
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                />
                                {/* Pointer screens: details on hover or keyboard focus; touch screens open the viewer, which shows them */}
                                <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden flex-col justify-end bg-gradient-to-t from-black/80 via-black/25 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:flex">
                                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-300">{groupLabel(photo.group)}</span>
                                    <span className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-white">{photo.title}</span>
                                    {day && <span className="mt-0.5 line-clamp-1 text-xs text-slate-200">{day}</span>}
                                    <Expand className="absolute right-2.5 top-2.5 h-4 w-4 text-white/90" />
                                </span>
                                <span className="sr-only">
                                    {photo.alt} Photograph {index + 1} of {shown.length}. Open in the full-screen viewer.
                                </span>
                            </button>
                        </li>
                        {/* Phones: a zero-height full-width item ends each pair's line */}
                        {index % 2 === 1 && index < shown.length - 1 && <li aria-hidden="true" className="h-0 basis-full sm:hidden" />}
                        </Fragment>
                    );
                })}
            </ul>

            {viewer && (
                <PhotoLightbox
                    items={viewer.items}
                    index={viewer.index}
                    onIndex={(index) => setViewer((v) => (v ? { ...v, index } : v))}
                    onClose={close}
                    context={() => ({ story: undefined, teamName: null, institutionName: null })}
                    describe={describe}
                />
            )}
            <p className="mt-5 text-sm text-gray-500">
                {photos.length} photographs of {teamName} and the IN-SPACe workshop, supplied by EV Society.
            </p>
        </div>
    );
}
