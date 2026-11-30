# Gallery research report: IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026

Prepared 29 November 2026 for the EV Society 2026 gallery (`/programs/inspace-model-rocketry-cansat/2026/gallery`). Updated 30 November 2026 with sources 66–69.

## Totals

| Measure | Count | Notes |
|---|---|---|
| Submitted URLs | **69** | 68 `lnkd.in/p/…` short links and one full `linkedin.com/in/…` profile link (68), none repeated |
| Successfully resolved URLs | **68** | Each short link returned a 301 to a LinkedIn post. Source 68 is a full link and needed no resolving |
| Unique LinkedIn posts | **68** | 68 distinct post identifiers. 3 of them repeat a story already in the set (see “Duplicates”) |
| Accessible posts | **67** | Public page read without signing in |
| Inaccessible posts | **1** | Source 41: LinkedIn shows it to signed-in members only, and the official embed returns 404. Source 68 is a member profile, not a post; LinkedIn refused it (HTTP 999) |
| Reposts | **2** | Sources 37 and 45; credited to the original publisher |
| Video / text-only posts | **1 / 1** | Source 11 is a video; source 62 has text only |
| Photographs identified | **443** | Media items in the 67 accessible posts, all downloaded in original order |
| Photographs approved for publication | **3** | Supplied by the EV Society project owner and already on the program page |
| Duplicate photographs | **53** | Extra copies merged: 48 by matching hashes, 5 more after visual review |
| Stories ready for publication | **63** | 60 published on 29 November 2026; sources 66, 67 and 69 added on 30 November 2026 |
| Stories requiring editorial review | **3** | Source 33 (different event), source 41 (inaccessible) and source 68 (a profile link, not a post) |
| Duplicate stories (consolidated) | **3** | Source 52 repeats 47; sources 61 and 62 repeat 59 |

Extraction is **not** complete: one post (41) could not be read, and any photographs it holds are not in the gallery. Source 68 points to a member profile rather than a post, so it adds nothing until a specific post is supplied.

## Method

1. **Resolving links.** Each short link was requested once without following redirects, using a plain client name (`evs-gallery-research/1.0`). The `Location` header gave the post URL. The post identifier was read from the URL.
2. **Reading posts.** Each post's public LinkedIn page was fetched once, at 1.5–2 second intervals, with no sign-in, cookies or browser impersonation. Author, date, full text and photo list come from the page's schema.org `SocialMediaPosting` data. The card header identifies reposts and their original publishers.
3. **Restricted content.** Where LinkedIn showed its sign-up wall (source 41), the built-in browser and LinkedIn's official embed URL were each tried once. Both were refused, and the post was recorded for manual review. No authentication, rate limit or access control was bypassed.
4. **Storing research.** Raw HTML, full post text and the original downloads are kept only in `.data/gallery-research/2026/` (gitignored). The site publishes EV Society's own paraphrased summaries, never the post text.
5. **Checking the event.** The event association of every post was checked against independent sources (below).

## Event verification

All accessible posts except one relate to the same event: the finale of the **IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026**. It was held at Narayani Riverbank, Pipraghat, Tamkuhi Raj, Kushinagar, Uttar Pradesh, from 31 October to 3 November 2026. IN-SPACe organised it in association with ISRO and the Shrinarayani Science Development Foundation (SSDF).

- **“Narayani Rocketry Cup 2026” is the same event, not a separate one.** India Strategic's report of 6 November 2026 describes it as the 3rd CAN-7USAT India Student Competition plus the 2nd National Model Rocketry India Student Competition, “also known as IN-SPACe Narayani Rocketry Cup 2026”. SSDF, the local organiser, uses the Narayani name for the same dates, venue, team counts (76 teams, 43 CanSats, 18 rockets) and winners. Posts that use the Narayani name (17, 29, 34, 36, 38, 49, 50, 51, 57) are therefore treated as verified for this event.
- **A different event: source 33.** It describes a Solid Fuel Rocketry Competition at Haldwani on 5 October 2026, organised by Astroverse. It is held for editorial review and not published.
- **Related activity:** source 39 also mentions the six-day IN-SPACe Model Rocketry Workshop held before the finale, and source 48 a model rocketry workshop. Both are part of the same competition journey.

### Official results vs publisher-reported achievements

These **official results** were announced by IN-SPACe and posted by its Dr. Vinod Kumar (source 8). They are independently reported in India Strategic's 6 November 2026 article.

| Category | First | Runner-up | Second runner-up | Best Team | Best Design |
|---|---|---|---|---|---|
| CAN-7USAT | Dr. M.G.R. Educational and Research Institute, Chennai | C.V. Raman Global University, Bhubaneswar | BMS College of Engineering, Bengaluru | Central University of Jammu | BITS Pilani – Hyderabad Campus |
| Model Rocketry | Nirma University, Ahmedabad | Karunya Institute of Technology and Sciences, Coimbatore | Delhi Technological University | Dwarkadas J. Sanghvi College of Engineering, Mumbai | Pimpri Chinchwad College of Engineering, Pune |

The official list names institutions. Team names are linked to these results only where the institution's own post names the team: Team Dyaus (Nirma), Team MACHZONE (Karunya), DJS Impulse (DJSCE), Team Anantam/TARSR (PCCoE), Team CGUCAN (CVRGU) and Team JANUS (BITS Hyderabad). The one exception is Team Rocketry DTU (Delhi Technological University, source 67): a team member's post, not the institution's, claims the second runner-up place, and the IN-SPACe certificate in its photographs names the team “DTU Rocketry” of Delhi Technological University. The claim matches the official result. The gallery labels these **“Official result”**.

The gallery labels everything else **“Reported by the publisher”**: grades (“Excellent”, “Good”), top-five finishes, altitudes, record counts and team counts. Team counts differ between posts (50+, 54, 76, 110, 115, 118), so the gallery doesn't state any of them as fact. No post or result implies that EV Society organised the competition.

