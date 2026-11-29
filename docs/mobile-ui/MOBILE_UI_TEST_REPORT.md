# Mobile UI test report

Verification of the mobile redesign of the program page and the 2026 gallery, on the final production build (29 November 2026).

## Environment

| Item | Detail |
|---|---|
| Build | `next build` + `next start` (port 3124), production mode |
| Browsers | Google Chrome (system install, through Playwright's Chromium driver) and Playwright WebKit 26 (Safari's engine), playwright-core 1.63 |
| Phone emulation | 390 × 844 at 3× with touch and mobile mode for the acceptance tests. 320–768 px for layout measurements. |
| Landscape | 844 × 390 |
| Desktop | 1024, 1280, 1440 and 1920 px at 1× |
| Lighthouse | 13.4.1, default mobile mode: simulated slow 4G (150 ms RTT, 1.6 Mbps), 4× CPU slowdown, Moto G Power viewport. Three runs per page; the first run of each set follows a warm-up. |
| Machine | Apple Silicon Mac; local server, so real network latency is not included |

## Summary

| Check | Result |
|---|---|
| Acceptance scenarios (26, in Chromium and WebKit) | **52 of 52 passed** |
| Existing unit tests (`npm test`, scenario 27) | **93 of 93 passed** |
| Type check (`tsc --noEmit`) | Pass |
| Lint (ESLint, all changed and new files) | Pass, no warnings |
| Production build | Pass; both pages still prerendered as static |
| Horizontal overflow, 320–768 px, both pages and all gallery views | None (60 px at 320 px before) |
| Desktop regression, 1024–1920 px | Identical except two intended text changes |
| Lighthouse mobile accessibility | **100** on both pages (program 97 before) |
| Lighthouse mobile performance | Program 92, gallery 91–93 (94 and 93 before); targets ≥ 90 met |
| CLS | 0 on both pages, before and after |
| Interaction latency (INP proxy), 4× CPU | Every interaction ≤ 112 ms (target ≤ 200 ms) |
| Full-size photographs for the first 36 grid tiles on a phone | 0 (34, 3.0 MB before) |
| Console errors | None, in any test or width |

## Acceptance tests

`tests/e2e/mobile-acceptance.mjs`, run with:

```
PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core npm run test:mobile
```

Each scenario runs in Chromium and WebKit on a fresh phone context.

