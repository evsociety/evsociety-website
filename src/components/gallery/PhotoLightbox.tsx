'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Info, Linkedin, X, ZoomIn, ZoomOut } from 'lucide-react';
import { KIND_LABELS, PHOTO_CATEGORY_LABELS, type GPhoto, type GStory } from '@/lib/gallery/types';

export interface PhotoContext {
    story: GStory | undefined;
    teamName: string | null;
    institutionName: string | null;
}

const ZOOM = 2.5;
const MAX_ZOOM = 4;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

type Gesture =
    | { kind: 'none' }
    | { kind: 'drag'; x: number; y: number; tx: number; ty: number; t: number; touch: boolean; axis: 'x' | 'y' | null }
    | { kind: 'pinch'; dist: number; mid: { x: number; y: number }; scale: number; tx: number; ty: number };

// Full-screen viewer on a native modal <dialog>: the browser traps focus, closes on Escape and
// returns focus to the photograph that opened it. Arrow keys and swipes move between photos;
// double-click, double-tap or the zoom button enlarge the photo, which can then be dragged.
// On touch screens: pinch to zoom, swipes follow the finger, swipe down closes, and a single tap
// hides or shows the controls. Below 1024 px the details fold into a compact line with an Info toggle.
export default function PhotoLightbox({
    items,
    index,
    onIndex,
    onClose,
    onReadStory,
    context,
    describe,
}: {
    items: GPhoto[];
    index: number;
    onIndex: (index: number) => void;
    onClose: () => void;
    onReadStory?: (storyId: string) => void;
    context: (photo: GPhoto) => PhotoContext;
    /** Galleries that are not LinkedIn sourced (team pages) supply their own label and source line */
    describe?: (photo: GPhoto) => { eyebrow: string; source: string };
}) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [drag, setDrag] = useState({ x: 0, y: 0 });
    const [gesturing, setGesturing] = useState(false);
    const [chromeHidden, setChromeHidden] = useState(false);
    const [infoOpen, setInfoOpen] = useState(false);
    const [loaded, setLoaded] = useState<string | null>(null);
    const pointers = useRef(new Map<number, { x: number; y: number }>());
    const gesture = useRef<Gesture>({ kind: 'none' });
    const lastTap = useRef(0);
    const lastPointerType = useRef('mouse');
    const singleTapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const photo = items[index];
    const count = items.length;
    const zoomed = scale > 1.01;
    const { story, teamName, institutionName } = context(photo);

    const onCloseRef = useRef(onClose);
    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (!dialog.open) dialog.showModal();
        closeRef.current?.focus();
        const root = document.documentElement;
        const previous = root.style.overflow;
        root.style.overflow = 'hidden';
        const handleClose = () => onCloseRef.current();
        dialog.addEventListener('close', handleClose);
        // Only restore scrolling and detach here: closing the dialog in a cleanup would fire its
        // close event after React re-runs effects in development. On unmount the element goes anyway.
        return () => {
            dialog.removeEventListener('close', handleClose);
            root.style.overflow = previous;
        };
    }, []);

    const resetView = useCallback(() => {
        setScale(1);
        setOffset({ x: 0, y: 0 });
        setDrag({ x: 0, y: 0 });
    }, []);

    // Rotating the device or resizing the window starts the photograph afresh
    useEffect(() => {
        window.addEventListener('resize', resetView);
        return () => window.removeEventListener('resize', resetView);
    }, [resetView]);
    useEffect(() => () => {
        if (singleTapTimer.current) clearTimeout(singleTapTimer.current);
    }, []);

    const go = useCallback(
        (delta: number) => {
            if (count < 2) return;
            resetView();
            onIndex((index + delta + count) % count);
        },
        [count, index, onIndex, resetView],
    );

    // Warm the neighbours so moving through the gallery feels immediate
    useEffect(() => {
        for (const d of [1, -1]) {
            const next = items[(index + d + count) % count];
            if (next) {
                const img = new Image();
                img.src = next.src;
            }
        }
    }, [index, items, count]);

    // Keep a zoomed photograph from being dragged out of the frame
    const bound = useCallback((x: number, y: number, s: number) => {
        const stage = stageRef.current?.getBoundingClientRect();
        const frame = frameRef.current;
        if (!stage || !frame) return { x, y };
        const maxX = Math.max(0, (frame.offsetWidth * s - stage.width) / 2);
        const maxY = Math.max(0, (frame.offsetHeight * s - stage.height) / 2);
        return { x: clamp(x, -maxX, maxX), y: clamp(y, -maxY, maxY) };
    }, []);

    /** Zoom to `s`, keeping the screen point (cx, cy) where it is (the centre when omitted) */
    const zoomTo = useCallback(
        (s: number, cx?: number, cy?: number) => {
            const stage = stageRef.current?.getBoundingClientRect();
            if (s <= 1 || !stage) {
                setScale(1);
                setOffset({ x: 0, y: 0 });
                return;
            }
            const px = cx === undefined ? 0 : cx - (stage.left + stage.width / 2);
            const py = cy === undefined ? 0 : cy - (stage.top + stage.height / 2);
            setScale(s);
            setOffset(bound(px - (px - offset.x) * (s / scale), py - (py - offset.y) * (s / scale), s));
        },
        [bound, offset.x, offset.y, scale],
    );

    const toggleZoom = () => {
        if (zoomed) zoomTo(1);
        else zoomTo(ZOOM);
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            go(1);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            go(-1);
        } else if (e.key === '+' || e.key === '=') {
            zoomTo(ZOOM);
        } else if (e.key === '-') {
            zoomTo(1);
        }
    };

    const startDrag = (x: number, y: number, touch: boolean) => {
        gesture.current = { kind: 'drag', x, y, tx: offset.x, ty: offset.y, t: Date.now(), touch, axis: null };
    };

    const onPointerDown = (e: ReactPointerEvent) => {
        lastPointerType.current = e.pointerType;
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()];
            gesture.current = { kind: 'pinch', dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, scale, tx: offset.x, ty: offset.y };
            setDrag({ x: 0, y: 0 });
            setGesturing(true);
        } else if (pointers.current.size === 1) {
            startDrag(e.clientX, e.clientY, e.pointerType !== 'mouse');
            if (e.pointerType !== 'mouse') setGesturing(true);
        }
    };

    const onPointerMove = (e: ReactPointerEvent) => {
        if (!pointers.current.has(e.pointerId)) return;
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        const g = gesture.current;
        if (g.kind === 'pinch' && pointers.current.size >= 2) {
            const [a, b] = [...pointers.current.values()];
            const stage = stageRef.current?.getBoundingClientRect();
            if (!stage) return;
            const s = clamp(g.scale * (Math.hypot(a.x - b.x, a.y - b.y) / g.dist), 1, MAX_ZOOM);
            const mid = { x: (a.x + b.x) / 2 - (stage.left + stage.width / 2), y: (a.y + b.y) / 2 - (stage.top + stage.height / 2) };
            const start = { x: g.mid.x - (stage.left + stage.width / 2), y: g.mid.y - (stage.top + stage.height / 2) };
            // The point of the photograph under the fingers stays under the fingers
            setScale(s);
            setOffset(bound(mid.x - ((start.x - g.tx) / g.scale) * s, mid.y - ((start.y - g.ty) / g.scale) * s, s));
            return;
        }
        if (g.kind !== 'drag') return;
        const dx = e.clientX - g.x;
        const dy = e.clientY - g.y;
        if (zoomed) {
            setOffset(bound(g.tx + dx, g.ty + dy, scale));
            return;
        }
        if (!g.touch) return;
        // Not zoomed: the photograph follows the finger sideways (next/previous) or downwards (close)
        if (!g.axis && Math.hypot(dx, dy) > 8) g.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        if (g.axis === 'x') setDrag({ x: dx, y: 0 });
        else if (g.axis === 'y') setDrag({ x: 0, y: Math.max(0, dy) });
    };

    const endPointer = (e: ReactPointerEvent, cancelled = false) => {
        if (!pointers.current.has(e.pointerId)) return;
        pointers.current.delete(e.pointerId);
        const g = gesture.current;
        if (g.kind === 'pinch') {
            if (pointers.current.size === 1) {
                // One finger left: carry on panning from where it is
                const [rest] = [...pointers.current.values()];
                startDrag(rest.x, rest.y, true);
            } else {
                gesture.current = { kind: 'none' };
                setGesturing(false);
            }
            if (scale < 1.05) zoomTo(1);
            return;
        }
        gesture.current = { kind: 'none' };
        setGesturing(false);
        if (g.kind !== 'drag' || cancelled) {
            setDrag({ x: 0, y: 0 });
            return;
        }
        const dx = e.clientX - g.x;
        const dy = e.clientY - g.y;
        const elapsed = Date.now() - g.t;
        const moved = Math.hypot(dx, dy) > 8;
        if (!zoomed && moved) {
            const fast = elapsed < 250;
            if (Math.abs(dx) > Math.abs(dy) * 1.2 && (Math.abs(dx) > 60 || (fast && Math.abs(dx) > 30))) {
                go(dx < 0 ? 1 : -1);
                return;
            }
            if (g.touch && dy > 110 && dy > Math.abs(dx)) {
                dialogRef.current?.close();
                return;
            }
            setDrag({ x: 0, y: 0 });
            return;
        }
        if (moved || !g.touch) {
            setDrag({ x: 0, y: 0 });
            return;
        }
        // A tap: a second one within 300 ms zooms at that point; a single one shows or hides the controls
        const now = Date.now();
        if (now - lastTap.current < 300) {
            lastTap.current = 0;
            if (singleTapTimer.current) clearTimeout(singleTapTimer.current);
            if (zoomed) zoomTo(1);
            else zoomTo(ZOOM, e.clientX, e.clientY);
        } else {
            lastTap.current = now;
            singleTapTimer.current = setTimeout(() => setChromeHidden((h) => !h), 300);
        }
    };

    const kindLabel = KIND_LABELS[photo.kind];
    const described = describe?.(photo);
    const strip = items.length > 1 ? stripWindow(index, count, 9) : [];
    const team = [teamName, institutionName].filter(Boolean).join(' · ');
    // Below 1024 px: hidden while the controls are hidden, and the details fold away unless Info is open
    const chrome = `transition-opacity duration-200 motion-reduce:transition-none ${chromeHidden ? 'max-lg:pointer-events-none max-lg:opacity-0' : ''}`;
    const detail = infoOpen ? '' : 'max-lg:hidden';

    return (
        <dialog
            ref={dialogRef}
            aria-label="Photograph viewer"
            onKeyDown={onKeyDown}
            className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-[#05080f] p-0 text-white backdrop:bg-black/90"
        >
            <div className="flex h-full flex-col">
                <div className={`flex items-center justify-between gap-3 px-3 py-2 sm:px-5 max-lg:pl-[max(0.75rem,env(safe-area-inset-left))] max-lg:pr-[max(0.75rem,env(safe-area-inset-right))] max-lg:pt-[max(0.5rem,env(safe-area-inset-top))] ${chrome}`}>
                    <p className="text-sm font-medium tabular-nums text-slate-300" aria-live="polite" aria-atomic="true">
                        <span className="sr-only">Photograph </span>
                        {index + 1} <span aria-hidden="true">/</span>
                        <span className="sr-only"> of</span> {count}
                        <span className="sr-only">: {photo.title}</span>
                    </p>
                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            onClick={toggleZoom}
                            aria-pressed={zoomed}
                            className="grid h-11 w-11 place-items-center rounded-full text-slate-200 hover:bg-white/10 hover:text-white"
                        >
                            {zoomed ? <ZoomOut className="h-5 w-5" aria-hidden="true" /> : <ZoomIn className="h-5 w-5" aria-hidden="true" />}
                            <span className="sr-only">{zoomed ? 'Zoom out' : 'Zoom in'}</span>
                        </button>
                        <button
                            type="button"
                            ref={closeRef}
                            onClick={() => dialogRef.current?.close()}
                            className="grid h-11 w-11 place-items-center rounded-full text-slate-200 hover:bg-white/10 hover:text-white"
                        >
                            <X className="h-6 w-6" aria-hidden="true" />
                            <span className="sr-only">Close viewer</span>
                        </button>
                    </div>
                </div>

                <div ref={stageRef} className="relative min-h-0 flex-1">
                    <div
                        className={`absolute inset-0 flex touch-none items-center justify-center overflow-hidden ${zoomed ? 'cursor-grab active:cursor-grabbing' : ''}`}
                        onPointerDown={onPointerDown}
                        onPointerMove={onPointerMove}
                        onPointerUp={(e) => endPointer(e)}
                        onPointerCancel={(e) => endPointer(e, true)}
                        onDoubleClick={() => {
                            // Mouse double-click; touch double-taps are handled in endPointer
                            if (lastPointerType.current === 'mouse') toggleZoom();
                        }}
                    >
                        <div
                            key={photo.id}
                            ref={frameRef}
                            className="relative max-h-full max-w-full transition-transform duration-200 ease-out motion-reduce:transition-none"
                            style={{
                                aspectRatio: `${photo.w} / ${photo.h}`,
                                height: `min(100%, calc((100vw - 2rem) * ${photo.h / photo.w}))`,
                                transform: `translate(${offset.x + drag.x}px, ${offset.y + drag.y}px) scale(${scale})`,
                                ...(gesturing ? { transition: 'none' } : {}),
                                ...(drag.y > 0 ? { opacity: Math.max(0.35, 1 - drag.y / 400) } : {}),
                            }}
                        >
                            {/* The thumbnail is already cached and shows at once; the full photograph fades in over it */}
                            {/* eslint-disable-next-line @next/next/no-img-element -- pre-optimised static files */}
                            <img src={photo.thumb} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-contain" style={{ backgroundColor: photo.bg }} draggable={false} />
                            {/* eslint-disable-next-line @next/next/no-img-element -- pre-optimised static files */}
                            <img
                                src={photo.src}
                                alt={photo.alt}
                                width={photo.w}
                                height={photo.h}
                                onLoad={() => setLoaded(photo.id)}
                                draggable={false}
                                className={`relative h-full w-full select-none object-contain transition-opacity duration-300 motion-reduce:transition-none ${loaded === photo.id ? 'opacity-100' : 'opacity-0'}`}
                            />
                        </div>
                    </div>
                    {count > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={() => go(-1)}
                                className={`absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white ring-1 ring-white/15 hover:bg-black/70 sm:left-4 max-sm:h-11 max-sm:w-11 max-sm:bg-black/40 ${chrome}`}
                            >
                                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                                <span className="sr-only">Previous photograph</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => go(1)}
                                className={`absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white ring-1 ring-white/15 hover:bg-black/70 sm:right-4 max-sm:h-11 max-sm:w-11 max-sm:bg-black/40 ${chrome}`}
                            >
                                <ChevronRight className="h-6 w-6" aria-hidden="true" />
                                <span className="sr-only">Next photograph</span>
                            </button>
                        </>
                    )}
                </div>

                <div className={`border-t border-white/10 bg-[#05080f] px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-6 max-lg:pl-[max(1rem,env(safe-area-inset-left))] max-lg:pr-[max(1rem,env(safe-area-inset-right))] max-lg:pt-3 ${chrome}`}>
                    <div id="viewer-details" className="relative mx-auto grid max-w-[1200px] gap-4 lg:grid-cols-[1fr_auto] lg:items-end max-lg:gap-3">
                        <div className="min-w-0 max-lg:pr-12">
                            <p className={`text-xs font-semibold uppercase tracking-[0.14em] text-primary-300 ${detail}`}>
                                {described ? described.eyebrow : <>{kindLabel ? `${kindLabel} · ` : ''}{PHOTO_CATEGORY_LABELS[photo.category]}</>}
                            </p>
                            <h2 className={`mt-1 text-lg font-bold leading-snug text-white sm:text-xl max-lg:text-base ${infoOpen ? '' : 'max-lg:mt-0 max-lg:line-clamp-1'}`}>{photo.title}</h2>
                            {photo.alt !== photo.title && <p className={`mt-1 line-clamp-2 text-sm text-slate-300 ${infoOpen ? 'max-lg:line-clamp-none' : 'max-lg:hidden'}`}>{photo.alt}</p>}
                            {team && <p className={`mt-1.5 text-sm font-medium text-slate-200 ${detail}`}>{team}</p>}
                            <p className={`mt-1.5 text-xs text-slate-400 ${infoOpen ? '' : 'max-lg:mt-0.5 max-lg:line-clamp-1'}`}>
                                {described ? described.source : <>Source: LinkedIn · Published by {photo.credit}</>}
                                {photo.alsoSharedBy.length > 0 && <> · Also shared by {photo.alsoSharedBy.join(', ')}</>}
                            </p>
                        </div>
                        {/* Phones and tablets: the full caption, team and credits fold behind Info */}
                        <button
                            type="button"
                            onClick={() => setInfoOpen((o) => !o)}
                            aria-expanded={infoOpen}
                            aria-controls="viewer-details"
                            className={`absolute -right-2 -top-1 grid h-11 w-11 place-items-center rounded-full lg:hidden ${infoOpen ? 'bg-white/15 text-white' : 'text-slate-200'}`}
                        >
                            <Info className="h-5 w-5" aria-hidden="true" />
                            <span className="sr-only">{infoOpen ? 'Hide photograph details' : 'Show photograph details'}</span>
                        </button>
                        <div className="flex flex-wrap gap-2">
                            {photo.sourceUrl && (
                                <a
                                    href={photo.sourceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-navy hover:bg-primary-100 max-lg:px-4"
                                >
                                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                                    View Original LinkedIn Post
                                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                    <span className="sr-only"> (opens in a new tab)</span>
                                </a>
                            )}
                            {story && story.id && (
                                <a
                                    href={`#story-${story.id}`}
                                    onClick={(e) => {
                                        if (!onReadStory) {
                                            dialogRef.current?.close();
                                            return;
                                        }
                                        e.preventDefault();
                                        onReadStory(story.id);
                                    }}
                                    className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-slate-200 ring-1 ring-white/25 hover:bg-white/10 ${detail}`}
                                >
                                    Read the story
                                </a>
                            )}
                        </div>
                    </div>
                    {strip.length > 0 && (
                        <ol className="mx-auto mt-4 hidden max-w-[1200px] justify-center gap-2 md:flex" aria-label="Nearby photographs">
                            {strip.map((i) => {
                                const p = items[i];
                                return (
                                    <li key={p.id}>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                resetView();
                                                onIndex(i);
                                            }}
                                            aria-current={i === index ? 'true' : undefined}
                                            className={`block h-14 w-14 overflow-hidden rounded-md ring-2 transition-opacity motion-reduce:transition-none ${i === index ? 'ring-primary-300' : 'opacity-60 ring-transparent hover:opacity-100'}`}
                                        >
                                            {/* eslint-disable-next-line @next/next/no-img-element -- pre-optimised static files */}
                                            <img src={p.thumb} alt="" loading="lazy" className="h-full w-full object-cover" style={{ backgroundColor: p.bg }} />
                                            <span className="sr-only">Photograph {i + 1}: {p.title}</span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ol>
                    )}
                </div>
            </div>
        </dialog>
    );
}

function stripWindow(index: number, count: number, size: number): number[] {
    const n = Math.min(size, count);
    let start = Math.max(0, index - Math.floor(n / 2));
    start = Math.min(start, count - n);
    return Array.from({ length: n }, (_, i) => start + i);
}