Sources: [India Strategic, 6 Nov 2026](https://www.indiastrategic.in/student-satellite-and-rocket-launches-rise-sharply-at-in-space-national-competitions-in-kushinagar) · [The Federal](https://thefederal.com/category/science/77-student-teams-compete-power-indias-space-ambitions-261473) · [SSDF](https://ssdf.org.in/) · [ANI via ThePrint](https://theprint.in/ani-press-releases/anurag-universitys-ausrc-successfully-launches-rockets-at-in-space-national-level-narayani-rocketry-cup-2026/3101112/) · [IN-SPACe official competition page](https://www.inspace.gov.in/inspace?id=antariksh_employment_mela_2026)

## Team and institution assignments

A team is assigned only where a post states it. The gallery has 31 teams from 28 institutions.

- **Unnamed teams.** Three posts give an institution but no team name. Those teams are shown by institution: Dr. M.G.R. Institute (CAN-7USAT), Central University of Jammu (CAN-7USAT) and Dayananda Sagar University (Model Rocketry).
- **Cross-post assignments.** Four authors are tied to a team because a teammate's or institution's post lists them by name. Pragati (3) and Diya Khimani (42) are listed in Charan Raj R's VayuSat post (43). Favian Fernandes (50) is listed in Mallikarjuna G H's post (34). Arnav Arora (46) is listed in the BITS Hyderabad SEDS BPHC post (45). Bhuvan Sulegaon (51) is tied to Team Aarohan, the Bangalore Institute of Technology team that Rekha P names (44).
- **Two teams from one institution.** Central University of Jammu appears twice: its CAN-7USAT team (Best Team Award; the posts give no team name) and CU Jammu Astro, which source 69 places in Model Rocketry. The posts do not say whether they are the same group of students, so they are kept apart.
- **Left unassigned.** Source 1 (Mahadeva M.) names no team or institution, so none is assigned; the profile headline is not used. Source 65 places SPIT's student in Team Altair, but the team's own institution is not stated.

## Duplicates

- **Stories.** Source 52 (Director, MIT Manipal) has the same text as source 47 (Manipal Institute of Technology). Sources 61 and 62 are later versions of source 59 by the same author. All three are kept in the manifest and consolidated into the earlier story. Different students of the same team keep separate stories, grouped under one team.
- **Photographs:** see `GALLERY_IMAGE_RIGHTS_REPORT.md`.

## Manual fallback for source 41

`https://lnkd.in/p/dfs7XGND` resolves to Aadya Maheshwari's post `ugcPost-7526627389062148096`. To include it, ask the author, or an editor signed in to LinkedIn, to supply the post text and photographs with permission. Then add them as described in `GALLERY_MAINTENANCE_GUIDE.md`, under “Adding a post LinkedIn will not show”.

## Source 68: a profile, not a post

`https://www.linkedin.com/in/mavp309/` is a LinkedIn member profile, not a post; the member is tagged in source 49 (Mach-V, IIT Palakkad). LinkedIn refused the one public request for the page (HTTP 999), and nothing was tried beyond it. It is listed in `held.json` as restricted. To include anything from it, ask the submitter for the link to the specific post, or ask the member to supply the post text and photographs with permission.

## Every submitted URL

Columns: photo counts are “listed in the post / unique photos published from it after deduplication and exclusions”. Verification is `verified` when the achievement matches the official results, and `source-reported` otherwise.

| # | Short link | Resolved post (ID) | Original publisher (type) | Repost? | Event | Team | Institution | Published | Photos listed / unique published | Access | Verification | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | https://lnkd.in/p/dDCPfS44 | [7523907595812675584](https://www.linkedin.com/posts/mahadeva-m-14b68337b_worked-on-avionics-and-communication-with-ugcPost-7523907595812675584-wi8S/) | Mahadeva .M (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | — | — | 2026-11-05 | 3 / 3 | accessible | source-reported | published |
| 2 | https://lnkd.in/p/dxKiM3ne | [7523372304622510080](https://www.linkedin.com/posts/karunyauniversity-teammachzone-inspace2026-share-7523372304622510080-e0TD/) | Karunya Institute of Technology and Sciences (institution) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team MACHZONE | Karunya Institute of Technology and Sciences | 2026-11-03 | 1 / 1 | accessible | verified | published |
| 3 | https://lnkd.in/p/dEXeRNSJ | [7524008700139970560](https://www.linkedin.com/posts/pragati-08047a2b3_inspace-modelrocketry-cansat-ugcPost-7524008700139970560-xiex/) | Pragati (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team VayuSat | Dayananda Sagar University | 2026-11-05 | 8 / 8 | accessible | source-reported | published |
| 4 | https://lnkd.in/p/dE2QxtM8 | [7523956943124828160](https://www.linkedin.com/posts/teamdyaus-inspace-isro-share-7523956943124828160-2o0P/) | EC Dept Institute of Technology, Nirma University, Ahmedabad (institution) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Dyaus | Institute of Technology, Nirma University | 2026-11-05 | 1 / 1 | accessible | verified | published |
| 5 | https://lnkd.in/p/dAAxm6qv | [7524426776559865856](https://www.linkedin.com/posts/theatulpathak_inspace-isro-cansat2026-ugcPost-7524426776559865856-caqI/) | Atul Pathak (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Kalpana | Netaji Subhas University of Technology (NSUT) | 2026-11-06 | 7 / 7 | accessible | source-reported | published |
| 6 | https://lnkd.in/p/d_afaQYe | [7524180409845239808](https://www.linkedin.com/posts/devansh-gupta-275b6036a_inspace-isro-can7usat-ugcPost-7524180409845239808-HL4C/) | Devansh gupta (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Skywards System | Inderprastha Engineering College (IPEC) | 2026-11-05 | 10 / 8 | accessible | source-reported | published |
| 7 | https://lnkd.in/p/dzarNqxU | [7524377212460969984](https://www.linkedin.com/posts/nabhya-jana-b76b50261_teamastral-upesdehradun-schoolofadvancedengineering-share-7524377212460969984-QHkb/) | NABHYA JANA (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Astral | UPES, School of Advanced Engineering | 2026-11-06 | 1 / 1 | accessible | source-reported | published |
| 8 | https://lnkd.in/p/drsw3vnJ | [7524488684159520768](https://www.linkedin.com/posts/dr-vinod-kumar-fie-fiete-8a617a9_inspacestudentcompetition2026-ugcPost-7524488684159520768-y17a/) | Dr. Vinod Kumar, FIE, FIETE (official) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | — | — | 2026-11-06 | 10 / 10 | accessible | source-reported | published |
| 9 | https://lnkd.in/p/dB2XGt7b | [7524689040210702336](https://www.linkedin.com/posts/ankit-gupta-6a8534138_inspace-modelrocketry-pawangoenka-ugcPost-7524689040210702336-DBBV/) | Ankit Gupta (official) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | — | — | 2026-11-07 | 19 / 19 | accessible | source-reported | published |
| 10 | https://lnkd.in/p/dv7w6aYr | [7524448856043065344](https://www.linkedin.com/posts/saishanmugaraja-v-672966220_cansat-can7u-inspace-ugcPost-7524448856043065344-UNgk/) | Saishanmugaraja V (mentor) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | (unnamed CAN-7USAT team) | Dr. M.G.R. Educational and Research Institute | 2026-11-06 | 3 / 3 | accessible | verified | published |
| 11 | https://lnkd.in/p/d95M5a3H | [7525118265317150720](https://www.linkedin.com/posts/yudhishtir-j-31b23b267_inspacestudentcompetition2026-ugcPost-7525118265317150720-4n3m/) | Yudhishtir J (official) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | — | — | 2026-11-08 | 0 + video / 0 | accessible | source-reported | published |
| 12 | https://lnkd.in/p/dYJdGXUn | [7524904358694707201](https://www.linkedin.com/posts/utkarsh-gupta-56a053316_inspace-isro-can7usat-ugcPost-7524904358694707201-lO_t/) | Utkarsh Gupta (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Antfleet | Jaypee Institute of Information Technology (JIIT) | 2026-11-07 | 11 / 10 | accessible | source-reported | published |
| 13 | https://lnkd.in/p/dXPafztu | [7525175917665525760](https://www.linkedin.com/posts/dr-k-c-vora-4bb34b140_rocketry-cansat-engineers-ugcPost-7525175917665525760-MnWf/) | Dr K C Vora (guest) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | — | — | 2026-11-08 | 13 / 10 | accessible | source-reported | published |
| 14 | https://lnkd.in/p/dUS_Hmen | [7525236814664695808](https://www.linkedin.com/posts/teamvikram-inspace-cansatcompetition2026-ugcPost-7525236814664695808-eSF7/) | TEAM VIKRAM REC (team) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Vikram | Rajalakshmi Engineering College | 2026-11-08 | 4 / 4 | accessible | source-reported | published |
| 15 | https://lnkd.in/p/dDabJs-i | [7524847329691045889](https://www.linkedin.com/posts/teamdyaus-nirmauniversity-inspace-ugcPost-7524847329691045889-ipZq/) | Team Dyaus (team) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Dyaus | Institute of Technology, Nirma University | 2026-11-07 | 4 / 5 | accessible | verified | published |
| 16 | https://lnkd.in/p/dfUSaTbu | [7524751626125959168](https://www.linkedin.com/posts/vatsalyasrivastava_cansat2026-inspace-isro-ugcPost-7524751626125959168-VxR1/) | VATSALYA SRIVASTAVA (mentor) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Albatross8 | JSS University | 2026-11-07 | 5 / 4 | accessible | source-reported | published |
| 17 | https://lnkd.in/p/dTyrkW4V | [7524874866743828480](https://www.linkedin.com/posts/manish-bajaj-1b9a921a5_narayanirocketrycup2026-amritprayas-ugcPost-7524874866743828480-YJap/) | Manish Bajaj (unknown) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 (as “Narayani Rocketry Cup”) | — | — | 2026-11-07 | 19 / 19 | accessible | source-reported | published |
| 18 | https://lnkd.in/p/dviTNbHe | [7525540462519332864](https://www.linkedin.com/posts/iist-vihaan-rocketryclub-ugcPost-7525540462519332864-uwCY/) | Indian Institute of Space Science and Technology (IIST) (institution) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | VIHAAN, the Rocketry Club at IIST | Indian Institute of Space Science and Technology (IIST) | 2026-11-09 | 2 / 2 | accessible | source-reported | published |
| 19 | https://lnkd.in/p/deRv4UHB | [7525554912450183170](https://www.linkedin.com/posts/team-kalpana-042146399_nsut-teamkalpana-can7usat-ugcPost-7525554912450183170-VrTs/) | Team Kalpana (team) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Kalpana | Netaji Subhas University of Technology (NSUT) | 2026-11-09 | 6 / 6 | accessible | source-reported | published |
| 20 | https://lnkd.in/p/ejxESXfz | [7525515576522231808](https://www.linkedin.com/posts/anant-garg-207250289_isro-inspace-bitshyderabad-ugcPost-7525515576522231808-mK7s/) | Anant Garg (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team JANUS | BITS Pilani, Hyderabad Campus | 2026-11-09 | 8 / 8 | accessible | verified | published |
| 21 | https://lnkd.in/p/d-KG_p85 | [7525843938314706944](https://www.linkedin.com/posts/nishant-pallav-957756392_inspace-can7usat-cansat-ugcPost-7525843938314706944-tVxf/) | Nishant Pallav (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | (unnamed CAN-7USAT team) | Central University of Jammu | 2026-11-10 | 7 / 7 | accessible | verified | published |
| 22 | https://lnkd.in/p/drq-Szfu | [7525546460873035776](https://www.linkedin.com/posts/teamalbatross8-cansatindia2026-can7usat-ugcPost-7525546460873035776-GsBI/) | Team Albatross8 (team) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Albatross8 | JSS University | 2026-11-09 | 8 / 5 | accessible | source-reported | published |
| 23 | https://lnkd.in/p/dug3Rngn | [7525622200511418368](https://www.linkedin.com/posts/tanishka-2five_inspace-isro-can7usat-ugcPost-7525622200511418368-iiK-/) | Tanishka Singh (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Antfleet | Jaypee Institute of Information Technology (JIIT) | 2026-11-09 | 10 / 9 | accessible | source-reported | published |
| 24 | https://lnkd.in/p/dWHztjFA | [7525928027311190016](https://www.linkedin.com/posts/priyanshu-goswami-675153250_inspace-isro-cansat2026-ugcPost-7525928027311190016-gO7S/) | Priyanshu Goswami (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Skywards System | Inderprastha Engineering College (IPEC) | 2026-11-10 | 4 / 3 | accessible | source-reported | published |
| 25 | https://lnkd.in/p/dAdtVY7N | [7525882778698117121](https://www.linkedin.com/posts/bitspilani-bitshyderabad-teamjanus-ugcPost-7525882778698117121-0-ml/) | Birla Institute of Technology and Science, Pilani (institution) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team JANUS | BITS Pilani, Hyderabad Campus | 2026-11-10 | 3 / 3 | accessible | verified | published |
| 26 | https://lnkd.in/p/dA4qcrDG | [7526196206444949504](https://www.linkedin.com/posts/teamanantam-tarsr-inspace-ugcPost-7526196206444949504-A6Qe/) | Team Anantam Rocketry & Space Research (TARSR) (team) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Anantam Rocketry & Space Research (TARSR) | Pimpri Chinchwad College of Engineering (PCCoE) | 2026-11-11 | 7 / 7 | accessible | verified | published |
| 27 | https://lnkd.in/p/dz_vv_nK | [7524310782222696448](https://www.linkedin.com/posts/dr-nidhi-tewari-a86a6089_teamantfleet-jiit-inspace-ugcPost-7524310782222696448-NaJk/) | Dr. Nidhi Tewari (faculty) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Antfleet | Jaypee Institute of Information Technology (JIIT) | 2026-11-06 | 7 / 7 | accessible | source-reported | published |
| 28 | https://lnkd.in/p/dv2Cie9Q | [7526206913039101952](https://www.linkedin.com/posts/codyrohith7_inspace-can7usat-isro-ugcPost-7526206913039101952-gbzD/) | Rohith G (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Sairam Stratos | Sri Sairam Engineering College | 2026-11-11 | 11 / 11 | accessible | source-reported | published |
| 29 | https://lnkd.in/p/d-pYKJGD | [7524165424041578496](https://www.linkedin.com/posts/1st-1st-amritprayas-ugcPost-7524165424041578496-pVFL/) | Shrinarayani Science Development Foundation (organisation) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 (as “Narayani Rocketry Cup”) | — | — | 2026-11-05 | 16 / 14 | accessible | source-reported | published |
| 30 | https://lnkd.in/p/dtvf6Qcc | [7526263635829239809](https://www.linkedin.com/posts/karaligugan-m-197923300_cansat-inspace-aerospaceengineering-ugcPost-7526263635829239809-zoXn/) | karaligugan M (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Phoenix | Bharath Institute of Higher Education and Research | 2026-11-11 | 6 / 6 | accessible | source-reported | published |
| 31 | https://lnkd.in/p/d4uKyytx | [7526263347768451073](https://www.linkedin.com/posts/dr-vinita-verma-545785323_%F0%9D%97%95%F0%9D%97%B2%F0%9D%98%86%F0%9D%97%BC%F0%9D%97%BB%F0%9D%97%B1-%F0%9D%98%81%F0%9D%97%B5%F0%9D%97%B2-%F0%9D%97%96%F0%9D%97%BC%F0%9D%98%82%F0%9D%97%BB%F0%9D%98%81%F0%9D%97%B1%F0%9D%97%BC%F0%9D%98%84%F0%9D%97%BB-%F0%9D%9F%AD%F0%9D%9F%AC-ugcPost-7526263347768451073-mtY-/) | Dr. Vinita Verma (guest) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | — | — | 2026-11-11 | 13 / 13 | accessible | source-reported | published |
| 32 | https://lnkd.in/p/dCd3K_W5 | [7526261297873571840](https://www.linkedin.com/posts/iist-vihaan-inspace-ugcPost-7526261297873571840-Bax7/) | Indian Institute of Space Science and Technology (IIST) (institution) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | VIHAAN, the Rocketry Club at IIST | Indian Institute of Space Science and Technology (IIST) | 2026-11-11 | 3 / 3 | accessible | source-reported | published |
| 33 | https://lnkd.in/p/dHPiYCt9 | [7525573238354165760](https://www.linkedin.com/posts/claudio-ronald-823224332_aerospaceengineering-astroverse-solidfuelrocketry-ugcPost-7525573238354165760-nxx3/) | Claudio Ronald | No | Different event (Astroverse, Haldwani, 5 Oct 2026) | — | — | 2026-11-09 | 5 / 0 | accessible | — | held (editorial review) |
| 34 | https://lnkd.in/p/dJrrSj3C | [7525221654260703232](https://www.linkedin.com/posts/mallikarjuna-g-h-93b731338_inspace-narayanirocketrycup-modelrocketry-ugcPost-7525221654260703232-zAFP/) | Mallikarjuna G H (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | (unnamed Model Rocketry team) | Dayananda Sagar University | 2026-11-08 | 7 / 7 | accessible | source-reported | published |
| 35 | https://lnkd.in/p/dahp7AMk | [7526398539208515584](https://www.linkedin.com/posts/shivam-shukla-37612a409_inspace-modelrocketry-cansat-ugcPost-7526398539208515584-NTSD/) | Shivam Shukla (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | PSIT Vyomnauts | Pranveer Singh Institute of Technology (PSIT) | 2026-11-11 | 7 / 7 | accessible | source-reported | published |
| 36 | https://lnkd.in/p/dnKHqmdJ | [7526330304970809344](https://www.linkedin.com/posts/ramnesh-sahu_inspace-modelrocketry-cansat-ugcPost-7526330304970809344-0v1q/) | Ramnesh Kumar Sahu (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | PSIT Vyomnauts | Pranveer Singh Institute of Technology (PSIT) | 2026-11-11 | 12 / 12 | accessible | source-reported | published |
| 37 | https://lnkd.in/p/duNrbGr5 | [7526377778653409280](https://www.linkedin.com/feed/update/urn:li:activity:7526377778653409280/) | Vinodh Krishna D (student) | Yes, reposted by Dr. Vinod Kumar, FIE, FIETE | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Sairam Stratos | Sri Sairam Engineering College | 2026-11-11 | 9 / 9 | accessible | source-reported | published |
| 38 | https://lnkd.in/p/dXRdhae2 | [7526651554528006144](https://www.linkedin.com/posts/avantika-yadav-330461382_inspace-modelrocketrycompetition-psitvyomnauts-ugcPost-7526651554528006144-S_Ig/) | Avantika Yadav (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | PSIT Vyomnauts | Pranveer Singh Institute of Technology (PSIT) | 2026-11-12 | 8 / 8 | accessible | source-reported | published |
| 39 | https://lnkd.in/p/dAg2fpBT | [7526705301140426754](https://www.linkedin.com/posts/krishna-kumar-gaur-6498003a0_inspace-cansat-psitvyomnauts-ugcPost-7526705301140426754-oqi8/) | Krishna Kumar Gaur (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | PSIT Vyomnauts | Pranveer Singh Institute of Technology (PSIT) | 2026-11-13 | 4 / 4 | accessible | source-reported | published |
| 40 | https://lnkd.in/p/dcYuFqqw | [7526986928219377664](https://www.linkedin.com/posts/aditya-pandey-9a1811330_trishulii-teamvyoumnauts-inspace-ugcPost-7526986928219377664-oTVG/) | Aditya Pandey (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | PSIT Vyomnauts | Pranveer Singh Institute of Technology (PSIT) | 2026-11-13 | 8 / 8 | accessible | source-reported | published |
| 41 | https://lnkd.in/p/d9aTiggZ | [7526627389062148096](https://www.linkedin.com/posts/aadya-maheshwari_inspace-rocketry-cansat-ugcPost-7526627389062148096-0oAG/) | — | No | Unknown (not accessible) | — | — | — | 0 / 0 | restricted | — | restricted (editorial review) |
| 42 | https://lnkd.in/p/dsfD6bzd | [7526263031106940928](https://www.linkedin.com/posts/diya-khimani-909b15250_from-designing-and-building-to-presenting-ugcPost-7526263031106940928-2cZp/) | Diya Khimani (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team VayuSat | Dayananda Sagar University | 2026-11-11 | 5 / 5 | accessible | source-reported | published |
| 43 | https://lnkd.in/p/dAv7PSyB | [7524416457598787584](https://www.linkedin.com/posts/charan0007_cansat-cubesat-teamvayusat-ugcPost-7524416457598787584-GPnL/) | Charan Raj R (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team VayuSat | Dayananda Sagar University | 2026-11-06 | 16 / 16 | accessible | source-reported | published |
| 44 | https://lnkd.in/p/dgaCpUmE | [7525921887965655040](https://www.linkedin.com/posts/rekha-p-09763b434_inspace-modelrocketry-avionics-ugcPost-7525921887965655040-0MHC/) | Rekha P (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Aarohan | Bangalore Institute of Technology | 2026-11-10 | 7 / 7 | accessible | source-reported | published |
| 45 | https://lnkd.in/p/dqFNMz9P | [7528698727860117504](https://www.linkedin.com/feed/update/urn:li:activity:7528698727860117504/) | BITS Pilani, Hyderabad Campus (institution) | Yes, reposted by Arnav Arora | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | SEDS BPHC | BITS Pilani, Hyderabad Campus | 2026-11-18 | 8 / 6 | accessible | source-reported | published |
| 46 | https://lnkd.in/p/dfs7XGND | [7528492298326810624](https://www.linkedin.com/posts/arnav-arora-bb1609381_rocketry-aerospaceengineering-inspace-ugcPost-7528492298326810624-TMkr/) | Arnav Arora (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | SEDS BPHC | BITS Pilani, Hyderabad Campus | 2026-11-17 | 5 / 5 | accessible | source-reported | published |
| 47 | https://lnkd.in/p/dixPJyZ3 | [7529025204208123904](https://www.linkedin.com/posts/mitmanipal-mahe-teamparikshit-ugcPost-7529025204208123904-QoFC/) | Manipal Institute of Technology (institution) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Parikshit | Manipal Institute of Technology (MAHE) | 2026-11-19 | 2 / 2 | accessible | source-reported | published |
| 48 | https://lnkd.in/p/deZNAs6T | [7528742248180572160](https://www.linkedin.com/posts/happy-to-inform-you-all-that-team-djs-impulse-ugcPost-7528742248180572160-zE0E/) | Dwarkadas J. Sanghvi College of Engineering (institution) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | DJS Impulse | Dwarkadas J. Sanghvi College of Engineering | 2026-11-18 | 4 / 4 | accessible | verified | published |
| 49 | https://lnkd.in/p/dfNEfNQM | [7529230918520090624](https://www.linkedin.com/posts/anandaditya1512_iitpalakkad-inspace-narayanirocketcup-ugcPost-7529230918520090624-CkLX/) | Aditya Anand Mishra (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Mach-V | IIT Palakkad | 2026-11-19 | 6 / 6 | accessible | source-reported | published |
| 50 | https://lnkd.in/p/dBKEXv5z | [7529185270022234112](https://www.linkedin.com/posts/favian-fernandes-7b877533a_narayanirocketrycup-inspace-isro-ugcPost-7529185270022234112-o4MX/) | Favian Fernandes (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | (unnamed Model Rocketry team) | Dayananda Sagar University | 2026-11-19 | 7 / 7 | accessible | source-reported | published |
| 51 | https://lnkd.in/p/di__h28W | [7525547281522315265](https://www.linkedin.com/posts/bhuvan-sulegaon-79437740b_narayanirocketcompetition2026-teamaarohan-ugcPost-7525547281522315265-RQ1x/) | Bhuvan Sulegaon (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Aarohan | Bangalore Institute of Technology | 2026-11-09 | 3 / 3 | accessible | source-reported | published |
| 52 | https://lnkd.in/p/dBzvn9yZ | [7528785635143278592](https://www.linkedin.com/posts/director-mit-manipal-76295721b_team-parikshit-soars-high-at-in-space-can-ugcPost-7528785635143278592-VQ2F/) | Director MIT, Manipal (institution) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Parikshit | Manipal Institute of Technology (MAHE) | 2026-11-18 | 2 / 2 | accessible | source-reported | duplicate of 47 |
| 53 | https://lnkd.in/p/dtCgDFvQ | [7528824033778221056](https://www.linkedin.com/posts/yash-raj-898747366_rocketry-aerospaceengineering-inspace-ugcPost-7528824033778221056-aXJF/) | Yash Raj (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | SEDS BPHC | BITS Pilani, Hyderabad Campus | 2026-11-18 | 5 / 5 | accessible | source-reported | published |
| 54 | https://lnkd.in/p/dR3kwGNB | [7528105782308020226](https://www.linkedin.com/posts/omk4le_ssdf-can7usat-teamparikshit-ugcPost-7528105782308020226-q0sE/) | Om Kale (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Parikshit | Manipal Institute of Technology (MAHE) | 2026-11-16 | 4 / 4 | accessible | source-reported | published |
| 55 | https://lnkd.in/p/dFTtsnvU | [7529539973373689856](https://www.linkedin.com/posts/asmita-agarwal-0a068b336_inspace-can7usat-cgucan-ugcPost-7529539973373689856-33Kj/) | Asmita Agarwal (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team CGUCAN | C.V. Raman Global University | 2026-11-21 | 9 / 9 | accessible | verified | published |
| 56 | https://lnkd.in/p/d3e6DxwH | [7530233222085898240](https://www.linkedin.com/posts/debankur-pal-75abb0317_inspace-can7usat-cansat-ugcPost-7530233222085898240-VIXz/) | Debankur Pal (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team CGUCAN | C.V. Raman Global University | 2026-11-22 | 12 / 12 | accessible | verified | published |
| 57 | https://lnkd.in/p/dJ3RWVRv | [7530873011839852546](https://www.linkedin.com/posts/dr-suresh-ukarande_we-are-proud-to-announce-that-the-somaiya-ugcPost-7530873011839852546-3jk6/) | Dr. Suresh Ukarande (unknown) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Somaiya Space Research Project (SSRP) | Somaiya Vidyavihar University | 2026-11-24 | 5 / 5 | accessible | source-reported | published |
| 58 | https://lnkd.in/p/dB_2aNMi | [7530153347061059584](https://www.linkedin.com/posts/samridhi-yadav-824797403_can7usatindia2026-teamalbatross8-inspace-ugcPost-7530153347061059584-RVH-/) | Samridhi Yadav (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Albatross8 | JSS University | 2026-11-22 | 3 / 3 | accessible | source-reported | published |
| 59 | https://lnkd.in/p/dACcxRAf | [7532097568063778816](https://www.linkedin.com/posts/lavanya-r-7a60b62a8_inspace-can7usat-isro-ugcPost-7532097568063778816-lc7A/) | Lavanya R (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Astrasense Nexus | GSSS Institute of Engineering and Technology for Women | 2026-11-27 | 7 / 6 | accessible | source-reported | published |
| 60 | https://lnkd.in/p/dx-98kqc | [7532121132917878784](https://www.linkedin.com/posts/thrisha-v-335b81386_can7usat-inspace-isro-ugcPost-7532121132917878784-E3Jj/) | Thrisha V (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Astrasense Nexus | GSSS Institute of Engineering and Technology for Women | 2026-11-27 | 6 / 5 | accessible | source-reported | published |
| 61 | https://lnkd.in/p/d5Dd3Aui | [7532080184523657216](https://www.linkedin.com/posts/lavanya-r-7a60b62a8_inspace-can7usat-isro-ugcPost-7532080184523657216-27Lx/) | Lavanya R (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Astrasense Nexus | GSSS Institute of Engineering and Technology for Women | 2026-11-28 | 6 / 5 | accessible | source-reported | duplicate of 59 |
| 62 | https://lnkd.in/p/dsSSEFVG | [7532091376390512641](https://www.linkedin.com/posts/lavanya-r-7a60b62a8_can7usat-inspace-isro-ugcPost-7532091376390512641-OIHS/) | Lavanya R (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Astrasense Nexus | GSSS Institute of Engineering and Technology for Women | 2026-11-27 | 0 / 0 | accessible | source-reported | duplicate of 59 |
| 63 | https://lnkd.in/p/d6JG-mTD | [7532323718337892353](https://www.linkedin.com/posts/yeshwanth-gummideli-45239137a_inspace-modelrocketry-teamshakti-ugcPost-7532323718337892353-X-5G/) | Yeshwanth Gummideli (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team SHAKTI | Anurag University | 2026-11-28 | 5 / 5 | accessible | source-reported | published |
| 64 | https://lnkd.in/p/dDrKZxJD | [7529821490549186560](https://www.linkedin.com/posts/soumya-jain-b71a80349_inspace-cansatindia2026-ssrp-ugcPost-7529821490549186560-GTQk/) | Soumya Jain (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Somaiya Space Research Project (SSRP) | Somaiya Vidyavihar University | 2026-11-21 | 6 / 6 | accessible | source-reported | published |
| 65 | https://lnkd.in/p/dE-GZvSq | [7528105256350568448](https://www.linkedin.com/posts/tpo-spit_beyondtheclassroomspit-spit-spitmumbai-ugcPost-7528105256350568448-3Dev/) | S.P.I.T. Centre For Career Development (institution) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Altair | Sardar Patel Institute of Technology (S.P.I.T.) | 2026-11-17 | 3 / 3 | accessible | source-reported | published |
| 66 | https://lnkd.in/p/dDXJzrSg | [7532803298618167296](https://www.linkedin.com/posts/team-studsat-nmit-58a54844b_studsat-nmit-inspace-ugcPost-7532803298618167296-dlVV/) | TEAM STUDSAT NMIT (team) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team STUDSAT | Nitte Meenakshi Institute of Technology (NMIT) | 2026-11-29 | 6 / 6 | accessible | source-reported | published |
| 67 | https://lnkd.in/p/dJXuvFNf | [7532733489327108096](https://www.linkedin.com/posts/aditya-singh-393a59323_proud-to-announce-that-team-rocketry-dtu-ugcPost-7532733489327108096-1soj/) | Aditya Singh (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | Team Rocketry DTU | Delhi Technological University (DTU) | 2026-11-29 | 5 / 5 | accessible | verified | published |
| 68 | https://www.linkedin.com/in/mavp309/ | — (a member profile, not a post) | — | — | Unknown (not a post) | — | — | — | 0 / 0 | unavailable (HTTP 999) | — | restricted (editorial review) |
| 69 | https://lnkd.in/p/dZh3hqJG | [7532697648399818752](https://www.linkedin.com/posts/unnati-gupta-28347b3a2_inspace-isro-rocketry-ugcPost-7532697648399818752-GvIc/) | Unnati Gupta (student) | No | IN-SPACe Model Rocketry/CAN-7USAT India Student Competition 2026 | CU Jammu Astro | Central University of Jammu | 2026-11-29 | 6 / 5 | accessible | source-reported | published |


**1. Avionics and a link that held for hours** — Mahadeva .M  
Mahadeva M. worked on avionics and communication for a model rocket at the IN-SPACe Model Rocketry Competition. The post reports a strong radio link with about 98 percent packet reception over 4.5 hours, and a rocket that was launched and recovered.

**2. Team MACHZONE takes second place** — Karunya Institute of Technology and Sciences  
Karunya’s Team MACHZONE, from the Aerospace Department, placed second in Model Rocketry after clearing every technical stage to join the teams allowed to launch. The university reports 915 m above mean sea level, clean rocket–CanSat separation, parachute recovery, and telemetry and controls run from about 1 km away.  
Achievements: Runner-up, Model Rocketry (verified)

**3. Structures, simulation and parachutes** — Pragati  
Pragati describes the mechanical and structural side of the project: CAD models and 3D-printed prototypes, parachute design for recovery, shock and acceleration load simulations in SimScale and 3DEXPERIENCE, laser-cut parts designed for manufacture, load testing, and work on the PDR and CDR documents.  
Team link: Named as a Team VayuSat member in Charan Raj R’s post.

**4. Team Dyaus, national champions** — EC Dept Institute of Technology, Nirma University, Ahmedabad  
Nirma University’s EC Department celebrates Team Dyaus, first in Model Rocketry. Seven of its students were in the 14-member interdisciplinary team, handling communication, avionics, payload and software, and the department thanks the faculty member who mentored them.  
Achievements: First position, Model Rocketry (verified)

**5. The whole software stack behind a CanSat** — Atul Pathak  
As the only software member of NSUT’s Team Kalpana, Atul Pathak built the PyQt6 ground station with live telemetry, mapping and attitude views, flight software on a Teensy 4.1 with an eight-state flight machine, and NDVI crop-health sensing during descent. The CanSat received an “Excellent” grade.  
Achievements: “Excellent” grade (source-reported)

**6. Walked back by two farmers, 30 hours later** — Devansh gupta  
Devansh Gupta, software and avionics engineer for Team Skywards System (IPEC Ghaziabad), built the CanSat from a bare perfboard, with LoRa telemetry over about 1 km to the team’s own ground station. It landed far from the site and was brought back 30 hours later by two farmers, its data safe.

**7. Designing a CanSat’s parachutes** — NABHYA JANA  
Nabhya Jana worked in Team Astral’s recovery department at UPES Dehradun, designing the primary and secondary parachutes for the CanSat’s safe landing, and worked closely with the structures, telemetry, ground station and electronics teams. Evaluators rated the team’s work “Good”.  
Achievements: “Good” rating from the evaluators (source-reported)

**8. IN-SPACe announces the 2026 winners** — Dr. Vinod Kumar, FIE, FIETE  
IN-SPACe’s Dr. Vinod Kumar congratulates all 76 participating teams and lists the results. CAN-7USAT: Dr. M.G.R. Educational and Research Institute first, C.V. Raman Global University runner-up, BMS College of Engineering second runner-up. Model Rocketry: Nirma University first, Karunya runner-up, Delhi Technological University second runner-up, each with Best Team and Best Design awards.

**9. A front-row seat on launch day** — Ankit Gupta  
Ankit Gupta, Member Secretary for the Model Rocketry competition, reflects on the months of PDR, CDR and flight readiness reviews behind a few seconds of flight, the jury’s scrutiny and the launch partner’s pre-flight checks, and congratulates the leading teams.

**10. First prize in CAN-7USAT** — Saishanmugaraja V  
A mentor celebrates the Dr. M.G.R. Educational and Research Institute students who won the CAN-7USAT competition. Their CanSat was released from 1 km by drone, fell at about 5 m/s until its parachute opened, then made a stable, controlled descent.  
Achievements: First position, CAN-7USAT (verified)

**11. Bigger, tougher and more confident** — Yudhishtir J  
Yudhishtir J of IN-SPACe reflects on the 2026 finale: 43 CAN-7USATs and 18 model rockets launched, up from 24 and 13 a year earlier, and a new precision-landing objective. The post credits students with learning to manage teams, supply chains, funding and test regimes, not only hardware.

**12. Leading a team to an “Excellent” grade** — Utkarsh Gupta  
Utkarsh Gupta led JIIT’s Team Antfleet through the CAN-7USAT competition and came back with an “Excellent” grade. The post shares the credit with every team lead, and thanks the faculty who supported the team through the late-stage problems.  
Achievements: “Excellent” grade (source-reported)

**13. From BAJA SAEINDIA to student rocketry** — Dr K C Vora  
Invited to the four-day finale at the Pipraghat launch site, Dr K C Vora met organisers, student teams and the motor supplier, noted the TIVRA K-925 solid motor (1,550 N peak thrust, 2,500 Ns total impulse), and compares the initiative with the BAJA SAEINDIA student programme.

**14. A launch, a descent and hard lessons** — TEAM VIKRAM REC  
Rajalakshmi Engineering College’s Team Vikram fixed late problems with its ejection and parachute systems, passed technical inspection at the first attempt and launched with the required parachute deployment and a stable descent. Telemetry was lost in flight and the CanSat was not recovered, which the team treats as a lesson in reliability.

**15. “We are the national champions”** — Team Dyaus  
Team Dyaus from the Institute of Technology, Nirma University, won Model Rocketry after design reviews, technical evaluations and launch operations covering aerodynamics, propulsion, structures, avionics, telemetry, recovery and payload integration. The team thanks its four faculty advisors and its launch partner.  
Achievements: First position, Model Rocketry (verified)

**16. Mentoring a CanSat to launch day** — VATSALYA SRIVASTAVA  
As Team Albatross8’s mentor at JSS University, Noida, Vatsalya Srivastava coordinated the work that took the CanSat from design to a launch from about 1 km, a regulated descent with atmospheric data sent to the ground station, and safe recovery.

**17. Moments from the Narayani Rocketry Cup** — Manish Bajaj  
Manish Bajaj shares moments from the IN-SPACe Narayani Rocketry Cup 2026, the name under which the finale was locally organised at Tamkuhi Raj, Kushinagar, by the Shrinarayani Science Development Foundation.

**18. VIHAAN-02, a slender sounding rocket** — Indian Institute of Space Science and Technology (IIST)  
IIST’s rocketry club VIHAAN flew VIHAAN-02, a 175 cm solid-propellant sounding rocket on a K-class motor, with a length-to-diameter ratio of 14 and a low-shock, spring-based ejection system it designed itself. Launch shock cut telemetry during ascent and evening light prevented recovery, but post-flight analysis confirmed an altitude above 1 km, as simulated.

**19. Precision landing by parafoil** — Team Kalpana  
NSUT’s Team Kalpana reached the national finals with an “Excellent” grade. Its 1 kg CanSat used a parafoil with a landing algorithm, an in-house avionics PCB, ground control software written from scratch and a 3D-printed structure.  
Achievements: “Excellent” grade (source-reported)

**20. Custom avionics for an award-winning CanSat** — Anant Garg  
Anant Garg worked on Team JANUS’s avionics: designing and routing the main circuit board, bridging the electronics and the structure, and running repeated sensor and system tests to keep telemetry reliable in flight. The team won Best Design and finished in the top five.  
Achievements: Best Design Award, CAN-7USAT (verified); Top-five finish (source-reported)

**21. Best Team Award for Central University of Jammu** — Nishant Pallav  
Nishant Pallav shares the Central University of Jammu team’s Best Team Award in the CAN-7USAT competition, thanking the team’s faculty mentor and senior team leaders.  
Achievements: Best Team Award, CAN-7USAT (verified)

**22. Dreamed it, designed it, launched it** — Team Albatross8  
JSS University’s Team Albatross8 built a CanSat that brought mechanical, electronic and software systems into one platform, demonstrated autonomous descent and real-time telemetry, and was recovered after flight. The team’s work also earned newspaper coverage.

**23. Two parachutes, one shot at landing** — Tanishka Singh  
As CAD Lead for JIIT’s Team Antfleet, Tanishka Singh spent months refining the parachute design and deployment mechanism, which delivered a successful deployment, controlled descent and landing, and an “Excellent” grade.  
Achievements: “Excellent” grade (source-reported)

**24. Out of the river with 5,399 records** — Priyanshu Goswami  
Team Skywards System (Inderprastha Engineering College, Ghaziabad) saw both parachutes open in its V-shaped recovery configuration after release from about 1,000 m. The CanSat landed in a river and was recovered about 24 hours later, its electronics largely working and 5,399 data records saved on its SD card.

**25. Team JANUS wins Best Design** — Birla Institute of Technology and Science, Pilani  
BITS Pilani congratulates Team JANUS from its Hyderabad campus on the Best Design Award and a top-five finish. The brief: a 1 kg CanSat dropped from a drone at 1 km that deploys its descent system on its own at 600 m and sends live data all the way down.  
Achievements: Best Design Award, CAN-7USAT (verified); Top-five finish (source-reported)

**26. SUNSHINE and GARUDA** — Team Anantam Rocketry & Space Research (TARSR)  
Team Anantam Rocketry & Space Research (PCCoE, Pune) won the Best Design Award with SUNSHINE, a 1.79 m, roughly 15 kg rocket built entirely in-house on a TIVRA K-925 motor. It carried GARUDA, a 1 kg payload designed to demonstrate guided descent using reinforcement learning and terrain mapping.  
Achievements: Best Design Award, Model Rocketry (verified); Top-five finish (source-reported)

**27. A first campaign, rated “Excellent”** — Dr. Nidhi Tewari  
Faculty mentor Dr. Nidhi Tewari reports that Team Antfleet launched and recovered its CanSat and earned an “Excellent” grade for the launch, smooth descent and quick retrieval, in JIIT’s first-ever participation in the competition.  
Achievements: “Excellent” grade (source-reported)

**28. Mission success for Sairam Stratos** — Rohith G  
Rohith G led Sairam Stratos across every subsystem, with hands-on work on antenna development, LoRa communication, telemetry and ground-station integration. The team completed its mission and earned an “Excellent” grade.  
Achievements: “Excellent” grade (source-reported)

**29. From the banks of the Narayani** — Shrinarayani Science Development Foundation  
The Shrinarayani Science Development Foundation, local organiser of the finale, reports more than 700 participants in 76 teams from 17 states, with 43 CanSats and 18 model rockets launched at the Maa Narayani launch site in Tamkuhi Raj, and names Nirma University and Dr. M.G.R. Educational and Research Institute as the category winners.

**30. A lattice structure built to survive landing** — karaligugan M  
On Team Phoenix’s mechanical team at Bharath Institute of Higher Education and Research, Karaligugan M worked on structural assembly and vibration-damper integration for a triangulated cylindrical lattice structure, and picked up PCB design along the way. The CanSat deployed and was recovered without damage.

**31. Beyond the countdown** — Dr. Vinita Verma  
Watching the finale in Kushinagar, Dr. Vinita Verma writes about the held breath of the countdown and the joy of each launch, and about students who kept looking for solutions when things did not go to plan.

**32. A CanSat with a quadcopter backup** — Indian Institute of Space Science and Technology (IIST)  
IIST’s VIHAAN CanSat team sent continuous, error-free telemetry from 1 km through the whole descent. The design added a quadcopter-based secondary recovery system to the primary parachute; the structure stayed intact, the CanSat was recovered and onboard camera footage was post-processed.

**33. Held**  
Different event: a solid-fuel rocketry competition at Haldwani on 5 October 2026, organised by Astroverse. Not part of the IN-SPACe finale; needs an editorial decision before inclusion.

**34. 3D-printed, then wrapped in composite** — Mallikarjuna G H  
Mallikarjuna G H’s Dayananda Sagar University team reached the national finals and launched its TIVRA K-925-powered rocket, built to carry a 1 kg payload to about 1 km. The work covered rocket design, 3D-printed body parts with composite layup, avionics, recovery and testing.

**35. Avionics for a rocket and its CanSat** — Shivam Shukla  
Shivam Shukla, avionics and flight software engineer for PSIT Vyomnauts, wrote C++ state-machine flight software for both the TRISHUL II rocket and the KESHAV-SAT CanSat, designed multi-layer PCBs with LoRa telemetry and NavIC positioning, and ran an onboard machine-learning model for seed dispersal.

**36. TRISHUL II and KESHAV-SAT** — Ramnesh Kumar Sahu  
Ramnesh Kumar Sahu shares PSIT Vyomnauts’ trip to the finale with the TRISHUL II rocket and the KESHAV-SAT CanSat, thanking IN-SPACe, the launch partner, PSIT Kanpur, the faculty coordinator and the team mentors.

**37. Designing for additive manufacturing** — Vinodh Krishna D  
Vinodh Krishna D, structural lead for Sairam Stratos, describes applying design thinking and design for additive manufacturing to fit a 1 kg CanSat inside strict mass and size limits, through rapid prototyping, machining and structural validation over five months.

**38. Machine learning for seed dispersal** — Avantika Yadav  
Avantika Yadav built PSIT Vyomnauts’ image-classification model for KESHAV-SAT’s terrain-based seed dispersal, tackling the limits of running it on embedded hardware, and developed the front end of the ground control station for live rocket and CanSat monitoring.

**39. Telemetry, end to end** — Krishna Kumar Gaur  
Krishna Kumar Gaur spent eight to nine months on PSIT Vyomnauts’ telemetry for the rocket and CanSat, from data acquisition and onboard data handling to flight logic, and attended a six-day IN-SPACe Model Rocketry Workshop that ended with a launch.

**40. TRISHUL II, from the team lead’s side** — Aditya Pandey  
Team lead Aditya Pandey writes candidly about the pressure, setbacks and sleepless nights behind TRISHUL II, and about keeping a team motivated through uncertainty until the very last second.

**41. Held**  
LinkedIn shows this post only to signed-in members (sign-up wall) and the official embed returns 404. Needs the publisher or an editor to supply the content manually.

**42. From first sketches to the national stage** — Diya Khimani  
Diya Khimani of Team VayuSat traces the path from early design discussions and subsystem work to hardware integration, testing and presenting the CanSat, and values the chance to learn from industry experts and other teams.  
Team link: Named as a Team VayuSat member in Charan Raj R’s post.

**43. A CanSat built from scratch** — Charan Raj R  
Charan Raj R and Team VayuSat at Dayananda Sagar University took their CanSat from the first CAD sketch to a working system, through midnight debugging, a redesigned power budget and the first telemetry packet arriving at the ground station.

**44. Two years of avionics for Nakshatra** — Rekha P  
Rekha P built the avionics for Nakshatra, Bangalore Institute of Technology’s sounding rocket designed to reach 1 km and deploy a CanSat at apogee: the main flight computer, a backup and the CanSat electronics. Nakshatra flew well, though telemetry dropped shortly after launch.

**45. HAIL MARY, BITS Hyderabad’s first rocket** — BITS Pilani, Hyderabad Campus  
BITS Pilani, Hyderabad Campus, reports that HAIL MARY, a 176 cm, 15 kg-class rocket built by eight SEDS BPHC students over six months, cleared the technical evaluations and safety inspections, lifted off on 2 November and deployed its payload in flight.

**46. Fibreglass, fins and a childhood dream** — Arnav Arora  
Arnav Arora helped manufacture SEDS BPHC’s rocket structure, including the fibreglass composite body tube, the fibreglass fin can and an ASA 3D-printed nose cone, for a rocket declared fit for launch.  
Team link: Listed as a SEDS BPHC member in BITS Pilani, Hyderabad Campus’s post.

**47. Team Parikshit soars** — Manipal Institute of Technology  
Manipal Institute of Technology reports that Team Parikshit reached a peak altitude of 948.3 m, recovered its CanSat intact and retrieved 737 flight records with all 15 required telemetry fields, earning an “Excellent” assessment from the jury.  
Achievements: “Excellent” assessment (source-reported)

**48. DJS Impulse wins Best Team** — Dwarkadas J. Sanghvi College of Engineering  
Dwarkadas J. Sanghvi College of Engineering celebrates Team DJS Impulse’s Best Team Award. Registered in May 2026, the team worked through design reports, a model rocketry workshop, and the design, manufacture and testing of its rocket and CanSat.  
Achievements: Best Team Award, Model Rocketry (verified)

**49. Mach-V reaches 947 metres** — Aditya Anand Mishra  
Co-lead Aditya Anand Mishra describes how IIT Palakkad’s rocketry team Mach-V designed, built, tested and launched its rocket to 947 m, presented its work to the jury and the launch partner, and learned to coordinate subsystems under pressure.

**50. A spring-loaded nose-cone ejection** — Favian Fernandes  
On Dayananda Sagar University’s recovery and manufacturing team, Favian Fernandes worked on the spring-loaded nose-cone ejection mechanism, from CAD models to spring calculations, for a rocket that reached its 1 km target with good stability.  
Team link: Listed as a team member in Mallikarjuna G H’s post.

**51. Watching Nakshatra fly** — Bhuvan Sulegaon  
Bhuvan Sulegaon reflects on being part of Nakshatra, Team Aarohan’s low-altitude sounding rocket built to reach 1 km and deploy a CanSat: the outcome fell short of hopes, but seeing it fly was unforgettable.  
Team link: Team Aarohan and its institution are named in Rekha P’s post.

**52. Team Parikshit soars** — Director MIT, Manipal  
Same story as source 47; consolidated there.

**53. Three-tier recovery for HAIL MARY** — Yash Raj  
Yash Raj worked on SEDS BPHC’s avionics: parachute ejection, PCB design and a redundant sensor suite with onboard logging, feeding a three-tier recovery system of autonomous deployment at apogee, a manual radio override and a purely mechanical backup.

**54. Four milestones, one CanSat** — Om Kale  
Team lead Om Kale traces Team Parikshit through the PDR, CDR, flight readiness review and finale. The CanSat, shown with its flywheel and a real-time attitude display, was among the first launched and recovered, logged a 948.3 m peak and was found in a sugarcane field.  
Achievements: “Excellent” assessment (source-reported)

**55. Parachutes and parafoils for second place** — Asmita Agarwal  
Asmita Agarwal of Team CGUCAN worked on the CanSat’s parachute and parafoil assembly, deployment trials, steering and telemetry testing for controlled descent and targeted recovery. The team placed second.  
Achievements: Runner-up, CAN-7USAT (verified)

**56. On the podium at the first attempt** — Debankur Pal  
Debankur Pal focused on Team CGUCAN’s communication subsystem and on fabricating its parafoil. In its first CanSat competition, the team finished runner-up nationally.  
Achievements: Runner-up, CAN-7USAT (verified)

**57. A folding-wing glider for precision landing** — Dr. Suresh Ukarande  
The Somaiya Space Research Project (SSRP) team reached the final launch stage, sent its CAN-7USAT to 1 km and recovered it with telemetry. Its recovery combined a parachute with a folding-wing glider driven by electric ducted fans for controlled flight and precision landing.

**58. Ground station and flight software** — Samridhi Yadav  
Samridhi Yadav worked on Team Albatross8’s ground control station and flight software, from serial communication and telemetry handling to the dashboard. The team launched and recovered its CanSat and received an “Excellent” grade.  
Achievements: “Excellent” grade (source-reported)

**59. Making every subsystem talk** — Lavanya R  
Lavanya R led Astrasense Nexus from GSSS Institute of Engineering and Technology for Women, Mysuru, coordinating the integration of the ground station with the CanSat hardware, across wireless communication, embedded systems and the GUI, through PDR, CDR and flight readiness to the launch. The team received an “Excellent” grade.  
Achievements: “Excellent” grade (source-reported)

**60. Reliable power for a CanSat** — Thrisha V  
Thrisha V worked on Astrasense Nexus’s battery management system and power supply, keeping the CanSat’s electronics, sensors, telemetry and deployment mechanisms powered through every qualification stage.

**61. Making every subsystem talk** — Lavanya R  
Same story as source 59; consolidated there.

**62. Making every subsystem talk** — Lavanya R  
Same story as source 59; consolidated there.

**63. Team SHAKTI reaches 822 metres** — Yeshwanth Gummideli  
Anurag University’s Team SHAKTI launched its model rocket to 822.2 m, received and validated its telemetry, and saw its onboard mechanisms actuate as intended.

**64. Packing electronics into a can** — Soumya Jain  
As SSRP’s electronics lead, Soumya Jain designed and assembled the PCBs, planned where boards, batteries, camera, gyroscope, wings and ducted fans would sit in the tight space, and worked on the nichrome-wire release for the foldable wings.

**65. Lift-off for Team Altair** — S.P.I.T. Centre For Career Development  
SPIT celebrates Aryan Mayekar’s place in Team Altair, one of the teams selected to launch. On 2 November the rocket reached about 1 km, deployed its CanSat and came down safely on its parachute.

**66. PARTHA, from concept to launch pad** — TEAM STUDSAT NMIT  
Team STUDSAT of Nitte Meenakshi Institute of Technology took its sounding rocket PARTHA (NSLV-D2) from first concept through the Preliminary and Critical Design Reviews, fabrication and integration to its launch at Kushinagar. The students designed and built every subsystem themselves, from the airframe and propulsion integration to custom avionics, telemetry and recovery. The team thanks the three mentors who guided it from the first stage to after the launch.

**67. A four-year-old team on the national podium** — Aditya Singh  
Aditya Singh reports that Team Rocketry DTU finished as national second runner-up in Model Rocketry, in a field of 52 teams. Taking the rocket from concept to the launch pad meant work across aerodynamics, propulsion, structures, avionics, telemetry, recovery and payload integration, through the technical reviews to the final launch. The team, about four years old, thanks Thrust Tech India for its consistent backing.  
Achievements: Second runner-up, Model Rocketry (verified)

**68. Held**  
A LinkedIn member profile, not a post, and LinkedIn refuses automated access to profile pages (HTTP 999). Needs the link to the specific post, or content the member supplies.

**69. Rocketry beyond the classroom** — Unnati Gupta  
Unnati Gupta took part in the Model Rocketry grand finale with CU Jammu Astro, representing Central University of Jammu. The post describes rocketry as the meeting point of structures, aerodynamics, telemetry, payload and recovery, learned through teamwork and many iterations, and thanks the team’s two mentors and its faculty coordinator.

