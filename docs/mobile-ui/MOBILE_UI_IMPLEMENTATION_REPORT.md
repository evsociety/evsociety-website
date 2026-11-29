# Mobile UI implementation report

The mobile redesign of the IN-SPACe program page (`/programs/inspace-model-rocketry-cansat`) and the 2026 gallery (`/programs/inspace-model-rocketry-cansat/2026/gallery`), implemented on 29 November 2026 and not committed.

- **Design rationale:** `MOBILE_UI_DESIGN_PLAN.md`.
- **Starting point:** `MOBILE_UI_AUDIT.md`.
- **Evidence:** `MOBILE_UI_TEST_REPORT.md`.

## Results at a glance (375 px phone)

| | Before | After |
|---|---|---|
| Program page height | 15,328 px | 12,827 px (−16 %) |
| Program hero photograph | Below the first screen, cropped through the rocket fins | On the first screen, every rocket, fin and stand in frame |
| Gallery page height (Photo view) | 13,619 px | 9,260 px (−32 %) |
| Gallery first photograph | Second screen (hero mosaic) | First screen (hero carousel) |
| First grid photograph | 2,614 px down | 1,995 px down |
| Horizontal overflow | 5 px at 375, 20 px at 360, 60 px at 320 | None at any width from 320 to 768 px |
| Sticky bars under the header | 53 px (program); the gallery filters were not sticky | 53 px section bar (program), 65 px view switcher (gallery) |
| Header | 72 px, 40 px controls | 56 px, 44 px controls |
| Program targets under 44 px | 18 | 4 (two breadcrumb links and two carousel dots, all 24 px, the WCAG 2.2 AA minimum) |
| Smallest text on phones | 10 px | 12 px |
| Full-size photographs downloaded for the first 36 grid tiles (390 px, 3×) | 34 files, 3.0 MB | none; 39 thumbnails, 1.1 MB |
| Featured stories section | 4,004 px of stacked cards | 751 px, one swipeable row |
| Lighthouse accessibility (mobile) | Program 97, gallery 100 | Program 100, gallery 100 |

## Implemented functionality

### Shared

- **Compact header (both pages, below 1024 px)**:
  - 56 px tall with a 36 px logo;
  - search and menu buttons 44 × 44 px, and the logo link's target 44 px tall;
  - the menu drawer is sized to the shorter header.
- **Reusable pieces**:
  - `useScrollEdges` (edge fades for sideways rows);
  - `centerInScroller`;
  - `CarouselDots` (position dots for any scroll-snap row);
  - `ExpandableText` (Read more below 1024 px, plain text above).
- **Bottom-sheet animation token** in `globals.css` (`--animate-sheet-up`, CSS transform only).

### Program page

- **Hero:**
  - photograph after the title, square and anchored to the launch pad;
  - single-line breadcrumbs;
  - 28 px title below 360 px;
  - Explore Awards (primary), Explore Gallery (outlined), Official Competition (text link).
- **`SectionNav`**:
  - sticky under the compact header;
  - active-section pill with `aria-current`, kept in view automatically;
  - fading edges and 44 px links;
  - correct anchor offsets; Back and Forward between sections.
- **2026 card**: the approved ceremony photograph, Explore Gallery, and links to Model Rocketry Winners and CAN-7USAT Winners. Older years would fold into disclosures.
- **Team platform**: compact full-row links below 640 px, with the existing titles and descriptions.
- **Awards and recipients**:
  - tighter award cards;
  - a swipeable two-photograph row with dots for Team Dyaus;
  - a “Team members (8)” disclosure.
- **Engineering scope** as one list, plus tighter timeline, demonstration, contact and disclaimer spacing.
- **44 px collaborator and official links.**
- **Contrast fix** on “Shared by both teams…” (`gray-500` → `gray-600`, 4.43:1 → 5.9:1), at every width.

### Gallery page

- **Mobile title bar**: ‹ Program, 2026 Gallery, Share (Web Share API, with copy-link fallback).
- **`HeroCarousel`**:
  - the three approved photographs, swiped by hand;
  - only the first loads with the page; desktop downloads none of them.
- **Statistics, finale, explore**:
  - 2 × 2 statistic tiles;
  - finale paragraph with Read more, the official link and label legend visible;
  - shorter Explore introduction.
- **View switcher**:
  - sticky segmented control with a sliding thumb;
  - tapping the current view returns to its top.
- **Search and filters**:
  - search plus a Filters button with active count;
  - one sideways row of category chips with edge fades and 48 px hit areas.
- **`FilterSheet`**:
  - native-dialog bottom sheet with Category, Institution and Team;
  - draft-then-Show with a live count, Reset that keeps the search, and Close, Escape or outside-tap to discard;
  - focus returned to Filters (explicitly, for Safari); scroll lock; safe-area padding.
- **Photo grid**:
  - balanced two-across rows that keep every photograph's proportions, with full-width panoramas and features;
  - thumbnails only;
  - 12 px credit chips;
  - titles on full-width features.
- **Result line**: “261 photographs in the grid · 38 more in their stories” when unfiltered.
- **Viewer**:
  - pinch, double-tap and button zoom (1–4×) with bounded panning;
  - finger-following swipes; swipe down to close; tap to hide controls;
  - compact information line with an Info toggle;
  - safe-area padding; reset on rotation;
  - Back closes it and Forward reopens it;
  - closing restores scroll, focus, filters, search and view.
- **Stories**: swipeable photograph rows with “n / N” counters, tighter text, 44 px Read more.
- **Teams**: compact 88 px-photograph rows (about 218 px each at 375 px; the previous card is 457 px at 640 px).
- **Featured stories**: a swipeable row of cards on phones.

