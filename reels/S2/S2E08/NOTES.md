# S2E08 reel: Bringing the video closer (Netflix Open Connect: CDN)

Draft: `plan_in_depth/Episodes/S2E08_Netflix_Open_Connect_CDN_DRAFT.md` (draft v0, 2026-12-17).
Source: Netflix, "Open Connect" programme page, openconnect.netflix.com, read 17 Dec 2026 (a live page, so
the "as of" is the read date, draft §10). Footer: "Simplified, based on public sources, as of 17 Dec 2026.
Netflix, "Open Connect" programme page, openconnect.netflix.com."
Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 223 caption words.

## Order and how it connects

Hook (Friday night, half the city presses Play; where is it coming from?) -> interview question -> naive answer
(one big data centre) -> follow-up "how far?" -> where it breaks (whole internet, transit links providers pay
for, same show again and again, delay, peak-hour jams; OUR EXPLANATION) -> the fix named (a shop in every
neighbourhood = a CDN), shown on a map that first has every home fed from the far origin -> what a CDN does
(copies near you, filled ahead, a farther copy as backup; OUR EXPLANATION) -> the stat (Open Connect, over
1,000 ISPs, 60+ data centres) -> how Netflix does it (boxes inside the provider at no charge if it qualifies;
pre-filled before shipping, nightly fills over peering; two sites, one down, the other serves) -> the cost ->
in your interview -> your turn (both boxes fail: where from now? the draft's §9 question 3; answer not given).
S2E07 (before) ends on a cache race; this one keeps the "copy close to the reader" idea and moves it to video.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook1 | FRIDAY NIGHT. Player card "THE SAME NEW SHOW" with a pulsing Play button; 32 homes in a grid; on "Play" the button presses, turns to pause, "Playing", a progress bar starts; exactly half the homes (16) light up one by one; tag HALF THE CITY · THE SAME SHOW. |
| hook2 | Bar keeps filling; SHARP and SMOOTH pills on their words; on "Where" the player lifts away, a big amber "?" pops, dashed lines run from it to every lit home with dots travelling down them. |
| ask | THE INTERVIEW. Amber INTERVIEWER bubble types "How do you stream one show to a whole city?"; seven homes fade in on "whole city". |
| you | Cyan YOU bubble types "One big data centre. / Stream from there to everyone."; a Data centre node (ONE · BIG) pops on "big"; links fan out to the homes on "Stream", dots flow, homes light. |
| slip | Tag FOLLOW-UP: HOW FAR DOES EACH STREAM TRAVEL?; on "far" both YOU lines are struck through in red, the bubble turns red, the links go dashed amber. Mood red. |
| far | WHERE IT BREAKS + OUR EXPLANATION. Data centre (FAR AWAY) at the top, a long winding route with hop dots down to "Your provider · ISP", then five homes. One big dot tagged ONE STREAM crosses the whole route; tags THE WHOLE INTERNET, LONG TRANSIT LINKS, PROVIDERS PAY FOR THEM on their words; a trickle of streams follows. |
| jam | Streams multiply and turn amber (SAME SHOW · AGAIN AND AGAIN); on "Distance" buffering spinners on every home + DISTANCE ADDS DELAY; on "peak" the route turns red and thickens, the dots slow down and bunch, the ISP turns red; stamp JAMMED / AT PEAK HOURS on "jam", the ISP shakes. |
| name | THE FIX (green). Map: Origin (FAR AWAY) above three dashed neighbourhoods of four homes each, every home still fed by slow dots from the origin; "Stock a shop in every neighbourhood" types in; a Shop pops into each neighbourhood on "shop" / "every" / "neighbourhood" and its homes switch to short green hops; card THIS IS CALLED / CDN / content delivery network on "content"; the shops are renamed Edge. Poster frame. |
| cdn | WHAT A CDN DOES + OUR EXPLANATION. Each Edge gains "A COPY", tag COPIES NEAR YOU; on "filled" violet fill dots run origin -> edges, tag FILLED AHEAD OF TIME; on "farther" the right edge turns red (DOWN), its homes are fed by amber dots from the middle edge along dashed lines, tag FARTHER COPY AS BACKUP. |
| stat | NETFLIX · OPEN CONNECT, "THE PROGRAMME PAGE · AS OF DEC 2026". Card "Open Connect / NETFLIX'S OWN CDN"; pills BOXES INSIDE PROVIDERS · DIRECT PEERING AT EXCHANGES on "Open Connect"; on "Over" a card counts up to "Over 1,000 / internet service providers (ISPs) partner with Netflix"; card "60+ / Netflix data centres around the world with Open Connect Appliances"; a band of moving dots. |
| embed | INSIDE YOUR PROVIDER (green). Internet exchange (DIRECT PEERING) and Netflix (DATA CENTRES) at the top; a dashed outline "YOUR INTERNET PROVIDER'S OWN NETWORK" with six homes. A "Netflix box · OPEN CONNECT APPLIANCE" slides out from under the Netflix node into the provider on "go inside"; homes get short hops from it. Tags INSIDE THE PROVIDER'S OWN NETWORK, then NO CHARGE · IF THE PROVIDER QUALIFIES. |
| fill | FILLED AHEAD OF TIME. A six-slot shelf under the box fills slot by slot up to "ships" (PRE-FILLED BEFORE IT SHIPS); on "shows" the slots take six different colours (SHOWS FOR THAT AREA); on "topped" the provider dims to night (moon, NIGHT), a thin violet stream runs Netflix -> exchange -> box over the peering link, one slot is swapped; tags NIGHTLY FILLS AND UPDATES, OVER DIRECT PEERING. |
| fail | TWO SITES. The box slides left (SITE 1) and a second box pops (SITE 2) on "two"; on "goes" site 1 turns red (DOWN), its links fade red, the homes turn amber (SITE 1 DOWN), mood red; on "other" green links and dots from site 2 reach every home (SITE 2 SERVES YOU), mood green. |
| cost | WHAT IT COSTS (amber). Card: a building with a rack inside (blinking lights) "Hardware in other people's buildings / Netflix's side: the appliances, network design, monitoring and support". Card: a grid of show tiles with an amber "?" hopping between them, OUR EXPLANATION, "Guessing what each area will watch / a copy that isn't near you means a longer trip". |
| tips | IN YOUR INTERVIEW: three cards tick on their words: CDN in front of storage (CLIENTS → CDN → ORIGIN STORAGE) / How it fills (AHEAD OF TIME (PUSH) · FIRST REQUEST (PULL)) / What happens on a miss (GO TO A FARTHER COPY, OR THE ORIGIN). |
| twist | YOUR TURN (amber). "Your provider" outline with Netflix box SITE 1 and SITE 2 feeding one home; on "fail" both turn red with DOWN, links go dashed, the home turns amber; on "Where" an amber "?" and "Where does the show come from now?"; COMMENT YOUR ANSWER on "Tell"; NEXT EPISODE · S2E09 · CAPSTONE "Scale the v0". |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| Friday night, half the city presses Play on the same new show; where is it really coming from? | §1 Hook |
| "It starts right away, sharp and smooth" (the hook's "starts in a second", without the number) | §1 Hook |
| "One big data centre, stream from there to everyone" | §3 Naive approach |
| Every stream crosses the whole internet, over long transit links that providers (ISPs) pay for | §4, marked [ours] -> OUR EXPLANATION tag |
| The same show crosses those links again and again; distance adds delay; at peak hours the shared long links jam (congest) | §4 [ours] -> OUR EXPLANATION tag ("millions of times" left out: no number on screen) |
| A shop in every neighbourhood (the bakery stocking small shops overnight) | §5 analogy ([ours] per §10) |
| CDN = content delivery network | §5 / header "Concept" |
| Copies near users (the edge), filled ahead of time, a farther copy when the near one is down | §5 "What a CDN does [ours]" -> OUR EXPLANATION tag |
| Netflix, Open Connect, the programme page, as of Dec 2026 | header + §10 (read 17 Dec 2026) |
| "Netflix's own CDN" | header (concept CDN, anchor Open Connect) |
| Two parts: boxes inside providers; direct peering at Internet exchanges | §6 (embedded OCAs; SFI peering at Internet exchange points) |
| Over 1,000 ISPs partner with Netflix | §2 stat table |
| 60+ Netflix data centres around the world with Open Connect Appliances | §2 stat table; §6 |
| Netflix's boxes (embedded Open Connect Appliances) go inside the provider's own network | §6 part 1 |
| At no charge, to qualifying providers ("if they qualify") | §2 ("no charge … to qualifying ISP partners"); §6; shown as words, never a money figure |
| Direct peering at the exchange avoids transit (node sub DIRECT PEERING; OVER DIRECT PEERING) | §6 part 2 (SFI) |
| Each box is pre-filled before it ships, with content suited to that location ("shows for that area") | §6 "Filled before you press Play" |
| Topped up every night: nightly content fills and updates, over peering | §2 "nightly"; §6 |
| Boxes at two sites: if one is down, the other serves | §6 "Failover is designed in" |
| Hardware in other people's buildings; Netflix's side: appliances, network design, monitoring and support | §7 first bullet |
| Guessing what each area will watch; a copy not near you means a longer trip | §7 third bullet, [ours] -> OUR EXPLANATION tag |
| Interview checklist: CDN between clients and origin storage; how the edge fills (push / pull); what happens on a miss (farther copy or origin) | §8 items 1-3 |
| Both boxes at your provider fail: where does the show come from? | §9 question 3 (answer, Netflix appliances at Internet exchanges, §6, not said) |
| Next episode S2E09 "Scale the v0" (Capstone) | `S2E09_Capstone_Scale_The_V0_DRAFT.md` title |

Not used: the §4 quote of the page's aim ("the delivery of traffic that is served over a transit provider": it
would have been on screen under a second); BGP and the ISP's rack space / power / connectivity (§6: too much to
read in the five-second embed beat); "not always deployed" (§7 second bullet; the voice covers it as "if they
qualify"); §8 item 4 (what a CDN saves). No logos; Netflix only in plain type; our own diagrams. Homes, shelf
slots and dot counts are illustration, not data: the only counted thing is "half the city" = 16 of 32 homes.

## Checks

- `voice.py --check` + unprompted line-by-line Whisper (`_tools/voice_and_check.py`), round 1: two lines wrong
  unprompted: `cost` "Hardware in other…" heard as "hardware and other…" -> reworded "Hardware inside other…";
  `tips` "CDN in front" heard as "see DN in front" -> reworded "put a CDN in front" (anchors re-mapped).
  Round 2: all 16 lines heard as written, prompted and unprompted (Whisper writes "center", "neighborhood",
  "follow-up,"; spelling only). `say` gives Kokoro "data center", "neighborhood", "C D N"; captions keep
  the draft's British spelling.
- Stills of every beat (39 frames) looked at once, before video. Fixed:
  - ONE STREAM tag sat on the Data centre node at the start and under the ISP node at the end: shown only mid-route;
  - JAMMED stamp covered LONG TRANSIT LINKS / PROVIDERS PAY FOR THEM: those tags leave just before it lands;
  - stat beat was 3 s of one card and empty space: added the two-part pills (boxes inside providers · direct
    peering at exchanges, §6) on "Open Connect";
  - the Netflix box sat on top of the Netflix node, its wider label poking out: it now slides out from under the
    node and fades in as it clears it;
  - "Stock a shop in every neighbourhood" wrapped while typing: 50 px, one line;
  - cost cards and the provider's homes moved down to use the empty band.
  Changed beats re-checked in 12 stills (+2 for the box) before rendering.
- Counters: the only counter (Over 1,000) enters with "Over" and counts to 1,000 by "thousand"; it never sits at 0
  and no counter rolls under an equation.
- Full render's own sheet (`out/sheet.png`, one frame every 2.5 s): no overlaps, captions clear, picture changes
  every beat. `--half` skipped (machine shared).
- `_tools/after.py`: h264 1080x1920 30/1 + AAC, 77.17 s; loudness I -15.2 LUFS, LRA 1.5 LU; freezedetect
  (1.5 s): none.
- Unprompted Whisper on the mp4: matches the script word for word (only "center", "neighborhood", "follow up").

## Final render

`out/S2E08.mp4`: 1080x1920, 30 fps, 77.2 s (2,315 frames), 19.5 MB. Poster `out/S2E08_poster.jpg` = THIS IS
CALLED / CDN over the Origin -> three Edges map (t ≈ 34.1 s). Sheet `out/sheet.png` from the mp4.

## Unsure

- "It starts right away, sharp and smooth" is the draft's hook (§1) with "in a second" softened to "right away"
  so no time figure appears; still a narrative line, not a measured claim.
- "Netflix's own CDN" (stat card) is our wording for what the page describes; the draft frames Open Connect as
  the CDN example but does not quote the page calling it that.
- "Netflix's boxes go inside providers' own networks": the draft says embedded appliances are placed inside the
  ISP's network (the ISP gives rack space, power, connectivity); "Netflix's boxes" is shorthand for Netflix-provided
  appliances.
- The night fill is drawn Netflix -> exchange -> box (the page: peering is used for nightly fills); the exact
  path is our diagram.
- The twist's answer (Netflix appliances at Internet exchanges, §6) is hinted on screen by the exchange node in
  the Netflix beats but never said.
- The page is live: the draft asks for its figures (over 1,000 ISPs, 60+ data centres) to be re-checked on the
  publishing date.
