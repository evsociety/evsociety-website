import type { Metadata } from 'next';
import { getImageProps } from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, ChevronLeft, Mail, Megaphone } from 'lucide-react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import ExpandableText from '@/components/ui/ExpandableText';
import KeepCanSatTogether from '@/components/programs/KeepCanSatTogether';
import GalleryExplorer from '@/components/gallery/GalleryExplorer';
import AstroForgeCta from '@/components/programs/AstroForgeCta';
import GalleryImage from '@/components/gallery/GalleryImage';
import HeroCarousel from '@/components/gallery/HeroCarousel';
import ShareButton from '@/components/gallery/ShareButton';
import { getGallery2026 } from '@/lib/gallery/data';
import { TOPIC_LABELS, type GPhoto } from '@/lib/gallery/types';
import { CONTACT, SITE_URL } from '@/config/site';
import { SPACE_PROGRAM } from '@/data/programs/space-innovation/program.config';

const PAGE_PATH = `${SPACE_PROGRAM.href}/2026/gallery`;
// The competition's official name, as IN-SPACe publishes it
const COMPETITION = 'IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026';
const TITLE = `${COMPETITION} Gallery | EV Society™`;
const DESCRIPTION = `Photo gallery of the ${COMPETITION}: student engineering achievements, model rockets, CanSat projects, teams, launches and competition moments from the Kushinagar finale.`;
const KEYWORDS = [
    COMPETITION,
    'IN-SPACe Model Rocketry India Student Competition 2026',
    'CAN-7USAT India Student Competition 2026',
    'IN-SPACe Narayani Rocketry Cup 2026',
    'IN-SPACe CanSat competition',
    'student model rocketry India',
    'CanSat India',
    'Kushinagar rocketry competition',
    'student space technology',
    'EV Society',
];

// Only photographs EV Society has approval to publish are used for social previews
const SHARE_IMAGE = {
    url: '/programs/space-innovation/can-7usat-award-presentation.jpg',
    width: 1600,
    height: 1065,
    alt: 'Students celebrating on stage at the 2026 IN-SPACe competition prize ceremony, one holding the trophy overhead.',
};

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    keywords: KEYWORDS,
    alternates: { canonical: PAGE_PATH },
    openGraph: {
        type: 'website',
        locale: 'en_IN',
        siteName: 'EV Society™',
        title: TITLE,
        description: DESCRIPTION,
        url: PAGE_PATH,
        images: [SHARE_IMAGE],
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE.url] },
};

const numberFormat = new Intl.NumberFormat('en-IN');

