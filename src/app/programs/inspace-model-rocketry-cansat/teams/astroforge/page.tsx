import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowUpRight, BookOpen, CalendarDays, ChevronLeft, GraduationCap, Images, Mail, MapPin, Rocket, ShieldCheck, Sparkles, Users, Wrench } from 'lucide-react';
import TrackedLink from '@/components/analytics/TrackedLink';
import GroupPhoto from '@/components/competitions/GroupPhoto';
import JsonLd from '@/components/competitions/JsonLd';
import TeamMemberCard from '@/components/competitions/TeamMemberCard';
import TrackView from '@/components/competitions/TrackView';
import GalleryImage from '@/components/gallery/GalleryImage';
import WorkshopGallery from '@/components/programs/WorkshopGallery';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionNav from '@/components/ui/SectionNav';
import { SITE_URL } from '@/config/site';
import { GA4_EVENTS } from '@/data/analytics/events';
import { ASTROFORGE, WORKSHOP_GROUPS, WORKSHOP_PHOTOS, astroforgePeople } from '@/data/programs/space-innovation/astroforge';
import { SPACE_PROGRAM } from '@/data/programs/space-innovation/program.config';

const PAGE_PATH = ASTROFORGE.href;
const URL = `${SITE_URL}${PAGE_PATH}`;
const people = astroforgePeople();
const withLinkedIn = people.filter((p) => p.linkedin).length;
const { workshop, photo, socialImage, startup } = ASTROFORGE;

const shareTitle = `${ASTROFORGE.name} | EV Society Model Rocketry Team, IN-SPACe 2026`;
const description = `${ASTROFORGE.name} (${ASTROFORGE.teamCode}), EV Society’s Model Rocketry team at the IN-SPACe India Student Competition 2026 and the team behind ${startup.name}: ${people.length} members, ${WORKSHOP_PHOTOS.length} workshop photographs.`;

export const metadata: Metadata = {
    title: `${ASTROFORGE.name} · Model Rocketry, IN-SPACe 2026`,
    description,
    alternates: { canonical: PAGE_PATH },
    openGraph: {
        type: 'website',
        siteName: 'EV Society™',
        title: shareTitle,
        description,
        url: PAGE_PATH,
        images: [{ url: socialImage.src, width: socialImage.width, height: socialImage.height, alt: socialImage.alt }],
    },
    twitter: {
        card: 'summary_large_image',
        title: shareTitle,
        description,
        images: [{ url: socialImage.src, alt: socialImage.alt }],
    },
};

const pageSections = [
    { id: 'about', label: 'About' },
    { id: 'team', label: 'Team' },
    { id: 'workshop', label: 'Workshop' },
    { id: 'startup', label: startup.name },
    { id: 'gallery', label: 'Gallery' },
    { id: 'engineering', label: 'Engineering' },
];

const photoById = (id: string) => WORKSHOP_PHOTOS.find((p) => p.id === id)!;

// The week in three themes, each illustrated by one of the workshop photographs
const highlights = [
    { title: 'Hands-on practicals', text: 'Soldering, breadboards and multimeters at the electronics bench.', photo: photoById('electronics-practical'), Icon: Wrench },
    { title: 'Recovery & the rocket', text: 'A green recovery parachute and the team’s black-and-red model rocket.', photo: photoById('rocket-with-the-team'), Icon: Rocket },
    { title: 'Certificates & mementos', text: 'IN-SPACe workshop certificates, Mission ShakthiSAT mementos and the SpaceWalk at Gautam Buddha University.', photo: photoById('mementos-and-rocket'), Icon: ShieldCheck },
];

