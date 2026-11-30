# Gallery maintenance guide

How EV Society adds photographs, stories, teams and LinkedIn posts to the competition gallery, and how to take content down.

- **Page:** `/programs/inspace-model-rocketry-cansat/2026/gallery`
- **Data:** `src/data/gallery/2026/`
- **Processed photos:** `public/images/programs/inspace-model-rocketry-cansat/2026/gallery/`
- **Private research:** `.data/gallery-research/2026/`. This folder is gitignored; keep a backup, because it holds the original downloads and the post text you summarised from.

The site never contacts LinkedIn while rendering. Everything comes from the files above, so the gallery keeps working if LinkedIn is unreachable.

## Rules that do not change

- Use only public pages, official embeds or content the publisher supplies. Never sign in to scrape, never bypass a sign-up wall, and keep the built-in delays.
- Publish EV Society's own short paraphrase, never the post text. Never invent a team, institution, result or date.
- Assign a team only when a post states it (or a teammate's or institution's post names the author). Otherwise leave `teamId` as `null`.
- An achievement is `"verified"` only if it matches IN-SPACe's official results. Grades, altitudes and placings that only the publisher reports are `"source-reported"`.
- **Rights.** Attribution is not permission. Record each publisher's permission in `photos.json` (`rightsStatus`, `rightsNote`). Anything not confirmed stays `"pending"`.
- Do not publish newspaper clippings, news or TV screenshots, advertising, interface graphics, author profile pictures, or photos that show location coordinates. Do not use AI-generated or stock images.
- Never describe a person by their appearance in alt text.

## Adding new LinkedIn posts

1. **Add the links.** Append the short or full links to `.data/gallery-research/2026/urls.txt`, one per line, at the end. The file is append-only: line numbers are the source numbers used everywhere.
2. **Resolve and read them.** The commands use cached results and only contact LinkedIn for new links:
   ```bash
   npm run gallery -- resolve
   npm run gallery -- fetch
   npm run gallery -- extract
   ```
   `fetch` reports each post as `accessible`, `restricted` (sign-up wall) or `unavailable`. Restricted posts go to the manual process below.

   A full `linkedin.com` link is used as it is, with no resolving. If someone sends a profile link (`linkedin.com/in/…`) rather than a post, LinkedIn refuses it (HTTP 999). Add it to `held.json` with `"reason": "restricted"` and ask for the specific post link instead (source 68 is an example).
3. **Check the event.** Read the post in `.data/gallery-research/2026/extracted.json`. If it is about a different event, add it to `src/data/gallery/2026/held.json` with `"reason": "held"` and a note, and stop.
4. **Write the story.** Add an entry to `src/data/gallery/2026/posts.json`. Copy an existing entry and set:
   - `sourceIndex`: the line number in `urls.txt`
   - the URL fields and `linkedinPostId`, from `resolved.json`
   - `authorName`, `authorProfileUrl` and `publishedAt`, from `extracted.json`. For a repost, use the *original* author and record the reposter in `repostedBy`.
   - `authorType`: only if the post states the role (`student`, `mentor`, `faculty`, `team`, `institution`, `official`, `organisation`, `guest`), otherwise `"unknown"`
   - `title` (a short headline) and `editorialSummary` (two or three sentences in your own words, with no gendered pronouns)
   - `teamId`, `institutionId`, `category` (`model-rocketry`, `cansat` or `event`), `categories`, `engineeringTopics` and `achievements`
   - `publicationStatus: "published"`. If it repeats an existing story, use `"duplicate"` with `duplicateOf`.

   For a new team or institution, add it to `teams.json` or `institutions.json` first.