| # | Scenario | What is checked | Chromium | WebKit |
|---|---|---|---|---|
| 1 | Program page loads on mobile | Title, hero photograph on the first screen, proposed-status strip | Pass | Pass |
| 2 | Gallery CTA navigates | Hero Explore Gallery, and the 2026 card's Explore Gallery | Pass | Pass |
| 3 | Gallery Back to Program | Title-bar ‹ Program and the hero Back to Program | Pass | Pass |
| 4 | Section navigation | All 8 destinations present; tap lands the section just below the sticky bars; `aria-current` set; bar stuck at 56 px; browser Back returns | Pass | Pass |
| 5 | Registration routes | Register, Participating Teams, Winners, Innovation Awards and Manage all resolve; register page renders | Pass | Pass |
| 6 | Winner profile links | Both team profiles resolve; LinkedIn links intact; member disclosure opens to all 8 names | Pass | Pass |
| 7 | Photo layout | 36 tiles; at most two per row; same height within a row; pairs fill the width; every tile keeps its photograph's proportions; grid uses thumbnails | Pass | Pass |
| 8 | Mode switching | View switcher stuck under the header after scrolling; Stories (12 cards), Teams, Photo Gallery; URL `view` kept in sync | Pass | Pass |
| 9 | Search | “Dyaus” narrows the count; `q` in the URL | Pass | Pass |
| 10 | Category filtering | 8 chips on one 44 px row; CanSat pressed; `category` in the URL | Pass | Pass |
| 11 | Institution filtering | Sheet → institution → Show; URL updated; Filters shows “1” | Pass | Pass |
| 12 | Team filtering | Sheet → team → Show; URL updated | Pass | Pass |
| 13 | Sheet opens and closes | Opens; page scroll locked; Escape closes; focus back on Filters; Close discards the draft | Pass | Pass |
| 14 | Filter reset | Reset clears the category, keeps the search | Pass | Pass |
| 15 | Viewer opens and closes | `photo` in the URL; Close removes it; still on the gallery | Pass | Pass |
| 16 | Previous and next | Next, Previous, wrap to 261, arrow key | Pass | Pass |
| 17 | Information and attribution | “Source: LinkedIn · Published by …”, the LinkedIn link, the Info toggle (`aria-expanded`) revealing the details | Pass | Pass |
| 18 | Scroll restoration | Device Back closes the viewer, stays on the gallery, restores scroll within 2 px, focuses the tile; Forward reopens the same photograph | Pass | Pass |
| 19 | Story descriptions | Full summary in the page; Read more expands; original-post link; story photographs open the viewer | Pass | Pass |
| 20 | Team cards | Photographs filters the grid to that team and names it | Pass | Pass |
| 21 | No horizontal overflow | Program, Photo, Stories and Teams at all 10 phone and tablet widths | Pass | Pass |
| 22 | Landscape | No overflow at 844 × 390; the viewer's photograph fits | Pass | Pass |
| 23 | Reduced motion | Smooth scrolling off; segmented control not animated | Pass | Pass |
| 24 | Desktop unchanged (structure) | 1440 px: breadcrumbs, desktop selects and sticky bar present; phone controls hidden; header 72 px | Pass | Pass |
| 25 | No console errors | Across all of the above | Pass | Pass |
| 26 | No broken photographs or links | Every rendered image decoded; every internal link on both pages returns < 400 | Pass | Pass |
| 27 | Existing tests | `npm test`: 93 of 93 | Pass | – |

**Defects the tests found and fixed during development:**
- WebKit does not focus a button on tap; focus goes to `<main tabindex="-1">`. The viewer therefore returned focus to `<main>`, and the filter sheet returned it to nothing. Both now restore focus explicitly to the control that was tapped.
- On Back, Next.js's router handled the viewer's history step as a page navigation. The gallery now handles its own entry first where the browser runs capture listeners first (WebKit, Firefox).

## Responsive measurements (before → after)

Measured in Chrome with mobile emulation below 768 px.

“Targets < 44 px” counts interactive elements whose box is under 44 × 44 px; links inside paragraphs are exempt.

- **Program page (after):** two breadcrumb links and two carousel dots, all 24 px.
- **Gallery (after):** the three view segments and eight category chips. They draw at 40 px but have 48 px hit areas (transparent pseudo-elements, not counted by the measurement). Plus three carousel dots (24 px) and the logo.

### Program page

| Width | Overflow | Page height (px) | Targets < 44 px | Smallest text |
|---|---|---|---|---|
| 320 | none → none | 16,436 → 13,757 | 17 → 4 | 12 → 12 px |
| 360 | none → none | 15,466 → 13,004 | 17 → 4 | 12 → 12 px |
| 375 | none → none | 15,328 → 12,827 | 18 → 4 | 12 → 12 px |
| 390 | none → none | 15,019 → 12,666 | 18 → 4 | 12 → 12 px |
| 393 | none → none | 14,980 → 12,653 | 18 → 4 | 12 → 12 px |
| 414 | none → none | 14,825 → 12,415 | 18 → 4 | 12 → 12 px |
| 430 | none → none | 14,662 → 12,338 | 18 → 4 | 12 → 12 px |
| 480 | none → none | 14,466 → 11,909 | 18 → 4 | 12 → 12 px |
| 600 | none → none | 13,918 → 11,431 | 18 → 4 | 12 → 12 px |
| 768 | none → none | 11,105 → 11,631 | 19 → 3 | 12 → 12 px |
| 1280–1920 | none → none | 8,606 → 8,606 | 26 → 26 | 12 → 12 px |

