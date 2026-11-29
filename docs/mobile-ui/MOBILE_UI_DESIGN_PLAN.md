# Mobile UI design plan

Design decisions for the phone and tablet experience of the IN-SPACe program page and the 2026 gallery. The findings behind each decision are in `MOBILE_UI_AUDIT.md`.

## Principles

1. **Photography first.** On both pages a photograph is on the first phone screen.
2. **Same content, re-ordered and folded, never removed.**
   - Titles, descriptions, proposed-status labels, attribution, disclaimers, dates and destinations are all unchanged.
   - Long lists and paragraphs fold behind disclosures that state what they hold, such as “Team members (8)”, “Read more” and “Info”.
   - Folded text stays in the page and is read in full by screen readers.
3. **One primary action per screen.** Secondary actions are outlined or set as text links.
4. **One sticky bar per page below the header**: the section bar on the program page, the view switcher on the gallery. No bottom navigation.
5. **Native interaction patterns:**
   - a segmented control;
   - a bottom sheet for filters;
   - swipeable photo rows with position dots or counters;
   - a full-screen viewer with pinch, swipe, tap-to-hide and Back-to-close.
6. **The desktop stays as it is.** From 1024 px (`lg`) up, both pages render exactly as before. The only exceptions are two deliberate text corrections, listed in the test report.

## Responsive architecture

| Range | Treatment |
|---|---|
| < 360 px | As phones, with a 28 px program title and 13 px segment labels so nothing overflows at 320 px |
| 360–639 px (phones) | Single column, compact rows, two-across photo rows, swipeable photo rows, disclosures |
| 640–767 px (large phones, small tablets) | As phones, with tablet card grids where they already existed (team platform, teams) |
| 768–1023 px (tablets) | The existing justified photo grid; the compact header, section bar, view switcher, filter sheet and viewer behaviour as on phones |
| ≥ 1024 px (desktop) | Unchanged |

**How desktop is protected.** Every phone or tablet style is one of two things: a `max-sm:`, `max-md:` or `max-lg:` variant, or a base value whose desktop value is restated with `lg:`. Where markup had to differ, the phone version is a separate element shown with `lg:hidden`, and the desktop element is unchanged and hidden below `lg`. Wrappers that exist only for phones use `lg:contents`, so on desktop they generate no box. This was checked pixel by pixel (see the test report).

**Shared components** change only where a page opts in:

| Component | Scope |
|---|---|
| `Navbar` | The compact header applies only to the two page paths, listed in `COMPACT_HEADER_PATHS`. Every other page keeps the 72 px header. |
| `CompetitionJourneys` | New `mobileLayout="compact"` prop. The generic `[programSlug]` page keeps the existing cards. |
| `InPageNav` | Unchanged. The program page uses the new `SectionNav`, which renders the same desktop markup. |

## Shared design tokens (phones)

No new colours, fonts or brand assets. The existing tokens are used at these mobile sizes:

| Element | Size |
|---|---|
| Hero heading | 28–34 px (program 30 px, 28 px below 360 px; gallery 34 px) |
| Section heading | 26 px with 32 px line height |
| Card heading | 16–22 px |
| Body | 16 px (15 px in story summaries) |
| Supporting text | 13–14 px; nothing below 12 px |
| Page padding | 16 px (the existing `container-custom`) |
| Card padding | 16–20 px |
| Section spacing | 48 px top and bottom |
| Photo gaps | 8 px |
| Touch targets | 44 px for buttons, links and selects. Chips and segments are 40 px but have a 48 px hit area through a transparent pseudo-element. Carousel dots are 24 × 24 px (WCAG 2.2 minimum). |
| Sticky stack | 56 px header + 53 px section bar (program) or 65 px view switcher (gallery). It was 125 px and up to 309 px before (header plus the 237 px filter block on the gallery). |
| Motion | CSS transform and opacity only, 150–300 ms. Everything stops under `prefers-reduced-motion` (`motion-reduce:` variants and the existing global smooth-scroll override). |

## Page 01: program page

