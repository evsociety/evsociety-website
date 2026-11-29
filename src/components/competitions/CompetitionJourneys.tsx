import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, ChevronDown, ChevronRight, ClipboardPen, FileBadge, Images, Info, Trophy, Users } from 'lucide-react';
import type { CompetitionDefinition, CompetitionGallery } from '@/config/competitions';
import { competitionPaths } from '@/config/competitions';
import KeepCanSatTogether from '@/components/programs/KeepCanSatTogether';

// The four team-platform journeys: register, participants, winners and award documents.
// The register action never names a year; the year is chosen inside the form.
//
// mobileLayout="compact" (the IN-SPACe page) changes only phones and tablets: each year with a
// gallery gets a distinctive card at the top, and below 640 px the journeys become compact rows.
// From 1024 px up both layouts render the same cards.
export default function CompetitionJourneys({
    competition,
    headingLevel = 'h3',
    mobileLayout = 'cards',
}: {
    competition: CompetitionDefinition;
    headingLevel?: 'h2' | 'h3';
    mobileLayout?: 'cards' | 'compact';
}) {
    const paths = competitionPaths(competition);
    const Heading = headingLevel;
    const compact = mobileLayout === 'compact';
    const journeys = [
        { title: 'Register Team', text: 'Create your team’s profile with members, mentors and photographs. EV Society reviews every submission before anything is published.', href: paths.register, cta: 'Register Team', Icon: ClipboardPen, primary: true },
        ...(competition.directories.participants ? [{ title: 'Participating Teams', text: 'Teams whose participation EV Society has verified, by year and category.', href: paths.participants, cta: 'View participating teams', Icon: Users, primary: false }] : []),
        ...(competition.directories.winners ? [{ title: 'Competition Winners', text: 'Officially verified winners in each category, published after results are confirmed.', href: paths.winners, cta: 'View winners', Icon: Award, primary: false }] : []),
        ...(competition.awards ? [{ title: 'Innovation Awards', text: 'EV Society’s innovation award documents for the winning teams.', href: paths.awards, cta: 'View award documents', Icon: FileBadge, primary: false }] : []),
    ];
    // Newest year first; on phones the newest is open and earlier years fold away
    const years = compact ? [...(competition.galleries ?? [])].sort((a, b) => b.year - a.year) : [];
    return (
        <div>
            {years.length > 0 && (
                <div className="mb-6 space-y-3 lg:hidden">
                    {years.map((gallery, index) =>
                        index === 0 ? (
                            <YearCard key={gallery.year} gallery={gallery} competition={competition} Heading={Heading} />
                        ) : (
                            <details key={gallery.year} className="group rounded-2xl border border-gray-200 bg-white">
                                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                                    <span>
                                        <span className="mr-2 text-primary">{gallery.year}</span>
                                        {gallery.title}
                                    </span>
                                    <ChevronDown className="h-5 w-5 text-gray-500 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                                </summary>
                                <div className="px-5 pb-5">
                                    <YearActions gallery={gallery} competition={competition} />
                                </div>
                            </details>
                        ),
                    )}
                </div>
            )}
            <ul className={`grid sm:grid-cols-2 lg:grid-cols-4 ${compact ? 'gap-3 sm:gap-4' : 'gap-4'}`}>
                {journeys.map(({ title, text, href, cta, Icon, primary }) => (
                    <li key={title}>
                        <Link
                            href={href}
                            className={`group flex h-full flex-col rounded-2xl p-6 transition-shadow motion-reduce:transition-none ${primary ? 'bg-navy text-white shadow-lg shadow-navy/10 hover:shadow-xl' : 'border border-gray-200 bg-white hover:shadow-md'} ${compact ? 'max-sm:grid max-sm:grid-cols-[1.5rem_1fr_1.25rem] max-sm:gap-x-3.5 max-sm:gap-y-1 max-sm:p-4 max-sm:active:scale-[0.99] max-sm:motion-reduce:active:scale-100' : ''}`}
                        >
                            <Icon className={`h-6 w-6 ${primary ? 'text-primary-300' : 'text-primary'} ${compact ? 'max-sm:row-span-2' : ''}`} aria-hidden="true" />
                            <Heading className={`mt-5 text-lg font-bold ${primary ? 'text-white' : ''} ${compact ? 'max-sm:col-start-2 max-sm:mt-0 max-sm:text-base' : ''}`}>{title}</Heading>
                            <p className={`mt-2 flex-1 text-sm leading-relaxed ${primary ? 'text-slate-300' : 'text-gray-600'} ${compact ? 'max-sm:col-start-2 max-sm:mt-0' : ''}`}>{text}</p>
                            <span className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${primary ? 'text-primary-300' : 'text-primary'} ${compact ? 'max-sm:col-start-3 max-sm:row-span-2 max-sm:row-start-1 max-sm:mt-0 max-sm:self-center' : ''}`}>
                                <span className={compact ? 'max-sm:sr-only' : undefined}>{cta}</span>
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
            {competition.galleries?.map((gallery) => (
                <Link
                    key={gallery.year}
                    href={gallery.href}
                    className={`group mt-4 flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md motion-reduce:transition-none sm:flex-row sm:items-center sm:justify-between ${compact ? 'hidden lg:flex' : 'flex'}`}
                >
                    <div className="flex items-start gap-4">
                        <Images className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{gallery.year}</p>
                            <Heading className="mt-1 text-lg font-bold">{gallery.title}</Heading>
                            <p className="mt-1 text-sm leading-relaxed text-gray-600">{gallery.text}</p>
                        </div>
                    </div>
                    <span className="btn-primary min-h-11 shrink-0 self-start sm:self-auto">
                        Gallery
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                    </span>
                </Link>
            ))}
            <div className={`mt-5 flex flex-col gap-3 rounded-2xl bg-off-white p-5 text-sm leading-relaxed text-gray-600 sm:flex-row sm:items-start sm:justify-between ${compact ? 'max-sm:mt-4 max-sm:gap-1 max-sm:p-4' : ''}`}>
                <p className="flex gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{competition.copy.registrationNotice}</span>
                </p>
                <Link href={paths.manage} className={`inline-flex min-h-10 shrink-0 items-center font-semibold text-primary hover:underline ${compact ? 'max-lg:min-h-11 max-sm:ml-6.5' : ''}`}>Manage Team Profile</Link>
            </div>
        </div>
    );
}

// The newest year: a photograph, the gallery as the main action and that year's results
function YearCard({ gallery, competition, Heading }: { gallery: CompetitionGallery; competition: CompetitionDefinition; Heading: 'h2' | 'h3' }) {
    const headingId = `year-${gallery.year}-heading`;
    return (
        <section aria-labelledby={headingId} className="overflow-hidden rounded-3xl bg-navy text-white shadow-lg shadow-navy/10">
            {gallery.image && (
                <Link href={gallery.href} tabIndex={-1} aria-hidden="true" className="relative block bg-navy-raised" style={{ aspectRatio: `${gallery.image.width} / ${gallery.image.height}` }}>
                    <Image src={gallery.image.src} alt="" fill sizes="(min-width: 640px) 976px, 100vw" quality={80} className="object-cover" />
                    <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy to-transparent" />
                </Link>
            )}
            <div className="p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-300">{gallery.year} · Gallery</p>
                <Heading id={headingId} className="mt-1.5 text-xl font-bold text-white">{gallery.title}</Heading>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{gallery.text}</p>
                <YearActions gallery={gallery} competition={competition} dark />
            </div>
        </section>
    );
}

function YearActions({ gallery, competition, dark = false }: { gallery: CompetitionGallery; competition: CompetitionDefinition; dark?: boolean }) {
    const paths = competitionPaths(competition);
    const results = competition.directories.winners ? competition.categories : [];
    return (
        <>
            <Link href={gallery.href} className="btn-primary mt-5 min-h-12 w-full">
                <Images className="h-4 w-4" aria-hidden="true" />
                Explore Gallery
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {results.length > 0 && (
                <ul className="mt-2.5 grid gap-2.5 min-[480px]:grid-cols-2" aria-label={`${gallery.year} results`}>
                    {results.map((category) => (
                        <li key={category.id}>
                            <Link
                                href={paths.categoryWinners(category.slug)}
                                className={`flex min-h-12 h-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold leading-snug transition-colors motion-reduce:transition-none ${dark ? 'bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/15' : 'bg-off-white text-gray-900 ring-1 ring-gray-200 hover:ring-primary'}`}
                            >
                                <Trophy className={`h-4 w-4 shrink-0 ${dark ? 'text-gold-300' : 'text-gold-700'}`} aria-hidden="true" />
                                <span className="min-w-0 flex-1"><KeepCanSatTogether text={category.winnersLabel} /></span>
                                <ChevronRight className={`h-4 w-4 shrink-0 ${dark ? 'text-slate-300' : 'text-gray-500'}`} aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}