At 768 px the page is 526 px longer: tablets now get the 2026 card (about 580 px) that phones get.

### Gallery page (Photo view)

| Width | Overflow | Page height (px) | Targets < 44 px | Smallest text | First grid photograph |
|---|---|---|---|---|---|
| 320 | **60 px → none** | 14,281 → 8,966 | 15 → 14 | 10 → 12 px | 2,790 → 2,085 |
| 360 | **20 px → none** | 13,686 → 9,194 | 15 → 14 | 10 → 12 px | 2,690 → 2,037 |
| 375 | **5 px → none** | 13,619 → 9,260 | 15 → 14 | 10 → 12 px | 2,614 → 1,995 |
| 390 | none → none | 13,411 → 9,336 | 15 → 14 | 10 → 12 px | 2,582 → 1,944 |
| 393 | none → none | 13,418 → 9,373 | 15 → 14 | 10 → 12 px | 2,585 → 1,946 |
| 414 | none → none | 13,120 → 9,518 | 15 → 14 | 10 → 12 px | 2,490 → 1,924 |
| 430 | none → none | 12,955 → 9,713 | 15 → 14 | 10 → 12 px | 2,464 → 1,935 |
| 480 | none → none | 12,935 → 10,212 | 15 → 14 | 10 → 12 px | 2,448 → 1,945 |
| 600 | none → none | 11,738 → 11,371 | 15 → 14 | 10 → 12 px | 2,430 → 1,941 |
| 768 | none → none | 10,029 → 9,929 | 16 → 15 | 10 → 12 px | 2,225 → 2,101 |
| 1280–1920 | none → none | 7,785 → 7,785 | 23 → 23 | 10 → 10 px | 1,766 → 1,766 |

Photographs now appear on the first screen at every phone width, in the hero carousel.

**Other views at 375 px (after):**

| View | Panel height | Cards |
|---|---|---|
| Stories | 7,790 px | 12 cards, average 628 px |
| Teams | 6,661 px | 29 cards, average 218 px |

For comparison, the previous team card measures 457 px even at 640 px wide.

## Desktop regression

Full-page lossless captures at 1024, 1280, 1440 and 1920 px, before and after, compared pixel by pixel (channel difference > 8). Pages: the program page, and the gallery's Photo, Stories, Teams and viewer states.

**Noise floor.** Two captures of the unchanged build differed by up to 0.04 % of pixels (image decoding and scaling), so differences inside photographs are noise.

| Page | Result |
|---|---|
| Every capture | **Same size as before.** No element moved anywhere on desktop. |
| Program, 1280–1920 px | One 12 px band only: **“Shared by both teams, applied as relevant to each team's project.”** is now `gray-600` instead of `gray-500` (intended, WCAG AA contrast 4.43:1 → 5.9:1). |
| Program, 1024 px | The same line, plus under 50 px of logo and icon antialiasing noise (inspected side by side). |
| Gallery Photo view, all widths | One line only: **“261 photographs in the grid · 38 more in their stories”** (intended; it was “261 photographs”), plus photo-decoding noise inside grid photographs (inspected side by side). |
| Gallery Stories and Teams | Noise only (6–302 px, inside photographs). |
| Gallery viewer | Identical at 1024, 1440 and 1920 px; 12 px of noise at 1280 px. |

**Structural check.** Acceptance scenario 24 confirms in both engines that the desktop keeps:
- its breadcrumbs;
- its inline institution and team selects;
- its sticky filter bar;
- its 72 px header;
- no phone-only controls.

**Desktop behaviour is also unchanged:**
- the switch-to-top behaviour of the view switcher is limited to below 1024 px;
- mouse zoom, drag and arrow keys in the viewer work as before.

## Performance

### Lighthouse (mobile, simulated slow 4G, runs 2 and 3)

