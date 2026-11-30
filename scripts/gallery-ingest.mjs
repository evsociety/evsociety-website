#!/usr/bin/env node
// Content ingestion for the 2026 IN-SPACe Model Rocketry/CAN-7USAT gallery.
// See docs/gallery/GALLERY_MAINTENANCE_GUIDE.md for the full editorial workflow.
//
//   npm run gallery -- resolve      Resolve the lnkd.in short links in urls.txt (full linkedin.com links are kept as they are)
//   npm run gallery -- fetch        Fetch each post's public page (cached; no sign-in, no bypass)
//   npm run gallery -- extract      Read author, date, text and photo list from each page
//   npm run gallery -- download     Download each post's photos, one at a time, into the private research folder
//   npm run gallery -- review       Hash photos, find duplicates and write contact sheets for editorial review
//   npm run gallery -- publish      Write optimised WebP photos and thumbnails to public/ and refresh photos.json
//   npm run gallery -- sources      Refresh the public source manifest (every submitted URL and its status)
//   npm run gallery -- validate     Check the published gallery data
//   npm run gallery -- remove <photo-id|post-id>   Take down a photo or story on a rights holder's request
//
// Private research data (raw page HTML, full post text, original downloads, contact sheets)
// stays in .data/gallery-research/<year>/, which is gitignored and never bundled. Only the
// editorial data in src/data/gallery/<year>/ and the processed WebP files in public/ ship.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const args = process.argv.slice(2);
const command = args[0];
const year = Number(args.find((a) => a.startsWith('--year='))?.slice(7) ?? 2026);
const root = path.resolve(import.meta.dirname, '..');
const research = path.join(root, '.data/gallery-research', String(year));
const dataDir = path.join(root, 'src/data/gallery', String(year));
const publicRel = `/images/programs/inspace-model-rocketry-cansat/${year}/gallery`;
const publicDir = path.join(root, 'public', publicRel);

// A plain, honest client name. No browser impersonation, no cookies, no sign-in.
const USER_AGENT = 'evs-gallery-research/1.0';
const DELAY_MS = 1500;
const FULL_MAX = 1600;
const THUMB_WIDTH = 480;
// 64-bit difference hashes this close are treated as the same photograph re-uploaded
// (LinkedIn re-encodes every upload). Pairs a little further apart go to editorial review.
const SAME_PHOTO_DISTANCE = 4;
const REVIEW_DISTANCE = 10;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const readJson = (file, fallback) => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : fallback);
const writeJson = (file, value) => {
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
};
const pad = (n) => String(n).padStart(2, '0');
const decode = (s) =>
    s
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&#x27;/g, "'");

export function postIdFromUrl(url) {
    const m = /(?:ugcPost|share|activity)[-:](\d{15,})/.exec(decodeURIComponent(url ?? ''));
    return m ? m[1] : null;
}

// A full linkedin.com link is already its own destination; only short links need resolving
export function isFullLinkedInUrl(url) {
    return /^https:\/\/([a-z]{2,3}\.|www\.)?linkedin\.com\//.test(url ?? '');
}

export function canonicalPostUrl(url) {
    if (!url) return null;
    const u = new URL(url);
    return `${u.origin}${u.pathname}`;
}

const files = {
    urls: path.join(research, 'urls.txt'),
    resolved: path.join(research, 'resolved.json'),
    fetched: path.join(research, 'fetched.json'),
    extracted: path.join(research, 'extracted.json'),
    downloads: path.join(research, 'downloads.json'),
    review: path.join(research, 'review.json'),
    html: (n) => path.join(research, 'html', `p${pad(n)}.html`),
    original: (n, i, ext) => path.join(research, 'originals', `p${pad(n)}-${pad(i)}.${ext}`),
    posts: path.join(dataDir, 'posts.json'),
    photos: path.join(dataDir, 'photos.json'),
    teams: path.join(dataDir, 'teams.json'),
    institutions: path.join(dataDir, 'institutions.json'),
    sources: path.join(dataDir, 'sources.json'),
};

function submittedUrls() {
    return readFileSync(files.urls, 'utf8')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
}

