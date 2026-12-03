import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowDown, ArrowLeft, ArrowUpRight, Award, ChevronLeft, GraduationCap, Linkedin, ShieldCheck, Users } from 'lucide-react';
import AwardsSection from '@/components/competitions/AwardsSection';
import CompetitionNav from '@/components/competitions/CompetitionNav';
import GroupPhoto from '@/components/competitions/GroupPhoto';
import JsonLd from '@/components/competitions/JsonLd';
import MemberProfileCard from '@/components/competitions/MemberProfileCard';
import MentorCard from '@/components/competitions/MentorCard';
import ShareControls from '@/components/competitions/ShareControls';
import StartupShowcase from '@/components/competitions/StartupShowcase';
import TeamMemberCard from '@/components/competitions/TeamMemberCard';
import TeamMonogram from '@/components/competitions/TeamMonogram';
import TrackView from '@/components/competitions/TrackView';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { categoryLabel, competitionPaths, getCompetition } from '@/config/competitions';
import { SITE_URL } from '@/config/site';
import { GA4_EVENTS } from '@/data/analytics/events';
import { formatVerifiedDate, recognitionOf, shareCaption, teamDescription, teamDisplayName, teamPageTitle } from '@/lib/competitions/recognition';
import { getCompetitionData, getCompetitionDataSafe } from '@/lib/competitions/server/publicData';
import { competitionOr404 } from '../../competitionRoute';

type Props = { params: Promise<{ programSlug: string; teamSlug: string }> };

export const revalidate = 60;
export const dynamicParams = true;
export function generateStaticParams() {
    return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { programSlug, teamSlug } = await params;
    const competition = getCompetition(programSlug);
    if (!competition) return {};
    const team = (await getCompetitionDataSafe(competition))?.data.teams.find((t) => t.slug === teamSlug);
    if (!team) return { title: 'Team not found', robots: { index: false } };
    const title = teamPageTitle(team, competition);
    const description = teamDescription(team, competition);
    const url = competitionPaths(competition).team(team.slug);
    return {
        title: { absolute: title },
        description,
        alternates: { canonical: url },
        openGraph: { type: 'website', siteName: 'EV Society™', title, description, url },
        twitter: { card: 'summary_large_image', title, description },
    };
}

