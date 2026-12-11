# Cyber Warrior Command Center 2.0 — project context

Read this file first in any new session touching this repo. It exists so work on
this project doesn't have to be re-explained from scratch each time.

## How to deliver work — see the global rules

**Push to GitHub after each change is made**, once it is verified (the
owner's rule since 30 September 2026; until then this section said never
push). The global `/root/.claude/CLAUDE.md` sets the rules for every repo:
- say what is going live
- check GitHub afterwards
- author commits as Claude
- zip only when asked

`main` is what GitHub Pages serves, so a push is live to students. When
reporting a change, still say which files actually changed, separating what
the site needs to run from documentation and tooling.

## What this is

The master hub (`index.html`, plain HTML/CSS/vanilla JS, no build step, no
framework) for the **Cyber Warrior Program** — a family of independent
CompTIA study-resource sites the owner has built for their students. This is
the **successor to `Cyber-Warrior-Command-Center`** (the "1.0" repo), which
now redirects here (see "Redirect" section below). Don't confuse the two —
all future work happens in this repo.

Brand name already in use across the ecosystem: **"Cyber Warrior Program"**
(found in Port-Quiz's footer).

## Two-layer architecture (new in 2.0)

1. **This hub** — one page, all five subject areas, direct links to every
   quiz/sim/acronym site, with a search bar filtering across all of them.
2. **Standalone tile pages** — separate single-purpose repos, each a Royal
   Blue page with one colored tile matching this hub's tile colors, listing
   that subject's links only. Built so a teacher can hand a student exactly
   one tile's worth of links without pointing them at the whole hub.

| Subject | Standalone tile repo | Live URL |
|---|---|---|
| A+ Core 1 | A-Core-1-tile | https://rafikiscyent888.github.io/A-Core-1-tile/ |
| A+ Core 2 | A-Core-2-tile | https://rafikiscyent888.github.io/A-Core-2-tile/ |
| Network+ | Network-Tile | https://rafikiscyent888.github.io/Network-Tile/ |
| Security+ | Security-Tile | https://rafikiscyent888.github.io/Security-Tile/ |
| CySA+ | CySA-Tile | https://rafikiscyent888.github.io/CySA-Tile/ |
| Universal | Universal-tile | https://rafikiscyent888.github.io/Universal-tile/ |
| Face Off Games | Face-Off-Games | https://rafikiscyent888.github.io/Face-Off-Games/ |
| Interactive Labs | Interactive-labs | https://rafikiscyent888.github.io/Interactive-labs/ |
| Under the Hood Labs | Under-the-Hood-labs | https://rafikiscyent888.github.io/Under-the-Hood-labs/ |
| Supplementary Certs | Supplementary-Certs | https://rafikiscyent888.github.io/Supplementary-Certs/ |

Every tile/sub-tile in this hub's `index.html` has a "Full Tile ↗" button in
its header linking to the matching standalone repo above. This is the
established convention — if a new subject area or standalone tile gets
built, add both the direct links here **and** the "Full Tile ↗" button, and
add a matching table row above.

Design spec (owner-specified, do not change without asking):
- Page background: royal blue
- A+ tile: royal red, with two sub-tiles — Core 1 (royal green), Core 2 (royal purple)
- Network+ tile: royal green
- Security+ tile: royal yellow
- CySA+ tile: blood red (`--royal-blood: #8b0000`) — was royal orange until
  the owner asked for blood red
- Universal tile: royal purple
- Face Off Games tile: royal green — was royal teal (`--royal-teal: #0f766e`)
  until the owner asked for green. This is deliberately a REUSE: Network+ and
  the A+ Core 1 sub-tile are green too, so the grid now carries green in three
  places. The owner was told and chose it; do not "fix" it back.
- Interactive Labs tile: stainless steel (`--royal-steel: #bcc3c9`) — was a
  deep gold (`--royal-gold: #6d4c00`) until the owner said they did not like
  it and asked for stainless silver. It is the only NEUTRAL in the grid, and
  that is the point rather than an oversight: brushed metal reads as workshop,
  which is what the tile links to. Being light, it is the second DARK-TEXT
  tile after Security+ — it sets `--tile-text` to the dark token and flips its
  "Full Tile" pill scrim to the light pair. White on it is 1.6:1; do not put
  light text back on it.
- Under the Hood Labs tile: safety orange (`--royal-orange: #ff6a00`), added
  28 September 2026. Orange is outside the royal six, so the owner was shown
  three bright oranges as a preview and picked this one. It is BRIGHT, so it is
  the third DARK-TEXT tile after Security+ and Interactive Labs: `--tile-text`
  set to the dark token and the pill scrim flipped to the light pair. White on
  it is 2.68:1; do not put light text on it. It sits right after Interactive
  Labs, so the two lab tiles are together and the orange is kept away from
  Security+ yellow. Its five links are in the owner's order (A+ Core 1, A+
  Core 2, then Network+, then Security+, then CySA+) and that order is
  deliberate. A+ Core 2 Under the Hood Labs was added after Core 1 on 9
  October 2026, at the owner's request. The E4 Mafia Network (Network+) went
  between A+ Core 2 and Security Start-up Firewall on 11 October 2026: the
  owner's place for it (decided 9 October), added once its first slice
  (the home level's tickets and build mode) was live. Not to be confused with
  the old CySA+ royal orange (`#c2410c`), which was a deep burnt orange with
  white text and is gone.
- Supplementary Certs tile: indigo (`--royal-indigo: #4b0082`), added 16
  October 2026, at the owner's request ("the new tile called: Supplementary
  Certs ... The color of the new tile is Indigo"). Indigo is outside the
  royal six, so three indigos were shown as a preview on the real hub
  (classic #4b0082, deep #3730a3, bright #4338ca) and the owner picked the
  classic one: it is the most distinct from the Universal tile's royal purple
  (the bright one looked almost the same) and from the page's royal blue (the
  deep one is the same lightness). It is DARK, so it keeps the light
  lettering: white on it is 12.1:1. It sits LAST, after Face Off Games, where
  the owner put it, so nothing else moved. Its first link, at the owner's
  word, is Physical Security & Resiliency
  (https://rafikiscyent888.github.io/Physical-Security-and-Resiliency-Design-/,
  the PSRDM Study Hub: a study guide and test bank for the VA Physical
  Security and Resiliency Design Manual). It first went up as the address
  given, `.../Physical-Security-and-Resiliency-/`, which has no site behind
  it: the repo is `Physical-Security-and-Resiliency-Design-`. The owner
  found the link dead the same day; it was corrected after GitHub's own
  Pages deployment for that repo confirmed the real address. Its Full Tile
  page is the Supplementary-Certs repo, built the same day.
- Shane's Retake Planner button: bright silver-white (`--text-light`,
  #f5f7ff) with navy lettering (`--royal-blue-deep`), directly under the
  search bar, added 30 September 2026. The owner saw four previews (royal
  gold, silver-white, electric cyan, deep purple with a gold border) and
  picked silver-white, because it stands out most and shares no colour with
  any tile. It is a button, not a tile: it has no Full Tile page. It sits in
  the header, outside `#tile-grid`, so a search never hides it. It links to
  https://rafikiscyent888.github.io/Shane-s-Retake-Planner-2.0/, the retake
  planner named for Shane, its original owner.
- Mobile-friendly, single search bar filtering all links, footer disclaimer:
  "For educational purposes only. Not affiliated with, endorsed by, or
  sponsored by CompTIA®."

## The verify page (`verify.html`, `verify-list.json`): the hands-on proof pilot, live 11 December 2026

Built on the branch `save/proof-pilot`; live on `main` 11 December 2026 with the labs' pilot, after The E4 Mafia Network's last ticket (the owner, 7
December 2026: "Yes, pilot on E4 with Instructor 1 alone"; plan: https://claude.ai/artifact/SpwGhuG7e4gNufyTvhJhRk). Not linked from
`index.html`: a certificate prints the address, and its LinkedIn link opens it with the code filled in (`verify.html#code=...`).
- An employer types a certificate's code and the name on it. The page fingerprints the two together (SHA-256 of
  `"cwp-verify-v1|" + code + "|" + name`, both normalised: case, dashes, spaces and accented forms don't matter) and looks for it in
  `verify-list.json`. Found: genuine, the lab, the level's name, the tier, the day signed, by Instructor 1. Not found: says so, and why it
  might be.
- **The list holds no names.** Each line is `{f, lab, level, tier, date}` alone; the check fails on a line with anything else. A line is added
  when Instructor 1 issues a code (the labs' Instructor window shows the line to add). Nothing typed on the page is sent anywhere.
- The rules are a copy of The E4 Mafia Network's `js/proof/cert.js`; both are held to the same fingerprint vectors (its
  `tests/proof.test.js`, and `VECTORS` in `verify/verify-page.mjs`). Change one and both checks fail until the other matches.
- Easier reading uses the program's shared key, `cwp-easier-reading` ("1" on), so a choice made on a test bank holds here.
- `node verify/verify-page.mjs` drives it (fingerprints, genuine and Completed lines, misspelt names, a changed level, a list line whose level
  doesn't match its code, bad codes, no name, an unreachable list, privacy, easier reading, the `#code=` link, AAA on painted pixels on a desk
  and a phone with easier reading off and on and every answer shown, no sideways scroll); `--plant` runs 13 plants.

## The 15 original source repos (all under github.com/RafikiScyent888)

| Repo | Covers | Format | Item count |
|---|---|---|---|
| Core-1-Sims | A+ 220-1201 PBQ sims | 14 standalone HTML files, no data file | 14 sims |
| Core-1-quizzes | A+ 220-1201 quiz bank | Consolidated JSON in `index.html`, 23 sub-objectives | 403 questions |
| Core-2-Sims | A+ 220-1202 PBQ sims | 11 standalone HTML files, no data file | 11 sims |
| Core-2-quizzes | A+ 220-1202 quiz bank | Single 511KB `index.html`, JSON embedded | 619 questions |
| A-acronym-games. | A+ 1201 **and** 1202 acronyms (combined) | `data/acronyms.json` + duplicate `js/acronyms-data.js` | 202 acronyms |
| Network-Sims | Network+ N10-009 PBQ sims | 14 standalone HTML files, no data file | 14 sims |
| Network-Acronyms | Network+ acronyms | `data/acronyms.json`, 18 free-form categories | 135 acronyms |
| Network-quizzes | Network+ N10-009 quiz bank | `assets/questions.js`, 23-objective taxonomy, built via `tools/build-questions.mjs` | 507 questions |
| Security-Sims | Security+ SY0-701 PBQ sims | ~10 standalone HTML files, no data file | 10 sims |
| Security-Acronyms | Security+ acronyms | `data/acronyms.json`, intentional duplicate acronyms (MAC x3, PAM x2, etc.) | 334 acronyms |
| Security-Questions | Security+ SY0-701 quiz bank | `assets/questions.js`, full 28-objective SY0-701 blueprint | 773 questions (README says 514 — stale, see Known Issues) |
| CySA-Sims | CySA+ CS0-003 PBQ sims | 19 standalone HTML files, no data file | 19 sims |
| CySA-Acronyms | CySA+ acronyms | `data/acronyms.json` | 175 acronyms |
| CySA-questions | CySA+ CS0-003 quiz bank | `assets/data.js`, 4 domains / 19 sub-objectives / 362 free-text topic tags | 500 questions (master pool) + 13 legacy "Day" files in a different, likely-superseded format |
| Port-Quiz | Ports/protocols (all certs) | `data.js`, flat array | 26 ports, 6 secure-swap pairs |
| Windows-Linux-Commands | Windows/Linux/PowerShell commands | `data/acronyms.json` + duplicate `js/acronyms-data.js`, 8 categories | 82 commands |

All of these: plain static HTML/CSS/vanilla JS, no framework, no build
tooling required to serve (a couple have an *optional* Node script to
regenerate a data file offline — never required for the site to run).
GitHub Pages served from repo root on `main` in every case — no `/docs`, no
`gh-pages` branch, no GitHub Actions.

## Repos added after the initial survey

| Repo | Covers | Format | Item count |
|---|---|---|---|
| Cloud-aaS-Learning-Hub | Cloud service/deployment models (IaaS/PaaS/SaaS/On-Prem, Public/Private/Hybrid/Community, CASB/SASE/FaaS/DaaS/XaaS) — all certs | Hub + 7 standalone game pages, shared `js/data.js` + `js/common.js`, military "mission/drill" framing, elemental tile badge colors (Sun/Blue/Green/Lightning/Earth/Purple/Fire) | 13 glossary terms, 20 quiz questions, 24 blitz T/F items, 8 scenarios |
| A-Core-1-tile | Standalone Core 1 tile (see table above) | Single `index.html`, Royal Green tile, no JS | 3 links |
| A-Core-2-tile | Standalone Core 2 tile (see table above) | Single `index.html`, Royal Purple tile, no JS | 3 links |
| Network-Tile | Standalone Network+ tile (see table above) | Single `index.html`, Royal Green tile, no JS | 3 links |
| Security-Tile | Standalone Security+ tile (see table above) | Single `index.html`, Royal Yellow tile (dark text), no JS | 3 links |
| CySA-Tile | Standalone CySA+ tile (see table above) | Single `index.html`, Blood Red tile (`#8b0000`), no JS | 3 links |
| Universal-tile | Standalone Universal tile (see table above) | Single `index.html`, Royal Purple tile, no JS | 8 links (Port Quiz, Windows & Linux Commands, Patch Bay, Subnet Calculator, OSI Model Lab, IPv6 & EUI-64 Drills, CySA CVSS Center, Cloud Ops: Basic Training) |
| Subnet-Calculator-for-Network | IPv4 subnetting — calculator, reference and Class A/B/C practice drills | Single self-contained `index.html`, lifted verbatim from Patch Bay's `module--calc` | 1 module |
| OSI-Model | OSI model — encapsulation-journey diagram, seven-layer stack, searchable port table | Single self-contained `index.html`, lifted verbatim from Patch Bay's `module--ref` | 1 module |
| Face-Off-Games | Standalone Face Off Games tile (see table above) | Single `index.html`, Royal Green tile, no JS | 5 links (one live game per exam track) |
| Patch-Bay | Universal practice toolkit across A+, Network+ and Security+ — confirmed live and worked on directly in 2026-08 | Single self-contained `index.html` (~730KB), fonts and connector photos embedded as base64, no build step | 8 modules: Command Tester (dual shell + network sim), Subnet Calculator, OSI Model Lab, IPv6 & EUI-64 Drills, VLSM, IPv6 Reference & Compression, Binary/Hex, Cabling |
| CySA-CVSS-Center | CVSS vector reading plus firewall/SIEM/SOAR/EDR log correlation, kill chain and diamond model — CySA+ | Single `index.html` + three ES modules; one seeded generator builds a ground-truth incident per scenario and each tile renders a lens onto it, so every graded answer is computed from the rows actually shown | 15 generated incidents × 31 questions |
| Under-the-Hood-labs | Standalone Under the Hood Labs tile (see table above) | Single `index.html`, safety orange tile (dark text), no JS, plus `verify/page.mjs` | 5 links, in order: A+ Core 1 Under the Hood Labs, A+ Core 2 Under the Hood Labs, The E4 Mafia Network, Security Start-up Firewall, Veterans Overcoming the Odds SOC |
| Supplementary-Certs | Standalone Supplementary Certs tile (see table above) | Single `index.html`, indigo tile (`#4b0082`, light text), no JS, plus `verify/page.mjs` | 1 link: Physical Security & Resiliency |
| IPv6-Drills | IPv6 addressing and EUI-64 conversion — all certs | Single self-contained `index.html`, no question bank: every problem generated at render time | 16 drills |

`Subnet-Calculator-for-Network`, `OSI-Model` and `IPv6-Drills` are Patch Bay
modules pulled out onto their own pages, for handing a class one topic without
the other seven modules around it. A change to one of these modules in Patch Bay
should be copied across, and vice versa, or the two will drift.

**They are not all byte-identical to their Patch Bay counterparts, despite an
earlier version of this file saying so.** `IPv6-Drills` is verified different:
inside Patch Bay the drill styles derive every surface from `currentColor` via
`color-mix()` so the module picks up whichever circuit tile it sits in, while
the standalone page carries explicit `--v6-*` colour tokens of its own. The
drill logic and markup match; the palette layer does not. `Subnet-Calculator-
for-Network` and `OSI-Model` have not been checked either way — verify before
assuming a copy-paste will work.

Drift already bit once: the standalone `Universal-tile` sat at 5 links while
this hub's Universal tile had 6, because `Cloud Ops: Basic Training` was added
here and not there. Both are at 8 as of 2026-08. **A link added to a tile in
this hub has to be added to that tile's standalone repo in the same sitting**,
or the "Full Tile ↗" button sends students to a shorter list than the one they
just came from.

`Cloud-aaS-Learning-Hub`'s working name during development was
"Cloud-Ops-Basic-Training" — the owner renamed it at repo-creation time; use
the GitHub name in links.

## Redirect from Cyber-Warrior-Command-Center (1.0)

The owner chose to redirect the old repo rather than leave it live
independently. `Cyber-Warrior-Command-Center`'s `index.html` should contain
only a meta-refresh + JS redirect to this repo's live URL, with a visible
fallback link (for accessibility / if JS/meta-refresh is blocked). Do not
add real content back to the 1.0 repo — if the owner wants changes, they
belong here in 2.0.

## Known content issues (found during the 2026-07 survey, not yet fixed)

- **Security-Questions**: README claims 514 questions, actual bank has 773.
  Also `100 questions Sec + v3.html` (one of its legacy source files) is an
  unfinished stub — only 6 of the claimed 100 questions were ever written; the
  rest is a code comment saying they'd be added later. Only the real 6 made it
  into the live bank, so the bank itself is fine, but the legacy file is dead
  weight / misleading if anyone edits it expecting 100 real questions.
- **CySA-Acronyms**: entry `SNI` is defined as "SMS Notification Indicator"
  with a definition describing SOAP — likely should be "Server Name
  Indication" (TLS). Needs a manual fix.
- **Network-Acronyms**: `STP` appears twice with legitimately different
  meanings (Spanning Tree Protocol vs. Shielded Twisted Pair) under different
  categories — not a bug, but any concept-map merge must disambiguate by
  category, not acronym string alone.
- **Core-1-Sims** README lists 4 sims as "not yet uploaded" that are actually
  live and linked from `index.html` — stale doc, not a missing feature.
- **CySA-questions** carries two incompatible question schemas in one repo:
  the polished `assets/data.js` pool (500 Qs) and 13 older standalone "Day"
  HTML files that appear to be superseded duplicates (proven by a `source`
  field on data.js entries naming the day files they came from). The day
  files aren't linked from the site nav and may be safe to archive.
- **A-acronym-games.** has a few unpolished placeholder-style definitions
  (e.g. `DDOS`, `VNC`) that read like unfinished template text.
- Every acronym repo (Network, Security, CySA, Windows-Linux-Commands,
  A-acronym-games.) duplicates its data in two files (`data/*.json` and
  `js/*-data.js`) that must be hand-kept in sync — a real drift risk if
  either is edited alone.
- No repo has a shared progress/account system — each site's `localStorage`
  key is independent. A hub-level "you've completed X" tracker would need its
  own storage, not a read of each site's data.

## Cross-repo taxonomy mismatch (matters for any future concept map)

Each subject area's three repos (sims / acronyms / quizzes) use **different**
topic taxonomies today:
- Quizzes repos mostly have the most rigorous taxonomy (formal exam objective
  IDs: N10-009 has 23, 220-1201 has 23, SY0-701 has 28, CS0-003 has 19 —
  Core-2-quizzes and CySA-questions also carry a finer free-text `topic`/`sub`
  tag on top of the objective ID).
- Acronym repos use free-form `category` strings (or no category at all yet —
  Security-Acronyms and A-acronym-games. explicitly have no category field,
  per their own READMEs' "future enhancements" lists).
- Sims repos generally have **no taxonomy at all** — just a title and one-line
  subtitle per simulation, hardcoded in each dashboard's `index.html`.

Building a real cross-repo concept index means reconciling these three
schemes per subject, not assuming they already line up. See `CONCEPTS.md` in
this repo for what's been started so far.

## Working conventions for this repo

- This repo has no assigned feature branch from the owner — work directly on
  `main` unless told otherwise.
- Commit on `main`, and push after each verified change. See "How to deliver work" at
  the top of this file.
- Don't invent new tiles or reorder the color scheme without asking — the
  owner specified it exactly (see Design spec above).
- When adding a new subject area or standalone tile, update: this hub's
  `index.html` (direct links + "Full Tile ↗" button), the standalone-tile
  table above, and `README.md`'s linked-resources list — all three, every
  time, so they never drift apart.
- `verify/page.mjs` drives this page in Chromium: every tile has its Full
  Tile button, the Under the Hood tile's place, colour, lettering and link
  order, the search bar, AAA on painted pixels over the whole page on a desk
  and a phone (including hover and the search hint), no sideways scroll, and
  the Retake Planner button: its place, link, colour, visibility during a
  search, and contrast when hovered; the Supplementary Certs tile: last in
  the grid, indigo with light lettering, its Full Tile page, its link, found
  by the search, and AAA with its pill hovered. `--plant` runs 20 planted
  mistakes, every one caught. Not needed to run the
  site. When a tile is added, extend it. (Added 28 September 2026, when it
  also found the search hint at 4.67:1 and it was lifted to 8.0:1.)
- When adding new cross-repo synthesis work, extend `CONCEPTS.md` rather than
  creating new top-level docs — keep this the single source of truth so a
  future session doesn't have to rediscover it.