// 1. Resolve short links (an ordinary HTTP redirect; nothing is followed beyond the first hop)
async function resolve() {
    const cache = readJson(files.resolved, []);
    const out = [];
    for (const [i, shortUrl] of submittedUrls().entries()) {
        const n = i + 1;
        const cached = cache.find((r) => r.shortUrl === shortUrl && r.location);
        if (cached) {
            out.push({ ...cached, n });
            continue;
        }
        let status = 0;
        let location = null;
        if (isFullLinkedInUrl(shortUrl)) {
            status = null;
            location = shortUrl;
        } else {
            try {
                const res = await fetch(shortUrl, { redirect: 'manual', headers: { 'user-agent': USER_AGENT } });
                status = res.status;
                location = res.headers.get('location');
            } catch (e) {
                status = -1;
                console.warn(`  ${n}: ${e.message}`);
            }
        }
        const canonicalUrl = canonicalPostUrl(location);
        out.push({ n, shortUrl, status, location, canonicalUrl, linkedinPostId: postIdFromUrl(location) });
        console.log(`${pad(n)} ${status} ${canonicalUrl ?? '(unresolved)'}`);
        await sleep(1000);
    }
    writeJson(files.resolved, out);
    console.log(`Resolved ${out.filter((r) => r.canonicalUrl).length}/${out.length}`);
}

// 2. Fetch each post's public page. A sign-up or sign-in redirect is recorded as restricted
//    and left for manual review; it is never worked around.
async function fetchPages() {
    const resolved = readJson(files.resolved, []);
    const out = [];
    mkdirSync(path.join(research, 'html'), { recursive: true });
    for (const r of resolved) {
        const file = files.html(r.n);
        const prior = readJson(files.fetched, []).find((f) => f.n === r.n);
        if (existsSync(file) && prior?.accessStatus === 'accessible' && !args.includes('--refresh')) {
            out.push(prior);
            continue;
        }
        if (!r.canonicalUrl) {
            out.push({ n: r.n, accessStatus: 'unavailable', httpStatus: null, finalUrl: null });
            continue;
        }
        let rec;
        try {
            const res = await fetch(r.canonicalUrl, { redirect: 'follow', headers: { 'user-agent': USER_AGENT } });
            const body = await res.text();
            writeFileSync(file, body);
            const gated = /\/(signup|authwall|login|checkpoint)\b/.test(res.url) || /<title>Sign (Up|In) \| LinkedIn/.test(body);
            rec = { n: r.n, httpStatus: res.status, finalUrl: res.url, accessStatus: !res.ok ? 'unavailable' : gated ? 'restricted' : 'accessible' };
        } catch (e) {
            rec = { n: r.n, httpStatus: null, finalUrl: null, accessStatus: 'unavailable', error: e.message };
        }
        out.push(rec);
        console.log(`${pad(r.n)} ${rec.accessStatus} ${rec.httpStatus ?? ''}`);
        await sleep(DELAY_MS);
    }
    writeJson(files.fetched, out);
    const count = (s) => out.filter((f) => f.accessStatus === s).length;
    console.log(`accessible ${count('accessible')}, restricted ${count('restricted')}, unavailable ${count('unavailable')}`);
}

// 3. Extract metadata from the page's structured data. Full post text is kept here, in the
//    private research folder, for editorial reference only; it is never published.
function extractPage(html) {
    let posting = null;
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        try {
            const d = JSON.parse(m[1]);
            if (['SocialMediaPosting', 'VideoObject', 'Article', 'DiscussionForumPosting'].includes(d['@type'])) posting = d;
        } catch {
            /* not JSON-LD we use */
        }
    }
    const meta = (p) => {
        const m = new RegExp(`<meta (?:property|name)="${p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}" content="([^"]*)"`).exec(html);
        return m ? decode(m[1]) : null;
    };
    // The card header names whoever published the content shown. When someone else reposted it,
    // the header says "<name> reposted this" and the actor link points at the original publisher.
    const header = /main-feed-activity-card__header([\s\S]{0,6000})/.exec(html)?.[1] ?? '';
    const actorUrl = /href="(https:\/\/[a-z]+\.linkedin\.com\/(?:in|company|school)\/[^"?]+)\/?\?trk=public_post_feed-actor-/.exec(header)?.[1] ?? null;
    const actorName = /data-tracking-control-name="public_post_feed-actor-name"[^>]*>\s*([^<]+?)\s*</.exec(html)?.[1];
    const repostedBy = /([^<>]{2,120}?)\s+reposted this/.exec(header.replace(/<[^>]+>/g, ' '))?.[1]?.trim() ?? null;
    const images = [posting?.image ?? []].flat().map((i) => (typeof i === 'string' ? i : i?.url)).filter(Boolean);
    const author = posting?.author ?? {};
    return {
        type: posting?.['@type'] ?? null,
        ldId: posting?.['@id'] ?? null,
        activityUrl: meta('lnkd:url'),
        publishedAt: posting?.datePublished ?? null,
        headline: posting?.headline ?? null,
        text: posting?.articleBody ?? posting?.description ?? null,
        // structured-data author is the account the page belongs to (the reposter, for reposts)
        pageAuthor: author.name ?? null,
        pageAuthorUrl: author.url ?? null,
        originalAuthor: actorName ? decode(actorName) : author.name ?? null,
        originalAuthorUrl: actorUrl ?? author.url ?? null,
        repostedBy: repostedBy ? decode(repostedBy) : null,
        isRepost: Boolean(actorName && author.name && decode(actorName) !== author.name) || Boolean(repostedBy),
        hasVideo: posting?.['@type'] === 'VideoObject' || Boolean(posting?.video),
        images,
    };
}

