'use client';

import { useEffect, useState, type ImgHTMLAttributes } from 'react';
import CarouselDots from '@/components/ui/CarouselDots';
import GalleryImage from './GalleryImage';
import type { GPhoto } from '@/lib/gallery/types';

// A transparent pixel: desktop browsers pick this for the phone-only hero photographs instead of downloading them
const BLANK_PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

/**
 * Phones and tablets: the approved hero photographs, one at a time, swiped by hand (no autoplay).
 * Only the first photograph loads with the page, at high priority. The others wait until the
 * visitor touches the carousel or the browser is idle after loading, so they never compete with it.
 */
export default function HeroCarousel({ slides }: { slides: { photo: GPhoto; img: ImgHTMLAttributes<HTMLImageElement> }[] }) {
    const [rest, setRest] = useState(false);
    useEffect(() => {
        if (rest) return;
        let timer: ReturnType<typeof setTimeout> | undefined;
        let idle: number | undefined;
        const start = () => setRest(true);
        // Safari has no requestIdleCallback; a short timeout after load does the same job there
        const afterLoad = () => {
            if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(start, { timeout: 4000 });
            else timer = setTimeout(start, 2500);
        };
        if (document.readyState === 'complete') afterLoad();
        else window.addEventListener('load', afterLoad, { once: true });
        return () => {
            window.removeEventListener('load', afterLoad);
            if (idle !== undefined) window.cancelIdleCallback(idle);
            if (timer) clearTimeout(timer);
        };
    }, [rest]);

    return (
        <div className="lg:hidden" onPointerDown={() => setRest(true)} onFocusCapture={() => setRest(true)}>
            <div className="sm:container-custom">
                <ul
                    id="gallery-hero-photos"
                    onScroll={() => setRest(true)}
                    className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] sm:gap-3 [&::-webkit-scrollbar]:hidden"
                    aria-label="Featured photographs"
                >
                    {slides.map(({ photo, img }, i) => {
                        const load = i === 0 || rest;
                        return (
                            <li key={photo.id} className="w-full shrink-0 snap-center">
                                <figure className="relative aspect-[3/2] overflow-hidden bg-navy-raised sm:rounded-2xl" style={{ backgroundColor: photo.bg }}>
                                    {load && Math.abs(photo.w / photo.h - 1.5) > 0.05 && (
                                        <GalleryImage photo={{ ...photo, alt: '' }} sizes="1px" thumbOnly className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl" />
                                    )}
                                    {load ? (
                                        <picture>
                                            <source media="(min-width: 1024px)" srcSet={BLANK_PIXEL} />
                                            {/* eslint-disable-next-line jsx-a11y/alt-text -- next/image props from getImageProps, alt included */}
                                            <img {...img} loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'auto'} className="object-contain" />
                                        </picture>
                                    ) : (
                                        <span role="img" aria-label={photo.alt} className="absolute inset-0" />
                                    )}
                                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-2.5 pt-8 text-xs font-medium text-white">
                                        <span className="sr-only">{photo.title}. Photograph shared by </span>
                                        {photo.credit}
                                    </figcaption>
                                </figure>
                            </li>
                        );
                    })}
                </ul>
            </div>
            <CarouselDots targetId="gallery-hero-photos" count={slides.length} label="Featured photographs" tone="dark" className="mt-1.5" />
        </div>
    );
}