| Page | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Program, before | 94 / 94 | 97 / 97 | 100 | 100 | 1.4 s | 3.1 s | 52–55 ms | 0 |
| Program, after | 92 / 92 | **100 / 100** | 100 | 100 | 1.5 s | 3.2 s | 56–59 ms | 0 |
| Gallery, before | 93 / 93 | 100 / 100 | 100 | 100 | 1.2 s | 3.2 s | 59–73 ms | 0 |
| Gallery, after | 91 / 93 | 100 / 100 | 100 | 100 | 1.5 s | 3.2–3.4 s | 60–68 ms | 0 |

**Observed (unthrottled) timings from the same runs:**

| Page | FCP and LCP before | FCP and LCP after |
|---|---|---|
| Program | 88 ms | 88 ms |
| Gallery | 80 ms | 70 ms |

**What changed and why:**
- **LCP element.** Before, on both pages it was a hero paragraph, because no photograph was on a phone's first screen. Now it is the hero photograph: the rocket photograph (64 KB, `next/image`) and the prize-ceremony photograph (61 KB, `next/image`, fetched at high priority).
- **First paint.** The simulated FCP rose by 0.1–0.3 s. The main cause is that Next.js now emits the Inter `@font-face` rules as a separate 2 KB render-blocking stylesheet beside the Tailwind CSS (16 → 19 KB compressed). In the simulation that costs a round trip. Over HTTP/2 on Vercel it is a parallel request on the same connection.
- **Targets.** Performance ≥ 90 and Accessibility ≥ 95 are met. **LCP ≤ 2.5 s is not met in the simulated slow-4G mode, before or after** (3.1–3.4 s); see the recommendations. CLS 0 meets ≤ 0.1.

### Photograph downloads on a phone (390 px, 3×)

| Moment | Before | After |
|---|---|---|
| Page load | 0 full, 0 thumbnails, 667 KB other images | 0 full, 2 thumbnails (72 KB), 468 KB other images (first hero slide, logo, icons) |
| After scrolling the first 36 grid photographs | **34 full (3.0 MB)** + 3 thumbnails | **0 full** + 39 thumbnails (1.1 MB) |

**Other images:**
- **Hero slides 2 and 3** (55 and 77 KB) load on the first touch of the carousel, or when the browser is idle after load.
- **Full-size files** load only in the viewer: the current photograph plus its two neighbours.
- **Desktop** downloads none of the phone-only images. The phone downloads none of the desktop mosaic.

### Interaction latency (INP lab proxy)

Event Timing durations (`PerformanceObserver`, type `event`) for real taps at 390 px with a **4× CPU slowdown**, Chrome.

| Interaction | Duration |
|---|---|
| View switcher → Stories | 112 ms |
| View switcher → Teams | 80 ms |
| View switcher → Photo Gallery | 48 ms |
| Category chip CanSat / All | 56 / 40 ms |
| Open Filters sheet | 48 ms |
| Choose a category in the sheet | 32 ms |
| Show results | 72 ms |
| Type in search (per keystroke) | 24 ms |
| Open viewer / Next / Info / Close | 56 / 32 / 32 / 32 ms |
| Load more photographs | 56 ms |
| Section bar → Awards (program) | 32 ms |
| Team members disclosure | 32 ms |
| Open site menu | 40 ms |

All are under the 200 ms INP target. Field INP needs real-user data after deployment.

### Page JavaScript (from the build)

| Page | Before | After |
|---|---|---|
| Program | 1.0 kB (115 kB first load) | 2.7 kB (117 kB) |
| Gallery | 11.4 kB (120 kB first load) | 18.4 kB (133 kB) |

No new dependencies.

## Accessibility

