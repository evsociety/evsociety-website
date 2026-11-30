import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildGalleryModel, getGallery2026 } from '@/lib/gallery/data';
import type { GalleryPhotoRecord, GalleryPostRecord, GalleryTeamRecord } from '@/lib/gallery/types';
import { validateDataset, postIdFromUrl, canonicalPostUrl, isFullLinkedInUrl } from '../../scripts/gallery-ingest.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const dataDir = path.join(root, 'src/data/gallery/2026');
const read = <T,>(file: string): T => JSON.parse(readFileSync(path.join(dataDir, file), 'utf8'));

// Fictional records, so the model's rules are tested independently of the real dataset
const post = (id: string, extra: Partial<GalleryPostRecord> = {}): GalleryPostRecord => ({
    id,
    sourceIndex: 1,
    originalShortUrl: 'https://lnkd.in/p/test',
    canonicalUrl: `https://www.linkedin.com/posts/${id}`,
    linkedinPostId: '7000000000000000000',
    authorName: `Author ${id}`,
    authorProfileUrl: null,
    authorType: 'student',
    repostedBy: null,
    title: `Title ${id}`,
    editorialSummary: `Summary ${id}`,
    publishedAt: '2026-11-05T00:00:00.000Z',
    teamId: 'team-a',
    institutionId: 'inst-a',
    category: 'cansat',
    eventName: 'Test event',
    eventAlias: null,
    categories: ['cansat', 'engineering'],
    achievements: [],
    engineeringTopics: ['avionics'],
    mediaType: 'photos',
    featuredTopic: null,
    teamNote: null,
    accessStatus: 'accessible',
    verificationStatus: 'source-reported',
    publicationStatus: 'published',
    duplicateOf: null,
    ...extra,
});
const photo = (id: string, postIds: string[], extra: Partial<GalleryPhotoRecord> = {}): GalleryPhotoRecord => ({
    id,
    sourceKey: id,
    postIds,
    kind: 'photo',
    inMainGallery: true,
    localImagePath: `/x/full/${id}.webp`,
    thumbnailPath: `/x/thumb/${id}.webp`,
    width: 800,
    height: 600,
    thumbWidth: 480,
    title: id,
    altText: `Alt ${id}`,
    credit: 'Publisher',
    category: 'teams',
    teamId: 'team-a',
    institutionId: 'inst-a',
    rightsStatus: 'pending',
    featured: false,
    hidden: false,
    ...extra,
});
const team: GalleryTeamRecord = { id: 'team-a', slug: 'team-a', name: 'Team A', institutionId: 'inst-a', categories: ['cansat'], profilePath: null, achievements: [] };

describe('gallery model', () => {
    it('publishes only visible photographs of published stories, and resolves duplicate posts to their story', () => {
        const model = buildGalleryModel({
            posts: [post('a'), post('b', { publicationStatus: 'duplicate', duplicateOf: 'a' }), post('c', { publicationStatus: 'draft' })],
            photos: [
                photo('p1', ['a']),
                photo('p2', ['b']),
                photo('p3', ['c']),
                photo('p4', ['a'], { hidden: true, localImagePath: null, thumbnailPath: null }),
                photo('p5', ['a'], { rightsStatus: 'denied' }),
                photo('p6', ['a'], { kind: 'certificate' }),
            ],
            teams: [team],
            institutions: [{ id: 'inst-a', name: 'Institute A', place: null }],
        });
        expect(model.photos.map((p) => p.id).sort()).toEqual(['p1', 'p2', 'p6']);
        expect(model.photos.find((p) => p.id === 'p2')?.storyId).toBe('a');
        expect(model.stories.map((s) => s.id)).toEqual(['a']);
        expect(model.photos.find((p) => p.id === 'p6')?.main).toBe(false);
        // Certificates are not counted as photographs
        expect(model.stats).toEqual({ photographs: 2, stories: 1, institutions: 1, teams: 1 });
    });

    it('offers only categories that have content', () => {
        const model = buildGalleryModel({ posts: [post('a')], photos: [photo('p1', ['a'])], teams: [team], institutions: [{ id: 'inst-a', name: 'Institute A', place: null }] });
        expect(model.categories.map((c) => c.id)).toEqual(['cansat', 'teams', 'engineering']);
    });

    it('leaves out teams with no published story', () => {
        const model = buildGalleryModel({ posts: [post('a', { teamId: null })], photos: [], teams: [team], institutions: [] });
        expect(model.teams).toEqual([]);
        expect(model.eventStoryIds).toEqual(['a']);
    });
});

