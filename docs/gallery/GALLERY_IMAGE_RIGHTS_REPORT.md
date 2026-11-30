# Gallery image rights report

2026 gallery, `/programs/inspace-model-rocketry-cansat/2026/gallery`. Prepared 29 November 2026; updated 30 November 2026 with sources 66–69.

## Summary

| Measure | Count |
|---|---|
| Photographs listed in the 67 accessible posts | 443 |
| Downloaded (one at a time, in each post's original order) | 443 |
| Left out because their post is held (source 33, a different event) | 5 |
| Duplicate copies merged | 53 (48 by matching hashes, 5 more after visual review) |
| Unique items from in-scope posts | 385 |
| Plus existing EV Society site photographs reused | 1 (two more matched downloads and replaced them) |
| **Published items** | **370**: 311 photographs, 28 certificates, 13 collages, 8 screenshots, 5 technical illustrations, 5 graphics |
| In the main photo grid | 272 (the other photographs, certificates and screenshots appear inside their story and in the viewer) |
| Not published (no public file is created for them) | 16 |
| **Approved** (EV Society has the photo from the project owner and already publishes it) | **3** |
| **Pending permission** (credited and linked; EV Society permission not yet confirmed) | **367** |
| Denied / removed | 0 |

### Decision on publication

The brief says a photograph needs EV Society's permission or a licence before it is stored or republished, and that attribution alone is not permission. On 29 November 2026 the project owner asked for the photographs to be downloaded and stored in the repository's `public/` folder rather than linked. The owner then asked for the work to be committed and pushed to `main`. The photographs whose rights are still unconfirmed (353 then, 367 after the 30 November additions) are therefore published with:

- a credit to the original publisher on every photo card and in the viewer;
- a link to the original LinkedIn post;
- an “also shared by” credit for every other publisher of the same photo;
- `rightsStatus: "pending"` in `src/data/gallery/2026/photos.json`;
- a visible contact for corrections and removals at the bottom of the gallery;
- a one-command takedown (`npm run gallery -- remove <id>`, see the maintenance guide).

**Outstanding approvals: all 367 pending photographs.** The cleanest route is one permission request per publisher, which covers 61 publishers. The per-publisher table below lists them. Once a publisher agrees, set `rightsStatus` to `"approved"` or `"licensed"` for their photos, with a `rightsNote` recording how and when permission was given.

### Approved photographs

| Photo ID | File (reused, not duplicated) | Basis |
|---|---|---|
| `dr-mgr-institute-can-7usat-2026-01` | `/programs/space-innovation/can-7usat-award-presentation.jpg` (1600×1065) | Supplied by the project owner on 28 Nov 2026 and already on the program page. It matches LinkedIn photos in sources 8 and 10, so the site's higher-resolution copy is used. |
| `team-dyaus-model-rocketry-2026-02` | `/programs/space-innovation/team-dyaus-award-presentation.jpg` (1132×754) | Supplied by the project owner and already on the program page. It matches source 15, photo 1. |
| `team-dyaus-model-rocketry-2026-launch-rail` | `/programs/space-innovation/team-dyaus-rocket-launch-rail.webp` (960×1600) | Supplied by the project owner with the Team Dyaus post and already on the program page |

Only these three are used in the hero and the social-sharing preview.

## Processing

- **Resolution.** For logged-out readers, LinkedIn's public pages offer each photo at up to 800 px on the short side. Downloads ranged from 328 to 2,488 px on the long side. This is the highest resolution available without signing in. Higher-resolution originals should be requested from publishers along with permission.
- **Output.** Each photo gets a WebP full-size copy (at most 1,600 px on the long side, quality 82) and a 480 px-wide WebP thumbnail (quality 74). Both are in `public/images/programs/inspace-model-rocketry-cansat/2026/gallery/{full,thumb}/`, about 30 MB and 10 MB, with filenames such as `team-kalpana-can-7usat-2026-06.webp`. Aspect ratios are preserved, and nothing is cropped in the stored files.
- **Metadata.** None of the 443 LinkedIn files carried EXIF or GPS data. The processed files are written without EXIF, XMP or ICC metadata (checked).
- **Burned-in location data.** Two unique photos (three files) had a “GPS Map Camera” overlay showing coordinates and a timestamp. They are not published.
- **Originals.** The downloads stay in `.data/gallery-research/2026/originals/`, which is gitignored and never served.
- **No hotlinking.** The site loads nothing from LinkedIn's CDN.

## Exclusions

Newspaper clippings and news screenshots belong to the newspaper or broadcaster, not the post's author. Advertising and interface graphics are not competition photographs. Location overlays expose coordinates, and personal ID cards expose contact and medical details. None of these is published, and none has a public file:

| Item | From source | Reason not published |
|---|---|---|
| p29-01 | 29 | Newspaper clipping |
| p29-02 (+ p45-03) | 29 | Newspaper clipping |
| p06-05 | 06 | Collage including a newspaper clipping |
| p06-10 | 06 | Newspaper clipping |
| p16-02 (+ p22-02) | 16 | Newspaper clipping |
| p12-09 (+ p23-10) | 12 | Group photo with a GPS camera overlay |
| p13-05 | 13 | Sponsor banner (advertising) |
| p13-06 | 13 | Sponsor banner (advertising) |
| p13-11 | 13 | Motor supplier poster (advertising) |
| p22-04 | 22 | Selfie with a GPS camera overlay |
| p22-06 | 22 | Newspaper clipping collage |
| p24-03 | 24 | News website screenshot |
| p45-02 | 45 | Television news screenshot |
| p59-02 (+ p61-05) | 59 | Social media screenshot with newspaper clippings |
| p60-03 | 60 | Social media screenshot with newspaper clippings |
| p69-03 | 69 | Participant ID card showing personal contact and medical details |


Certificates, collages, screenshots, technical illustrations and team graphics are published inside their story and in the viewer, labelled by kind. They are not shown in the main photo grid, which holds only photographs.

## Deduplication

1. **Exact and perceptual hashes.** A SHA-256 hash and a 64-bit difference hash (dHash) were computed for every download. 45 groups at Hamming distance ≤ 4 were merged automatically (48 extra copies). Each group was then checked by eye on a side-by-side sheet, and all 45 were confirmed as the same photograph.
2. **Visual review.** The 22 pairs at distance 5–10 were checked by eye. 5 are the same photograph and were merged; they are recorded in `src/data/gallery/2026/duplicates.json`. The other 17 are different teams' certificates, which look alike to the hash, and stay separate.
3. **Credit.** A merged photograph is credited to its earliest publisher. Every other publisher is listed as “also shared by”. The team comes from whichever post names one.
4. **Enforcement.** The validator and the test suite fail if the same file would appear twice.

| Published photo | Copies merged into it (source-photo keys) | Credited to | Also shared by |
|---|---|---|---|
| team-shakti-model-rocketry-2026-01 | p01-02 ← p63-02 | Mahadeva .M | Yeshwanth Gummideli |
| shrinarayani-science-development-foundation-finale-2026-07 | p29-09 ← p17-03 | Shrinarayani Science Development Foundation | Manish Bajaj |
| shrinarayani-science-development-foundation-finale-2026-09 | p29-11 ← p17-12 | Shrinarayani Science Development Foundation | Manish Bajaj |
| shrinarayani-science-development-foundation-finale-2026-13 | p29-15 ← p17-15 | Shrinarayani Science Development Foundation | Manish Bajaj |
| team-antfleet-can-7usat-2026-01 | p27-01 ← p12-05 | Dr. Nidhi Tewari | Utkarsh Gupta |
| team-antfleet-can-7usat-2026-05 | p27-05 ← p12-01 | Dr. Nidhi Tewari | Utkarsh Gupta |
| team-antfleet-can-7usat-2026-06 | p27-06 ← p12-11 | Dr. Nidhi Tewari | Utkarsh Gupta |
| team-antfleet-can-7usat-2026-07 | p27-07 ← p12-04 | Dr. Nidhi Tewari | Utkarsh Gupta |
| team-vayusat-can-7usat-2026-21 | p43-13 ← p34-03 | Charan Raj R | Mallikarjuna G H |
| team-kalpana-can-7usat-2026-06 | p05-06 ← p19-01 | Atul Pathak | Team Kalpana |
| dr-mgr-institute-can-7usat-2026-01 | p10-01 ← p08-06 | Saishanmugaraja V | Dr. Vinod Kumar, FIE, FIETE |
| dr-vinod-kumar-fie-fiete-finale-2026-01 | p08-01 ← p09-17 | Dr. Vinod Kumar, FIE, FIETE | Ankit Gupta |
| team-cgucan-can-7usat-2026-01 | p08-05 ← p56-02 | Dr. Vinod Kumar, FIE, FIETE | Debankur Pal |
| dr-vinod-kumar-fie-fiete-finale-2026-05 | p08-07 ← p09-15 | Dr. Vinod Kumar, FIE, FIETE | Ankit Gupta |
| dr-vinod-kumar-fie-fiete-finale-2026-06 | p08-08 ← p09-14 | Dr. Vinod Kumar, FIE, FIETE | Ankit Gupta |
| dr-vinod-kumar-fie-fiete-finale-2026-07 | p08-09 ← p09-16 | Dr. Vinod Kumar, FIE, FIETE | Ankit Gupta |
| dr-vinod-kumar-fie-fiete-finale-2026-08 | p08-10 ← p09-18 | Dr. Vinod Kumar, FIE, FIETE | Ankit Gupta |
| ankit-gupta-model-rocketry-2026-12 | p09-12 ← p31-09 | Ankit Gupta | Dr. Vinita Verma |
| dsu-rocketry-model-rocketry-2026-05 | p34-06 ← p50-07 | Mallikarjuna G H | Favian Fernandes |
| team-albatross8-can-7usat-2026-07 | p22-05 ← p58-02 | Team Albatross8 | Samridhi Yadav |
| team-aarohan-model-rocketry-2026-02 | p51-02 ← p44-04 | Bhuvan Sulegaon | Rekha P |
| team-anantam-model-rocketry-2026-07 | p26-07 ← p31-13 | Team Anantam Rocketry & Space Research (TARSR) | Dr. Vinita Verma |
| sairam-stratos-can-7usat-2026-02 | p28-02 ← p37-03 | Rohith G | Vinodh Krishna D |
| sairam-stratos-can-7usat-2026-11 | p28-11 ← p37-09 | Rohith G | Vinodh Krishna D |
| astrasense-nexus-can-7usat-2026-01 | p31-06 ← p59-04 | Dr. Vinita Verma | Lavanya R |
| psit-vyomnauts-model-rocketry-2026-01 | p36-01 ← p40-02 | Ramnesh Kumar Sahu | Aditya Pandey |
| psit-vyomnauts-model-rocketry-2026-03 | p36-03 ← p39-04, p40-06 | Ramnesh Kumar Sahu | Krishna Kumar Gaur, Aditya Pandey |
| psit-vyomnauts-model-rocketry-2026-04 | p36-04 ← p39-01 | Ramnesh Kumar Sahu | Krishna Kumar Gaur |
| psit-vyomnauts-model-rocketry-2026-05 | p36-05 ← p35-04 | Ramnesh Kumar Sahu | Shivam Shukla |
| psit-vyomnauts-model-rocketry-2026-07 | p36-07 ← p35-07, p38-02 | Ramnesh Kumar Sahu | Shivam Shukla, Avantika Yadav |
| psit-vyomnauts-model-rocketry-2026-08 | p36-08 ← p39-03 | Ramnesh Kumar Sahu | Krishna Kumar Gaur |
| psit-vyomnauts-model-rocketry-2026-13 | p35-01 ← p40-01 | Shivam Shukla | Aditya Pandey |
| seds-bphc-model-rocketry-2026-01 | p46-01 ← p45-04, p53-05 | Arnav Arora | BITS Pilani, Hyderabad Campus, Yash Raj |
| seds-bphc-model-rocketry-2026-04 | p46-04 ← p45-08, p53-02 | Arnav Arora | BITS Pilani, Hyderabad Campus, Yash Raj |
| seds-bphc-model-rocketry-2026-07 | p45-05 ← p53-03 | BITS Pilani, Hyderabad Campus | Yash Raj |
| team-parikshit-can-7usat-2026-05 | p52-01 ← p47-01 | Director MIT, Manipal | Manipal Institute of Technology |
| team-parikshit-can-7usat-2026-06 | p52-02 ← p47-02 | Director MIT, Manipal | Manipal Institute of Technology |
| ssrp-somaiya-can-7usat-2026-02 | p64-02 ← p57-02 | Soumya Jain | Dr. Suresh Ukarande |
| team-cgucan-can-7usat-2026-08 | p55-07 ← p56-09 | Asmita Agarwal | Debankur Pal |
| team-cgucan-can-7usat-2026-09 | p55-08 ← p56-06 | Asmita Agarwal | Debankur Pal |
| astrasense-nexus-can-7usat-2026-02 | p59-01 ← p61-06 | Lavanya R | — |
| astrasense-nexus-can-7usat-2026-03 | p59-03 ← p61-03 | Lavanya R | — |
| astrasense-nexus-can-7usat-2026-05 | p59-06 ← p61-01 | Lavanya R | — |
| dr-vinita-verma-finale-2026-06 | p31-07 ← p66-06 | Dr. Vinita Verma | TEAM STUDSAT NMIT |
| manish-bajaj-finale-2026-06 | p17-07 ← p67-02 | Manish Bajaj | Aditya Singh |


## Credits by publisher

Every published item, with its rights status, source URLs, team and institution, is listed in [`gallery-photo-rights.csv`](gallery-photo-rights.csv).

| Publisher (credit) | Original post(s) | Photos published | Rights status | Also shared by |
|---|---|---|---|---|
| Charan Raj R | [post 1](https://www.linkedin.com/posts/charan0007_cansat-cubesat-teamvayusat-ugcPost-7524416457598787584-GPnL/), [post 2](https://www.linkedin.com/posts/mallikarjuna-g-h-93b731338_inspace-narayanirocketrycup-modelrocketry-ugcPost-7525221654260703232-zAFP/) | 16 | pending | Mallikarjuna G H |
| Manish Bajaj | [post 1](https://www.linkedin.com/posts/manish-bajaj-1b9a921a5_narayanirocketrycup2026-amritprayas-ugcPost-7524874866743828480-YJap/), [post 2](https://www.linkedin.com/posts/aditya-singh-393a59323_proud-to-announce-that-team-rocketry-dtu-ugcPost-7532733489327108096-1soj/) | 16 | pending | Aditya Singh |
| Shrinarayani Science Development Foundation | [post 1](https://www.linkedin.com/posts/1st-1st-amritprayas-ugcPost-7524165424041578496-pVFL/), [post 2](https://www.linkedin.com/posts/manish-bajaj-1b9a921a5_narayanirocketrycup2026-amritprayas-ugcPost-7524874866743828480-YJap/) | 14 | pending | Manish Bajaj |
| Ankit Gupta | [post 1](https://www.linkedin.com/posts/ankit-gupta-6a8534138_inspace-modelrocketry-pawangoenka-ugcPost-7524689040210702336-DBBV/), [post 2](https://www.linkedin.com/posts/dr-vinita-verma-545785323_%F0%9D%97%95%F0%9D%97%B2%F0%9D%98%86%F0%9D%97%BC%F0%9D%97%BB%F0%9D%97%B1-%F0%9D%98%81%F0%9D%97%B5%F0%9D%97%B2-%F0%9D%97%96%F0%9D%97%BC%F0%9D%98%82%F0%9D%97%BB%F0%9D%98%81%F0%9D%97%B1%F0%9D%97%BC%F0%9D%98%84%F0%9D%97%BB-%F0%9D%9F%AD%F0%9D%9F%AC-ugcPost-7526263347768451073-mtY-/) | 14 | pending | Dr. Vinita Verma |
| Ramnesh Kumar Sahu | [post 1](https://www.linkedin.com/posts/ramnesh-sahu_inspace-modelrocketry-cansat-ugcPost-7526330304970809344-0v1q/), [post 2](https://www.linkedin.com/posts/aditya-pandey-9a1811330_trishulii-teamvyoumnauts-inspace-ugcPost-7526986928219377664-oTVG/), [post 3](https://www.linkedin.com/posts/krishna-kumar-gaur-6498003a0_inspace-cansat-psitvyomnauts-ugcPost-7526705301140426754-oqi8/), [post 4](https://www.linkedin.com/posts/shivam-shukla-37612a409_inspace-modelrocketry-cansat-ugcPost-7526398539208515584-NTSD/), [post 5](https://www.linkedin.com/posts/avantika-yadav-330461382_inspace-modelrocketrycompetition-psitvyomnauts-ugcPost-7526651554528006144-S_Ig/) | 12 | pending | Aditya Pandey, Krishna Kumar Gaur, Shivam Shukla, Avantika Yadav |
| Rohith G | [post 1](https://www.linkedin.com/posts/codyrohith7_inspace-can7usat-isro-ugcPost-7526206913039101952-gbzD/), [post 2](https://www.linkedin.com/feed/update/urn:li:activity:7526377778653409280/) | 11 | pending | Vinodh Krishna D |
| Dr. Vinita Verma | [post 1](https://www.linkedin.com/posts/dr-vinita-verma-545785323_%F0%9D%97%95%F0%9D%97%B2%F0%9D%98%86%F0%9D%97%BC%F0%9D%97%BB%F0%9D%97%B1-%F0%9D%98%81%F0%9D%97%B5%F0%9D%97%B2-%F0%9D%97%96%F0%9D%97%BC%F0%9D%98%82%F0%9D%97%BB%F0%9D%98%81%F0%9D%97%B1%F0%9D%97%BC%F0%9D%98%84%F0%9D%97%BB-%F0%9D%9F%AD%F0%9D%9F%AC-ugcPost-7526263347768451073-mtY-/), [post 2](https://www.linkedin.com/posts/lavanya-r-7a60b62a8_inspace-can7usat-isro-ugcPost-7532097568063778816-lc7A/), [post 3](https://www.linkedin.com/posts/team-studsat-nmit-58a54844b_studsat-nmit-inspace-ugcPost-7532803298618167296-dlVV/) | 11 | pending | Lavanya R, TEAM STUDSAT NMIT |
| Dr K C Vora | [post 1](https://www.linkedin.com/posts/dr-k-c-vora-4bb34b140_rocketry-cansat-engineers-ugcPost-7525175917665525760-MnWf/) | 10 | pending | — |
| Dr. Vinod Kumar, FIE, FIETE | [post 1](https://www.linkedin.com/posts/dr-vinod-kumar-fie-fiete-8a617a9_inspacestudentcompetition2026-ugcPost-7524488684159520768-y17a/), [post 2](https://www.linkedin.com/posts/ankit-gupta-6a8534138_inspace-modelrocketry-pawangoenka-ugcPost-7524689040210702336-DBBV/), [post 3](https://www.linkedin.com/posts/debankur-pal-75abb0317_inspace-can7usat-cansat-ugcPost-7530233222085898240-VIXz/) | 9 | pending | Ankit Gupta, Debankur Pal |
| Tanishka Singh | [post 1](https://www.linkedin.com/posts/tanishka-2five_inspace-isro-can7usat-ugcPost-7525622200511418368-iiK-/) | 9 | pending | — |
| Asmita Agarwal | [post 1](https://www.linkedin.com/posts/asmita-agarwal-0a068b336_inspace-can7usat-cgucan-ugcPost-7529539973373689856-33Kj/), [post 2](https://www.linkedin.com/posts/debankur-pal-75abb0317_inspace-can7usat-cansat-ugcPost-7530233222085898240-VIXz/) | 9 | pending | Debankur Pal |
| Debankur Pal | [post 1](https://www.linkedin.com/posts/debankur-pal-75abb0317_inspace-can7usat-cansat-ugcPost-7530233222085898240-VIXz/) | 9 | pending | — |
| Pragati | [post 1](https://www.linkedin.com/posts/pragati-08047a2b3_inspace-modelrocketry-cansat-ugcPost-7524008700139970560-xiex/) | 8 | pending | — |
| Devansh gupta | [post 1](https://www.linkedin.com/posts/devansh-gupta-275b6036a_inspace-isro-can7usat-ugcPost-7524180409845239808-HL4C/) | 8 | pending | — |
| Anant Garg | [post 1](https://www.linkedin.com/posts/anant-garg-207250289_isro-inspace-bitshyderabad-ugcPost-7525515576522231808-mK7s/) | 8 | pending | — |
| Dr. Nidhi Tewari | [post 1](https://www.linkedin.com/posts/utkarsh-gupta-56a053316_inspace-isro-can7usat-ugcPost-7524904358694707201-lO_t/), [post 2](https://www.linkedin.com/posts/dr-nidhi-tewari-a86a6089_teamantfleet-jiit-inspace-ugcPost-7524310782222696448-NaJk/) | 7 | pending | Utkarsh Gupta |
| Atul Pathak | [post 1](https://www.linkedin.com/posts/theatulpathak_inspace-isro-cansat2026-ugcPost-7524426776559865856-caqI/), [post 2](https://www.linkedin.com/posts/team-kalpana-042146399_nsut-teamkalpana-can7usat-ugcPost-7525554912450183170-VrTs/) | 7 | pending | Team Kalpana |
| Nishant Pallav | [post 1](https://www.linkedin.com/posts/nishant-pallav-957756392_inspace-can7usat-cansat-ugcPost-7525843938314706944-tVxf/) | 7 | pending | — |
| Team Anantam Rocketry & Space Research (TARSR) | [post 1](https://www.linkedin.com/posts/teamanantam-tarsr-inspace-ugcPost-7526196206444949504-A6Qe/), [post 2](https://www.linkedin.com/posts/dr-vinita-verma-545785323_%F0%9D%97%95%F0%9D%97%B2%F0%9D%98%86%F0%9D%97%BC%F0%9D%97%BB%F0%9D%97%B1-%F0%9D%98%81%F0%9D%97%B5%F0%9D%97%B2-%F0%9D%97%96%F0%9D%97%BC%F0%9D%98%82%F0%9D%97%BB%F0%9D%98%81%F0%9D%97%B1%F0%9D%97%BC%F0%9D%98%84%F0%9D%97%BB-%F0%9D%9F%AD%F0%9D%9F%AC-ugcPost-7526263347768451073-mtY-/) | 7 | pending | Dr. Vinita Verma |
| Vinodh Krishna D | [post 1](https://www.linkedin.com/feed/update/urn:li:activity:7526377778653409280/) | 7 | pending | — |
| Avantika Yadav | [post 1](https://www.linkedin.com/posts/avantika-yadav-330461382_inspace-modelrocketrycompetition-psitvyomnauts-ugcPost-7526651554528006144-S_Ig/) | 7 | pending | — |
| Lavanya R | [post 1](https://www.linkedin.com/posts/lavanya-r-7a60b62a8_inspace-can7usat-isro-ugcPost-7532097568063778816-lc7A/), [post 2](https://www.linkedin.com/posts/lavanya-r-7a60b62a8_inspace-can7usat-isro-ugcPost-7532080184523657216-27Lx/) | 7 | pending | — |
| Utkarsh Gupta | [post 1](https://www.linkedin.com/posts/utkarsh-gupta-56a053316_inspace-isro-can7usat-ugcPost-7524904358694707201-lO_t/) | 6 | pending | — |
| Mallikarjuna G H | [post 1](https://www.linkedin.com/posts/mallikarjuna-g-h-93b731338_inspace-narayanirocketrycup-modelrocketry-ugcPost-7525221654260703232-zAFP/), [post 2](https://www.linkedin.com/posts/favian-fernandes-7b877533a_narayanirocketrycup-inspace-isro-ugcPost-7529185270022234112-o4MX/) | 6 | pending | Favian Fernandes |
| Rekha P | [post 1](https://www.linkedin.com/posts/rekha-p-09763b434_inspace-modelrocketry-avionics-ugcPost-7525921887965655040-0MHC/) | 6 | pending | — |
| karaligugan M | [post 1](https://www.linkedin.com/posts/karaligugan-m-197923300_cansat-inspace-aerospaceengineering-ugcPost-7526263635829239809-zoXn/) | 6 | pending | — |
| Favian Fernandes | [post 1](https://www.linkedin.com/posts/favian-fernandes-7b877533a_narayanirocketrycup-inspace-isro-ugcPost-7529185270022234112-o4MX/) | 6 | pending | — |
| Aditya Anand Mishra | [post 1](https://www.linkedin.com/posts/anandaditya1512_iitpalakkad-inspace-narayanirocketcup-ugcPost-7529230918520090624-CkLX/) | 6 | pending | — |
| Soumya Jain | [post 1](https://www.linkedin.com/posts/soumya-jain-b71a80349_inspace-cansatindia2026-ssrp-ugcPost-7529821490549186560-GTQk/), [post 2](https://www.linkedin.com/posts/dr-suresh-ukarande_we-are-proud-to-announce-that-the-somaiya-ugcPost-7530873011839852546-3jk6/) | 6 | pending | Dr. Suresh Ukarande |
| Team Dyaus | [post 1](https://www.linkedin.com/posts/teamdyaus-nirmauniversity-inspace-ugcPost-7524847329691045889-ipZq/), [post 2](https://www.linkedin.com/posts/teamdyaus-nirmauniversity-inspace-ugcPost-7524847329691045889-ipZq) | 5 | approved, pending | — |
| Indian Institute of Space Science and Technology (IIST) | [post 1](https://www.linkedin.com/posts/iist-vihaan-rocketryclub-ugcPost-7525540462519332864-uwCY/), [post 2](https://www.linkedin.com/posts/iist-vihaan-inspace-ugcPost-7526261297873571840-Bax7/) | 5 | pending | — |
| Team Albatross8 | [post 1](https://www.linkedin.com/posts/teamalbatross8-cansatindia2026-can7usat-ugcPost-7525546460873035776-GsBI/), [post 2](https://www.linkedin.com/posts/samridhi-yadav-824797403_can7usatindia2026-teamalbatross8-inspace-ugcPost-7530153347061059584-RVH-/) | 5 | pending | Samridhi Yadav |
| Team Kalpana | [post 1](https://www.linkedin.com/posts/team-kalpana-042146399_nsut-teamkalpana-can7usat-ugcPost-7525554912450183170-VrTs/) | 5 | pending | — |
| Diya Khimani | [post 1](https://www.linkedin.com/posts/diya-khimani-909b15250_from-designing-and-building-to-presenting-ugcPost-7526263031106940928-2cZp/) | 5 | pending | — |
| Shivam Shukla | [post 1](https://www.linkedin.com/posts/shivam-shukla-37612a409_inspace-modelrocketry-cansat-ugcPost-7526398539208515584-NTSD/), [post 2](https://www.linkedin.com/posts/aditya-pandey-9a1811330_trishulii-teamvyoumnauts-inspace-ugcPost-7526986928219377664-oTVG/) | 5 | pending | Aditya Pandey |
| Aditya Pandey | [post 1](https://www.linkedin.com/posts/aditya-pandey-9a1811330_trishulii-teamvyoumnauts-inspace-ugcPost-7526986928219377664-oTVG/) | 5 | pending | — |
| Arnav Arora | [post 1](https://www.linkedin.com/feed/update/urn:li:activity:7528698727860117504/), [post 2](https://www.linkedin.com/posts/arnav-arora-bb1609381_rocketry-aerospaceengineering-inspace-ugcPost-7528492298326810624-TMkr/), [post 3](https://www.linkedin.com/posts/yash-raj-898747366_rocketry-aerospaceengineering-inspace-ugcPost-7528824033778221056-aXJF/) | 5 | pending | BITS Pilani, Hyderabad Campus, Yash Raj |
| Thrisha V | [post 1](https://www.linkedin.com/posts/thrisha-v-335b81386_can7usat-inspace-isro-ugcPost-7532121132917878784-E3Jj/) | 5 | pending | — |
| TEAM STUDSAT NMIT | [post 1](https://www.linkedin.com/posts/team-studsat-nmit-58a54844b_studsat-nmit-inspace-ugcPost-7532803298618167296-dlVV/) | 5 | pending | — |
| Unnati Gupta | [post 1](https://www.linkedin.com/posts/unnati-gupta-28347b3a2_inspace-isro-rocketry-ugcPost-7532697648399818752-GvIc/) | 5 | pending | — |
| VATSALYA SRIVASTAVA | [post 1](https://www.linkedin.com/posts/vatsalyasrivastava_cansat2026-inspace-isro-ugcPost-7524751626125959168-VxR1/) | 4 | pending | — |
| TEAM VIKRAM REC | [post 1](https://www.linkedin.com/posts/teamvikram-inspace-cansatcompetition2026-ugcPost-7525236814664695808-eSF7/) | 4 | pending | — |
| Om Kale | [post 1](https://www.linkedin.com/posts/omk4le_ssdf-can7usat-teamparikshit-ugcPost-7528105782308020226-q0sE/) | 4 | pending | — |
| BITS Pilani, Hyderabad Campus | [post 1](https://www.linkedin.com/feed/update/urn:li:activity:7528698727860117504/), [post 2](https://www.linkedin.com/posts/yash-raj-898747366_rocketry-aerospaceengineering-inspace-ugcPost-7528824033778221056-aXJF/) | 4 | pending | Yash Raj |
| Dwarkadas J. Sanghvi College of Engineering | [post 1](https://www.linkedin.com/posts/happy-to-inform-you-all-that-team-djs-impulse-ugcPost-7528742248180572160-zE0E/) | 4 | pending | — |
| Dr. Suresh Ukarande | [post 1](https://www.linkedin.com/posts/dr-suresh-ukarande_we-are-proud-to-announce-that-the-somaiya-ugcPost-7530873011839852546-3jk6/) | 4 | pending | — |
| Yeshwanth Gummideli | [post 1](https://www.linkedin.com/posts/yeshwanth-gummideli-45239137a_inspace-modelrocketry-teamshakti-ugcPost-7532323718337892353-X-5G/) | 4 | pending | — |
| Aditya Singh | [post 1](https://www.linkedin.com/posts/aditya-singh-393a59323_proud-to-announce-that-team-rocketry-dtu-ugcPost-7532733489327108096-1soj/) | 4 | pending | — |
| Mahadeva .M | [post 1](https://www.linkedin.com/posts/mahadeva-m-14b68337b_worked-on-avionics-and-communication-with-ugcPost-7523907595812675584-wi8S/), [post 2](https://www.linkedin.com/posts/yeshwanth-gummideli-45239137a_inspace-modelrocketry-teamshakti-ugcPost-7532323718337892353-X-5G/) | 3 | pending | Yeshwanth Gummideli |
| Saishanmugaraja V | [post 1](https://www.linkedin.com/posts/dr-vinod-kumar-fie-fiete-8a617a9_inspacestudentcompetition2026-ugcPost-7524488684159520768-y17a/), [post 2](https://www.linkedin.com/posts/saishanmugaraja-v-672966220_cansat-can7u-inspace-ugcPost-7524448856043065344-UNgk/) | 3 | approved, pending | Dr. Vinod Kumar, FIE, FIETE |
| Bhuvan Sulegaon | [post 1](https://www.linkedin.com/posts/bhuvan-sulegaon-79437740b_narayanirocketcompetition2026-teamaarohan-ugcPost-7525547281522315265-RQ1x/), [post 2](https://www.linkedin.com/posts/rekha-p-09763b434_inspace-modelrocketry-avionics-ugcPost-7525921887965655040-0MHC/) | 3 | pending | Rekha P |
| Birla Institute of Technology and Science, Pilani | [post 1](https://www.linkedin.com/posts/bitspilani-bitshyderabad-teamjanus-ugcPost-7525882778698117121-0-ml/) | 3 | pending | — |
| Priyanshu Goswami | [post 1](https://www.linkedin.com/posts/priyanshu-goswami-675153250_inspace-isro-cansat2026-ugcPost-7525928027311190016-gO7S/) | 3 | pending | — |
| S.P.I.T. Centre For Career Development | [post 1](https://www.linkedin.com/posts/tpo-spit_beyondtheclassroomspit-spit-spitmumbai-ugcPost-7528105256350568448-3Dev/) | 3 | pending | — |
| Director MIT, Manipal | [post 1](https://www.linkedin.com/posts/mitmanipal-mahe-teamparikshit-ugcPost-7529025204208123904-QoFC/), [post 2](https://www.linkedin.com/posts/director-mit-manipal-76295721b_team-parikshit-soars-high-at-in-space-can-ugcPost-7528785635143278592-VQ2F/) | 2 | pending | Manipal Institute of Technology |
| Yash Raj | [post 1](https://www.linkedin.com/posts/yash-raj-898747366_rocketry-aerospaceengineering-inspace-ugcPost-7528824033778221056-aXJF/) | 2 | pending | — |
| Samridhi Yadav | [post 1](https://www.linkedin.com/posts/samridhi-yadav-824797403_can7usatindia2026-teamalbatross8-inspace-ugcPost-7530153347061059584-RVH-/) | 2 | pending | — |
| Karunya Institute of Technology and Sciences | [post 1](https://www.linkedin.com/posts/karunyauniversity-teammachzone-inspace2026-share-7523372304622510080-e0TD/) | 1 | pending | — |
| EC Dept Institute of Technology, Nirma University, Ahmedabad | [post 1](https://www.linkedin.com/posts/teamdyaus-inspace-isro-share-7523956943124828160-2o0P/) | 1 | pending | — |
| NABHYA JANA | [post 1](https://www.linkedin.com/posts/nabhya-jana-b76b50261_teamastral-upesdehradun-schoolofadvancedengineering-share-7524377212460969984-QHkb/) | 1 | pending | — |
| Krishna Kumar Gaur | [post 1](https://www.linkedin.com/posts/krishna-kumar-gaur-6498003a0_inspace-cansat-psitvyomnauts-ugcPost-7526705301140426754-oqi8/) | 1 | pending | — |