export default function Gallery2026Page() {
    const gallery = getGallery2026();
    const photoById = new Map(gallery.photos.map((p) => [p.id, p]));
    // Hero: the photographs EV Society already has approval to publish (supplied by the project owner)
    const hero = ['dr-mgr-institute-can-7usat-2026-01', 'team-dyaus-model-rocketry-2026-launch-rail', 'team-dyaus-model-rocketry-2026-02'].map((id) => photoById.get(id)).filter((p): p is GPhoto => Boolean(p));
    const stats = [
        { label: 'Photographs', value: gallery.stats.photographs },
        { label: 'Student & Team Stories', value: gallery.stats.stories },
        { label: 'Institutions', value: gallery.stats.institutions },
        { label: 'Teams', value: gallery.stats.teams },
    ].filter((s) => s.value > 0);
    const featured = gallery.stories.filter((s) => s.featuredTopic);
    const teamName = (id: string | null) => gallery.teams.find((t) => t.id === id)?.name ?? null;
    const institutionName = (id: string | null) => gallery.institutions.find((i) => i.id === id)?.name ?? null;

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ImageGallery',
        name: `${COMPETITION} Gallery: Moments of Innovation`,
        headline: `${COMPETITION} Gallery`,
        description: DESCRIPTION,
        url: `${SITE_URL}${PAGE_PATH}`,
        inLanguage: 'en-IN',
        keywords: KEYWORDS.join(', '),
        isPartOf: { '@type': 'WebSite', name: 'EV Society™', url: SITE_URL },
        publisher: { '@type': 'Organization', name: 'EV Society™', url: SITE_URL },
        primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}${SHARE_IMAGE.url}`, width: SHARE_IMAGE.width, height: SHARE_IMAGE.height, caption: SHARE_IMAGE.alt },
        about: {
            '@type': 'Event',
            name: COMPETITION,
            alternateName: ['IN-SPACe Narayani Rocketry Cup 2026', '3rd CAN-7USAT India Student Competition', '2nd National Model Rocketry India Student Competition'],
            url: SPACE_PROGRAM.officialUrl,
            startDate: '2026-10-31',
            endDate: '2026-11-03',
            eventStatus: 'https://schema.org/EventScheduled',
            eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
            location: { '@type': 'Place', name: 'Narayani Riverbank, Pipraghat, Tamkuhi Raj', address: { '@type': 'PostalAddress', addressLocality: 'Kushinagar', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' } },
            organizer: { '@type': 'GovernmentOrganization', name: 'IN-SPACe (Indian National Space Promotion and Authorization Centre)', url: 'https://www.inspace.gov.in' },
        },
        mainEntity: { '@type': 'ItemList', numberOfItems: gallery.stats.photographs, name: `Photographs from the ${COMPETITION}` },
    };

    return (
        <div className="bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            {/* Hero */}
            <section className="relative overflow-hidden bg-navy text-white" aria-labelledby="gallery-title">
                {/* Phones and tablets: a compact title bar with Back and Share in place of the breadcrumbs */}
                <div className="container-custom flex h-14 items-center justify-between gap-2 lg:hidden">
                    <Link href={SPACE_PROGRAM.href} className="-ml-2 inline-flex min-h-11 items-center gap-0.5 rounded-full pl-1 pr-3 text-sm font-semibold text-slate-200 hover:text-white">
                        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        Program
                        <span className="sr-only">: back to the IN-SPACe Model Rocketry/CAN-7USAT program</span>
                    </Link>
                    <p className="truncate text-sm font-semibold text-white" aria-hidden="true">2026 Gallery</p>
                    <ShareButton title={TITLE} text={`Moments of Innovation: photographs from the ${COMPETITION}.`} className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-slate-200 hover:bg-white/10 hover:text-white" />
                </div>

                {/* Phones and tablets: the approved photographs, one at a time, swiped by hand (no autoplay).
                    Optimised through next/image; desktop shows the mosaic below instead. */}
                {hero.length === 3 && (
                    <HeroCarousel
                        slides={hero.map((photo) => ({ photo, img: getImageProps({ src: photo.src, alt: photo.alt, fill: true, quality: 80, sizes: '(min-width: 640px) 976px, 100vw' }).props }))}
                    />
                )}

                <div className="container-custom pb-10 pt-4 sm:pb-12 lg:py-16">
                    <div className="hidden lg:block">
                        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Programs', href: '/programs' }, { label: 'IN-SPACe Model Rocketry/CAN-7USAT', href: SPACE_PROGRAM.href }, { label: '2026 Gallery' }]} />
                    </div>
                    <div className="grid items-center gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-5">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-300">EV SOCIETY™ | 2026 GALLERY</p>
                            <h1 id="gallery-title" className="mt-3 text-[2.125rem] font-extrabold leading-[1.05] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-[3.5rem]">
                                Moments of Innovation
                            </h1>
                            <p className="mt-3 text-[1.0625rem] font-semibold leading-snug text-primary-300 sm:mt-5 sm:text-xl">
                                <KeepCanSatTogether text={COMPETITION} />
                            </p>
                            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-200 sm:mt-5 sm:text-lg">
                                Celebrating the passion, perseverance, engineering excellence and achievements of India&apos;s next generation of space innovators.
                            </p>
                            <p className="mt-4 flex items-center gap-3 text-sm font-semibold tracking-wide text-gold-300 sm:mt-6">
                                <span aria-hidden="true" className="h-px w-8 bg-gold-300" />
                                Engineering. Exploration. Excellence.
                            </p>
                            <div className="mt-6 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-3">
                                <a href="#explore" className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 motion-reduce:transition-none">
                                    Explore the gallery
                                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                                </a>
                                <Link href={SPACE_PROGRAM.href} className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-7 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 motion-reduce:transition-none max-sm:min-h-11">
                                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                                    Back to Program
                                </Link>
                            </div>
                        </div>

                        {hero.length === 3 && (
                            <div className="hidden lg:col-span-7 lg:block">
                                {/* Column and row proportions follow the three photographs, so none is cropped noticeably.
                                    Lazy-loaded so phones, which never show this mosaic, never download it. */}
                                <div className="grid grid-cols-[5fr_4fr] grid-rows-2 gap-2 sm:gap-3" style={{ aspectRatio: '1.35' }}>
                                    {hero.map((photo, i) => (
                                        <figure key={photo.id} className={`relative overflow-hidden rounded-xl bg-navy-raised ring-1 ring-white/10 ${i === 1 ? 'row-span-2' : ''}`}>
                                            <GalleryImage
                                                photo={photo}
                                                sizes={i === 1 ? '(min-width: 1024px) 300px, 44vw' : '(min-width: 1024px) 380px, 56vw'}
                                                className="absolute inset-0 h-full w-full object-cover"
                                            />
                                            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-6 text-[11px] text-slate-200">
                                                <span className="sr-only">{photo.title}. </span>
                                                {photo.credit}
                                            </figcaption>
                                        </figure>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Overview, calculated from the published dataset */}
            {stats.length > 0 && (
                <section aria-label="Gallery overview" className="border-b border-gray-200 bg-white">
                    {/* Phones: a compact 2 × 2 grid of tiles */}
                    <dl className="container-custom grid grid-cols-2 divide-gray-200 py-8 max-md:gap-2 max-md:py-4 md:grid-cols-4 md:divide-x">
                        {stats.map((s) => (
                            <div key={s.label} className="flex flex-col px-2 py-3 max-md:rounded-xl max-md:bg-off-white max-md:px-3.5 max-md:py-2.5 md:px-8 md:first:pl-0">
                                <dt className="text-sm font-medium text-gray-500 max-md:order-2 max-md:text-[13px] max-md:leading-snug max-md:text-gray-600">{s.label}</dt>
                                <dd className="mt-1 text-3xl font-bold tracking-tight text-gray-900 max-md:mt-0 max-md:text-2xl sm:text-4xl">{numberFormat.format(s.value)}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            )}

            {/* The finale, and how results are labelled */}
            <section aria-labelledby="about-finale" className="bg-off-white">
                <div className="container-custom grid gap-5 py-7 sm:gap-6 sm:py-10 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-7">
                        <h2 id="about-finale" className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">The 2026 finale</h2>
                        <ExpandableText className="mt-3 leading-relaxed text-gray-700" buttonClassName="mt-1 min-h-11 rounded text-sm font-semibold text-primary hover:underline">
                            The <KeepCanSatTogether text={COMPETITION} /> brought together the 3rd <span className="whitespace-nowrap">CAN-7USAT</span> India Student Competition and the 2nd National Model Rocketry India Student Competition, also known locally as the IN-SPACe Narayani Rocketry Cup 2026. Its finale was held at Kushinagar, Uttar Pradesh, from 31 October to 3 November 2026, organised by IN-SPACe in association with ISRO and the Shrinarayani Science Development Foundation.
                        </ExpandableText>
                        <a href={SPACE_PROGRAM.officialUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded text-sm font-semibold text-primary hover:underline max-lg:mt-0 max-lg:min-h-11 max-lg:flex max-lg:w-fit">
                            Official IN-SPACe competition page
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                    </div>
                    <div className="lg:col-span-5">
                        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">Reading the labels</h2>
                        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-gray-700">
                            <li className="flex gap-2.5">
                                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
                                <span><strong className="font-semibold text-gray-900">Official result:</strong> placings and awards announced by IN-SPACe.</span>
                            </li>
                            <li className="flex gap-2.5">
                                <Megaphone className="mt-0.5 h-4 w-4 shrink-0 text-gray-500" aria-hidden="true" />
                                <span><strong className="font-semibold text-gray-900">Reported by the publisher:</strong> grades, altitudes and other results as described in the original post.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Photo Gallery | Stories | Teams */}
            <section id="explore" aria-labelledby="explore-heading" className="scroll-mt-14 py-8 sm:py-12 lg:scroll-mt-20 lg:py-16">
                <div className="container-custom">
                    <div className="mb-5 max-w-3xl sm:mb-8">
                        <p className="eyebrow">Explore</p>
                        <h2 id="explore-heading" className="mt-2 text-[1.625rem]/8 font-bold tracking-tight sm:mt-3 sm:text-4xl">The competition, through its photographs</h2>
                        <p className="mt-2 text-base leading-relaxed text-gray-600 sm:mt-3 sm:text-lg">
                            Shared by the students, teams, mentors, institutions and organisers who were there. Select any photograph to view it full screen.
                        </p>
                    </div>
                    <GalleryExplorer model={gallery} />
                </div>
            </section>

            {/* EV Society's own team, and its photographs from the IN-SPACe workshop */}
            <section aria-labelledby="astroforge-cta-heading" className="pb-12 sm:pb-16 lg:pb-20">
                <div className="container-custom">
                    <AstroForgeCta headingId="astroforge-cta-heading" />
                </div>
            </section>

            {/* Featured engineering stories */}
            {featured.length > 0 && (
                <section aria-labelledby="featured-heading" className="bg-navy py-12 text-white sm:py-16 lg:py-20">
                    <div className="container-custom">
                        <div className="max-w-3xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-300">Engineering in focus</p>
                            <h2 id="featured-heading" className="mt-3 text-[1.625rem]/8 font-bold tracking-tight text-white sm:text-4xl">Student engineering, subsystem by subsystem</h2>
                            <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">From flight software to recovery systems, in the students&apos; own accounts, from winning teams and the many others who flew.</p>
                        </div>
                        {/* Phones: one swipeable row of cards instead of seven stacked */}
                        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 max-sm:-mx-4 max-sm:mt-7 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-3 max-sm:overflow-x-auto max-sm:scroll-px-4 max-sm:px-4 max-sm:pb-2 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden" aria-label="Featured engineering stories">
                            {featured.map((s) => {
                                const cover = s.photoIds.map((id) => photoById.get(id)).find((p) => p?.kind === 'photo');
                                return (
                                    <li key={s.id} className="max-sm:w-[78%] max-sm:max-w-[20rem] max-sm:shrink-0 max-sm:snap-start">
                                        <a href={`#story-${s.id}`} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-navy-raised ring-1 ring-white/10 transition-colors hover:ring-primary-300 motion-reduce:transition-none">
                                            {cover && (
                                                <span className="relative block aspect-[4/3] overflow-hidden bg-navy">
                                                    <GalleryImage photo={{ ...cover, alt: '' }} sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw" thumbOnly className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
                                                </span>
                                            )}
                                            <span className="flex flex-1 flex-col p-5">
                                                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-300">{s.featuredTopic}</span>
                                                <span className="mt-2 font-bold leading-snug text-white">{s.title}</span>
                                                <span className="mt-1 text-sm text-slate-300">{[teamName(s.teamId), institutionName(s.institutionId)].filter((v, i, a) => v && a.indexOf(v) === i).join(' · ')}</span>
                                                <span className="mt-3 line-clamp-1 text-xs text-slate-400">{s.topics.slice(0, 3).map((t) => TOPIC_LABELS[t] ?? t).join(' · ')}</span>
                                                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary-300">
                                                    Read the story
                                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                                                </span>
                                            </span>
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </section>
            )}

            {/* Attribution and disclaimer */}
            <section aria-labelledby="attribution-heading" className="border-t border-gray-200 py-10 sm:py-14 lg:py-16">
                <div className="container-custom grid gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <h2 id="attribution-heading" className="text-xl font-bold tracking-tight">About this gallery</h2>
                        <div className="mt-4 space-y-4 leading-relaxed text-gray-600">
                            <p>This gallery celebrates student engineering achievements and documents competition experiences shared by participating students, teams, institutions and other original publishers.</p>
                            <p>Photographs and stories are credited to their respective publishers and rights holders. Original LinkedIn posts are linked wherever available.</p>
                            <p>The gallery is curated independently by EV Society™. The IN-SPACe competition is organised independently by IN-SPACe. Inclusion in this gallery does not imply an official affiliation, sponsorship or endorsement.</p>
                        </div>
                    </div>
                    <div className="lg:col-span-5">
                        <div className="rounded-2xl bg-off-white p-6">
                            <h3 className="font-bold text-gray-900">Corrections, credits and removals</h3>
                            <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                Is this your photograph or story? Write to us to correct a caption or credit, update an attribution, or have a photograph removed. Please include the link to the original post.
                            </p>
                            <div className="mt-5 flex flex-col gap-3">
                                <a
                                    href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('2026 Gallery: correction or removal request')}`}
                                    className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-raised"
                                >
                                    <Mail className="h-4 w-4" aria-hidden="true" />
                                    Email {CONTACT.email}
                                </a>
                                <Link href="/contact" className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary hover:underline max-lg:min-h-11">
                                    Other ways to contact EV Society
                                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                        <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                            <Link href={SPACE_PROGRAM.href} className="btn-secondary min-h-12">
                                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                                Back to Program
                            </Link>
                            <a href={SPACE_PROGRAM.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 font-semibold text-primary hover:underline">
                                Official IN-SPACe information
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
