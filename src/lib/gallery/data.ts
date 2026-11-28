import 'server-only';
import postsJson from '@/data/gallery/2026/posts.json';
import photosJson from '@/data/gallery/2026/photos.json';
import teamsJson from '@/data/gallery/2026/teams.json';
import institutionsJson from '@/data/gallery/2026/institutions.json';
import {
    FILTER_LABELS,
    type FilterCategory,
    type GalleryInstitution,
    type GalleryModel,
    type GalleryPhotoRecord,
    type GalleryPostRecord,
    type GalleryTeamRecord,
    type GPhoto,
    type GStory,
    type GTeam,
    type ProgramCategory,
} from './types';

const FILTER_ORDER: FilterCategory[] = ['model-rocketry', 'cansat', 'teams', 'engineering', 'launch', 'awards', 'mentorship'];

/**
 * Turns the stored gallery records into what the page shows. Only published stories and
 * visible photographs pass through; duplicate posts point at the story they repeat, so a
 * photograph shared by several publishers appears once, credited to its earliest publisher.
 */
export function buildGalleryModel(input: {
    posts: GalleryPostRecord[];
    photos: GalleryPhotoRecord[];
    teams: GalleryTeamRecord[];
    institutions: GalleryInstitution[];
}): GalleryModel {
    const postById = new Map(input.posts.map((p) => [p.id, p]));
    const published = input.posts.filter((p) => p.publicationStatus === 'published');
    const publishedIds = new Set(published.map((p) => p.id));
    const resolveStory = (postId: string): string | null => {
        const post = postById.get(postId);
        if (!post) return null;
        if (post.publicationStatus === 'published') return post.id;
        if (post.publicationStatus === 'duplicate' && post.duplicateOf && publishedIds.has(post.duplicateOf)) return post.duplicateOf;
        return null;
    };
    const teamById = new Map(input.teams.map((t) => [t.id, t]));
    const programOf = (teamId: string | null | undefined, fallback: GalleryPostRecord['category'] | undefined): ProgramCategory | null => {
        const team = teamId ? teamById.get(teamId) : undefined;
        if (team?.categories.length === 1) return team.categories[0];
        return fallback === 'model-rocketry' || fallback === 'cansat' ? fallback : null;
    };

    const photos: GPhoto[] = [];
    for (const r of input.photos) {
        if (r.hidden || r.removed || r.rightsStatus === 'denied' || !r.localImagePath || !r.thumbnailPath || !r.width || !r.height) continue;
        const storyId = r.postIds.map(resolveStory).find(Boolean);
        if (!storyId) continue;
        const story = postById.get(storyId)!;
        photos.push({
            id: r.id,
            src: r.localImagePath,
            thumb: r.thumbnailPath,
            w: r.width,
            h: r.height,
            tw: r.thumbWidth ?? 480,
            bg: r.placeholder ?? '#15294a',
            title: r.title ?? r.altText,
            alt: r.altText,
            category: r.category,
            kind: r.kind,
            main: r.kind === 'photo' && r.inMainGallery !== false,
            featured: r.featured && r.kind === 'photo',
            program: programOf(r.teamId, story.category),
            teamId: r.teamId ?? null,
            institutionId: r.institutionId ?? null,
            credit: r.credit ?? story.authorName ?? 'LinkedIn publisher',
            alsoSharedBy: r.alsoSharedBy ?? [],
            storyId,
            sourceUrl: story.canonicalUrl ?? r.sourceUrls?.[0] ?? '',
        });
    }

    const photosByStory = new Map<string, string[]>();
    for (const p of photos) photosByStory.set(p.storyId, [...(photosByStory.get(p.storyId) ?? []), p.id]);

    const stories: GStory[] = published
        .filter((p) => p.canonicalUrl && p.authorName && p.editorialSummary)
        .map((p) => ({
            id: p.id,
            author: p.authorName!,
            authorUrl: p.authorProfileUrl,
            authorType: p.authorType,
            repostedBy: p.repostedBy?.name ?? null,
            title: p.title ?? p.authorName!,
            summary: p.editorialSummary!,
            date: p.publishedAt,
            teamId: p.teamId,
            institutionId: p.institutionId,
            program: programOf(p.teamId, p.category),
            categories: p.categories,
            topics: p.engineeringTopics,
            achievements: p.achievements,
            media: p.mediaType,
            url: p.canonicalUrl!,
            photoIds: photosByStory.get(p.id) ?? [],
            featuredTopic: p.featuredTopic,
        }))
        // Newest first, so later reflections and award news lead
        .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

    const storyIds = new Set(stories.map((s) => s.id));
    const teams: GTeam[] = input.teams
        .map((t) => {
            const institution = input.institutions.find((i) => i.id === t.institutionId);
            const teamStories = stories.filter((s) => s.teamId === t.id).map((s) => s.id);
            const programLabel = t.categories.includes('model-rocketry') && t.categories.includes('cansat') ? 'Model Rocketry & CAN-7USAT' : t.categories[0] === 'cansat' ? 'CAN-7USAT' : 'Model Rocketry';
            return {
                id: t.id,
                name: t.name ?? `${institution?.name ?? 'Institution'} · ${programLabel} team`,
                named: Boolean(t.name),
                institutionId: t.institutionId,
                programs: t.categories,
                achievements: t.achievements,
                profilePath: t.profilePath,
                storyIds: teamStories,
                photoIds: photos.filter((p) => p.teamId === t.id).map((p) => p.id),
            };
        })
        .filter((t) => t.storyIds.length > 0)
        .sort((a, b) => Number(b.achievements.some((x) => x.verification === 'verified')) - Number(a.achievements.some((x) => x.verification === 'verified')) || a.name.localeCompare(b.name));

    const usedInstitutions = new Set(stories.map((s) => s.institutionId).filter(Boolean));
    for (const t of teams) if (t.institutionId) usedInstitutions.add(t.institutionId);
    const institutions = input.institutions.filter((i) => usedInstitutions.has(i.id)).sort((a, b) => a.name.localeCompare(b.name));

    const visiblePhotographs = photos.filter((p) => p.kind === 'photo');
    const categories = FILTER_ORDER.filter((c) =>
        c === 'model-rocketry' || c === 'cansat' ? photos.some((p) => p.main && p.program === c) || stories.some((s) => s.program === c) : photos.some((p) => p.main && p.category === c) || stories.some((s) => s.categories.includes(c)),
    ).map((id) => ({ id, label: FILTER_LABELS[id] }));

    return {
        photos: orderForBrowsing(photos),
        stories,
        teams,
        institutions,
        eventStoryIds: stories.filter((s) => !s.teamId && storyIds.has(s.id)).map((s) => s.id),
        stats: {
            photographs: visiblePhotographs.length,
            stories: stories.length,
            institutions: institutions.length,
            teams: teams.length,
        },
        categories,
    };
}

/**
 * Browsing order: round-robin across stories so every team appears early and no single
 * post's photos run together, rather than ordering by prize or publication date.
 */
function orderForBrowsing(photos: GPhoto[]): GPhoto[] {
    const queues = new Map<string, GPhoto[]>();
    for (const p of photos) queues.set(p.storyId, [...(queues.get(p.storyId) ?? []), p]);
    const lists = [...queues.values()];
    const out: GPhoto[] = [];
    for (let round = 0; out.length < photos.length; round++) {
        for (const list of lists) if (list[round]) out.push(list[round]);
    }
    return out;
}

let cached: GalleryModel | null = null;

export function getGallery2026(): GalleryModel {
    cached ??= buildGalleryModel({
        posts: postsJson as GalleryPostRecord[],
        photos: photosJson as unknown as GalleryPhotoRecord[],
        teams: teamsJson as GalleryTeamRecord[],
        institutions: institutionsJson as GalleryInstitution[],
    });
    return cached;
}
