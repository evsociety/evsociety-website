// Responsive acceptance tests for the IN-SPACe program page and the 2026 gallery.
//
// Runs against a production server (`npm run build && npm run start -- -p 3124`) in Chromium
// (the installed Google Chrome) and WebKit (Safari's engine), at phone sizes, in landscape and at
// desktop size. No project dependency: it loads playwright-core from PLAYWRIGHT_CORE (a path to a
// playwright-core package, version 1.63 matches the cached WebKit build) or from node_modules.
//
//   PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core npm run test:mobile
//   BASE_URL=http://localhost:3124 ENGINES=chromium,webkit (defaults)

import path from 'node:path';
import { pathToFileURL } from 'node:url';

const pw = await import(process.env.PLAYWRIGHT_CORE ? pathToFileURL(path.join(process.env.PLAYWRIGHT_CORE, 'index.mjs')).href : 'playwright-core').catch(() => {
    console.error('playwright-core was not found. Set PLAYWRIGHT_CORE to a playwright-core package directory.');
    process.exit(2);
});
const BASE = process.env.BASE_URL ?? 'http://localhost:3124';
const ENGINES = (process.env.ENGINES ?? 'chromium,webkit').split(',');
const PROGRAM = '/programs/inspace-model-rocketry-cansat';
const GALLERY = `${PROGRAM}/2026/gallery`;
const PHONE = { width: 390, height: 844 };
const WIDTHS = [320, 360, 375, 390, 393, 414, 430, 480, 600, 768];

let failures = 0;
const results = [];
function check(condition, message) {
    if (!condition) throw new Error(message);
}

