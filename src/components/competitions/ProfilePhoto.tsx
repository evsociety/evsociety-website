import Image from 'next/image';
import DefaultProfileAvatar from './DefaultProfileAvatar';

const PX = { sm: 40, md: 64, lg: 96, xl: 128, card: 96 } as const;

// Approved photographs are already resized when uploaded and served from the site's own media
// route with short cache lifetimes, so they are shown as-is (lazy-loaded, fixed dimensions).
export default function ProfilePhoto({ name, src, size = 'md', shape = 'circle', decorative = false }: { name: string; src: string | null; size?: keyof typeof PX; shape?: 'circle' | 'rounded'; decorative?: boolean }) {
    if (!src) return <DefaultProfileAvatar name={name} size={size} shape={shape} decorative={decorative} />;
    const px = PX[size];
    return (
        <Image
            src={src}
            alt={decorative ? '' : `Photograph of ${name}`}
            width={px}
            height={px}
            unoptimized
            loading="lazy"
            className={`shrink-0 bg-gray-100 object-cover ${shape === 'circle' ? 'rounded-full' : 'rounded-2xl'} ${size === 'card' ? 'h-12 w-12 sm:h-24 sm:w-24' : ''}`}
            style={size === 'card' ? undefined : { width: px, height: px }}
        />
    );
}
