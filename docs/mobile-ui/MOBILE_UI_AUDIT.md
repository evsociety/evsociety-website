# Mobile UI audit

Two pages, as built on 29 November 2026 (commit `cb658da`):

- **Program:** `/programs/inspace-model-rocketry-cansat`
- **Gallery:** `/programs/inspace-model-rocketry-cansat/2026/gallery`

## How this was measured

- **Build.** A production build (`next build` + `next start`) ran locally.
- **Screens.** Playwright drove the system Chrome at 320, 360, 375, 390, 393, 414, 430, 480, 600 and 768 px, with touch and mobile emulation below 768 px. Desktop was captured at 1280, 1440 and 1920 px, plus 1024 px.
- **Measurements, at every width:**
  - page-level horizontal overflow and the elements causing it
  - interactive elements smaller than 44 × 44 px (inline text links excluded)
  - the smallest rendered text
  - heading sizes
  - hero height
  - where the first gallery photograph starts
  - sticky elements
  - section heights
- **Screenshots** were taken one screen at a time while scrolling, so lazy-loaded photographs appear as a visitor would see them.
- **Lighthouse 13.4** ran in its default mobile mode (simulated slow 4G, 4× CPU slowdown), three runs per page. The first run of each was a cold start and is discarded.
- **Desktop baselines.** Full-page lossless PNGs were taken at 1024, 1280, 1440 and 1920 px of the program page and of the gallery's Photo, Stories, Teams and viewer states. Two captures of the unchanged build differed by at most 0.04 % of pixels (image decoding noise). That is the threshold for the desktop regression check.

Screenshots: `docs/mobile-ui/screenshots/before/`.

## Architecture

| Area | Where | Notes |
|---|---|---|
| Program page | `src/app/programs/inspace-model-rocketry-cansat/page.tsx` | Server component, statically rendered. All content comes from `src/data/programs/space-innovation/program.config.ts`. |
| Gallery page | `src/app/programs/inspace-model-rocketry-cansat/2026/gallery/page.tsx` | Server component. It renders the hero, statistics, finale text, featured stories and attribution, and passes a slimmed model to the client explorer. |
| Gallery explorer | `src/components/gallery/GalleryExplorer.tsx` | Client component. It handles the three views, search, filters, URL state, the justified photo grid, story cards and team cards. |
| Full-screen viewer | `src/components/gallery/PhotoLightbox.tsx` | Native modal `<dialog>`, with arrow keys, swipe, a 2.5× zoom and drag panning. |
| Gallery images | `src/components/gallery/GalleryImage.tsx` | Plain `<img>` with a srcset of the pre-built WebP thumbnail (480 px) and full image (≤ 1600 px). |
| Gallery data | `src/data/gallery/2026/*.json` → `src/lib/gallery/data.ts` | Server-only. It filters, orders and counts. |
| Header | `src/components/Navbar.tsx` (client), inside `ClientLayout` | A 36 px identity bar that scrolls away, then a 72 px sticky main bar. Desktop links appear at `xl` (1280 px); below that there is a menu drawer. |
| Section navigation | `src/components/ui/InPageNav.tsx` | Server component, sticky at `top: 72px`, scrolls sideways. Also used by three other pages. |
| Team platform cards | `src/components/competitions/CompetitionJourneys.tsx` | Shared with the generic `[programSlug]` program page. |
| Breakpoints | Tailwind v4 defaults | `sm` 640, `md` 768, `lg` 1024, `xl` 1280. Both pages switch to their desktop layouts at `lg`. |
| Tokens | `src/app/globals.css` `@theme` | Inter; navy `#0b1930`; primary `#0369a1`; `primary-300` for accents on navy; gold for verified results; gray scale tuned to navy. |
| Animation | CSS transitions and the `fade-in` / `slide-up` keyframes | No animation library. `motion-reduce:` is used throughout, and smooth anchor scrolling is turned off under reduced motion. |
| Rendering | Static prerender | Both pages are `○` static. Gallery page JavaScript is 11.4 kB; first load is 120 kB. |