export default async function TeamPage({ params }: Props) {
    const { programSlug, teamSlug } = await params;
    const competition = competitionOr404(programSlug);
    const { data } = await getCompetitionData(competition);
    const team = data.teams.find((t) => t.slug === teamSlug);
    if (!team) notFound();
    const paths = competitionPaths(competition);
    const recognition = recognitionOf(team, competition);
    const isWinner = recognition?.stage === 'winner';
    const category = competition.categories.find((c) => c.id === recognition?.category.categoryId);
    const url = `${SITE_URL}${paths.team(team.slug)}`;
    const people = [...(team.leader ? [team.leader] : []), ...team.members];
    const withLinkedIn = people.filter((p) => p.linkedin).length;
    const awards = isWinner ? data.awards.filter((a) => a.categoryId === recognition!.category.categoryId && a.year === team.year) : [];
    const verifiedDate = recognition?.category.verifiedAt;
    const verifiedOn = verifiedDate ? formatVerifiedDate(verifiedDate) : '';
    // "28 Nov 2026": the facts strip has half a phone's width per value
    const verifiedShort = verifiedOn ? new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${verifiedDate}T00:00:00Z`)) : '';
    const teamLinks = team.links ?? [];
    const analytics = { competition_id: competition.id, competition_year: team.year, category: recognition?.category.categoryId, team_slug: team.slug };
    // "Faculty Advisors" when the team describes every mentor the same way, otherwise "Mentors"
    const mentorRoles = [...new Set(team.mentors.map((m) => m.role ?? ''))];
    const mentorHeading = mentorRoles.length === 1 && mentorRoles[0]
        ? `${mentorRoles[0]}${team.mentors.length > 1 ? 's' : ''}`
        : team.mentors.length === 1 ? 'Mentor' : 'Mentors';
    const categoryNames = recognition ? recognition.categoryLabel : team.categories.map((c) => categoryLabel(competition, c.categoryId)).join(' & ');

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: teamPageTitle(team, competition),
        description: teamDescription(team, competition),
        isPartOf: { '@id': `${SITE_URL}/#website` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        ...(verifiedDate ? { dateModified: verifiedDate } : {}),
        about: {
            '@type': 'Organization',
            name: team.name,
            ...(team.teamCode ? { identifier: team.teamCode } : {}),
            ...(team.college ? { parentOrganization: { '@type': 'CollegeOrUniversity', name: team.college } } : {}),
            ...(people.length ? { member: people.map((p) => ({ '@type': 'Person', name: p.name, ...(p.linkedin ? { sameAs: [p.linkedin] } : {}) })) } : {}),
        },
        ...(team.teamPhoto ? { primaryImageOfPage: { '@type': 'ImageObject', contentUrl: `${SITE_URL}${team.teamPhoto.url}`, caption: team.teamPhoto.alt, ...(team.teamPhoto.width ? { width: team.teamPhoto.width, height: team.teamPhoto.height } : {}) } } : {}),
    };

    const crumbs = [
        { label: 'Home', href: '/' },
        { label: 'Programs', href: '/programs' },
        { label: competition.shortName, href: paths.overview },
        ...(isWinner && category ? [{ label: 'Winners', href: paths.winners }, { label: category.label, href: paths.categoryWinners(category.slug) }] : [{ label: 'Participating Teams', href: paths.participants }]),
        { label: team.name },
    ];
    // Phones get one step back instead of the full trail
    const back = isWinner && category ? { label: category.winnersLabel, href: paths.categoryWinners(category.slug) } : { label: 'Participating Teams', href: paths.participants };

    // Key facts under the hero: only values the record actually holds
    const facts = [
        { label: 'Category', value: categoryNames },
        ...(recognition ? [{ label: 'Standing', value: isWinner ? 'Verified winner' : recognition.stage === 'participant' ? 'Verified participant' : 'Registered team' }] : []),
        ...(people.length ? [{ label: 'Engineering team', value: `${people.length} ${people.length === 1 ? 'member' : 'members'}` }] : []),
        ...(verifiedShort ? [{ label: 'Verified on', value: verifiedShort }] : [{ label: 'Season', value: String(team.year) }]),
    ];
    const factCols = ({ 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' } as Record<number, string>)[facts.length] ?? 'lg:grid-cols-4';

    return (
        <div className="bg-off-white">
            <JsonLd data={jsonLd} />
            <TrackView event={GA4_EVENTS.TEAM_PROFILE_VIEW} params={{ ...analytics, content_type: 'team_profile' }} />
            <section className="relative overflow-hidden bg-navy text-white" aria-labelledby="team-title">
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gold-300/40" />
                {/* A quiet glow behind the title; decorative only */}
                <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" />
                <div className="container-custom relative pb-10 pt-3 lg:py-16">
                    <Link href={back.href} className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-sm font-medium text-slate-300 hover:text-white lg:hidden">
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        {back.label}
                    </Link>
                    <div className="hidden lg:block">
                        <Breadcrumbs items={crumbs} />
                    </div>
                    <div className={`mt-4 grid items-center gap-8 lg:mt-10 ${team.teamPhoto ? 'lg:grid-cols-12 lg:gap-12' : ''}`}>
                        <div className={team.teamPhoto ? 'lg:col-span-5' : 'flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8'}>
                            {!team.teamPhoto && <TeamMonogram name={team.name} logoUrl={team.teamLogoUrl} size="lg" />}
                            <div className="min-w-0">
                                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                                    <span aria-hidden="true" className="h-px w-8 bg-gold-300" />
                                    EV Society team profile · {team.year}
                                </p>
                                <h1 id="team-title" className="mt-4 break-words text-[2.5rem]/[1.05] font-extrabold tracking-tight text-white sm:mt-5 sm:text-5xl/[1.05] lg:text-6xl/[1.02]">{team.name}</h1>
                                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                                    {recognition && (
                                        <p className={`inline-flex min-h-9 items-center gap-2 rounded-full px-3.5 text-sm font-semibold ${isWinner ? 'bg-gold-300 text-navy' : 'bg-white/10 text-white ring-1 ring-white/15'}`}>
                                            {isWinner && <Award className="h-4 w-4 shrink-0" aria-hidden="true" />}
                                            {isWinner ? `${recognition.categoryLabel} Winners` : recognition.headline}
                                        </p>
                                    )}
                                    {team.teamCode && (
                                        <p className="inline-flex min-h-9 items-center rounded-full bg-white/10 px-3.5 font-mono text-sm font-semibold tracking-wide text-gold-300 ring-1 ring-white/15">
                                            <span className="sr-only">Team code: </span>
                                            {team.teamCode}
                                        </p>
                                    )}
                                </div>
                                {recognition?.achievement && <p className="mt-4 font-semibold text-white">{recognition.achievement}</p>}
                                <p className="mt-4 max-w-md leading-relaxed text-slate-300">{competition.name}</p>
                                {team.college && (
                                    <p className="mt-3 flex items-start gap-2 text-slate-200">
                                        <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                                        {team.college}
                                    </p>
                                )}
                                {(people.length > 0 || teamLinks.length > 0) && (
                                    <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
                                        {people.length > 0 && (
                                            <a href="#team" className="btn-primary min-h-11">
                                                Meet the team
                                                <ArrowDown className="h-4 w-4" aria-hidden="true" />
                                            </a>
                                        )}
                                        {teamLinks.slice(0, 1).map((link) => (
                                            <a
                                                key={link.href}
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 font-semibold text-white ring-1 ring-white/25 transition-colors hover:bg-white/10 motion-reduce:transition-none"
                                            >
                                                {link.href.startsWith('https://www.linkedin.com/') && <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />}
                                                {link.label}
                                                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                                <span className="sr-only"> (opens in a new tab)</span>
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        {team.teamPhoto && (
                            <div className="lg:col-span-7">
                                <GroupPhoto image={team.teamPhoto} priority tone="dark" sizes="(min-width: 1200px) 680px, (min-width: 1024px) 56vw, 100vw" caption={`${team.name} · ${competition.shortName} ${team.year}`} />
                            </div>
                        )}
                    </div>
                    <dl className={`mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 min-[360px]:grid-cols-2 lg:mt-14 ${factCols} min-[360px]:max-lg:[&>div:last-child:nth-child(odd)]:col-span-2`}>
                        {facts.map((fact) => (
                            <div key={fact.label} className="bg-navy-raised/60 px-4 py-4 sm:px-6 sm:py-5">
                                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">{fact.label}</dt>
                                <dd className="mt-1.5 text-base font-semibold leading-snug text-white sm:text-lg">{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>
            <CompetitionNav competition={competition} active="team" mobileSticky={false} />

            <div className="container-custom py-10 lg:py-16">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-12">
                    <section aria-labelledby="about-team" className="lg:col-span-7">
                        <h2 id="about-team" className="text-2xl font-bold tracking-tight sm:text-3xl">About the team</h2>
                        <p className="mt-4 text-base leading-relaxed text-gray-700 sm:text-lg">
                            {teamDisplayName(team)}
                            {team.college ? `, from ${team.college},` : ''}{' '}
                            {isWinner
                                ? `is a verified ${recognition!.categoryLabel} winner of the ${competition.name} ${team.year}.`
                                : recognition?.stage === 'participant'
                                    ? `took part in the ${recognition.categoryLabel} category of the ${competition.name} ${team.year}.`
                                    : `is registered for the ${team.categories.map((c) => categoryLabel(competition, c.categoryId)).join(' and ')} ${team.categories.length > 1 ? 'categories' : 'category'} of the ${competition.name} ${team.year}.`}
                            {people.length ? ` The engineering team has ${people.length} ${people.length === 1 ? 'member' : 'members'}.` : ''}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                            The competition is organised independently by {competition.organiser}. EV Society publishes verified results and recognises student teams; it does not organise or judge the competition.
                        </p>
                        {teamLinks.length > 1 && (
                            <ul aria-label={`Links about ${team.name}`} className="mt-5 flex flex-wrap gap-3">
                                {teamLinks.slice(1).map((link) => (
                                    <li key={link.href}>
                                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gray-300 bg-white px-5 font-semibold text-gray-800 transition-colors hover:border-primary hover:text-primary motion-reduce:transition-none">
                                            {link.label}
                                            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                            <span className="sr-only"> (opens in a new tab)</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    {recognition && recognition.stage !== 'registered' && (
                        <aside aria-label="Verified achievement" className="rounded-2xl border border-gold-200 bg-gold-50 p-5 sm:p-6 lg:col-span-5">
                            <div className="flex items-start gap-3.5">
                                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white ring-1 ring-gold-200">
                                    <ShieldCheck className="h-5 w-5 text-gold-700" aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">{isWinner ? 'Verified winner' : 'Verified participant'}</p>
                                    <p className="mt-1.5 font-semibold leading-snug text-gray-900">
                                        {isWinner ? `${recognition.categoryLabel} winner, ${competition.shortName} ${team.year}` : `${recognition.categoryLabel}, ${competition.shortName} ${team.year}`}
                                        {recognition.achievement ? ` · ${recognition.achievement}` : ''}
                                    </p>
                                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                        {verifiedOn ? `Verified by EV Society on ${verifiedOn}. ` : 'Verified by EV Society. '}
                                        The competition is organised independently by {competition.copy.organiserShort}.
                                    </p>
                                    {recognition.category.officialResultUrl && (
                                        <a href={recognition.category.officialResultUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:underline">
                                            Official result from {competition.copy.organiserShort}
                                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                            <span className="sr-only"> (opens in a new tab)</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </aside>
                    )}
                </div>

                {people.length > 0 && (
                    <section id="team" aria-labelledby="team-heading" className="mt-12 scroll-mt-20 lg:mt-16 lg:scroll-mt-40">
                        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                            <div>
                                <h2 id="team-heading" className="flex items-center gap-2.5 text-2xl font-bold tracking-tight sm:text-3xl">
                                    <Users className="h-6 w-6 text-primary" aria-hidden="true" />
                                    Engineering team
                                </h2>
                                <p className="mt-2 text-gray-600">
                                    {people.length} {people.length === 1 ? 'member' : 'members'}
                                    {withLinkedIn > 0 ? ` · ${withLinkedIn === people.length ? 'all' : withLinkedIn} on LinkedIn` : ''}
                                </p>
                            </div>
                        </div>
                        {team.leader && <div className="mt-6 max-w-2xl"><MemberProfileCard person={team.leader} variant="leader" /></div>}
                        {team.members.length > 0 && (
                            <ul className="mt-6 divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white sm:grid sm:grid-cols-2 sm:gap-4 sm:divide-y-0 sm:overflow-visible sm:rounded-none sm:border-0 sm:bg-transparent md:grid-cols-3 xl:grid-cols-4">
                                {team.members.map((p, i) => <li key={`${p.name}-${i}`}><TeamMemberCard person={p} /></li>)}
                            </ul>
                        )}
                    </section>
                )}

                {team.mentors.length > 0 && (
                    <section aria-labelledby="mentors-heading" className="mt-12 lg:mt-16">
                        <h2 id="mentors-heading" className="flex items-center gap-2.5 text-2xl font-bold tracking-tight sm:text-3xl">
                            <GraduationCap className="h-6 w-6 text-primary" aria-hidden="true" />
                            {mentorHeading}
                        </h2>
                        {team.college && <p className="mt-2 text-gray-600">{team.college}</p>}
                        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {team.mentors.map((m, i) => <li key={`${m.name}-${i}`}><MentorCard mentor={m} /></li>)}
                        </ul>
                    </section>
                )}

                <div className="mt-12 empty:hidden"><StartupShowcase startup={null} /></div>

                {recognition && recognition.stage !== 'registered' && (
                    <section id="share" aria-labelledby="share-heading" className="mt-12 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8 lg:mt-16 lg:flex lg:items-center lg:justify-between lg:gap-10">
                        <div className="max-w-md">
                            <h2 id="share-heading" className="text-xl font-bold tracking-tight sm:text-2xl">Share this achievement</h2>
                            <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">Share the team&apos;s permanent profile with universities, employers and mentors.</p>
                        </div>
                        <div className="mt-6 lg:mt-0 lg:max-w-xl">
                            <ShareControls
                                url={url}
                                title={`${teamDisplayName(team)} | EV Society`}
                                caption={shareCaption(team, competition, url)}
                                cardUrl={paths.recognitionCard(team.slug)}
                                cardFileName={`${team.slug}-recognition-card.png`}
                                analytics={analytics}
                            />
                        </div>
                    </section>
                )}

                <div className="mt-10 grid gap-3 sm:flex">
                    {isWinner && category && (
                        <Link href={paths.categoryWinners(category.slug)} className="btn-secondary min-h-11">
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                            {category.winnersLabel}
                        </Link>
                    )}
                    <Link href={paths.participants} className="btn-secondary min-h-11">Participating teams</Link>
                </div>
                <p className="mt-8 max-w-3xl text-sm leading-relaxed text-gray-500">
                    Published with the team&apos;s consent and reviewed by EV Society. Contact details and photographs of individual members appear only with each member&apos;s own consent. To correct or remove information, the team leader can use{' '}
                    <Link href={paths.manage} className="font-semibold text-primary hover:underline">Manage Team Profile</Link> or contact EV Society.
                </p>
            </div>
            <AwardsSection competition={competition} awards={awards} heading="Innovation recognition" sectionId="innovation" />
        </div>
    );
}
