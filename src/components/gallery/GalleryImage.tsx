import type { CSSProperties } from 'react';
import type { GPhoto } from '@/lib/gallery/types';

/**
 * Gallery photographs are pre-optimised at ingestion (WebP thumbnail plus a full-size WebP,
 * metadata stripped), so they are served as static files with an explicit srcset instead of
 * through on-demand image optimisation: hundreds of photographs, no per-request processing.
 * The dominant colour fills the frame until the image arrives, and the box keeps its size.
 */
export default function GalleryImage({
    photo,
    sizes,
    priority = false,
    className = '',
    style,
    thumbOnly = false,
}: {
    photo: Pick<GPhoto, 'src' | 'thumb' | 'w' | 'h' | 'tw' | 'alt' | 'bg'>;
    sizes: string;
    priority?: boolean;
    className?: string;
    style?: CSSProperties;
    thumbOnly?: boolean;
}) {
    const srcSet = thumbOnly || photo.w <= photo.tw ? undefined : `${photo.thumb} ${photo.tw}w, ${photo.src} ${photo.w}w`;
    return (
        // eslint-disable-next-line @next/next/no-img-element -- pre-optimised static WebP variants, see comment above
        <img
            src={photo.thumb}
            srcSet={srcSet}
            sizes={srcSet ? sizes : undefined}
            width={photo.w}
            height={photo.h}
            alt={photo.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className={className}
            style={{ backgroundColor: photo.bg, ...style }}
        />
    );
}