## Baseline measurements

### Program page

| Width | Horizontal overflow | Page height | H1 | Hero height | Targets under 44 px | Smallest text |
|---|---|---|---|---|---|---|
| 320 | none | 16,436 px | 30 px | 1,182 px | 17 | 12 px |
| 360 | none | 15,466 px | 30 px | 1,133 px | 17 | 12 px |
| 375 | none | 15,328 px | 30 px | 1,145 px | 18 | 12 px |
| 390 | none | 15,019 px | 30 px | 1,127 px | 18 | 12 px |
| 393 | none | 14,980 px | 30 px | 1,129 px | 18 | 12 px |
| 414 | none | 14,825 px | 30 px | 1,111 px | 18 | 12 px |
| 430 | none | 14,662 px | 30 px | 1,123 px | 18 | 12 px |
| 480 | none | 14,466 px | 30 px | 1,077 px | 18 | 12 px |
| 600 | none | 13,918 px | 30 px | 1,134 px | 18 | 12 px |
| 768 | none | 11,105 px | 36 px | 1,176 px | 19 | 12 px |
| 1280–1920 | none | 8,606 px | 44 px | 806 px | 26 | 12 px |

Section heights at 375 px:

| Section | Height |
|---|---|
| Hero | 1,145 px |
| About | 1,360 px |
| Teams & winners | 1,959 px |
| Awards | 3,706 px |
| Engineering development | 1,567 px |
| Timeline | 781 px |
| Final demonstration | 576 px |
| Collaboration & contact | 1,454 px |
| Disclaimer | 929 px |

### Gallery page

| Width | Horizontal overflow | Page height | H1 | First grid photograph at | Targets under 44 px | Smallest text |
|---|---|---|---|---|---|---|
| 320 | **60 px** | 14,281 px | 36 px | 2,790 px | 15 | 10 px |
| 360 | **20 px** | 13,686 px | 36 px | 2,690 px | 15 | 10 px |
| 375 | **5 px** | 13,619 px | 36 px | 2,614 px | 15 | 10 px |
| 390 | none | 13,411 px | 36 px | 2,582 px | 15 | 10 px |
| 414 | none | 13,120 px | 36 px | 2,490 px | 15 | 10 px |
| 430 | none | 12,955 px | 36 px | 2,464 px | 15 | 10 px |
| 480 | none | 12,935 px | 36 px | 2,448 px | 15 | 10 px |
| 600 | none | 11,738 px | 36 px | 2,430 px | 15 | 10 px |
| 768 | none | 10,029 px | 48 px | 2,225 px | 16 | 10 px |
| 1280–1920 | none | 7,785 px | 56 px | 1,766 px | 23 | 10 px |

### Lighthouse (mobile, warm runs 2 and 3)

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Transfer |
|---|---|---|---|---|---|---|---|---|
| Program | 94 | 97 | 100 | 100 | 3.1 s | 0 | 50–60 ms | 726 KiB |
| Gallery | 93 | 100 | 100 | 100 | 3.2 s | 0 | 60–70 ms | 1,276 KiB |

- **LCP element.** On both pages it is a hero paragraph, not a photograph, because on a phone no photograph is above the fold.
- **Accessibility.** The program page loses 3 points to one contrast failure: the `text-gray-500` line “Shared by both teams, applied as relevant to each team's project” on the off-white Engineering development background (4.43:1, 4.5:1 required).

### Photograph downloads on a phone (390 px, 3× density)

| Moment | Full-size files | Thumbnails | Other images |
|---|---|---|---|
| Page load | 0 | 0 | 667 KB (hero mosaic and logo) |
| After scrolling the first 36 grid photographs | **34 (3.0 MB)** | 3 (89 KB) | 667 KB |

The grid tiles declare `sizes="60vw"` below 640 px. At 3× density that asks for about 675 device pixels, so the browser picks the 1600 px file instead of the 480 px thumbnail for every tile. This breaks the "no full-resolution photographs in the grid" principle on exactly the devices with the slowest connections.

## Findings