| Area | Decision |
|---|---|
| Header | **56 px** (from 72). Logo 36 px; search and menu buttons **44 × 44**; the logo link's target is 44 px tall. Uses the existing menu drawer (no second navigation system). The descriptor bar above it is unchanged. |
| Breadcrumbs | One line on phones; the current page's name may truncate because the full title follows at once. |
| Hero | The order is the brief's: category, title, **photograph**, initiative title, proposed-by line, description, actions, then the status strip. The rocket photograph is shown square and anchored to the launch pad (`object-position: 50% 100%`), so every rocket, fin and stand is in frame. It used to be cropped to 4:3 through the fins. On desktop the photograph still sits beside the text, centred on it: a four-row grid whose two `1fr` rows absorb any spare height. |
| Actions | **Explore Awards** (primary), **Explore Gallery** (outlined, phones and tablets) and **Official Competition** (a quieter text link with the external-link icon, so the IN-SPACe distinction stays visible). |
| Section bar | `SectionNav`, a client component:<ul><li>stuck under the 56 px header</li><li>active section shown as a navy pill with `aria-current="location"`</li><li>the active link scrolls itself into view</li><li>edges fade when more links are off screen</li><li>44 px link height</li></ul>Links are plain `#anchors`, so Back and Forward step between sections and it works without JavaScript. |
| 2026 | A distinctive **navy 2026 card** (`YearCard`) opens the Teams & winners section. It holds the approved prize-ceremony photograph, a primary **Explore Gallery** button, and Model Rocketry Winners and CAN-7USAT Winners, which link to the existing category winners pages. Older years, when added to the config, fold into `<details>` below it. Participating Teams and Innovation Awards stay in the platform list to avoid duplication. |
| Team platform | Below 640 px each journey is a compact row: icon, existing title, existing description, chevron. The whole row is the link. Register Team stays navy. Manage Team Profile is a 44 px link. |
| Awards | Tighter cards. **₹10,000** and **3 months** stay the largest figures. “Proposed” badges and the **₹20,000 total proposed** box are unchanged. |
| Recipients | **Team Dyaus**: a swipeable row of both photographs, each shown whole over a soft blur, with dots; the first slide is the group photograph. **Members**: “Team members (8)” becomes a disclosure with a two-column list. **CAN-7USAT recipient**: one natural-ratio photograph. Profile and LinkedIn links are unchanged. |
| Engineering development | The four scope items become one list, icon beside each title and description, top to bottom. The objective card is unchanged. |
| Timeline | The existing vertical timeline with numbered milestones and connecting line, with tighter spacing. |
| Demonstration, contact | Less padding. Collaborator links are 44 px tall. Phone and email were already 44 px. No disclosures: proposed-status text and disclaimers stay fully visible. |

## Page 02: gallery

