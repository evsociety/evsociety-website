# Gallery implementation report

**Route:** `/programs/inspace-model-rocketry-cansat/2026/gallery`
**Title:** IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 Gallery | EV Society™
**Built:** 29 November 2026

## What was built

### Entry point
The parent program page (`/programs/inspace-model-rocketry-cansat`) has no section headed “2026”. Its team platform section (“Teams & winners”) holds the competition's winners journey, so a **2026 · Moments of Innovation** card with a **Gallery** button sits there, directly below the Register, Participants, Winners and Innovation Awards cards. It reuses their card and `btn-primary` styling. The card comes from a new optional `galleries` field on the competition config (`src/config/competitions/inspace.ts`), so other competitions are unaffected. Winners pages, team profiles, registration, existing copy, disclaimers and URLs are unchanged.

### The page
1. **Hero.** It has the eyebrow, the heading “Moments of Innovation”, the official competition name as subtitle, the description and “Engineering. Exploration. Excellence.”. There is an **Explore the gallery** button, a **Back to Program** button and breadcrumbs. A three-photo editorial mosaic uses only the approved photographs, with grid proportions matched to the photos so none is noticeably cropped.
2. **Overview.** Photographs (299), Student & Team Stories (60), Institutions (26) and Teams (28). All four are calculated from the published dataset, and any that would be zero is hidden.
3. **The 2026 finale.** A short verified description of the event, including the “Narayani Rocketry Cup” name, a link to the official IN-SPACe page, and a legend for the two achievement labels: **Official result** and **Reported by the publisher**.
4. **Explorer**, with three modes in an accessible tab list:
   - **Photo Gallery** (default): a justified editorial layout that keeps every photograph's natural proportions, with no cropping in the grid. A feature line of two large photographs follows every 12 regular ones. The order is round-robin across stories, so every team appears early, not only winners. Load More adds 36 at a time.
   - **Stories**: 60 story cards. Each shows the publisher, publisher type (only when verified), date, team and institution, headline, the main photo uncropped over a blurred fill, up to five thumbnails with a “+N” count, a paraphrased summary with Read more, achievement labels, engineering topics, and **View Original LinkedIn Post** (new tab, `rel="noopener noreferrer"`). Reposts are noted.
   - **Teams**: 28 team cards (verified teams first) plus one card for organisers, officials and guests. Each shows a photo mosaic, achievements, counts, Photographs and Stories buttons that filter the gallery, and a Team profile link for the two winners who have one.
   - **Filters**: category chips generated from the content (Model Rocketry, CanSat, Teams & Students, Engineering & Development, Launch & Recovery, Awards & Achievements, Faculty & Mentorship). Search covers author, team, institution, engineering topic and achievement. There are institution and team filters, a live result count and Clear filters. The state lives in the URL (`?view=`, `category`, `team`, `institution`, `q`, `photo`), so any view can be shared.
5. **Full-screen viewer.** Built on a native modal `<dialog>`, which provides the focus trap, Escape to close and focus return. It has previous and next buttons and arrow keys, wraps around, supports swipe on touch screens, and zooms 2.5× by button, double-click, double-tap or `+`/`-`, then pans by dragging. It shows the position (“12 / 261”, announced to screen readers) and nine nearby thumbnails on desktop. The photo keeps its original aspect ratio; the cached thumbnail shows at once and the full image fades in. It shows category or kind, title, description, team and institution, “Source: LinkedIn · Published by …” with any “also shared by”, **View Original LinkedIn Post** and Read the story. Neighbouring photos are preloaded, and each photo has a deep link (`?photo=<id>`).
6. **Engineering in focus.** Seven featured engineering stories from winning and non-winning teams: flight and ground software, mission recovery (twice), structures, CanSat engineering, avionics, payload and power. Each links to its story.
7. **About this gallery.** The brief's attribution and independence text, plus a corrections, credits and removals box with a pre-addressed email and a link to the contact page.

### SEO and accessibility
- **Metadata.** The official name “IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026” appears in the title, description, keywords, Open Graph and Twitter tags, the hero subtitle and the finale text. The canonical URL is set, and `en_IN` locale.
- **Social preview** uses an approved photograph only.
- **Structured data.** `ImageGallery` JSON-LD whose `about` is an `Event` (official name, alternate names, dates, location, IN-SPACe as organiser, official URL), plus `BreadcrumbList` from the shared breadcrumbs.
- **Discovery.** The page is in `sitemap.xml` and `/llms.txt`.
- **Structure.** Semantic headings with one H1. Descriptive alt text on all 356 items, written by looking at each photograph and never identifying people by appearance.
- **Labels and focus.** Screen-reader labels on every control and visible focus styles. Touch targets are at least 44 px for main controls and 36 px for chips. All transitions respect reduced motion.
- **Touch screens.** On devices without hover, a credit chip stays visible on every tile.