function extract() {
    const resolved = readJson(files.resolved, []);
    const fetched = readJson(files.fetched, []);
    const out = resolved.map((r) => {
        const f = fetched.find((x) => x.n === r.n) ?? { accessStatus: 'unavailable' };
        if (f.accessStatus !== 'accessible') return { n: r.n, accessStatus: f.accessStatus, images: [] };
        return { n: r.n, accessStatus: f.accessStatus, ...extractPage(readFileSync(files.html(r.n), 'utf8')) };
    });
    writeJson(files.extracted, out);
    console.log(`Extracted ${out.filter((e) => e.type).length} posts, ${out.reduce((s, e) => s + e.images.length, 0)} photos listed`);
}

// 4. Download each post's photos one at a time, in the post's own order
async function download() {
    const extracted = readJson(files.extracted, []);
    const downloads = readJson(files.downloads, []);
    const only = args.find((a) => a.startsWith('--post='))?.slice(7);
    mkdirSync(path.join(research, 'originals'), { recursive: true });
    for (const e of extracted) {
        if (only && Number(only) !== e.n) continue;
        for (const [i0, url] of e.images.entries()) {
            const i = i0 + 1;
            if (downloads.some((d) => d.n === e.n && d.index === i && existsSync(path.join(research, d.file)))) continue;
            try {
                const res = await fetch(url, { headers: { 'user-agent': USER_AGENT } });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const type = res.headers.get('content-type') ?? 'image/jpeg';
                const ext = type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : type.includes('gif') ? 'gif' : 'jpg';
                const bytes = Buffer.from(await res.arrayBuffer());
                const file = files.original(e.n, i, ext);
                writeFileSync(file, bytes);
                const meta = await sharp(bytes).metadata();
                const rec = { n: e.n, index: i, file: path.relative(research, file), bytes: bytes.length, contentType: type, width: meta.width, height: meta.height, sha256: createHash('sha256').update(bytes).digest('hex'), sourceUrl: url };
                const at = downloads.findIndex((d) => d.n === e.n && d.index === i);
                if (at >= 0) downloads[at] = rec;
                else downloads.push(rec);
                console.log(`p${pad(e.n)}-${pad(i)} ${meta.width}x${meta.height} ${Math.round(bytes.length / 1024)} KB`);
            } catch (err) {
                console.warn(`p${pad(e.n)}-${pad(i)} failed: ${err.message}`);
            }
            writeJson(files.downloads, downloads);
            await sleep(400);
        }
    }
    console.log(`Downloaded ${downloads.length} photos`);
}