5. **Download the photos** (one at a time, in the post's order):
   ```bash
   npm run gallery -- download
   npm run gallery -- review
   ```
   `review` hashes every photo, groups exact and near-identical copies, and writes contact sheets to `.data/gallery-research/2026/sheets/`. Check any “near pairs” it lists. If two are the same photograph, add the pair to `src/data/gallery/2026/duplicates.json`.
6. **Describe each new photo.** Run `npm run gallery -- publish` once. It creates the WebP files and adds records to `photos.json` with default values. Then edit each new record:
   - `altText` and a short `title`
   - `category` (`teams`, `engineering`, `launch`, `awards`, `mentorship`)
   - `kind` (`photo`, `collage`, `certificate`, `screenshot`, `illustration`, `graphic`)
   - `inMainGallery`, and `featured` for a standout photograph
   - `rightsStatus` and `rightsNote`
   - for anything that must not be published: `"hidden": true` with a `hiddenReason`

   Run `publish` again. Hidden items have their files removed; every other edit is kept.
7. **Refresh and check.**
   ```bash
   npm run gallery -- sources
   npm run gallery -- validate
   npm test
   npm run build
   ```
   Then look at the page locally (`npm run dev`, port 3123).

## Adding photographs a publisher sends directly

Use this when a team emails higher-resolution originals with permission.

1. Save them under `.data/gallery-research/2026/supplied/<team>/`.
2. Copy an existing site-asset record in `photos.json` (sourceKey `site:…`). Point `existingAsset` at the image's path under `public/`, after placing an optimised copy there. Set `postIds` to the team's story, `sourceUrls` to its post, `credit` and `rightsHolder`, and set `rightsStatus: "approved"` or `"licensed"` with a `rightsNote` saying who gave permission and when.
3. To replace a lower-resolution LinkedIn copy of the same photograph, hide the old record (`hidden: true`, reason “replaced by supplied original”).
4. Run `publish`, then `validate`.

## Adding a post LinkedIn will not show

Use this for a restricted or deleted post, such as source 41.

1. Ask the author or institution to email the post text, the photographs and permission to use them.
2. Add the link to `urls.txt`, so the source is still recorded, and run `resolve` and `fetch`. The post will show as `restricted`.
3. Write the story in `posts.json` from the supplied text, with `accessStatus: "manual-review"`, and add the photographs as described in “Adding photographs a publisher sends directly”.
4. Remove the source from `held.json` if it is listed there.

## Approving rights

When a publisher grants permission:

1. In `photos.json`, set `rightsStatus` to `"approved"` (permission given) or `"licensed"` (a formal licence) for each of their photos.
2. Write a `rightsNote` that says who gave permission, how, and when.
3. Update `GALLERY_IMAGE_RIGHTS_REPORT.md`, or regenerate the CSV.

## Removing content on request

Remove a single photograph by its ID (shown in the `?photo=` URL of the viewer):

```bash
npm run gallery -- remove <photo-id> --reason="Removed at the rights holder's request, <date>"
```

Remove a whole story, together with the photos that appear only in that story:

```bash
npm run gallery -- remove <post-id> --reason="..."
```

The command deletes the public files, marks the records `removed` and `denied`, and keeps them in the data as a record of the request. Rebuild and deploy to take them off the site. If the photo also appears in another publisher's post, check the record's `alsoSharedBy` and `duplicateSourceKeys` and remove or hide that copy too.

## Statistics, categories and teams

The gallery calculates these itself: no file holds counts to update.

- **Statistics:** photographs counts only `kind: "photo"` items; stories counts published posts; institutions and teams count only those with a published story.
- **Categories:** a filter chip appears only when there is content in that category.
- **Teams:** a team appears in the Teams view once it has a published story. Teams with a verified achievement are listed first.

## A new year

1. Copy `src/data/gallery/2026/` to `src/data/gallery/<year>/`, emptied.
2. Run the script with `--year=<year>`. It uses `.data/gallery-research/<year>/`.
3. Add a route at `src/app/programs/inspace-model-rocketry-cansat/<year>/gallery/page.tsx`, based on the 2026 page and loading the new data.
4. Add a `galleries` entry for the year in `src/config/competitions/inspace.ts`. The Gallery card on the program page appears automatically.