Priority: **P1** breaks layout or wastes significant data, **P2** clearly hurts the mobile experience, **P3** polish.

### Both pages

| # | Priority | Finding |
|---|---|---|
| B1 | P2 | **Sticky chrome is tall.** The 72 px sticky header plus the 53 px section bar take 125 px (15 % of an 844 px screen, 19 % of a 667 px iPhone SE screen). The logo and name are sized for desktop. |
| B2 | P2 | **Header controls are 40 × 40 px**, below the 44 px target. |
| B3 | P3 | The 36 px identity bar repeats “EV Society” directly above the logo and truncates the descriptor. It scrolls away, so it costs space only on the first screen. Kept, because it carries the organisation descriptor. |
| B4 | P2 | **Breadcrumbs** wrap to two lines (program) or three lines (gallery) before any content. |
| B5 | P3 | **No safe-area handling** on fixed overlays (viewer). The site does not use `viewport-fit=cover`, so iOS keeps content inside the safe area today; the viewer's bottom bar already pads for the home indicator. |

### Program page

| # | Priority | Finding |
|---|---|---|
| P1 | P2 | **The hero photograph is below the fold** at every phone width. The first screen is all text: breadcrumbs, eyebrow, a four-line title, initiative title, description and buttons. |
| P2 | P2 | **The hero photograph is cropped to 4:3** at 50 % 72 %. That cuts the fins and launch stands of the nearest rocket and the tops of the others. The original is portrait (1600 × 2500). |
| P3 | P2 | **Two full-width hero buttons** and no route to the gallery in the hero. The gallery appears only as the last card of the team platform, about 3,000 px down. |
| P4 | P2 | **The section bar has no active state** and no overflow cue. Only “About”, “Teams & winners”, “Awards” and a clipped “Engine…” are visible; nothing shows where you are or that it scrolls. Items are 36 px tall. |
| P5 | P2 | **The team platform is 1,959 px.** Four tall cards each repeat a large icon, title, description and link line. The 2026 gallery card is last and looks like the others. |
| P6 | P2 | **Awards & recipients is 3,706 px**, a quarter of the page. The Team Dyaus showcase stacks a group photograph and a 4:5 portrait (about 700 px), then eight member names as 56 px pills (about 450 px). |
| P7 | P3 | **Engineering scope**: four cards with icons on top (about 200 px each) where a list would read faster. |
| P8 | P2 | **Section spacing** is 80 px top and bottom (`py-20`) on phones. Section headings are 30 px and body text 18 px; the brief asks for about 22–28 px and 15–16 px. |
| P9 | P3 | **Collaborator links are 32 px tall.** Phone and email are already 44 px. |
| P10 | P3 | **Contrast**: the `text-gray-500` line under “Proposed technical scope” sits on `bg-off-white` at 4.43:1. It fails at every width, desktop included. |

### Gallery page

| # | Priority | Finding |
|---|---|---|
| G1 | **P1** | **Horizontal page overflow at 320, 360 and 375 px.** The view switcher (“Photo Gallery”, “Stories”, “Teams”, each with an icon, `whitespace-nowrap`) is 380 px wide. On the most common iPhone width the whole page moves sideways by 5 px. |
| G2 | **P1** | **Phones download full-size photographs for grid tiles** (see the table above): 3 MB for the first 36 tiles at 390 px. |
| G3 | P2 | **The photography starts 2,450–2,790 px down**, about three screens on a phone: hero text, a 2×2 statistics block, the finale paragraph, the label legend and the section introduction all come first. The hero mosaic starts below the first screen. |
| G4 | P2 | **The filter block is 237 px tall** (switcher, search, two selects, chip row). It is not sticky on phones, so the view switcher and filters are out of reach once you scroll into the grid. |
| G5 | P2 | **Category chips scroll sideways with no cue.** The row is cut at the screen edge mid-word (“Teams &”). |
| G6 | P2 | **Justified rows at narrow width.** At 343 px the container fits two or three photographs, so a landscape photograph that does not fit ends up alone on a line at up to 1.8× its row height, leaving white gaps (visible on screens 4 and 7). The rhythm is uneven. |
| G7 | P2 | **The tile credit chip is 10 px text**, the smallest text on the page and below the brief's minimum. |
| G8 | P2 | **The viewer on a phone.** The info panel takes about a third of the screen with no way to hide it. There is no pinch-to-zoom, only a fixed 2.5× zoom, and swipes do not follow the finger. The device Back button leaves the page instead of closing the viewer. After moving through photographs and closing, focus goes back to the first photograph, not the one being viewed. |
| G9 | P2 | **Team cards are about 400 px each** (16:9 mosaic plus padded body). The Teams view runs to about 11,000 px for 29 cards. |
| G10 | P3 | **Story cards** use a five-thumbnail strip under the main photograph. The thumbnails are 64 px squares, below the touch target, and the cards are long. |
| G11 | P3 | **No share action.** The Back to Program link sits only in the hero and the footer section. |
| G12 | Info | **261 versus 299**, see below. |