// Difference hash: 9x8 grayscale, one bit per horizontal neighbour comparison
async function dHash(file) {
    const { data } = await sharp(file).rotate().grayscale().resize(9, 8, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
    let bits = 0n;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bits = (bits << 1n) | (data[y * 9 + x] > data[y * 9 + x + 1] ? 1n : 0n);
    return bits.toString(16).padStart(16, '0');
}
const hamming = (a, b) => {
    let x = BigInt(`0x${a}`) ^ BigInt(`0x${b}`);
    let n = 0;
    while (x) {
        n += Number(x & 1n);
        x >>= 1n;
    }
    return n;
};

// 5. Hash, group duplicates and write contact sheets for editorial review (private)
async function review() {
    const downloads = readJson(files.downloads, []);
    for (const d of downloads) {
        if (!d.dhash) d.dhash = await dHash(path.join(research, d.file));
    }
    writeJson(files.downloads, downloads);
    const key = (d) => `p${pad(d.n)}-${pad(d.index)}`;
    // Union-find over exact and near-identical hashes
    const parent = new Map(downloads.map((d) => [key(d), key(d)]));
    const find = (k) => (parent.get(k) === k ? k : find(parent.get(k)));
    const pairs = [];
    for (let a = 0; a < downloads.length; a++) {
        for (let b = a + 1; b < downloads.length; b++) {
            const A = downloads[a];
            const B = downloads[b];
            const distance = A.sha256 === B.sha256 ? 0 : hamming(A.dhash, B.dhash);
            if (distance <= SAME_PHOTO_DISTANCE) parent.set(find(key(B)), find(key(A)));
            else if (distance <= REVIEW_DISTANCE) pairs.push({ a: key(A), b: key(B), distance });
        }
    }
    const groups = {};
    for (const d of downloads) (groups[find(key(d))] ??= []).push(key(d));
    const duplicateGroups = Object.values(groups).filter((g) => g.length > 1);
    writeJson(files.review, { generatedAt: new Date().toISOString(), duplicateGroups, nearPairs: pairs });
    console.log(`${downloads.length} photos, ${duplicateGroups.length} duplicate groups (${duplicateGroups.reduce((s, g) => s + g.length - 1, 0)} extra copies), ${pairs.length} near pairs to check`);

    // Contact sheets: 5 columns, labelled, 30 per sheet
    const sheets = path.join(research, 'sheets');
    rmSync(sheets, { recursive: true, force: true });
    mkdirSync(sheets, { recursive: true });
    const cell = 220;
    const per = 30;
    for (let s = 0; s * per < downloads.length; s++) {
        const slice = downloads.slice(s * per, s * per + per);
        const rows = Math.ceil(slice.length / 5);
        const tiles = await Promise.all(
            slice.map(async (d, i) => {
                const img = await sharp(path.join(research, d.file)).rotate().resize(cell, cell - 24, { fit: 'contain', background: '#ffffff' }).toBuffer();
                const label = Buffer.from(`<svg width="${cell}" height="24"><rect width="100%" height="100%" fill="#0b1930"/><text x="6" y="17" font-family="Helvetica" font-size="14" fill="#fff">${key(d)}</text></svg>`);
                return [
                    { input: img, left: (i % 5) * cell, top: Math.floor(i / 5) * cell + 24 },
                    { input: label, left: (i % 5) * cell, top: Math.floor(i / 5) * cell },
                ];
            }),
        );
        await sharp({ create: { width: cell * 5, height: rows * cell, channels: 3, background: '#ffffff' } })
            .composite(tiles.flat())
            .jpeg({ quality: 70 })
            .toFile(path.join(sheets, `sheet-${pad(s + 1)}.jpg`));
    }
    console.log(`Contact sheets in ${path.relative(root, sheets)}`);
}

const slug = (s) =>
    String(s)
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

// 6. Publish: one optimised WebP and one thumbnail per unique photograph, metadata stripped
//    (sharp drops EXIF, including any GPS position, unless asked to keep it). Editorial fields
//    already in photos.json (title, alt text, category, rights, featured) are preserved.
async function publish() {
    const posts = readJson(files.posts, []);
    const teams = readJson(files.teams, []);
    const downloads = readJson(files.downloads, []);
    const extracted = readJson(files.extracted, []);
    const reviewData = readJson(files.review, { duplicateGroups: [] });
    const existing = readJson(files.photos, []);
    const bySource = new Map(existing.map((p) => [p.sourceKey, p]));
    const keyOf = (d) => `p${pad(d.n)}-${pad(d.index)}`;
    const groupOf = new Map();
    for (const g of reviewData.duplicateGroups) for (const k of g) groupOf.set(k, g);
    // Editorial duplicate decisions (pairs confirmed by eye) live in posts.json-adjacent review file
    const confirmed = readJson(path.join(dataDir, 'duplicates.json'), []);
    for (const g of confirmed) {
        const merged = [...new Set(g.flatMap((k) => groupOf.get(k) ?? [k]))];
        for (const k of merged) groupOf.set(k, merged);
    }

    const postByN = new Map(posts.map((p) => [p.sourceIndex, p]));
    mkdirSync(path.join(publicDir, 'full'), { recursive: true });
    mkdirSync(path.join(publicDir, 'thumb'), { recursive: true });
    const counters = {};
    const out = [];
    const done = new Set();
    // Walk posts in publication order so a duplicated photo is credited to its earliest publisher
    const ordered = [...downloads].sort((a, b) => {
        const pa = extracted.find((e) => e.n === a.n)?.publishedAt ?? '';
        const pb = extracted.find((e) => e.n === b.n)?.publishedAt ?? '';
        return pa.localeCompare(pb) || a.n - b.n || a.index - b.index;
    });
    for (const d of ordered) {
        const k = keyOf(d);
        if (done.has(k)) continue;
        const group = groupOf.get(k) ?? [k];
        group.forEach((g) => done.add(g));
        const post = postByN.get(d.n);
        if (!post) continue; // source not part of the editorial dataset (held for review)
        const prior = bySource.get(k) ?? group.map((g) => bySource.get(g)).find(Boolean);
        if (prior?.rightsStatus === 'denied' || prior?.removed) {
            out.push(prior);
            continue;
        }
        const postIds = [...new Set(group.map((g) => postByN.get(Number(g.slice(1, 3)))?.id).filter(Boolean))];
        const sourceUrls = [...new Set(group.map((g) => postByN.get(Number(g.slice(1, 3)))?.canonicalUrl).filter(Boolean))];
        const sources = group.map((g) => downloads.find((x) => keyOf(x) === g)).filter(Boolean);
        // Hidden items (newspaper clippings, advertising, location overlays) never get public files
        if (prior?.hidden) {
            out.push({ ...prior, id: prior.id ?? `excluded-${k}`, sourceKey: k, duplicateSourceKeys: group.filter((g) => g !== k), postIds, sourceUrls, localImagePath: null, thumbnailPath: null, sha256: [...new Set(sources.map((s) => s.sha256))] });
            continue;
        }
        // A photo shared by several publishers takes its team from whichever post names one
        const groupPosts = group.map((g) => postByN.get(Number(g.slice(1, 3)))).filter(Boolean);
        const teamId = post.teamId ?? groupPosts.find((p) => p.teamId)?.teamId ?? null;
        const institutionId = post.institutionId ?? groupPosts.find((p) => p.institutionId)?.institutionId ?? null;
        const team = teams.find((t) => t.id === teamId);
        const subject = team?.slug ?? slug(post.authorName ?? 'kushinagar');
        const programCategory = team?.categories?.length === 1 ? team.categories[0] : post.category;
        const event = programCategory === 'cansat' ? 'can-7usat' : programCategory === 'model-rocketry' ? 'model-rocketry' : 'finale';
        const base = `${subject}-${event}-${year}`;
        let id = prior?.id;
        if (!id) {
            do counters[base] = (counters[base] ?? 0) + 1;
            while (existing.some((p) => p.id === `${base}-${pad(counters[base])}`) || out.some((p) => p.id === `${base}-${pad(counters[base])}`));
            id = `${base}-${pad(counters[base])}`;
        }
        // A photo already published elsewhere on the site (e.g. a winner photo supplied in higher
        // resolution) is reused as is; only a thumbnail is generated for the gallery grid.
        const existingAsset = prior?.existingAsset ?? null;
        const src = existingAsset ? path.join(root, 'public', existingAsset) : path.join(research, d.file);
        const meta = await sharp(src).metadata();
        const portrait = (meta.orientation ?? 1) >= 5;
        const width = portrait ? meta.height : meta.width;
        let full = { width, height: portrait ? meta.width : meta.height };
        if (!existingAsset) {
            full = await sharp(src).rotate().resize({ width: FULL_MAX, height: FULL_MAX, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(publicDir, 'full', `${id}.webp`));
        }
        const thumb = await sharp(src).rotate().resize({ width: THUMB_WIDTH, withoutEnlargement: true }).webp({ quality: 74 }).toFile(path.join(publicDir, 'thumb', `${id}.webp`));
        const { dominant } = await sharp(src).stats();
        out.push({
            id,
            sourceKey: k,
            duplicateSourceKeys: group.filter((g) => g !== k),
            postIds,
            kind: prior?.kind ?? 'photo',
            inMainGallery: prior?.inMainGallery ?? true,
            existingAsset,
            localImagePath: existingAsset ?? `${publicRel}/full/${id}.webp`,
            thumbnailPath: `${publicRel}/thumb/${id}.webp`,
            width: full.width,
            height: full.height,
            thumbWidth: thumb.width,
            thumbHeight: thumb.height,
            placeholder: `#${[dominant.r, dominant.g, dominant.b].map((c) => c.toString(16).padStart(2, '0')).join('')}`,
            title: prior?.title ?? null,
            altText: prior?.altText ?? '',
            caption: prior?.caption ?? null,
            credit: prior?.credit ?? post.authorName,
            rightsHolder: prior?.rightsHolder ?? post.authorName,
            sourceUrls,
            category: prior?.category ?? 'teams',
            alsoSharedBy: [...new Set(groupPosts.map((p) => p.authorName).filter((n) => n && n !== (prior?.credit ?? post.authorName)))],
            teamId,
            institutionId,
            rightsStatus: prior?.rightsStatus ?? 'pending',
            rightsNote: prior?.rightsNote ?? null,
            featured: prior?.featured ?? false,
            hidden: false,
            hiddenReason: null,
            sha256: [...new Set(sources.map((s) => s.sha256))],
            dhash: d.dhash,
        });
    }
    // Photos that come from the site itself rather than a downloaded post (sourceKey "site:…")
    for (const p of existing.filter((x) => x.sourceKey?.startsWith('site:') && !x.removed)) {
        const src = path.join(root, 'public', p.existingAsset);
        const meta = await sharp(src).metadata();
        const thumb = await sharp(src).rotate().resize({ width: THUMB_WIDTH, withoutEnlargement: true }).webp({ quality: 74 }).toFile(path.join(publicDir, 'thumb', `${p.id}.webp`));
        const { dominant } = await sharp(src).stats();
        out.push({ ...p, localImagePath: p.existingAsset, thumbnailPath: `${publicRel}/thumb/${p.id}.webp`, width: meta.width, height: meta.height, thumbWidth: thumb.width, thumbHeight: thumb.height, placeholder: `#${[dominant.r, dominant.g, dominant.b].map((c) => c.toString(16).padStart(2, '0')).join('')}` });
    }
    // Remove processed files that no longer belong to any photo
    const keep = new Set(out.flatMap((p) => [path.basename(p.localImagePath ?? ''), path.basename(p.thumbnailPath ?? '')]));
    for (const dir of ['full', 'thumb']) for (const f of readdirSync(path.join(publicDir, dir))) if (!keep.has(f)) rmSync(path.join(publicDir, dir, f));
    writeJson(files.photos, out);
    console.log(`Published ${out.length} unique photographs to ${path.relative(root, publicDir)}`);
}

// 7. Public source manifest: every submitted URL, including restricted, held and duplicate ones
function sources() {
    const resolved = readJson(files.resolved, []);
    const fetched = readJson(files.fetched, []);
    const extracted = readJson(files.extracted, []);
    const posts = readJson(files.posts, []);
    const held = readJson(path.join(dataDir, 'held.json'), []);
    const out = resolved.map((r) => {
        const e = extracted.find((x) => x.n === r.n) ?? {};
        const post = posts.find((p) => p.sourceIndex === r.n);
        const hold = held.find((h) => h.sourceIndex === r.n);
        return {
            sourceIndex: r.n,
            originalShortUrl: r.shortUrl,
            resolved: Boolean(r.canonicalUrl),
            canonicalUrl: r.canonicalUrl,
            linkedinPostId: r.linkedinPostId,
            accessStatus: fetched.find((f) => f.n === r.n)?.accessStatus ?? 'unavailable',
            isRepost: Boolean(e.isRepost),
            repostedBy: e.isRepost ? e.pageAuthor : null,
            photosListed: e.images?.length ?? 0,
            hasVideo: Boolean(e.hasVideo),
            postId: post?.id ?? null,
            status: post ? post.publicationStatus : hold ? hold.reason : 'manual-review',
        };
    });
    writeJson(files.sources, out);
    console.log(`Wrote ${out.length} sources`);
}

// 8. Validate the dataset the page renders
export function validateDataset({ posts, photos, teams, institutions, sourcesList }) {
    const errors = [];
    const ids = new Set();
    for (const p of [...posts, ...photos]) {
        if (ids.has(p.id)) errors.push(`duplicate id ${p.id}`);
        ids.add(p.id);
    }
    const teamIds = new Set(teams.map((t) => t.id));
    const instIds = new Set(institutions.map((i) => i.id));
    for (const p of posts) {
        if (p.teamId && !teamIds.has(p.teamId)) errors.push(`${p.id}: unknown team ${p.teamId}`);
        if (p.institutionId && !instIds.has(p.institutionId)) errors.push(`${p.id}: unknown institution ${p.institutionId}`);
        if (p.publicationStatus === 'published') {
            if (!p.canonicalUrl?.startsWith('https://www.linkedin.com/')) errors.push(`${p.id}: published without a LinkedIn source link`);
            if (!p.authorName) errors.push(`${p.id}: published without an author`);
            if (!p.editorialSummary) errors.push(`${p.id}: published without a summary`);
        }
    }
    const seen = new Map();
    for (const ph of photos) {
        if (ph.removed || ph.hidden) continue;
        if (!ph.altText?.trim()) errors.push(`${ph.id}: missing alt text`);
        if (!ph.credit) errors.push(`${ph.id}: missing credit`);
        if (!ph.sourceUrls?.length) errors.push(`${ph.id}: missing source URL`);
        if (!ph.width || !ph.height) errors.push(`${ph.id}: missing dimensions`);
        for (const pid of ph.postIds) if (!posts.some((p) => p.id === pid)) errors.push(`${ph.id}: unknown post ${pid}`);
        for (const h of new Set(ph.sha256 ?? [])) {
            if (seen.has(h)) errors.push(`${ph.id}: same file as ${seen.get(h)}`);
            seen.set(h, ph.id);
        }
        for (const p of [ph.localImagePath, ph.thumbnailPath]) if (p && !existsSync(path.join(root, 'public', p))) errors.push(`${ph.id}: missing file ${p}`);
    }
    if (sourcesList) {
        for (const s of sourcesList) if (!s.status) errors.push(`source ${s.sourceIndex} has no status`);
    }
    return errors;
}

function validate() {
    const errors = validateDataset({
        posts: readJson(files.posts, []),
        photos: readJson(files.photos, []),
        teams: readJson(files.teams, []),
        institutions: readJson(files.institutions, []),
        sourcesList: readJson(files.sources, []),
    });
    if (errors.length) {
        console.error(errors.join('\n'));
        process.exit(1);
    }
    console.log('Gallery data is valid');
}

// Takedown: hide a photo (and delete its files) or a whole story at the rights holder's request
function remove() {
    const target = args[1];
    const reason = args.find((a) => a.startsWith('--reason='))?.slice(9) ?? 'removed at the rights holder’s request';
    if (!target) throw new Error('Usage: npm run gallery -- remove <photo-id|post-id> [--reason=...]');
    const posts = readJson(files.posts, []);
    const photos = readJson(files.photos, []);
    const post = posts.find((p) => p.id === target);
    const affected = post ? photos.filter((ph) => ph.postIds.length === 1 && ph.postIds[0] === target) : photos.filter((ph) => ph.id === target);
    if (!post && !affected.length) throw new Error(`No photo or story with id ${target}`);
    if (post) Object.assign(post, { publicationStatus: 'removed', removalNote: reason });
    for (const ph of affected) {
        for (const p of [ph.localImagePath, ph.thumbnailPath]) if (p) rmSync(path.join(root, 'public', p), { force: true });
        Object.assign(ph, { removed: true, rightsStatus: 'denied', localImagePath: null, thumbnailPath: null, removalNote: reason });
    }
    writeJson(files.posts, posts);
    writeJson(files.photos, photos);
    console.log(`Removed ${post ? `story ${target} and ` : ''}${affected.length} photo(s). Rebuild and deploy to take them off the site.`);
}

const commands = { resolve, fetch: fetchPages, extract, download, review, publish, sources, validate, remove };
if (import.meta.url === `file://${process.argv[1]}`) {
    if (!commands[command]) {
        console.error(`Usage: npm run gallery -- <${Object.keys(commands).join('|')}> [--year=2026]`);
        process.exit(1);
    }
    await commands[command]();
}