| Area | Result |
|---|---|
| Lighthouse (axe-core rules) | 100 on both pages. The one failure before, a contrast issue, is fixed at every width. |
| Contrast | New text uses existing token pairs (`gray-600`/`gray-900` on white and off-white, `slate-200`/`slate-300`/white on navy). Dates and reposter lines on phones moved from `gray-500` to `gray-600`. |
| Keyboard | Every new control is a native button, link, radio, select or summary. The view switcher keeps its arrow-key tab behaviour. The sheet and viewer are native modal dialogs: focus trapped, Escape closes, focus returns to the control that opened them (explicitly, for Safari). |
| Screen readers | Checked through accessible names and roles in both engines (Playwright `getByRole` queries), not with VoiceOver or TalkBack:<ul><li>section bar: `aria-current="location"`</li><li>view switcher: tab roles</li><li>sheet: `aria-labelledby`</li><li>Info, Read more and disclosures: `aria-expanded` and `aria-controls`</li><li>viewer position and title: live region</li><li>carousel dots: “Show photograph 2 of 3”</li><li>folded text: in the DOM, read in full</li><li>phone-only duplicates (team cards) use separate IDs; hidden copies are `display: none`</li></ul> |
| Touch targets | 44 px for buttons, links and selects. Chips and segments draw at 40 px with 48 px hit areas. Carousel dots and breadcrumb links are 24 px (WCAG 2.2 AA minimum, below the brief's preferred 44 px). |
| Motion | Every transition has a `motion-reduce:` override; smooth scrolling is off under reduced motion (scenario 23). |
| Zoom | Browser zoom is not disabled. The viewer intercepts pinch only on the photograph, for its own zoom. Search text is 16 px, so iOS does not auto-zoom on focus. |
| Colour alone | Official versus publisher-reported results keep their icons (badge check, megaphone) and screen-reader text. The active section and view use shape (pill) as well as colour. |
| Skip link | The existing “Skip to main content” link is unchanged. |

## Browser and device coverage

| Target | Status |
|---|---|
| Chrome, Android-style mobile emulation | **Tested**: all scenarios, 10 widths, landscape |
| Safari engine (WebKit 26), iPhone-style emulation | **Tested**: all scenarios, landscape, focus behaviour, carousels, sticky elements |
| Desktop Chrome, 1024–1920 px | **Tested**: pixel comparison and structure |
| iPhone Safari (device) | **Not tested.** The engine is covered by WebKit. Device-only behaviour is not covered: dynamic toolbar height, rubber-banding, the home indicator, real pinch. |
| iPhone Chrome | Not tested (it uses WebKit) |
| Android Chrome (device) | Not tested on a device |
| Android Firefox | **Not tested.** The cached Firefox build does not support mobile emulation. |
| iPad Safari | WebKit at 768–1024 px widths only |

## Known limitations

1. **Simulated LCP is above 2.5 s, before and after.** It is dominated by site-wide costs: shared JavaScript, the 143 KB `/icon.png` fetched at high priority on every page, and two stylesheets.
2. **No physical devices or screen-reader software** were available. Gestures (pinch, swipe-down) were verified by code paths and pointer-event emulation, not real fingers.
3. **Network idle in Chromium.** Next.js's low-priority prefetch of `/` sometimes stays pending in Chromium, so the tests wait for `load` rather than network idle. It affects tests only and happens on every page.
4. **Test runner.** The acceptance tests need a `playwright-core` package (`PLAYWRIGHT_CORE`). Adding `@playwright/test` to the project was not permitted in this session.

## Recommendations

1. Compress `public/icon.png` (143 KB) and consider `fetchpriority="low"` for icons. This benefits every page's LCP.
2. Run Lighthouse or WebPageTest against the Vercel preview, and collect field CLS, LCP and INP (for example Vercel Speed Insights) after deployment.
3. Test on one physical iPhone and one Android phone: the viewer gestures, the sheet over the on-screen keyboard, and landscape on a notched iPhone.
4. If exact desktop parity is required, revert the two intended text changes (one line each). If desktop should share more of the phone improvements, see the implementation report's recommendations.