### Things deliberately not done

- **No bottom navigation bar.** It would duplicate the sticky controls and the menu, and cover photographs (brief §28).
- **No list virtualisation.** The existing Load More pages keep the DOM small, and virtualisation would complicate focus return, deep links and history.
- **No `viewport-fit=cover`.** It is site-wide and would put every page's content under the iPhone notch in landscape. iOS keeps content inside the safe area by default. Fixed overlays already pad with `env(safe-area-inset-*)`, so they are ready if the site ever adopts it.
- **No change to the global header on other pages, the generic program pages, `InPageNav`, data, routes, metadata or registration.**

## Changed files

**Modified**

| File | Change |
|---|---|
| `src/app/programs/inspace-model-rocketry-cansat/page.tsx` | Hero order and crop, mobile actions, `SectionNav`, spacing and type, recipient carousel and member disclosure, scope list, contrast fix |
| `src/app/programs/inspace-model-rocketry-cansat/2026/gallery/page.tsx` | Title bar, `HeroCarousel`, desktop mosaic made lazy, statistics tiles, `ExpandableText`, spacing, featured row |
| `src/components/gallery/GalleryExplorer.tsx` | Mobile toolbar (`display: contents` wrappers, sticky segmented control, Filters button, chip edges), shared filter function, result-line wording, viewer history and focus return, phone photo rows, story photo rows, compact team cards |
| `src/components/gallery/PhotoLightbox.tsx` | Pinch and double-tap zoom, bounded panning, finger-following and swipe-down gestures, tap-to-hide controls, Info toggle, safe areas, Read the story through the gallery's history |
| `src/components/competitions/CompetitionJourneys.tsx` | Optional `mobileLayout="compact"`: the year card and compact rows |
| `src/components/Navbar.tsx` | Compact header on the two page paths only |
| `src/config/competitions/types.ts`, `src/config/competitions/inspace.ts` | Optional `image` on a gallery year (the approved ceremony photograph) |
| `src/app/globals.css` | `sheet-up` keyframes and token |
| `package.json` | `test:mobile` script (no new dependencies) |

**New**

| File | Purpose |
|---|---|
| `src/components/ui/SectionNav.tsx` | Scroll-spy section bar |
| `src/components/ui/useScrollEdges.ts` | Edge detection and centring for sideways rows |
| `src/components/ui/CarouselDots.tsx` | Position dots for scroll-snap rows |
| `src/components/ui/ExpandableText.tsx` | Read more below 1024 px |
| `src/components/gallery/FilterSheet.tsx` | Filter bottom sheet |
| `src/components/gallery/HeroCarousel.tsx` | Deferred hero carousel |
| `src/components/gallery/ShareButton.tsx` | Web Share with copy-link fallback |
| `tests/e2e/mobile-acceptance.mjs` | 26 acceptance scenarios in Chromium and WebKit |
| `docs/mobile-ui/*` | This report, the audit, the design plan, the test report and screenshots |

## Screenshots

`docs/mobile-ui/screenshots/before/` and `docs/mobile-ui/screenshots/after/`, all at 375 px unless named otherwise. Each strip is consecutive screens, captured while scrolling.

| After | Shows |
|---|---|
| `program-375-screens-*.jpg` | The whole program page |
| `gallery-375-screens-*.jpg` | The whole gallery (Photo view) |
| `gallery-states-375-chromium.jpg`, `gallery-states-375-webkit.jpg` | Stories, Teams, the filter sheet, and the viewer compact and with Info open, in Chrome and in WebKit (Safari's engine) |
| `first-screen-320-and-768.jpg` | Both pages' first screen at the narrowest phone and at tablet width |

## Remaining issues and recommendations

1. **LCP is about 3.2 s in Lighthouse's simulated slow-4G mode, before and after.** The LCP element is now the hero photograph, an optimised 61–64 KB file at high priority. On a real connection it paints with first paint; unthrottled, LCP was 70–88 ms locally.

   **The page's remaining costs are site-wide, not specific to these pages:**
   - `/icon.png` (143 KB) is fetched at high priority on every page; it could be compressed to a few KB.
   - About 330 KB of shared JavaScript.
   - Next.js now emits the Inter `@font-face` rules as a separate 2 KB stylesheet beside the Tailwind CSS, which costs one extra request in the simulation.
2. **Two deliberate desktop text changes** (see the test report):
   - the gallery result line;
   - the program page's “Shared by both teams…” colour, a WCAG AA fix.

   Revert either with one line if exact desktop parity is preferred.
3. **Desktop could adopt some phone improvements, each a one-line change:**
   - the section bar's active state (`max-lg:` → no prefix on the active classes);
   - the “Explore Gallery” hero button (remove `lg:hidden`);
   - the 12 px credit chip on touch desktops.
4. **Playwright Test.** Adding `@playwright/test` as a dev dependency was blocked by this session's permission policy. `tests/e2e/mobile-acceptance.mjs` therefore runs on a plain `playwright-core` (`PLAYWRIGHT_CORE=… npm run test:mobile`). If you approve the dependency, the same scenarios can move into a `playwright.config.ts` project without changing them.
5. **Physical devices.** Not tested on physical devices. Engines tested: Chromium (installed Google Chrome) and WebKit 26 in emulation. Not tested: a physical iPhone, iPad or Android phone, Android Firefox, or real-network INP (see the test report).
6. **Breadcrumb links and carousel dots stay 24 px tall.** That meets WCAG 2.2 AA (2.5.8) but is below the brief's preferred 44 px. Enlarging the breadcrumbs would add a line of height to both heroes.