### Performance
- **Images.** Images are pre-optimised at ingestion into WebP thumbnail and full-size files, served as static files with explicit `srcset`, `sizes`, width and height. A dominant-colour placeholder holds each box until the image arrives. This deliberately skips on-demand Next.js image optimisation: hundreds of photographs would otherwise cost per-request processing and Vercel image-optimisation quota.
- **Loading.** Images load lazily below the fold, and only the first 36 grid photos render at first.
- **Page weight.** Static prerender, 11.4 kB of page JavaScript and 120 kB first load. The HTML is 609 kB uncompressed and 80 kB gzipped; it includes the slimmed gallery model.
- **No LinkedIn requests** at build or render time.

## Architecture

| Layer | Files |
|---|---|
| Editorial data (committed) | `src/data/gallery/2026/posts.json` (63 posts: 60 published, 3 duplicate), `photos.json` (371 records), `teams.json` (28), `institutions.json` (26), `sources.json` (all 65 submitted links and their status), `held.json` (2), `duplicates.json` (visual-review merges) |
| Private research (gitignored) | `.data/gallery-research/2026/`: `urls.txt`, resolved, fetched and extracted JSON, raw HTML, original downloads, review hashes, contact sheets |
| Public assets | `public/images/programs/inspace-model-rocketry-cansat/2026/gallery/{full,thumb}/*.webp` (353 + 356 files), plus 3 reused files in `public/programs/space-innovation/` |
| Ingestion workflow | `scripts/gallery-ingest.mjs` (`npm run gallery -- <command>`) |
| Server model | `src/lib/gallery/data.ts` is server-only. It filters to published content, resolves duplicates, orders the photos, computes statistics and categories, and slims everything to view models. Types and labels are in `src/lib/gallery/types.ts`. |
| UI | `src/components/gallery/GalleryExplorer.tsx` (client), `PhotoLightbox.tsx` (client), `GalleryImage.tsx`, and the page at `src/app/programs/inspace-model-rocketry-cansat/2026/gallery/page.tsx` |

Schemas follow the brief's `GalleryPost` and `GalleryPhoto`, with these additions:
- **Posts:** `repostedBy`, `mediaType`, `featuredTopic`, `teamNote`, a `duplicate` publication status and `duplicateOf`.
- **Photos:** `kind`, `inMainGallery`, `existingAsset`, `placeholder`, `alsoSharedBy`, `rightsNote`, `hidden`/`hiddenReason`, `sha256`, `dhash`.
- **Achievements** carry a verification flag.

## Modified files

**Existing files (small changes)**
- `src/components/competitions/CompetitionJourneys.tsx`: renders a Gallery card for each configured gallery
- `src/config/competitions/types.ts`: optional `galleries` field
- `src/config/competitions/inspace.ts`: the 2026 gallery entry
- `src/app/sitemap.ts`: gallery URL
- `src/app/llms.txt/route.ts`: gallery line
- `package.json`: `gallery` script

**New:** the page, three components, the data layer, `scripts/gallery-ingest.mjs`, the dataset, the processed images, `tests/gallery/galleryData.test.ts` and these reports.

## Tests and checks

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npx eslint` on all changed and new files | Pass |
| `npm test` | 93 of 93 passed: 84 existing plus 9 new gallery tests covering model rules, the ingestion helpers, all 65 sources accounted for, files present, no stray files, hidden items without files, no repeated files, real statistics, approved hero photos and held content excluded |
| `npm run gallery -- validate` | Pass |
| `npm run build` | Pass; the gallery is prerendered static |
| Production server (`next start`) | Direct navigation and refresh with query parameters return 200. The title, description, canonical, Open Graph, Twitter and JSON-LD are present. Sampled image URLs return 200. |
| Regression | The program page, winners, both category winners pages, participants, both winner team profiles and registration all return 200. The program page shows the Gallery CTA. |
| Browser (built-in pane, 375–1440 px) | Hero, statistics and grid render, with no horizontal overflow at 375 px. Filters, search, Load More, Teams → Photographs and Stories, and `#story-` deep links work, as do viewer open, arrow keys, wrap-around, zoom, close, Escape, focus return and URL state. |

Bugs found and fixed during testing:
- In React's development double-mount, the viewer closed itself.
- The viewer's title was illegible because of the global heading colour.
- On desktop, a feature pair could overflow and turn into one full-width photo.
- On phones, the sticky filter bar covered too much of the screen; it is now sticky on large screens only.

## Limitations and remaining tasks

1. **Photo permissions.** 353 photographs are published with permission pending; see the image rights report. Permission requests to the 58 publishers are outstanding.
2. **Source 41** is inaccessible and needs manual supply. **Source 33** (a different event) needs an editorial decision.
3. **Resolution.** LinkedIn's public pages offer photos at roughly 800 px on the short side. They are good in the grid but soft full-screen on large displays. Request originals with permissions.
4. **Public repository.** The repository is public, so the publisher names, credits and research tables in `docs/gallery/` are public once pushed, as are the photographs in `public/`.
5. **Embeds.** LinkedIn embeds were not used. The site links to the original posts instead, so it loads no third-party scripts and needs no consent banner.
6. **Testing gaps.** Screen-reader testing was done through the markup and accessible names, not with VoiceOver or NVDA. Swipe and double-tap were implemented but not tested on a physical phone.
7. **Unofficial counts.** Individual team counts quoted in posts are not official and are not shown as fact.
