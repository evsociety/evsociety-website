'use client';

import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, BadgeCheck, Images, LayoutGrid, Linkedin, Megaphone, Newspaper, Search, Users, Video, X } from 'lucide-react';
import GalleryImage from './GalleryImage';
import PhotoLightbox, { type PhotoContext } from './PhotoLightbox';
import {
    AUTHOR_TYPE_LABELS,
    PHOTO_CATEGORY_LABELS,
    PROGRAM_LABELS,
    TOPIC_LABELS,
    type FilterCategory,
    type GalleryModel,
    type GPhoto,
    type GStory,
    type GTeam,
} from '@/lib/gallery/types';

type View = 'photos' | 'stories' | 'teams';
const VIEWS: { id: View; label: string; Icon: typeof Images }[] = [
    { id: 'photos', label: 'Photo Gallery', Icon: Images },
    { id: 'stories', label: 'Stories', Icon: Newspaper },
    { id: 'teams', label: 'Teams', Icon: Users },
];
const PHOTO_PAGE = 36;
const STORY_PAGE = 12;
/** A wide "feature row" of two large photographs after every this many regular ones */
const FEATURE_EVERY = 12;
const EVENT_GROUP = 'event';

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

export default function GalleryExplorer({ model }: { model: GalleryModel }) {
    const [view, setView] = useState<View>('photos');
    const [category, setCategory] = useState<FilterCategory | 'all'>('all');
    const [query, setQuery] = useState('');
    const [teamId, setTeamId] = useState('');
    const [institutionId, setInstitutionId] = useState('');
    const [photoLimit, setPhotoLimit] = useState(PHOTO_PAGE);
    const [storyLimit, setStoryLimit] = useState(STORY_PAGE);
    const [lightbox, setLightbox] = useState<{ items: GPhoto[]; index: number } | null>(null);
    const [highlight, setHighlight] = useState<string | null>(null);
    const [ready, setReady] = useState(false);
    const topRef = useRef<HTMLDivElement>(null);

    const photoById = useMemo(() => new Map(model.photos.map((p) => [p.id, p])), [model.photos]);
    const storyById = useMemo(() => new Map(model.stories.map((s) => [s.id, s])), [model.stories]);
    const teamById = useMemo(() => new Map(model.teams.map((t) => [t.id, t])), [model.teams]);
    const institutionById = useMemo(() => new Map(model.institutions.map((i) => [i.id, i])), [model.institutions]);
    const teamName = useCallback((id: string | null) => (id ? teamById.get(id)?.name ?? null : null), [teamById]);
    const institutionName = useCallback((id: string | null) => (id ? institutionById.get(id)?.name ?? null : null), [institutionById]);

    // Lower-cased search text per item: author, team, institution, topics, achievements
    const storyText = useMemo(
        () =>
            new Map(
                model.stories.map((s) => [
                    s.id,
                    [s.author, s.repostedBy, s.title, s.summary, teamName(s.teamId), institutionName(s.institutionId), ...s.topics.map((t) => TOPIC_LABELS[t] ?? t), ...s.achievements.map((a) => a.label), s.program ? PROGRAM_LABELS[s.program] : '']
                        .filter(Boolean)
                        .join(' ')
                        .toLowerCase(),
                ]),
            ),
        [model.stories, teamName, institutionName],
    );
    const photoText = useMemo(
        () =>
            new Map(
                model.photos.map((p) => {
                    const s = storyById.get(p.storyId);
                    return [p.id, [p.title, p.alt, p.credit, ...p.alsoSharedBy, teamName(p.teamId), institutionName(p.institutionId), s ? storyText.get(s.id) : ''].filter(Boolean).join(' ').toLowerCase()];
                }),
            ),
        [model.photos, storyById, storyText, teamName, institutionName],
    );

    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = (text: string | undefined) => terms.every((t) => text?.includes(t));
    const inCategory = (c: FilterCategory | 'all', program: GPhoto['program'], cats: string[]) => c === 'all' || (c === 'model-rocketry' || c === 'cansat' ? program === c : cats.includes(c));

    const filteredPhotos = model.photos.filter(
        (p) =>
            p.main &&
            inCategory(category, p.program, [p.category]) &&
            (!teamId || (teamId === EVENT_GROUP ? !p.teamId : p.teamId === teamId)) &&
            (!institutionId || p.institutionId === institutionId) &&
            matches(photoText.get(p.id)),
    );
    const sequence = featureSequence(filteredPhotos);
    const filteredStories = model.stories.filter(
        (s) =>
            inCategory(category, s.program, s.categories) &&
            (!teamId || (teamId === EVENT_GROUP ? !s.teamId : s.teamId === teamId)) &&
            (!institutionId || s.institutionId === institutionId) &&
            matches(storyText.get(s.id)),
    );
    const filteredTeams = model.teams.filter(
        (t) =>
            (category === 'all' || (category === 'model-rocketry' || category === 'cansat' ? t.programs.includes(category) : t.storyIds.some((id) => storyById.get(id)?.categories.includes(category)))) &&
            (!teamId || t.id === teamId) &&
            (!institutionId || t.institutionId === institutionId) &&
            (terms.length === 0 || t.storyIds.some((id) => matches(storyText.get(id))) || matches([t.name, institutionName(t.institutionId), ...t.achievements.map((a) => a.label)].join(' ').toLowerCase())),
    );
    const eventStories = model.eventStoryIds.map((id) => storyById.get(id)!).filter((s) => filteredStories.includes(s));
    const showEventGroup = !institutionId && (!teamId || teamId === EVENT_GROUP) && eventStories.length > 0;

    // ---- URL state: ?view=&category=&team=&institution=&q=&photo= and #story-<id> ----
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const v = params.get('view');
        if (v === 'stories' || v === 'teams') setView(v);
        const c = params.get('category');
        if (c && model.categories.some((x) => x.id === c)) setCategory(c as FilterCategory);
        const t = params.get('team');
        if (t && (t === EVENT_GROUP || teamById.has(t))) setTeamId(t);
        const i = params.get('institution');
        if (i && institutionById.has(i)) setInstitutionId(i);
        setQuery(params.get('q') ?? '');
        const photo = params.get('photo');
        if (photo && photoById.has(photo)) {
            const items = model.photos.filter((p) => p.main);
            const at = items.findIndex((p) => p.id === photo);
            setLightbox(at >= 0 ? { items, index: at } : { items: [photoById.get(photo)!], index: 0 });
        }
        setReady(true);
        // Read once on arrival; afterwards the page writes the URL
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (!ready) return;
        const params = new URLSearchParams();
        if (view !== 'photos') params.set('view', view);
        if (category !== 'all') params.set('category', category);
        if (teamId) params.set('team', teamId);
        if (institutionId) params.set('institution', institutionId);
        if (query.trim()) params.set('q', query.trim());
        if (lightbox) params.set('photo', lightbox.items[lightbox.index].id);
        const search = params.toString();
        const url = `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`;
        window.history.replaceState(window.history.state, '', url);
    }, [ready, view, category, teamId, institutionId, query, lightbox]);

    // Featured-story links and "Read the story" use #story-<id>: show that story in the Stories view
    useEffect(() => {
        const open = () => {
            const m = /^#story-(.+)$/.exec(window.location.hash);
            if (!m || !storyById.has(m[1])) return;
            const id = m[1];
            setView('stories');
            setCategory('all');
            setTeamId('');
            setInstitutionId('');
            setQuery('');
            const at = model.stories.findIndex((s) => s.id === id);
            setStoryLimit((l) => Math.max(l, Math.ceil((at + 1) / STORY_PAGE) * STORY_PAGE));
            setHighlight(id);
        };
        open();
        window.addEventListener('hashchange', open);
        return () => window.removeEventListener('hashchange', open);
    }, [model.stories, storyById]);

    useEffect(() => {
        if (!highlight) return;
        const el = document.getElementById(`story-${highlight}`);
        if (!el) return;
        el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        el.focus({ preventScroll: true });
        const t = setTimeout(() => setHighlight(null), 2400);
        return () => clearTimeout(t);
    }, [highlight, view, storyLimit]);

    const resetPaging = () => {
        setPhotoLimit(PHOTO_PAGE);
        setStoryLimit(STORY_PAGE);
    };
    const chooseTeam = (id: string, next: View) => {
        setTeamId(id);
        setInstitutionId('');
        setCategory('all');
        setQuery('');
        setView(next);
        resetPaging();
        topRef.current?.scrollIntoView({ block: 'start' });
    };
    const clearFilters = () => {
        setCategory('all');
        setTeamId('');
        setInstitutionId('');
        setQuery('');
        resetPaging();
    };
    const filtersActive = category !== 'all' || teamId || institutionId || query.trim();

    const context = useCallback(
        (p: GPhoto): PhotoContext => ({ story: storyById.get(p.storyId), teamName: teamName(p.teamId), institutionName: institutionName(p.institutionId) }),
        [storyById, teamName, institutionName],
    );
    const openPhoto = (items: GPhoto[], index: number) => setLightbox({ items, index });

    const shown = view === 'photos' ? sequence.length : view === 'stories' ? filteredStories.length : filteredTeams.length + (showEventGroup ? 1 : 0);
    const noun = view === 'photos' ? (shown === 1 ? 'photograph' : 'photographs') : view === 'stories' ? (shown === 1 ? 'story' : 'stories') : shown === 1 ? 'group' : 'groups';

    return (
        <div ref={topRef} className="scroll-mt-24">
            {/* View modes and filters */}
            <div className="z-30 -mx-4 border-b border-gray-200 bg-white/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6 lg:sticky lg:top-[72px] lg:-mx-8 lg:px-8">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div role="tablist" aria-label="Viewing mode" className="flex w-full gap-1 rounded-full bg-gray-100 p-1 sm:w-fit">
                        {VIEWS.map(({ id, label, Icon }) => (
                            <button
                                key={id}
                                type="button"
                                role="tab"
                                id={`gallery-tab-${id}`}
                                aria-selected={view === id}
                                aria-controls="gallery-panel"
                                onClick={() => {
                                    setView(id);
                                    resetPaging();
                                }}
                                onKeyDown={(e) => {
                                    const i = VIEWS.findIndex((v) => v.id === view);
                                    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
                                    if (!d) return;
                                    e.preventDefault();
                                    const next = VIEWS[(i + d + VIEWS.length) % VIEWS.length].id;
                                    setView(next);
                                    document.getElementById(`gallery-tab-${next}`)?.focus();
                                }}
                                tabIndex={view === id ? 0 : -1}
                                className={`flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors motion-reduce:transition-none sm:flex-none ${view === id ? 'bg-navy text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                            >
                                <Icon className="h-4 w-4" aria-hidden="true" />
                                {label}
                            </button>
                        ))}
                    </div>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                        <label className="relative block sm:w-64 xl:w-72">
                            <span className="sr-only">Search by author, team, institution, engineering topic or achievement</span>
                            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                            <input
                                type="search"
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    resetPaging();
                                }}
                                placeholder="Search teams, people, topics…"
                                className="h-11 w-full rounded-full border border-gray-300 bg-white pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-500 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                            />
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            <label>
                                <span className="sr-only">Institution</span>
                                <select
                                    value={institutionId}
                                    onChange={(e) => {
                                        setInstitutionId(e.target.value);
                                        setTeamId('');
                                        resetPaging();
                                    }}
                                    className="h-11 w-full min-w-0 rounded-full border border-gray-300 bg-white px-3 text-sm text-gray-800 sm:w-40 xl:w-44"
                                >
                                    <option value="">All institutions</option>
                                    {model.institutions.map((i) => (
                                        <option key={i.id} value={i.id}>
                                            {i.name}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label>
                                <span className="sr-only">Team</span>
                                <select
                                    value={teamId}
                                    onChange={(e) => {
                                        setTeamId(e.target.value);
                                        resetPaging();
                                    }}
                                    className="h-11 w-full min-w-0 rounded-full border border-gray-300 bg-white px-3 text-sm text-gray-800 sm:w-40 xl:w-44"
                                >
                                    <option value="">All teams</option>
                                    {model.teams
                                        .filter((t) => !institutionId || t.institutionId === institutionId)
                                        .map((t) => (
                                            <option key={t.id} value={t.id}>
                                                {t.name}
                                            </option>
                                        ))}
                                    {!institutionId && <option value={EVENT_GROUP}>Organisers, officials &amp; guests</option>}
                                </select>
                            </label>
                        </div>
                    </div>
                </div>
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-wrap lg:overflow-visible" role="group" aria-label="Filter by category">
                    {[{ id: 'all' as const, label: 'All' }, ...model.categories].map((c) => (
                        <button
                            key={c.id}
                            type="button"
                            aria-pressed={category === c.id}
                            onClick={() => {
                                setCategory(c.id);
                                resetPaging();
                            }}
                            className={`min-h-9 shrink-0 whitespace-nowrap rounded-full px-3.5 text-sm font-medium ring-1 transition-colors motion-reduce:transition-none ${category === c.id ? 'bg-primary text-white ring-primary' : 'bg-white text-gray-700 ring-gray-300 hover:text-primary hover:ring-primary'}`}
                        >
                            {c.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-gray-600" role="status" aria-live="polite">
                    <strong className="font-semibold text-gray-900">{shown}</strong> {noun}
                    {teamId && <> · {teamId === EVENT_GROUP ? 'Organisers, officials & guests' : teamName(teamId)}</>}
                    {institutionId && <> · {institutionName(institutionId)}</>}
                </p>
                {filtersActive && (
                    <button type="button" onClick={clearFilters} className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-primary hover:bg-primary-50">
                        <X className="h-4 w-4" aria-hidden="true" />
                        Clear filters
                    </button>
                )}
            </div>

            <div id="gallery-panel" role="tabpanel" aria-labelledby={`gallery-tab-${view}`} className="mt-5">
                {view === 'photos' &&
                    (sequence.length ? (
                        <PhotoGrid sequence={sequence} limit={photoLimit} onOpen={(i) => openPhoto(sequence.map((s) => s.photo), i)} teamName={teamName} institutionName={institutionName} />
                    ) : (
                        <Empty onClear={clearFilters} />
                    ))}
                {view === 'photos' && sequence.length > photoLimit && (
                    <LoadMore remaining={sequence.length - photoLimit} noun="photographs" onClick={() => setPhotoLimit((l) => l + PHOTO_PAGE)} />
                )}

                {view === 'stories' &&
                    (filteredStories.length ? (
                        <ul className="grid gap-6 lg:grid-cols-2">
                            {filteredStories.slice(0, storyLimit).map((s) => (
                                <li key={s.id}>
                                    <StoryCard story={s} photos={s.photoIds.map((id) => photoById.get(id)!).filter(Boolean)} teamName={teamName(s.teamId)} institutionName={institutionName(s.institutionId)} onOpen={openPhoto} highlighted={highlight === s.id} />
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <Empty onClear={clearFilters} />
                    ))}
                {view === 'stories' && filteredStories.length > storyLimit && (
                    <LoadMore remaining={filteredStories.length - storyLimit} noun="stories" onClick={() => setStoryLimit((l) => l + STORY_PAGE)} />
                )}

                {view === 'teams' &&
                    (filteredTeams.length || showEventGroup ? (
                        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {filteredTeams.map((t) => (
                                <li key={t.id}>
                                    <TeamCard team={t} photos={t.photoIds.map((id) => photoById.get(id)!).filter((p) => p?.kind === 'photo').sort((a, b) => Number(b.main) - Number(a.main))} institutionName={institutionName(t.institutionId)} onPhotos={() => chooseTeam(t.id, 'photos')} onStories={() => chooseTeam(t.id, 'stories')} />
                                </li>
                            ))}
                            {showEventGroup && (
                                <li>
                                    <EventGroupCard stories={eventStories} photos={model.photos.filter((p) => !p.teamId && p.main)} onPhotos={() => chooseTeam(EVENT_GROUP, 'photos')} onStories={() => chooseTeam(EVENT_GROUP, 'stories')} />
                                </li>
                            )}
                        </ul>
                    ) : (
                        <Empty onClear={clearFilters} />
                    ))}
            </div>

            {lightbox && <PhotoLightbox items={lightbox.items} index={lightbox.index} onIndex={(index) => setLightbox((l) => (l ? { ...l, index } : l))} onClose={() => setLightbox(null)} context={context} />}
        </div>
    );
}

// ---- Photo grid: justified rows keep every photograph's natural proportions (no cropping) ----

interface SequenceItem {
    photo: GPhoto;
    feature: boolean;
}

function featureSequence(photos: GPhoto[]): SequenceItem[] {
    const featured = photos.filter((p) => p.featured);
    const regular = photos.filter((p) => !p.featured);
    const out: SequenceItem[] = [];
    while (regular.length || featured.length) {
        out.push(...featured.splice(0, 2).map((photo) => ({ photo, feature: true })));
        out.push(...regular.splice(0, FEATURE_EVERY).map((photo) => ({ photo, feature: false })));
    }
    return out;
}

function PhotoGrid({
    sequence,
    limit,
    onOpen,
    teamName,
    institutionName,
}: {
    sequence: SequenceItem[];
    limit: number;
    onOpen: (index: number) => void;
    teamName: (id: string | null) => string | null;
    institutionName: (id: string | null) => string | null;
}) {
    const visible = sequence.slice(0, limit);
    // One flex list: a zero-height full-width item ends a line, so each feature pair gets a line
    // of its own and every line is justified except the very last (held back by the ::after filler)
    return (
        <ul className="flex flex-wrap gap-x-2 after:grow-[999] after:content-[''] sm:gap-x-3 [--feature-h:180px] [--row-h:120px] sm:[--feature-h:240px] sm:[--row-h:170px] lg:[--feature-h:300px] lg:[--row-h:210px]">
            {visible.map((item, index) => {
                const p = item.photo;
                const ratio = p.w / p.h;
                const height = item.feature ? 'var(--feature-h)' : 'var(--row-h)';
                const breakBefore = index > 0 && item.feature !== visible[index - 1].feature;
                return (
                    <Fragment key={p.id}>
                        {breakBefore && <li aria-hidden="true" className="h-0 basis-full" />}
                        <li
                            className="relative mb-2 min-w-0 sm:mb-3"
                            // Grow with the line to keep it justified, but never past 1.8x, so a photograph left alone on a line stays a sensible size
                            style={{ flexGrow: ratio, flexBasis: `calc(${height} * ${ratio.toFixed(4)})`, maxWidth: `calc(${height} * ${(ratio * 1.8).toFixed(4)})` } as CSSProperties}
                        >
                            <PhotoTile photo={p} feature={item.feature} onOpen={() => onOpen(index)} teamLine={[teamName(p.teamId), institutionName(p.institutionId)].filter(Boolean).join(' · ')} />
                        </li>
                    </Fragment>
                );
            })}
        </ul>
    );
}

function PhotoTile({ photo, feature, onOpen, teamLine }: { photo: GPhoto; feature: boolean; onOpen: () => void; teamLine: string }) {
    return (
        <button
            type="button"
            onClick={onOpen}
            aria-label={`${photo.alt} Shared by ${photo.credit}. Open in full-screen viewer.`}
            className="group relative block w-full overflow-hidden rounded-lg bg-navy text-left focus-visible:outline-offset-4"
        >
            <span className="block" style={{ paddingBottom: `${(photo.h / photo.w) * 100}%` }} />
            <GalleryImage
                photo={photo}
                sizes={feature ? '(min-width: 1200px) 600px, (min-width: 640px) 50vw, 100vw' : '(min-width: 1200px) 400px, (min-width: 640px) 34vw, 60vw'}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            {/* Desktop: details on hover or keyboard focus. Touch screens: the credit stays visible. */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden flex-col justify-end bg-gradient-to-t from-black/80 via-black/25 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:flex">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-300">{PHOTO_CATEGORY_LABELS[photo.category]}</span>
                <span className={`mt-1 line-clamp-2 font-semibold leading-snug text-white ${feature ? 'text-base' : 'text-sm'}`}>{photo.title}</span>
                {teamLine && <span className="mt-0.5 line-clamp-1 text-xs text-slate-200">{teamLine}</span>}
                <span className="mt-1 line-clamp-1 text-[11px] text-slate-300">Shared by {photo.credit}</span>
            </span>
            <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 left-1.5 max-w-[calc(100%-0.75rem)] truncate rounded bg-black/55 px-1.5 py-0.5 text-[10px] font-medium text-white [@media(hover:hover)]:hidden">
                {photo.credit}
            </span>
        </button>
    );
}

function LoadMore({ remaining, noun, onClick }: { remaining: number; noun: string; onClick: () => void }) {
    return (
        <div className="mt-10 flex justify-center">
            <button type="button" onClick={onClick} className="btn-secondary min-h-12">
                Load more {noun}
                <span className="text-sm font-normal text-gray-500">({remaining} more)</span>
            </button>
        </div>
    );
}

function Empty({ onClear }: { onClear: () => void }) {
    return (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-off-white px-6 py-14 text-center">
            <p className="font-semibold text-gray-900">Nothing matches these filters.</p>
            <p className="mt-1 text-sm text-gray-600">Try another category, team or search term.</p>
            <button type="button" onClick={onClear} className="btn-secondary mt-6 min-h-11">
                Clear filters
            </button>
        </div>
    );
}

// ---- Stories ----

function Achievement({ label, verification, tone = 'light' }: { label: string; verification: GStory['achievements'][number]['verification']; tone?: 'light' | 'dark' }) {
    const verified = verification === 'verified';
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                verified ? (tone === 'dark' ? 'bg-gold-300/15 text-gold-300' : 'bg-gold-50 text-gold-700 ring-1 ring-gold-200') : tone === 'dark' ? 'bg-white/10 text-slate-200' : 'bg-gray-100 text-gray-700'
            }`}
        >
            {verified ? <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" /> : <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />}
            {label}
            <span className="sr-only">{verified ? ' (official result)' : ' (reported by the publisher)'}</span>
        </span>
    );
}

function StoryCard({
    story,
    photos,
    teamName,
    institutionName,
    onOpen,
    highlighted,
}: {
    story: GStory;
    photos: GPhoto[];
    teamName: string | null;
    institutionName: string | null;
    onOpen: (items: GPhoto[], index: number) => void;
    highlighted: boolean;
}) {
    const [expanded, setExpanded] = useState(false);
    const [primary, ...rest] = photos.filter((p) => p.kind === 'photo').concat(photos.filter((p) => p.kind !== 'photo'));
    const ordered = primary ? [primary, ...rest] : [];
    const long = story.summary.length > 230;
    const typeLabel = AUTHOR_TYPE_LABELS[story.authorType];
    const headingId = `story-${story.id}-title`;
    return (
        <article
            id={`story-${story.id}`}
            tabIndex={-1}
            aria-labelledby={headingId}
            className={`flex h-full scroll-mt-48 flex-col overflow-hidden rounded-2xl border bg-white transition-shadow duration-500 motion-reduce:transition-none ${highlighted ? 'border-primary shadow-lg ring-4 ring-primary/15' : 'border-gray-200 shadow-sm'}`}
        >
            {primary ? (
                <button type="button" onClick={() => onOpen(ordered, 0)} className="group relative block aspect-[16/10] w-full overflow-hidden bg-navy" aria-label={`${primary.alt} Open the ${ordered.length} image${ordered.length === 1 ? '' : 's'} from this story in the full-screen viewer.`}>
                    {/* Blurred fill behind an uncropped photograph */}
                    <GalleryImage photo={{ ...primary, alt: '' }} sizes="1px" thumbOnly className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl" />
                    <GalleryImage photo={primary} sizes="(min-width: 1024px) 560px, 100vw" className="absolute inset-0 h-full w-full object-contain" />
                </button>
            ) : (
                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 bg-navy px-8 text-center text-slate-200">
                    {story.media === 'video' ? <Video className="h-8 w-8 text-primary-300" aria-hidden="true" /> : <Newspaper className="h-8 w-8 text-primary-300" aria-hidden="true" />}
                    <p className="text-sm">{story.media === 'video' ? 'This story was shared as a video. Watch it on LinkedIn.' : 'This story was shared as text on LinkedIn.'}</p>
                </div>
            )}
            {ordered.length > 1 && (
                <ul className="grid grid-cols-5 gap-1 bg-navy px-1 pb-1" aria-label="More images from this story">
                    {ordered.slice(1, 6).map((p, i) => {
                        const index = i + 1;
                        const more = index === 5 && ordered.length > 6 ? ordered.length - 6 : 0;
                        return (
                            <li key={p.id}>
                                <button type="button" onClick={() => onOpen(ordered, index)} className="relative block aspect-square w-full overflow-hidden rounded-sm">
                                    <GalleryImage photo={{ ...p, alt: '' }} sizes="96px" thumbOnly className="h-full w-full object-cover" />
                                    {more > 0 && <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-black/60 text-sm font-semibold text-white">+{more}</span>}
                                    <span className="sr-only">{more > 0 ? `Open image ${index + 1}; ${more} more after it` : `Open image ${index + 1}: ${p.title}`}</span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
            <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                    {story.authorUrl ? (
                        <a href={story.authorUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-gray-900 hover:text-primary">
                            {story.author}
                            <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
                        </a>
                    ) : (
                        <span className="font-semibold text-gray-900">{story.author}</span>
                    )}
                    {typeLabel && <span className="rounded-full bg-primary-50 px-2 py-0.5 text-xs font-semibold text-primary">{typeLabel}</span>}
                    {story.date && (
                        <>
                            <span aria-hidden="true" className="text-gray-300">·</span>
                            <time dateTime={story.date} className="text-gray-500">{dateFormat.format(new Date(story.date))}</time>
                        </>
                    )}
                </div>
                {(teamName || institutionName) && <p className="mt-1 text-sm text-gray-600">{[teamName, institutionName].filter((v, i, a) => v && a.indexOf(v) === i).join(' · ')}</p>}
                {story.repostedBy && <p className="mt-1 text-xs text-gray-500">Shared on LinkedIn by {story.repostedBy}</p>}
                <h3 id={headingId} className="mt-4 text-xl font-bold leading-snug tracking-tight text-gray-900">{story.title}</h3>
                <p id={`${headingId}-summary`} className={`mt-3 leading-relaxed text-gray-600 ${long && !expanded ? 'line-clamp-4' : ''}`}>{story.summary}</p>
                {long && (
                    <button type="button" aria-expanded={expanded} aria-controls={`${headingId}-summary`} onClick={() => setExpanded((e) => !e)} className="mt-2 w-fit rounded text-sm font-semibold text-primary hover:underline">
                        {expanded ? 'Show less' : 'Read more'}
                    </button>
                )}
                {story.achievements.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                        {story.achievements.map((a) => (
                            <Achievement key={a.label} {...a} />
                        ))}
                    </div>
                )}
                {story.topics.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Engineering topics">
                        {story.topics.map((t) => (
                            <li key={t} className="rounded-md bg-off-white px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-gray-200">
                                {TOPIC_LABELS[t] ?? t}
                            </li>
                        ))}
                    </ul>
                )}
                <div className="mt-auto pt-6">
                    <a href={story.url} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-11 w-full text-sm sm:w-auto">
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                        View Original LinkedIn Post
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only"> by {story.author} (opens in a new tab)</span>
                    </a>
                </div>
            </div>
        </article>
    );
}

// ---- Teams ----

function Mosaic({ photos }: { photos: GPhoto[] }) {
    const shown = photos.slice(0, 3);
    if (!shown.length) {
        return (
            <div className="grid aspect-[16/9] place-items-center bg-navy text-primary-300">
                <Users className="h-8 w-8" aria-hidden="true" />
            </div>
        );
    }
    return (
        <div className={`grid aspect-[16/9] gap-0.5 bg-navy ${shown.length === 1 ? '' : shown.length === 2 ? 'grid-cols-2' : 'grid-cols-[2fr_1fr] grid-rows-2'}`} aria-hidden="true">
            {shown.map((p, i) => (
                <div key={p.id} className={`relative overflow-hidden ${shown.length === 3 && i === 0 ? 'row-span-2' : ''}`}>
                    <GalleryImage photo={{ ...p, alt: '' }} sizes="(min-width: 1280px) 260px, (min-width: 640px) 33vw, 100vw" thumbOnly className="absolute inset-0 h-full w-full object-cover" />
                </div>
            ))}
        </div>
    );
}

function TeamCard({ team, photos, institutionName, onPhotos, onStories }: { team: GTeam; photos: GPhoto[]; institutionName: string | null; onPhotos: () => void; onStories: () => void }) {
    return (
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm" aria-labelledby={`team-${team.id}`}>
            <Mosaic photos={photos} />
            <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{team.programs.map((p) => PROGRAM_LABELS[p]).join(' & ')}</p>
                <h3 id={`team-${team.id}`} className="mt-2 text-lg font-bold leading-snug text-gray-900">{team.name}</h3>
                {team.named && institutionName && <p className="mt-1 text-sm text-gray-600">{institutionName}</p>}
                {team.achievements.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                        {team.achievements.map((a) => (
                            <Achievement key={a.label} {...a} />
                        ))}
                    </div>
                )}
                <p className="mt-4 text-sm text-gray-500">
                    {team.storyIds.length} {team.storyIds.length === 1 ? 'story' : 'stories'} · {photos.length} {photos.length === 1 ? 'photograph' : 'photographs'}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {photos.length > 0 && (
                        <button type="button" onClick={onPhotos} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-navy px-4 text-sm font-semibold text-white hover:bg-navy-raised">
                            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                            Photographs
                            <span className="sr-only"> of {team.name}</span>
                        </button>
                    )}
                    <button type="button" onClick={onStories} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-gray-800 ring-1 ring-gray-300 hover:text-primary hover:ring-primary">
                        Stories
                        <span className="sr-only"> from {team.name}</span>
                    </button>
                    {team.profilePath && (
                        <a href={team.profilePath} className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-semibold text-primary hover:underline">
                            Team profile
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            <span className="sr-only">: {team.name}</span>
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}

function EventGroupCard({ stories, photos, onPhotos, onStories }: { stories: GStory[]; photos: GPhoto[]; onPhotos: () => void; onStories: () => void }) {
    return (
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-off-white" aria-labelledby="team-event-group">
            <Mosaic photos={photos} />
            <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Across the finale</p>
                <h3 id="team-event-group" className="mt-2 text-lg font-bold text-gray-900">Organisers, officials &amp; guests</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">Moments from the launch site, the reviews and the prize ceremony, shared by IN-SPACe, the local organiser and invited guests.</p>
                <p className="mt-4 text-sm text-gray-500">
                    {stories.length} {stories.length === 1 ? 'story' : 'stories'} · {photos.length} photographs
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    <button type="button" onClick={onPhotos} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-navy px-4 text-sm font-semibold text-white hover:bg-navy-raised">
                        <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                        Photographs
                    </button>
                    <button type="button" onClick={onStories} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-gray-800 ring-1 ring-gray-300 hover:text-primary hover:ring-primary">
                        Stories
                    </button>
                </div>
            </div>
        </article>
    );
}