const facts = [
    { label: 'Category', value: ASTROFORGE.category },
    { label: 'Engineering team', value: `${people.length} members` },
    { label: 'IN-SPACe workshop', value: workshop.dates.short },
    { label: 'Startup', value: startup.name },
];

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${URL}#webpage`,
    url: URL,
    name: shareTitle,
    description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    dateModified: '2026-12-03',
    primaryImageOfPage: { '@type': 'ImageObject', contentUrl: `${SITE_URL}${photo.src}`, width: photo.width, height: photo.height, caption: photo.alt },
    image: [`${SITE_URL}${socialImage.src}`, `${SITE_URL}${photo.src}`],
    mainEntity: {
        '@type': 'Organization',
        '@id': `${URL}#team`,
        name: ASTROFORGE.name,
        alternateName: ASTROFORGE.shortName,
        identifier: ASTROFORGE.teamCode,
        description: `EV Society’s team in the ${ASTROFORGE.category} category of the ${SPACE_PROGRAM.competitionTitle} ${ASTROFORGE.year}.`,
        image: `${SITE_URL}${photo.src}`,
        parentOrganization: [{ '@id': `${SITE_URL}/#organization` }, { '@type': 'CollegeOrUniversity', name: ASTROFORGE.institution }],
        member: people.map((p) => ({ '@type': 'Person', name: p.name.replace(/\u00a0/g, ' '), ...(p.linkedin ? { sameAs: [p.linkedin] } : {}) })),
    },
    mentions: {
        '@type': 'Organization',
        name: startup.name,
        alternateName: startup.wordmark,
        url: startup.url,
        email: startup.email,
        slogan: startup.tagline,
        description: `${startup.name} ${startup.summary}. It was started by ${ASTROFORGE.name}.`,
    },
    hasPart: {
        '@type': 'ImageGallery',
        '@id': `${URL}#gallery`,
        name: `${workshop.title} ${ASTROFORGE.year}: ${ASTROFORGE.name} gallery`,
        image: WORKSHOP_PHOTOS.map((p) => ({
            '@type': 'ImageObject',
            contentUrl: `${SITE_URL}${p.src}`,
            thumbnailUrl: `${SITE_URL}${p.thumb}`,
            width: p.w,
            height: p.h,
            caption: p.alt,
            creditText: 'EV Society',
            ...(p.date ? { dateCreated: p.date } : {}),
        })),
    },
};

function Eyebrow({ children, tone = 'light' }: { children: React.ReactNode; tone?: 'light' | 'dark' }) {
    return <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${tone === 'dark' ? 'text-primary-300' : 'text-primary'}`}>{children}</p>;
}

function ExternalLink({ href, children, tone = 'light' }: { href: string; children: React.ReactNode; tone?: 'light' | 'dark' }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 ${
                tone === 'dark' ? 'text-white ring-1 ring-white/25 hover:bg-white/10 focus-visible:outline-primary-300' : 'border border-gray-300 bg-white text-gray-800 hover:border-primary hover:text-primary focus-visible:outline-primary'
            }`}
        >
            {children}
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
        </a>
    );
}