describe('ingestion helpers', () => {
    it('reads LinkedIn post identifiers and canonical URLs', () => {
        expect(postIdFromUrl('https://www.linkedin.com/posts/x_y-ugcPost-7523907595812675584-wi8S/?utm_source=share')).toBe('7523907595812675584');
        expect(postIdFromUrl('https://www.linkedin.com/feed/update/urn:li:activity:7526377778653409280/')).toBe('7526377778653409280');
        expect(canonicalPostUrl('https://www.linkedin.com/posts/a-b/?utm_source=share&rcm=abc')).toBe('https://www.linkedin.com/posts/a-b/');
    });

    it('resolves only short links and keeps full LinkedIn links as they are', () => {
        expect(isFullLinkedInUrl('https://www.linkedin.com/in/someone/')).toBe(true);
        expect(isFullLinkedInUrl('https://in.linkedin.com/posts/a-b/')).toBe(true);
        expect(isFullLinkedInUrl('https://lnkd.in/p/dDXJzrSg')).toBe(false);
        expect(isFullLinkedInUrl('not a url')).toBe(false);
        expect(isFullLinkedInUrl('https://linkedin.com.example.org/x')).toBe(false);
    });
});

describe('2026 gallery dataset', () => {
    const posts = read<GalleryPostRecord[]>('posts.json');
    const photos = read<(GalleryPhotoRecord & { sha256?: string[] })[]>('photos.json');
    const teams = read<GalleryTeamRecord[]>('teams.json');
    const institutions = read<{ id: string; name: string; place: string | null }[]>('institutions.json');
    const sources = read<{ sourceIndex: number; originalShortUrl: string; status: string; accessStatus: string }[]>('sources.json');

    it('passes the ingestion validator', () => {
        expect(validateDataset({ posts, photos, teams, institutions, sourcesList: sources })).toEqual([]);
    });

    it('accounts for every one of the 69 submitted links exactly once', () => {
        expect(sources).toHaveLength(69);
        expect(new Set(sources.map((s) => s.originalShortUrl)).size).toBe(69);
        for (const s of sources) expect(['published', 'duplicate', 'held', 'restricted']).toContain(s.status);
    });

    it('serves every visible photograph and thumbnail from public/, and nothing else', () => {
        const visible = photos.filter((p) => !p.hidden && !p.removed);
        for (const p of visible) {
            expect(existsSync(path.join(root, 'public', p.localImagePath!)), p.id).toBe(true);
            expect(existsSync(path.join(root, 'public', p.thumbnailPath!)), p.id).toBe(true);
        }
        const galleryDir = path.join(root, 'public/images/programs/inspace-model-rocketry-cansat/2026/gallery');
        const expected = new Set(visible.flatMap((p) => [p.localImagePath, p.thumbnailPath]).filter((f) => f?.includes('/2026/gallery/')).map((f) => path.basename(f!)));
        const onDisk = ['full', 'thumb'].flatMap((d) => readdirSync(path.join(galleryDir, d)));
        expect(onDisk.filter((f) => !expected.has(f))).toEqual([]);
        // Hidden items (newspaper clippings, advertising, location overlays) never get public files
        for (const p of photos.filter((x) => x.hidden)) expect(p.localImagePath).toBeNull();
    });

    it('never shows the same file twice', () => {
        const seen = new Map<string, string>();
        for (const p of photos.filter((x) => !x.hidden)) {
            for (const h of new Set(p.sha256 ?? [])) {
                expect(seen.get(h), `${p.id} repeats ${seen.get(h)}`).toBeUndefined();
                seen.set(h, p.id);
            }
        }
    });

    it('builds a model with real statistics, approved hero photographs and LinkedIn source links', () => {
        const model = getGallery2026();
        expect(model.stats.photographs).toBeGreaterThan(250);
        expect(model.stats.stories).toBe(posts.filter((p) => p.publicationStatus === 'published').length);
        for (const s of model.stories) expect(s.url).toMatch(/^https:\/\/www\.linkedin\.com\//);
        for (const id of ['dr-mgr-institute-can-7usat-2026-01', 'team-dyaus-model-rocketry-2026-launch-rail', 'team-dyaus-model-rocketry-2026-02']) {
            expect(photos.find((p) => p.id === id)?.rightsStatus).toBe('approved');
        }
        // The held post (a different event) contributes nothing
        const held = read<{ sourceIndex: number }[]>('held.json').map((h) => h.sourceIndex);
        expect(posts.some((p) => held.includes(p.sourceIndex))).toBe(false);
    });
});
