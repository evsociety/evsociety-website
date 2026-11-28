'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Linkedin, X, ZoomIn, ZoomOut } from 'lucide-react';
import { KIND_LABELS, PHOTO_CATEGORY_LABELS, type GPhoto, type GStory } from '@/lib/gallery/types';

export interface PhotoContext {
    story: GStory | undefined;
    teamName: string | null;
    institutionName: string | null;
}

const ZOOM = 2.5;

// Full-screen viewer on a native modal <dialog>: the browser traps focus, closes on Escape and
// returns focus to the photograph that opened it. Arrow keys and swipes move between photos;
// double-click, double-tap or the zoom button enlarge the photo, which can then be dragged.
export default function PhotoLightbox({
    items,
    index,
    onIndex,
    onClose,
    context,
}: {
    items: GPhoto[];
    index: number;
    onIndex: (index: number) => void;
    onClose: () => void;
    context: (photo: GPhoto) => PhotoContext;
}) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const [zoomed, setZoomed] = useState(false);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [loaded, setLoaded] = useState<string | null>(null);
    const gesture = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null);
    const lastTap = useRef(0);
    const photo = items[index];
    const count = items.length;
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

    const go = useCallback(
        (delta: number) => {
            if (count < 2) return;
            setZoomed(false);
            setOffset({ x: 0, y: 0 });
            onIndex((index + delta + count) % count);
        },
        [count, index, onIndex],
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

    const toggleZoom = () => {
        setZoomed((z) => !z);
        setOffset({ x: 0, y: 0 });
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            go(1);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            go(-1);
        } else if (e.key === '+' || e.key === '=') {
            setZoomed(true);
        } else if (e.key === '-') {
            setZoomed(false);
            setOffset({ x: 0, y: 0 });
        }
    };

    const onPointerDown = (e: ReactPointerEvent) => {
        gesture.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y, moved: false };
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: ReactPointerEvent) => {
        const g = gesture.current;
        if (!g) return;
        const dx = e.clientX - g.x;
        const dy = e.clientY - g.y;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) g.moved = true;
        if (zoomed) setOffset({ x: g.ox + dx, y: g.oy + dy });
    };
    const onPointerUp = (e: ReactPointerEvent) => {
        const g = gesture.current;
        gesture.current = null;
        if (!g) return;
        const dx = e.clientX - g.x;
        const dy = e.clientY - g.y;
        if (!zoomed && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            go(dx < 0 ? 1 : -1);
            return;
        }
        if (!g.moved && e.pointerType !== 'mouse') {
            const now = Date.now();
            if (now - lastTap.current < 300) toggleZoom();
            lastTap.current = now;
        }
    };

    const kindLabel = KIND_LABELS[photo.kind];
    const strip = items.length > 1 ? stripWindow(index, count, 9) : [];
    const team = [teamName, institutionName].filter(Boolean).join(' · ');

    return (
        <dialog
            ref={dialogRef}
            aria-label="Photograph viewer"
            onKeyDown={onKeyDown}
            className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-[#05080f] p-0 text-white backdrop:bg-black/90"
        >
            <div className="flex h-full flex-col">
                <div className="flex items-center justify-between gap-3 px-3 py-2 sm:px-5">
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

                <div className="relative min-h-0 flex-1">
                    <div
                        className={`absolute inset-0 flex items-center justify-center overflow-hidden ${zoomed ? 'cursor-grab touch-none active:cursor-grabbing' : 'touch-pan-y'}`}
                        onPointerDown={onPointerDown}
                        onPointerMove={onPointerMove}
                        onPointerUp={onPointerUp}
                        onPointerCancel={() => (gesture.current = null)}
                        onDoubleClick={toggleZoom}
                    >
                        <div
                            key={photo.id}
                            className="relative max-h-full max-w-full transition-transform duration-200 ease-out motion-reduce:transition-none"
                            style={{
                                aspectRatio: `${photo.w} / ${photo.h}`,
                                height: `min(100%, calc((100vw - 2rem) * ${photo.h / photo.w}))`,
                                transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoomed ? ZOOM : 1})`,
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
                                className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white ring-1 ring-white/15 hover:bg-black/70 sm:left-4"
                            >
                                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                                <span className="sr-only">Previous photograph</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => go(1)}
                                className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white ring-1 ring-white/15 hover:bg-black/70 sm:right-4"
                            >
                                <ChevronRight className="h-6 w-6" aria-hidden="true" />
                                <span className="sr-only">Next photograph</span>
                            </button>
                        </>
                    )}
                </div>

                <div className="border-t border-white/10 bg-[#05080f] px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-6">
                    <div className="mx-auto grid max-w-[1200px] gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
                        <div className="min-w-0">
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-300">
                                {kindLabel ? `${kindLabel} · ` : ''}
                                {PHOTO_CATEGORY_LABELS[photo.category]}
                            </p>
                            <h2 className="mt-1 text-lg font-bold leading-snug text-white sm:text-xl">{photo.title}</h2>
                            {photo.alt !== photo.title && <p className="mt-1 line-clamp-2 text-sm text-slate-300">{photo.alt}</p>}
                            {team && <p className="mt-1.5 text-sm font-medium text-slate-200">{team}</p>}
                            <p className="mt-1.5 text-xs text-slate-400">
                                Source: LinkedIn · Published by {photo.credit}
                                {photo.alsoSharedBy.length > 0 && <> · Also shared by {photo.alsoSharedBy.join(', ')}</>}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {photo.sourceUrl && (
                                <a
                                    href={photo.sourceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-navy hover:bg-primary-100"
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
                                    onClick={() => dialogRef.current?.close()}
                                    className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-slate-200 ring-1 ring-white/25 hover:bg-white/10"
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
                                                setZoomed(false);
                                                setOffset({ x: 0, y: 0 });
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