export default function AstroForgeTeamPage() {
    const crumbs = [
        { label: 'Home', href: '/' },
        { label: 'Programs', href: '/programs' },
        { label: 'IN-SPACe Model Rocketry/CAN-7USAT', href: SPACE_PROGRAM.href },
        { label: ASTROFORGE.name },
    ];

    return (
        <div className="bg-off-white">
            <JsonLd data={jsonLd} />
            <TrackView event={GA4_EVENTS.TEAM_PROFILE_VIEW} params={{ competition_id: 'inspace-model-rocketry-cansat', competition_year: ASTROFORGE.year, category: 'model-rocketry', team_slug: ASTROFORGE.slug, content_type: 'team_profile' }} />

            {/* Hero: name, standing and the main team photograph */}
            <section className="relative overflow-hidden bg-navy text-white" aria-labelledby="team-title">
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gold-300/40" />
                <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 right-0 h-[26rem] w-[26rem] rounded-full bg-primary-300/10 blur-3xl" />
                <div className="container-custom relative pb-10 pt-3 lg:py-16">
                    {/* Phones and tablets get one step back instead of the full trail */}
                    <Link href={SPACE_PROGRAM.href} className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-sm font-medium text-slate-300 hover:text-white lg:hidden">
                        <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">IN-SPACe Model Rocketry/CAN-7USAT</span>
                    </Link>
                    <div className="hidden lg:block">
                        <Breadcrumbs items={crumbs} />
                    </div>

                    <div className="mt-4 grid items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
                        <div className="min-w-0 lg:col-span-5">
                            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                                <span aria-hidden="true" className="h-px w-8 bg-gold-300" />
                                EV Society team · {ASTROFORGE.year}
                            </p>
                            <h1 id="team-title" className="mt-4 break-words text-[2.5rem]/[1.05] font-extrabold tracking-tight text-white max-[359px]:text-[2.125rem] sm:mt-5 sm:text-5xl/[1.05] lg:text-6xl/[1.02]">
                                {ASTROFORGE.name}
                            </h1>
                            <div className="mt-5 flex flex-wrap items-center gap-2.5">
                                <p className="inline-flex min-h-9 items-center gap-2 rounded-full bg-white/10 px-3.5 text-sm font-semibold text-white ring-1 ring-white/15">
                                    <Rocket className="h-4 w-4 shrink-0 text-primary-300" aria-hidden="true" />
                                    {ASTROFORGE.category}
                                </p>
                                <p className="inline-flex min-h-9 items-center rounded-full bg-white/10 px-3.5 font-mono text-sm font-semibold tracking-wide text-gold-300 ring-1 ring-white/15">
                                    <span className="sr-only">IN-SPACe team number: </span>
                                    {ASTROFORGE.teamCode}
                                </p>
                            </div>
                            <p className="mt-4 max-w-md leading-relaxed text-slate-300">
                                {SPACE_PROGRAM.competitionTitle} {ASTROFORGE.year}
                            </p>
                            <p className="mt-3 flex items-start gap-2 text-slate-200">
                                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                                {ASTROFORGE.institution}
                            </p>
                            <a href="#startup" className="group -ml-1 mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-sm font-semibold text-primary-300 hover:text-white">
                                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                                The team behind {startup.name}
                                <ArrowDown className="h-4 w-4 shrink-0 transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none" aria-hidden="true" />
                            </a>
                            <div className="mt-5 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
                                <a href="#team" className="btn-primary min-h-11">
                                    Meet the team
                                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                                </a>
                                <a href="#gallery" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 font-semibold text-white ring-1 ring-white/25 transition-colors hover:bg-white/10 motion-reduce:transition-none">
                                    <Images className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    Workshop gallery
                                </a>
                            </div>
                        </div>
                        <div className="lg:col-span-7">
                            <GroupPhoto
                                image={{ url: photo.src, width: photo.width, height: photo.height, alt: photo.alt }}
                                priority
                                tone="dark"
                                sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
                                caption={`${ASTROFORGE.name} · EV Society’s ${ASTROFORGE.category} team, IN-SPACe ${ASTROFORGE.year}`}
                            />
                        </div>
                    </div>

                    <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 min-[360px]:grid-cols-2 lg:mt-14 lg:grid-cols-4">
                        {facts.map((fact) => (
                            <div key={fact.label} className="bg-navy-raised/60 px-4 py-4 sm:px-6 sm:py-5">
                                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">{fact.label}</dt>
                                <dd className="mt-1.5 text-base font-semibold leading-snug text-white sm:text-lg">{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <SectionNav items={pageSections} />

            <div className="container-custom py-10 lg:py-16">
                {/* About */}
                <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-12">
                    <section id="about" aria-labelledby="about-heading" className="scroll-mt-32 lg:col-span-7">
                        <h2 id="about-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">About the team</h2>
                        <p className="mt-4 text-base leading-relaxed text-gray-700 sm:text-lg">
                            {ASTROFORGE.name} is EV Society’s team in the {ASTROFORGE.category} category of the {SPACE_PROGRAM.competitionTitle} {ASTROFORGE.year}: IN-SPACe team{' '}
                            <span className="whitespace-nowrap font-mono text-[0.95em] font-semibold text-gray-900">{ASTROFORGE.teamCode}</span>, from {ASTROFORGE.institution}.
                        </p>
                        <p className="mt-3 text-base leading-relaxed text-gray-700 sm:text-lg">
                            The competition asks each team to design, build, instrument, launch and recover a model rocket that carries a 1&nbsp;kg CAN-7USAT to 1,000&nbsp;metres. The{' '}
                            {people.length}-member team learnt how at IN-SPACe’s week-long model rocketry workshop in August {ASTROFORGE.year}, and went on to start{' '}
                            <a href="#startup" className="font-semibold text-primary hover:underline">{startup.name}</a>, a startup that brings model rocketry to students.
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">The competition is organised and judged independently by IN-SPACe.</p>
                    </section>

                    <aside aria-labelledby="workshop-card-heading" className="rounded-2xl border border-gold-200 bg-gold-50 p-5 sm:p-6 lg:col-span-5">
                        <div className="flex items-start gap-3.5">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white ring-1 ring-gold-200">
                                <ShieldCheck className="h-5 w-5 text-gold-700" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">IN-SPACe skill development</p>
                                <p id="workshop-card-heading" className="mt-1.5 font-semibold leading-snug text-gray-900">{workshop.title}</p>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                    {workshop.dates.label} · {workshop.venueShort}. Team members received IN-SPACe workshop certificates.
                                </p>
                                <a href="#workshop" className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:underline">
                                    About the workshop
                                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                                </a>
                            </div>
                        </div>
                    </aside>
                </div>

                {/* Team */}
                <section id="team" aria-labelledby="team-heading" className="mt-12 scroll-mt-32 lg:mt-16">
                    <h2 id="team-heading" className="flex items-center gap-2.5 text-2xl font-bold tracking-tight sm:text-3xl">
                        <Users className="h-6 w-6 text-primary" aria-hidden="true" />
                        Engineering team
                    </h2>
                    <p className="mt-2 text-gray-600">
                        {people.length} members · {withLinkedIn} on LinkedIn
                    </p>
                    <ul className="mt-6 divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white sm:grid sm:grid-cols-2 sm:gap-4 sm:divide-y-0 sm:overflow-visible sm:rounded-none sm:border-0 sm:bg-transparent md:grid-cols-3 xl:grid-cols-4">
                        {people.map((person) => (
                            <li key={person.name}>
                                <TeamMemberCard person={person} />
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            {/* Workshop */}
            <section id="workshop" aria-labelledby="workshop-heading" className="scroll-mt-32 border-y border-gray-200 bg-white py-12 sm:py-16 lg:py-20">
                <div className="container-custom grid gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                        <Eyebrow>IN-SPACe workshop · {workshop.dates.short}</Eyebrow>
                        <h2 id="workshop-heading" className="mt-3 text-[1.625rem]/8 font-bold tracking-tight sm:text-4xl">
                            Essentials of Model Rocketry
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-gray-600 sm:mt-4 sm:text-lg">
                            A week of lectures and hands-on practicals for teams in the {ASTROFORGE.year} competition, from electronics and recovery to the rocket itself.
                        </p>
                        <dl className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
                            {[
                                { Icon: CalendarDays, label: 'Dates', value: workshop.dates.label },
                                { Icon: MapPin, label: 'Venue', value: workshop.venue },
                                { Icon: GraduationCap, label: 'Conducted by', value: workshop.organiser },
                                { Icon: ShieldCheck, label: 'Recognition', value: 'IN-SPACe workshop certificates and Mission ShakthiSAT mementos' },
                            ].map(({ Icon, label, value }) => (
                                <div key={label} className="grid grid-cols-[1.25rem_1fr] gap-x-3 py-3.5">
                                    <Icon className="mt-0.5 h-5 w-5 text-primary" aria-hidden="true" />
                                    <dt className="text-sm font-medium text-gray-500">{label}</dt>
                                    <dd className="col-start-2 mt-0.5 font-medium leading-snug text-gray-900">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="lg:col-span-7">
                        <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                            {highlights.map(({ title, text, photo: p, Icon }) => (
                                <li key={title} className="flex gap-4 overflow-hidden rounded-2xl border border-gray-200 bg-off-white p-3 sm:flex-col sm:gap-0 sm:p-0">
                                    <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-gray-100 min-[400px]:w-32 sm:w-full sm:rounded-none">
                                        <GalleryImage photo={p} thumbOnly sizes="(min-width: 640px) 30vw, 128px" className="h-full w-full object-cover" style={p.focus ? { objectPosition: p.focus } : undefined} />
                                    </div>
                                    <div className="min-w-0 self-center sm:self-auto sm:p-5">
                                        <p className="flex items-center gap-2 font-semibold text-gray-900">
                                            <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                                            {title}
                                        </p>
                                        <p className="mt-1 text-sm leading-relaxed text-gray-600 sm:mt-2">{text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <a href="#gallery" className="btn-primary mt-6 min-h-11 w-full sm:w-auto">
                            <Images className="h-4 w-4" aria-hidden="true" />
                            See all {WORKSHOP_PHOTOS.length} photographs
                        </a>
                    </div>
                </div>
            </section>

            {/* From the workshop to a startup: StellrSpace */}
            <section id="startup" aria-labelledby="startup-heading" className="relative scroll-mt-32 overflow-hidden bg-navy py-14 text-white sm:py-20 lg:py-24">
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gold-300/40" />
                <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-primary/25 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-32 h-[26rem] w-[26rem] rounded-full bg-gold-300/10 blur-3xl" />
                <div className="container-custom relative grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
                    <div className="lg:col-span-6">
                        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                            <span aria-hidden="true" className="h-px w-8 bg-gold-300" />
                            From the workshop to a startup
                        </p>
                        <p aria-hidden="true" className="mt-6 bg-gradient-to-r from-white via-primary-100 to-primary-300 bg-clip-text font-mono text-[2rem] font-bold leading-none tracking-[0.18em] text-transparent max-[359px]:text-[1.6rem] sm:text-5xl">
                            {startup.wordmark}
                        </p>
                        <h2 id="startup-heading" className="mt-5 text-[1.625rem]/8 font-bold tracking-tight text-white sm:text-4xl">
                            {ASTROFORGE.name} started {startup.name}
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
                            Having learnt to design and build a model rocket, the team went on to start {startup.name}, which {startup.summary}.
                        </p>
                        <blockquote className="mt-6 border-l-2 border-gold-300 pl-4">
                            <p className="text-lg font-semibold text-white sm:text-xl">“{startup.tagline}”</p>
                            <footer className="mt-1 text-sm text-slate-400">{startup.name}</footer>
                        </blockquote>
                        <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
                            <TrackedLink
                                href={startup.url}
                                linkId="astroforge_stellrspace_site"
                                useNextLink={false}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 font-semibold text-navy transition-colors hover:bg-primary-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 motion-reduce:transition-none"
                            >
                                Visit {startup.name}
                                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                <span className="sr-only"> (stellrspace.com, opens in a new tab)</span>
                            </TrackedLink>
                            <a
                                href={`mailto:${startup.email}`}
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold text-white ring-1 ring-white/25 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 motion-reduce:transition-none"
                            >
                                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                                {/* The narrowest phones get a short label; the address would break mid-word */}
                                <span className="max-[379px]:hidden">{startup.email}</span>
                                <span className="min-[380px]:hidden">Email {startup.name}</span>
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-6">
                        <div className="rounded-3xl bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur-sm sm:p-8">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-300">{startup.name} programme</p>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/15">
                                    <Rocket className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                                    Online · Live
                                </span>
                            </div>
                            <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">{startup.programme.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">{startup.programme.detail}</p>
                            <ol className="mt-6 space-y-2.5">
                                {startup.curriculum.map((topic, index) => (
                                    <li key={topic} className="flex items-center gap-4 rounded-2xl bg-navy-raised/70 px-4 py-3 ring-1 ring-white/5">
                                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-300 text-sm font-bold text-white">
                                            <span className="sr-only">Day </span>
                                            {index + 1}
                                        </span>
                                        <span className="min-w-0">
                                            <span aria-hidden="true" className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Day {index + 1}</span>
                                            <span className="block font-semibold leading-snug text-white">{topic}</span>
                                        </span>
                                    </li>
                                ))}
                            </ol>
                            <TrackedLink
                                href={startup.programme.href}
                                linkId="astroforge_stellrspace_batches"
                                useNextLink={false}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-6 inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-semibold text-primary-300 hover:text-white"
                            >
                                Batches and registration on stellrspace.com
                                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                <span className="sr-only"> (opens in a new tab)</span>
                            </TrackedLink>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery */}
            <section id="gallery" aria-labelledby="gallery-heading" className="scroll-mt-32 py-12 sm:py-16 lg:py-20">
                <div className="container-custom">
                    <div className="max-w-3xl">
                        <Eyebrow>Workshop gallery</Eyebrow>
                        <h2 id="gallery-heading" className="mt-3 text-[1.625rem]/8 font-bold tracking-tight sm:text-4xl">
                            A week at the IN-SPACe workshop
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-gray-600 sm:mt-4 sm:text-lg">
                            From the electronics bench to the closing mementos, {workshop.dates.label}. Tap any photograph to see it full screen, then swipe or use the arrow keys.
                        </p>
                    </div>
                    <div className="mt-6 sm:mt-8">
                        <WorkshopGallery photos={WORKSHOP_PHOTOS} groups={WORKSHOP_GROUPS} teamName={ASTROFORGE.name} />
                    </div>
                </div>
            </section>

            {/* Engineering plan */}
            <section id="engineering" aria-labelledby="engineering-heading" className="scroll-mt-32 bg-navy py-12 text-white sm:py-16 lg:py-20">
                <div className="container-custom grid gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                        <Eyebrow tone="dark">Engineering plan</Eyebrow>
                        <h2 id="engineering-heading" className="mt-3 text-[1.625rem]/8 font-bold tracking-tight text-white sm:text-4xl">
                            Rocket architecture at a glance
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-slate-200 sm:mt-4 sm:text-lg">
                            Design targets from the team’s engineering plan, set against the competition’s mission requirements. They are planned values, not flight results.
                        </p>
                        <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
                            <ExternalLink href={ASTROFORGE.links.engineeringPlan} tone="dark">
                                <Rocket className="h-4 w-4 shrink-0" aria-hidden="true" />
                                Full engineering plan
                            </ExternalLink>
                            <ExternalLink href={ASTROFORGE.links.learningGuide} tone="dark">
                                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                                Workshop learning guide
                            </ExternalLink>
                        </div>
                    </div>
                    <dl className="grid gap-px self-start overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:col-span-7">
                        {ASTROFORGE.architecture.map((item) => (
                            <div key={item.label} className="bg-navy-raised/60 px-5 py-4 sm:px-6 sm:py-5">
                                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">{item.label}</dt>
                                <dd className="mt-1.5 font-semibold leading-snug text-white sm:text-lg">{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <div className="container-custom py-10 lg:py-14">
                <div className="grid gap-3 sm:flex sm:flex-wrap">
                    <Link href={SPACE_PROGRAM.href} className="btn-secondary min-h-11">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        IN-SPACe program
                    </Link>
                    <Link href={`${SPACE_PROGRAM.href}/2026/gallery`} className="btn-secondary min-h-11">
                        <Images className="h-4 w-4" aria-hidden="true" />
                        2026 competition gallery
                    </Link>
                </div>
                <p className="mt-8 max-w-3xl text-sm leading-relaxed text-gray-500">
                    The {SPACE_PROGRAM.competitionTitle} is organised and judged independently by {SPACE_PROGRAM.organizer}. Team details and photographs are published by EV Society;
                    to correct or remove anything,{' '}
                    <Link href={`${SPACE_PROGRAM.href}#contact`} className="font-semibold text-primary hover:underline">
                        contact EV Society
                    </Link>
                    .
                </p>
            </div>
        </div>
    );
}
