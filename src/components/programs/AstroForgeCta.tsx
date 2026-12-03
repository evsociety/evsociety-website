import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Images, Rocket } from 'lucide-react';
import GalleryImage from '@/components/gallery/GalleryImage';
import { ASTROFORGE, WORKSHOP_PHOTOS } from '@/data/programs/space-innovation/astroforge';

const PREVIEW = ['electronics-practical', 'mementos-and-rocket'].map((id) => WORKSHOP_PHOTOS.find((p) => p.id === id)!);

/**
 * Call to action for Team AstroForge's page: the main team photograph with two workshop photographs,
 * and links to the team and to its workshop gallery. Phones: photographs on top, buttons full width.
 */
export default function AstroForgeCta({ headingId, headingLevel = 'h2' }: { headingId: string; headingLevel?: 'h2' | 'h3' }) {
    const Heading = headingLevel;
    return (
        <article aria-labelledby={headingId} className="overflow-hidden rounded-3xl border border-gray-200 bg-off-white shadow-sm lg:grid lg:grid-cols-12 lg:items-stretch">
            <div className="grid grid-cols-[2fr_1fr] gap-1.5 p-1.5 lg:col-span-6 lg:p-2">
                <div className="relative row-span-2 aspect-[4/3] overflow-hidden rounded-2xl bg-navy lg:aspect-auto lg:min-h-[22rem]">
                    <Image src={ASTROFORGE.photo.src} alt={ASTROFORGE.photo.alt} fill quality={85} sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, 66vw" className="object-cover" />
                </div>
                {PREVIEW.map((p) => (
                    <div key={p.id} className="relative overflow-hidden rounded-2xl bg-navy">
                        <GalleryImage photo={p} thumbOnly sizes="(min-width: 1024px) 200px, 33vw" className="absolute inset-0 h-full w-full object-cover" style={p.focus ? { objectPosition: p.focus } : undefined} />
                    </div>
                ))}
            </div>
            <div className="p-5 sm:p-8 lg:col-span-6 lg:self-center lg:p-10">
                <p className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                    <Rocket className="h-3.5 w-3.5 text-primary-300" aria-hidden="true" />
                    EV Society team · {ASTROFORGE.year}
                </p>
                <Heading id={headingId} className="mt-4 text-[1.375rem]/7 font-bold tracking-tight text-gray-900 sm:text-3xl">
                    {ASTROFORGE.name} at the IN-SPACe workshop
                </Heading>
                <p className="mt-3 leading-relaxed text-gray-600">
                    Meet EV Society’s {ASTROFORGE.members.length}-member {ASTROFORGE.category} team, the team behind the startup {ASTROFORGE.startup.name}, and see{' '}
                    {WORKSHOP_PHOTOS.length} photographs from IN-SPACe’s {ASTROFORGE.workshop.title}, {ASTROFORGE.workshop.dates.label}, at {ASTROFORGE.workshop.venueShort}.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Link
                        href={ASTROFORGE.href}
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    >
                        Meet {ASTROFORGE.name}
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                    <Link
                        href={`${ASTROFORGE.href}#gallery`}
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-6 font-semibold text-gray-800 transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    >
                        <Images className="h-4 w-4 shrink-0" aria-hidden="true" />
                        Workshop gallery
                        <span className="sr-only">: {ASTROFORGE.name}</span>
                    </Link>
                </div>
            </div>
        </article>
    );
}