| Area | Decision |
|---|---|
| Title bar | Replaces the breadcrumbs on phones and tablets: **‹ Program** (a link to the program page, so it always returns there), **2026 Gallery**, **Share**. Share uses the Web Share API and otherwise copies the link and confirms “Link copied”. Breadcrumbs and their structured data stay in the page for desktop and crawlers. |
| Hero | **`HeroCarousel`**: the three approved photographs, one per screen, swiped by hand, with dots (no autoplay). Each is shown whole in a 3:2 frame over a blurred fill, credited. Only the first loads with the page, as a `next/image`-optimised 750 px file at high priority. Desktop gets a transparent pixel through `<picture>`. The other two load on the first touch or when the browser is idle after load. Text and both existing actions follow. |
| Statistics | A **2 × 2 tile grid**: value above label. Still calculated from the dataset. |
| 261 versus 299 | Explained where the numbers meet. The grid's result line reads **“261 photographs in the grid · 38 more in their stories”** (see the audit). The dataset is unchanged. |
| Finale text | The first three lines with **Read more**. The official IN-SPACe link and the **Official result / Reported by the publisher** legend stay visible. |
| View switcher | A **segmented control** with a sliding navy thumb, equal thirds, labels “Photo Gallery”, “Stories”, “Teams” (icons from 640 px). **Sticky** under the header, the page's only sticky bar. Tapping the current view returns to its top; switching from deep in a long view starts the new one at its top. |
| Search and filters | One row: search (16 px text, so iOS does not zoom) and a **Filters** button with an active-filter count. Category chips sit on one sideways-scrolling row with edge fades. |
| Filter sheet | **`FilterSheet`**, built on a native modal `<dialog>` like the viewer: focus trapped, Escape closes, focus returns to Filters. It holds Category (radio chips), Institution and Team (native selects, 48 px). Choices are a **draft**: “Show 88 photographs” applies them with a live count; **Reset** clears the three filters but keeps the search; Close, Escape or a tap outside discard the draft. The page scroll is locked and the footer is padded for the home indicator. |
| Photo layout | **Balanced rows of two** below 768 px. Both photographs share one height and together fill the width exactly, so nothing is cropped and there are no ragged gaps. Panoramas and landscape features take a full-width row. A feature that follows an unpaired photograph pairs with it, and a lone upright photograph stays half width. Row breaks come from the aspect ratios, so the layout is identical at every width and needs no JavaScript measurement. At 768 px and above the existing justified layout is unchanged. |
| Grid metadata | Each tile shows only a 12 px credit chip on touch screens. Full-width features add their title. Each tile's accessible name carries the description and “Shared by …”. Everything else is in the viewer. |
| Viewer | **Gestures:**<ul><li>pinch-to-zoom (1–4×) around the fingers, pan while zoomed, kept inside the frame</li><li>double-tap to zoom at that point</li><li>swipes follow the finger, then go to the next or previous photograph (pan and pinch never also swipe)</li><li>swipe down to close</li><li>single tap hides or shows the controls</li></ul>**Information:** a compact line (title, “Source: LinkedIn · Published by …”, View Original LinkedIn Post) with an **Info** toggle for the caption, team, institution, also-shared-by and Read the story.<br>**History:** opening adds a history entry, so the device **Back closes the viewer** and Forward reopens it. Closing returns focus to the tile, restores the exact scroll position, and keeps filters, search and view; if the visitor moved to other photographs, it focuses that photograph's tile instead.<br>**Layout:** safe-area padding on all edges; rotation resets the zoom; full-size files load only here, plus the two neighbours. |
| Stories | Full-width cards. The photographs are a **swipeable row** with an “n / N” counter, each tap opening the viewer at that image. Publisher, type, date, team and institution, title, summary with Read more, achievements, topics and View Original LinkedIn Post are all kept. |
| Teams | **Compact rows below 640 px**:<ul><li>an 88 px photograph</li><li>programme, team name, institution (wrapping naturally)</li><li>“2 stories · 14 photographs”, and any achievements</li><li>Photographs and Stories buttons, plus Team profile where it exists</li></ul>The Teams view is about 60 % shorter. |
| Featured stories | One swipeable row of cards on phones instead of seven stacked cards (4,004 → 751 px). |
| Bottom navigation | **Not added.** It would duplicate the sticky view switcher and the global menu, and cover photographs. |

## Performance decisions

- **Grid thumbnails on phones.** Tiles declare `sizes` of 30 vw (features 40 vw), so 2× and 3× screens choose the 480 px thumbnail. Full-size files load only in the viewer. This saves about 3 MB on the first 36 tiles.
- **Hidden desktop images never load.** The desktop hero mosaic is now lazy, so phones, which never show it, never download it. All phone-only images (blur fills, the 2026 card, slides) are lazy or deferred, so desktop never downloads them.
- **No new dependencies.** Gestures, sheet, carousels and history handling are written in about 9 kB of component code. Gallery page JavaScript went from 11.4 kB to 18.4 kB; program page JavaScript from 1.0 kB to 2.7 kB.
- **No virtualisation.** The existing Load More pages (36 photographs, 12 stories) keep the DOM small, and virtualisation would complicate focus return, deep links and Back.