### Why the grid shows 261 photographs while the statistics say 299

Investigated in `src/lib/gallery/data.ts` and the dataset.

- **Published items.** The dataset publishes 356 items: 299 have `kind: "photo"`, and 57 are collages (13), certificates (26), graphics (5), illustrations (5) and screenshots (8).
- **The statistic.** “Photographs: 299” counts every published photograph (`kind === 'photo'`), as the gallery reports document.
- **The grid.** The Photo Gallery grid shows only items with `main === true`, that is `kind === 'photo' && inMainGallery !== false`.
- **The difference.** 38 photographs were marked `inMainGallery: false` during curation. They are mostly ceremony and guest moments from the organisers' posts, such as guests welcomed on stage or seated at the dais, which would otherwise crowd the grid with near-repeats. They still appear inside their stories, in the viewer and in the Teams view.

So 299 − 38 = 261.

- **Cause.** The difference is deliberate: it comes from different dataset definitions plus an editorial decision. It is not deduplication (duplicates are merged before either number), publication status, hidden items or a default filter.
- **Fix (labelling only).** The dataset stays as it is; only the grid's result line changes. With no filters, it will say “261 photographs in the grid · 38 more in their stories”, so both numbers are explained where they meet.

## Implementation priorities

1. **Fix the gallery's horizontal overflow (G1)** and the full-size downloads (G2), the two P1 defects.
2. **Bring photography into the first screen on both pages** (P1, P2, G3): the program hero photograph after the title, with less cropping; a swipeable photographic hero on the gallery; a 2×2 statistics block, a shorter finale text and introduction.
3. **Gallery toolbar (G4, G5):**
   - a sticky, compact segmented control for the three views;
   - search, then a Filters button that opens a bottom sheet with institution, team and category;
   - a single category row with an overflow cue.
4. **A photography-first mobile grid (G6, G7):** balanced two-across rows that keep each photograph's proportions, with occasional full-width features, and readable credits.
5. **Viewer (G8):**
   - pinch and double-tap zoom with panning;
   - swipes that follow the finger;
   - photograph information you can toggle;
   - Back to close;
   - focus returned to the current photograph;
   - safe-area padding.
6. **Program navigation (B1, B2, P4):**
   - a compact header on both pages below 1024 px, with 44 px controls;
   - a section bar with an active state, auto-scrolling and edge cues.
7. **Shorten the program page (P5–P9):**
   - a distinctive 2026 container (gallery and the two category winners pages);
   - team-platform rows;
   - compact award cards;
   - a recipient photograph carousel and a member disclosure;
   - a scope list;
   - tighter spacing and mobile type sizes.
8. **Gallery cards (G9–G11):** compact team cards, swipeable story photographs, a mobile title bar with Back and Share.
9. **Contrast fix (P10)**, scoped so the desktop rendering stays identical.

**Rule for every change:** at 1024 px and above the pages must be pixel-identical to the baselines (within the 0.04 % noise). Shared components (`Navbar`, `InPageNav`, `CompetitionJourneys`) change only on these two pages, behind explicit props or route checks.