async function run() {
    for (const engine of ENGINES) {
        const browser = engine === 'webkit' ? await pw.webkit.launch() : await pw.chromium.launch({ channel: process.env.CHROMIUM_CHANNEL ?? 'chrome' });
        const consoleErrors = [];
        const phone = (extra = {}) =>
            browser.newContext({ viewport: PHONE, deviceScaleFactor: 3, isMobile: true, hasTouch: true, ...extra });
        const open = async (ctx, url) => {
            const page = await ctx.newPage();
            page.on('pageerror', (e) => consoleErrors.push(`${url}: ${e.message}`));
            page.on('console', (m) => {
                if (m.type() === 'error') consoleErrors.push(`${url}: ${m.text()}`);
            });
            // 'load', not 'networkidle': Chromium may hold Next.js's low-priority link prefetches open
            await page.goto(BASE + url, { waitUntil: 'load' });
            await page.waitForTimeout(150);
            return page;
        };
        const test = async (name, fn, contextOptions) => {
            const ctx = await phone(contextOptions);
            const started = Date.now();
            try {
                await fn(ctx);
                results.push({ engine, name, ok: true, ms: Date.now() - started });
            } catch (error) {
                failures++;
                results.push({ engine, name, ok: false, ms: Date.now() - started, error: error.message.split('\n')[0] });
            } finally {
                await ctx.close();
            }
        };
        const status = (page) => page.locator('#gallery-panel').locator('xpath=preceding-sibling::div[1]').locator('[role=status]').innerText();
        const params = (page) => new URL(page.url()).searchParams;
        const toGrid = async (page) => {
            await page.locator('#gallery-panel').scrollIntoViewIfNeeded();
            await page.waitForTimeout(150);
        };

        // 1. Program page loads on mobile, with the hero photograph on the first screen
        await test('01 program page loads on mobile', async (ctx) => {
            const page = await open(ctx, PROGRAM);
            check((await page.locator('h1').innerText()).includes('IN-SPACe Model Rocketry'), 'title missing');
            const box = await page.getByRole('img', { name: /Four model rockets/ }).boundingBox();
            check(box && box.y < PHONE.height - 80, `hero photograph starts at ${box?.y}px, below the first screen`);
            check(await page.getByText('Status: proposed.').isVisible(), 'proposed-status strip missing');
        });

        // 2. Gallery CTA (hero and the 2026 card)
        await test('02 gallery CTA navigates correctly', async (ctx) => {
            const page = await open(ctx, PROGRAM);
            await page.getByRole('link', { name: 'Explore Gallery' }).first().click();
            await page.waitForURL(`**${GALLERY}`, { waitUntil: 'commit' });
            await page.locator('h1', { hasText: 'Moments of Innovation' }).waitFor();
            check((await page.locator('h1').innerText()) === 'Moments of Innovation', 'gallery title missing');
            await page.goto(BASE + PROGRAM, { waitUntil: 'load' });
            const card = page.locator('section[aria-labelledby="year-2026-heading"]');
            check(await card.isVisible(), '2026 card not visible');
            await card.getByRole('link', { name: 'Explore Gallery' }).click();
            await page.waitForURL(`**${GALLERY}`, { waitUntil: 'commit' });
        });

        // 3. Gallery Back to Program
        await test('03 gallery back to program works', async (ctx) => {
            const page = await open(ctx, GALLERY);
            await page.getByRole('link', { name: /back to the IN-SPACe/ }).click();
            await page.waitForURL(`**${PROGRAM}`, { waitUntil: 'commit' });
            const page2 = await open(ctx, GALLERY);
            await page2.getByRole('link', { name: 'Back to Program' }).first().click();
            await page2.waitForURL(`**${PROGRAM}`, { waitUntil: 'commit' });
        });

        // 4. Section navigation: anchors, active state, browser Back
        await test('04 section navigation works', async (ctx) => {
            const page = await open(ctx, PROGRAM);
            const nav = page.getByRole('navigation', { name: 'On this page' });
            for (const label of ['About', 'Teams & winners', 'Awards', 'Engineering development', 'Timeline', 'Final demonstration', 'Collaboration & contact', 'Disclaimer']) {
                check(await nav.getByRole('link', { name: label, exact: true }).count() === 1, `section link ${label} missing`);
            }
            await nav.getByRole('link', { name: 'Timeline', exact: true }).click();
            // Wait for smooth scrolling to settle
            let last = -1;
            for (let i = 0; i < 40; i++) {
                await page.waitForTimeout(100);
                const y = await page.evaluate(() => window.scrollY);
                if (y === last) break;
                last = y;
            }
            check(page.url().endsWith('#timeline'), 'hash not set');
            const top = await page.locator('#timeline').evaluate((el) => el.getBoundingClientRect().top);
            const navBottom = await nav.evaluate((el) => el.getBoundingClientRect().bottom);
            check(top >= navBottom - 2 && top < navBottom + 60, `section top ${top}px not just below the sticky bars (${navBottom}px)`);
            check((await nav.getByRole('link', { name: 'Timeline', exact: true }).getAttribute('aria-current')) === 'location', 'active section not marked');
            const navTop = await nav.evaluate((el) => el.getBoundingClientRect().top);
            check(Math.abs(navTop - 56) <= 1, `section bar not stuck under the 56 px header (${navTop})`);
            await page.goBack();
            await page.waitForTimeout(300);
            check(!page.url().includes('#timeline'), 'Back did not return to the previous position');
        });

        // 5. Registration and 6. winner profile routes still resolve
        await test('05 team registration routes remain functional', async (ctx) => {
            const page = await open(ctx, PROGRAM);
            for (const name of [/Register Team/, /Participating Teams/, /Competition Winners/, /Innovation Awards/]) {
                const href = await page.getByRole('link', { name }).first().getAttribute('href');
                const res = await ctx.request.get(BASE + href);
                check(res.ok(), `${href} returned ${res.status()}`);
            }
            const manage = await page.getByRole('link', { name: 'Manage Team Profile' }).getAttribute('href');
            check((await ctx.request.get(BASE + manage)).ok(), 'manage route failed');
            await page.getByRole('link', { name: /Register Team/ }).first().click();
            await page.waitForURL('**/register');
            check(await page.locator('form, h1').first().isVisible(), 'registration page empty');
        });
        await test('06 winner profile links remain functional', async (ctx) => {
            const page = await open(ctx, PROGRAM);
            const hrefs = await page.getByRole('link', { name: /^Team profile/ }).evaluateAll((links) => links.map((a) => a.getAttribute('href')));
            check(hrefs.length === 2, `expected 2 team profile links, found ${hrefs.length}`);
            for (const href of hrefs) check((await ctx.request.get(BASE + href)).ok(), `${href} failed`);
            const linkedin = await page.locator('#awards').getByRole('link', { name: /LinkedIn/ }).evaluateAll((links) => links.map((a) => a.href));
            check(linkedin.every((h) => h.startsWith('https://www.linkedin.com/')), 'unexpected LinkedIn link');
            const disclosure = page.locator('details', { hasText: 'Team members (8)' });
            await disclosure.locator('summary').click();
            check(await disclosure.getByText('Meet Kacha').isVisible(), 'member list does not open');
        });

        // 7. Photo layout: balanced rows, uncropped, thumbnails in the grid
        await test('07 gallery photo layout renders correctly', async (ctx) => {
            const page = await open(ctx, GALLERY);
            await toGrid(page);
            const rows = await page.locator('#gallery-panel ul').first().evaluate((ul) => {
                const width = ul.getBoundingClientRect().width;
                const tiles = [...ul.querySelectorAll('[data-photo-id]')].map((b) => {
                    const r = b.getBoundingClientRect();
                    const img = b.querySelector('img');
                    return { top: Math.round(r.top), w: r.width, h: r.height, ratio: img.width / img.height, nat: Number(img.getAttribute('width')) / Number(img.getAttribute('height')) };
                });
                const byTop = new Map();
                for (const t of tiles) byTop.set(t.top, [...(byTop.get(t.top) ?? []), t]);
                return { width, count: tiles.length, rows: [...byTop.values()] };
            });
            check(rows.count === 36, `expected 36 tiles, found ${rows.count}`);
            for (const row of rows.rows) {
                const sum = row.reduce((s, t) => s + t.w, 0) + 8 * (row.length - 1);
                check(row.length <= 2, 'more than two photographs in a phone row');
                check(sum <= rows.width + 1, 'row wider than the gallery');
                check(row.every((t) => Math.abs(t.h - row[0].h) < 1.5), 'photographs in a row differ in height');
                check(row.every((t) => Math.abs(t.w / t.h - t.nat) < 0.03), 'a tile does not keep its photograph’s proportions');
                if (row.length === 2) check(Math.abs(sum - rows.width) < 1.5, 'a pair does not fill the row');
            }
            // Over a real network some lazy tiles have not chosen a file yet; wait until they have
            await page.waitForFunction(() => [...document.querySelectorAll('[data-photo-id] img')].slice(0, 12).every((i) => i.currentSrc), null, { timeout: 15000 });
            const srcs = await page.locator('[data-photo-id] img').evaluateAll((imgs) => imgs.slice(0, 12).map((i) => i.currentSrc));
            check(srcs.every((s) => s.includes('/thumb/')), 'grid loaded full-size photographs instead of thumbnails');
        });

        // 8. View modes, sticky segmented control
        await test('08 gallery mode switching works', async (ctx) => {
            const page = await open(ctx, GALLERY);
            const tabs = page.getByRole('tablist', { name: 'Viewing mode' });
            await toGrid(page);
            await page.evaluate(() => window.scrollBy(0, 1600));
            await page.waitForTimeout(300);
            const top = await tabs.evaluate((el) => el.getBoundingClientRect().top);
            check(top > 56 && top < 80, `view switcher not stuck under the header (${top}px)`);
            await tabs.getByRole('tab', { name: 'Stories' }).click();
            await page.waitForTimeout(200);
            check(params(page).get('view') === 'stories', 'URL view=stories missing');
            check((await page.locator('#gallery-panel article').count()) === 12, 'stories not shown');
            await tabs.getByRole('tab', { name: 'Teams' }).click();
            check(params(page).get('view') === 'teams', 'URL view=teams missing');
            await tabs.getByRole('tab', { name: 'Photo Gallery' }).click();
            check(!params(page).has('view'), 'view param not cleared');
            check((await tabs.getByRole('tab', { name: 'Photo Gallery' }).getAttribute('aria-selected')) === 'true', 'tab not selected');
        });

        // 9. Search
        await test('09 search works', async (ctx) => {
            const page = await open(ctx, GALLERY);
            const all = Number((await status(page)).match(/\d+/)[0]);
            await page.getByRole('searchbox').fill('Dyaus');
            await page.waitForTimeout(200);
            const text = await status(page);
            const n = Number(text.match(/\d+/)[0]);
            check(n > 0 && n < all, `unexpected result count: ${text} (of ${all})`);
            check(params(page).get('q') === 'Dyaus', 'q not in URL');
        });

        // 10. Category chips
        await test('10 category filtering works', async (ctx) => {
            const page = await open(ctx, GALLERY);
            const chips = page.getByRole('group', { name: 'Filter by category' });
            check((await chips.getByRole('button').count()) === 8, 'expected All plus 7 categories');
            const h = await chips.evaluate((el) => el.getBoundingClientRect().height);
            check(h < 60, `category row wraps (${h}px tall)`);
            await chips.getByRole('button', { name: 'CanSat' }).click();
            check((await chips.getByRole('button', { name: 'CanSat' }).getAttribute('aria-pressed')) === 'true', 'chip not pressed');
            check(params(page).get('category') === 'cansat', 'category not in URL');
        });

        // 11–14. Bottom sheet: institution, team, open/close, reset
        const sheet = (page) => page.locator('dialog[open][aria-labelledby="filter-sheet-title"]');
        await test('11 institution filtering works', async (ctx) => {
            const page = await open(ctx, GALLERY);
            await page.getByRole('button', { name: /^Filters/ }).click();
            const select = sheet(page).locator('select').nth(0);
            const value = await select.locator('option').nth(1).getAttribute('value');
            await select.selectOption(value);
            await sheet(page).getByRole('button', { name: /^Show/ }).click();
            await page.waitForTimeout(200);
            check(params(page).get('institution') === value, 'institution not applied');
            check((await page.getByRole('button', { name: /^Filters/ }).innerText()).includes('1'), 'active-filter count missing');
        });
        await test('12 team filtering works', async (ctx) => {
            const page = await open(ctx, GALLERY);
            await page.getByRole('button', { name: /^Filters/ }).click();
            const select = sheet(page).locator('select').nth(1);
            const value = await select.locator('option').nth(1).getAttribute('value');
            await select.selectOption(value);
            await sheet(page).getByRole('button', { name: /^Show/ }).click();
            check(params(page).get('team') === value, 'team not applied');
        });
        await test('13 filter bottom sheet opens and closes', async (ctx) => {
            const page = await open(ctx, GALLERY);
            const button = page.getByRole('button', { name: /^Filters/ });
            await button.click();
            check(await sheet(page).isVisible(), 'sheet did not open');
            check(await page.evaluate(() => document.documentElement.style.overflow === 'hidden'), 'page scroll not locked');
            await page.keyboard.press('Escape');
            await page.waitForTimeout(300);
            check(!(await sheet(page).count()), 'Escape did not close the sheet');
            check(await button.evaluate((b) => document.activeElement === b), 'focus not returned to Filters');
            await button.click();
            await sheet(page).getByText('CanSat', { exact: true }).click();
            await sheet(page).getByRole('button', { name: 'Close filters' }).click();
            await page.waitForTimeout(300);
            check(!params(page).has('category'), 'closing applied the draft');
        });
        await test('14 filter reset works', async (ctx) => {
            const page = await open(ctx, `${GALLERY}?category=cansat&q=team`);
            await page.getByRole('button', { name: /^Filters/ }).click();
            await sheet(page).getByRole('button', { name: 'Reset' }).click();
            await sheet(page).getByRole('button', { name: /^Show/ }).click();
            await page.waitForTimeout(200);
            check(!params(page).has('category'), 'category not reset');
            check(params(page).get('q') === 'team', 'reset lost the search text');
        });

        // 15–18. Viewer
        const viewer = (page) => page.locator('dialog[open][aria-label="Photograph viewer"]');
        await test('15 photograph viewer opens and closes', async (ctx) => {
            const page = await open(ctx, GALLERY);
            await toGrid(page);
            await page.locator('[data-photo-id]').first().click();
            check(await viewer(page).isVisible(), 'viewer did not open');
            check(params(page).has('photo'), 'photo not in URL');
            await viewer(page).getByRole('button', { name: 'Close viewer' }).click();
            await page.waitForTimeout(400);
            check(!(await viewer(page).count()), 'viewer did not close');
            check(!params(page).has('photo'), 'photo still in URL');
            check(page.url().includes(GALLERY), 'closing left the gallery');
        });
        await test('16 previous and next photograph navigation works', async (ctx) => {
            const page = await open(ctx, GALLERY);
            await toGrid(page);
            await page.locator('[data-photo-id]').first().click();
            // "Photograph 1 of 270: title", as announced to screen readers
            const live = async () => viewer(page).locator('[aria-live="polite"]').textContent();
            const position = async () => Number((await live()).match(/(\d+)\s*\/?\s*of/)[1]);
            const total = Number((await live()).match(/of\s+(\d+)/)[1]);
            check((await position()) === 1, 'did not start at 1');
            await viewer(page).getByRole('button', { name: 'Next photograph' }).click();
            check((await position()) === 2, 'Next did not advance');
            await viewer(page).getByRole('button', { name: 'Previous photograph' }).click();
            await viewer(page).getByRole('button', { name: 'Previous photograph' }).click();
            check(total > 1 && (await position()) === total, 'Previous did not wrap to the last photograph');
            await page.keyboard.press('ArrowRight');
            check((await position()) === 1, 'arrow key did not advance');
        });
        await test('17 photograph information and attribution remain accessible', async (ctx) => {
            const page = await open(ctx, GALLERY);
            await toGrid(page);
            await page.locator('[data-photo-id]').first().click();
            const v = viewer(page);
            check((await v.getByText(/^Source: LinkedIn · Published by/).count()) === 1, 'attribution line missing');
            const href = await v.getByRole('link', { name: /View Original LinkedIn Post/ }).getAttribute('href');
            check(href?.startsWith('https://www.linkedin.com/'), 'source link missing');
            const info = v.getByRole('button', { name: 'Show photograph details' });
            await info.click();
            check((await v.getByRole('button', { name: 'Hide photograph details' }).getAttribute('aria-expanded')) === 'true', 'Info does not expand');
            check(await v.getByRole('link', { name: 'Read the story' }).isVisible(), 'details not shown when expanded');
        });
        await test('18 gallery scroll position is restored', async (ctx) => {
            const page = await open(ctx, GALLERY);
            await toGrid(page);
            const tile = page.locator('[data-photo-id]').nth(5);
            await tile.scrollIntoViewIfNeeded();
            const y = await page.evaluate(() => window.scrollY);
            const id = await tile.getAttribute('data-photo-id');
            await tile.click();
            await page.goBack();
            await page.waitForTimeout(400);
            check(!(await viewer(page).count()), 'Back did not close the viewer');
            check(page.url().includes(GALLERY), 'Back left the gallery');
            check(Math.abs((await page.evaluate(() => window.scrollY)) - y) <= 2, 'scroll position not restored');
            check(await page.evaluate((id) => document.activeElement?.getAttribute('data-photo-id') === id, id), 'focus not on the photograph');
            await page.goForward();
            await page.waitForTimeout(400);
            check(await viewer(page).isVisible(), 'Forward did not reopen the viewer');
            check(params(page).get('photo') === id, 'Forward reopened a different photograph');
        });

        // 19. Stories
        await test('19 story descriptions remain accessible', async (ctx) => {
            const page = await open(ctx, `${GALLERY}?view=stories`);
            const more = page.locator('#gallery-panel').getByRole('button', { name: 'Read more' }).first();
            const summaryId = await more.getAttribute('aria-controls');
            const full = await page.locator(`#${summaryId}`).textContent();
            check(full.length > 230, 'summary truncated in the page');
            await more.click();
            check((await page.locator(`[aria-controls="${summaryId}"]`).getAttribute('aria-expanded')) === 'true', 'Read more does not expand');
            const card = page.locator('#gallery-panel article').first();
            check(await card.getByRole('link', { name: /View Original LinkedIn Post/ }).isVisible(), 'original post link missing');
            await card.getByRole('list', { name: /Images from this story/ }).getByRole('button').first().click();
            check(await viewer(page).isVisible(), 'story photographs do not open the viewer');
        });

        // 20. Teams
        await test('20 team cards remain functional', async (ctx) => {
            const page = await open(ctx, `${GALLERY}?view=teams`);
            const card = page.locator('#gallery-panel article:visible').first();
            const name = await card.locator('h3').innerText();
            await card.getByRole('button', { name: /^Photographs/ }).click();
            await page.waitForTimeout(200);
            check(params(page).has('team') && !params(page).has('view'), 'Photographs did not filter the grid by team');
            check((await status(page)).includes(name), 'status does not name the team');
        });

        // 21. No horizontal overflow at any phone or tablet width
        await test('21 no horizontal page overflow', async (ctx) => {
            const page = await ctx.newPage();
            for (const url of [PROGRAM, GALLERY, `${GALLERY}?view=stories`, `${GALLERY}?view=teams`]) {
                for (const width of WIDTHS) {
                    await page.setViewportSize({ width, height: 800 });
                    await page.goto(BASE + url, { waitUntil: 'load' });
                    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
                    check(over <= 0, `${url} overflows by ${over}px at ${width}px`);
                }
            }
        });

        // 22. Landscape
        await test('22 mobile landscape layout works', async (ctx) => {
            const page = await open(ctx, GALLERY);
            await page.setViewportSize({ width: 844, height: 390 });
            await page.waitForTimeout(300);
            check((await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0, 'landscape overflow');
            await toGrid(page);
            await page.locator('[data-photo-id]').first().click();
            const img = await viewer(page).getByRole('img').last().boundingBox();
            check(img && img.y >= 0 && img.y + img.height <= 390 + 1 && img.height > 80, 'photograph does not fit the landscape viewer');
        });

        // 23. Reduced motion
        await test('23 reduced-motion preferences are respected', async (ctx) => {
            const page = await open(ctx, GALLERY);
            check((await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)) === 'auto', 'smooth scrolling still on');
            const thumb = await page.getByRole('tablist', { name: 'Viewing mode' }).locator('span[aria-hidden="true"]').first().evaluate((el) => getComputedStyle(el).transitionProperty);
            check(thumb === 'none', `segmented control still animates (${thumb})`);
        }, { reducedMotion: 'reduce' });

        // 24. Desktop keeps its existing layout (pixel comparison is in MOBILE_UI_TEST_REPORT.md)
        await test('24 existing desktop UI remains unchanged', async () => {
            const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
            try {
                const page = await open(ctx, GALLERY);
                check(await page.getByRole('navigation', { name: 'Breadcrumb' }).isVisible(), 'breadcrumbs hidden on desktop');
                check(!(await page.getByRole('button', { name: /^Filters/ }).isVisible()), 'mobile Filters button shown on desktop');
                check(await page.locator('select').first().isVisible(), 'desktop institution filter missing');
                check((await page.locator('select').first().locator('option').first().textContent()) === 'All institutions', 'desktop institution filter changed');
                check(!(await page.getByRole('link', { name: /back to the IN-SPACe/ }).isVisible()), 'mobile title bar shown on desktop');
                const sticky = await page.getByRole('tablist', { name: 'Viewing mode' }).evaluate((el) => getComputedStyle(el.closest('.lg\\:sticky')).position);
                check(sticky === 'sticky', 'desktop filter bar no longer sticky');
                const program = await open(ctx, PROGRAM);
                check(!(await program.getByRole('link', { name: 'Explore Gallery' }).first().isVisible()), 'mobile hero gallery button shown on desktop');
                check(await program.getByRole('link', { name: 'Gallery' }).last().isVisible(), 'desktop gallery card missing');
                check((await program.locator('nav[aria-label="Main"] > div > div').evaluate((el) => el.getBoundingClientRect().height)) === 72, 'desktop header height changed');
            } finally {
                await ctx.close();
            }
        });

        // 26. No broken photographs or links
        await test('26 no broken photographs or links', async (ctx) => {
            for (const url of [PROGRAM, GALLERY]) {
                const page = await open(ctx, url);
                const height = await page.evaluate(() => document.documentElement.scrollHeight);
                for (let y = 0; y < height; y += 700) {
                    await page.evaluate((y) => window.scrollTo(0, y), y);
                    await page.waitForTimeout(80);
                }
                await page.waitForTimeout(1500);
                await page.evaluate(() => Promise.race([Promise.all([...document.images].filter((i) => i.getClientRects().length).map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })))), new Promise((r) => setTimeout(r, 8000))]));
                const broken = await page.evaluate(() => [...document.images].filter((i) => i.getClientRects().length && i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src));
                check(broken.length === 0, `broken images on ${url}: ${broken.slice(0, 3).join(', ')}`);
                const links = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href').split('#')[0]))].filter(Boolean));
                for (const href of links) {
                    const res = await ctx.request.get(BASE + href, { maxRedirects: 3 });
                    check(res.status() < 400, `${href} returned ${res.status()} on ${url}`);
                }
            }
        });

        // 25. No console errors across everything above
        results.push({ engine, name: '25 no new browser console errors', ok: consoleErrors.length === 0, error: consoleErrors.slice(0, 3).join(' | ') });
        if (consoleErrors.length) failures++;
        await browser.close();
    }
}

await run();
for (const r of results.sort((a, b) => a.name.localeCompare(b.name) || a.engine.localeCompare(b.engine))) {
    console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.engine.padEnd(8)}  ${r.name}${r.ms ? `  (${(r.ms / 1000).toFixed(1)} s)` : ''}${r.ok ? '' : `\n        ${r.error}`}`);
}
console.log(`\n${results.length - failures} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
