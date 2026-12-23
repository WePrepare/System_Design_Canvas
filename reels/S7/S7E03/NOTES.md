# S7E03 reel: "Design video streaming: the delivery side" (a full interview walkthrough)

Draft: `plan_in_depth/Episodes/S7E03_Design_Video_Streaming_Delivery_DRAFT.md` (draft v0, 2026-12-17).
Source line: "Netflix, Open Connect page; G. Kamboj (Hotstar), AWS re:Invent 2019. Walkthrough and estimates: ours."
(draft §10). As of: 17 Dec 2026 (the date the draft read the Open Connect page, §10). Voice: Kokoro `af_heart`,
speed 1.05, 15 lines, 214 words. `say` respellings: "45" -> "forty-five", "TVs" -> "T Vs", "ISPs"/"ISP" -> "I S Ps"/"I S P"
(the captions show the text). Next card: S7E04 "Design ride-hailing".

## Order and how it is built

Season 7 adds no new concept, so the reel plays one interview, phase by phase, while one whiteboard grows. It
uses S7E02's **interview clock** (S7E01's five phases, with the draft's minutes from its §2–§6 headings: CLARIFY 4
· ESTIMATE 3 · DESIGN 10 · SCALE 6 · FAILURES 4). The clock pops in just before Clarify; the active phase glows cyan
and fills while its lines play, and finished phases turn green with a ✓. The minutes are never added up.

Hook (§1): the interviewer types "Design Netflix.", and YOU answer that it is too big for 45 minutes and ask for
delivery. Upload, Encoding and Recommendations are struck out (§1, §2 scope), Delivery becomes THE SLICE, and a plain
generic player of our own (gradient, play button, progress bar) starts playing → **Clarify** (§2, OUR ASSUMPTIONS)
→ **Estimate** (§3, OUR ARITHMETIC · practice figures) → **Design** on the whiteboard (§4, OUR MODEL ANSWER): origin
object store with segments at several bitrates, the control plane on Play, edges inside the viewer's ISP, the
player's bitrate switch, then what Netflix publicly describes for Open Connect → **Scale** (§5) → **Failures** (§6)
→ **the trade-offs to say out loud** (§7) → in your interview (§8) → your turn (our practice question, not answered).

Callbacks, silent and short: ↩ S2E02 (Maglev's line rate, §3), ↩ S3E02 (the object-store pattern, §4.1),
↩ S2E08 (edges inside ISPs, §4.3), ↩ S5E05 (Hotstar, §5), ↩ S5E06 (start at a low bitrate, §6).

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook | Amber mood. SEASON 7 · INTERVIEW MASTERY, tag A FULL WALKTHROUGH. Amber INTERVIEWER bubble: a caret blinks, then types "Design Netflix." on "design". The generic player rises in, centred, and its play button pulses. |
| slice | On "Too" the player slides down and THE WHOLE PRODUCT tiles pop (Upload, Encoding, Recommendations, Delivery) with tag TOO BIG FOR 45 MINUTES. On "Say" a cyan YOU bubble types "Too big for 45 minutes. Can I take delivery?". On "pick" (neutral mood) the first three tiles dim and get struck through (OUT OF SCOPE), Delivery glows (THE SLICE). On "watching" the play button is pressed, a spinner flashes for a moment, the player plays (progress + buffer bars move, a light sweep), STARTS FAST pops; on "delivery" NEVER STALLS and ✓ SCOPE AGREED. |
| clar | The interview clock pops in; CLARIFY lights. CLARIFY · ASK FIRST, tag OUR ASSUMPTIONS. Rows slide in on their words, the current one glowing: Delivery only (NOT UPLOAD, ENCODING OR RECOMMENDATIONS); On demand (+ A NOTE ON LIVE PEAKS); Phones to TVs (SEVERAL BITRATES PER TITLE): phone, tablet, laptop and TV icons pop; Tens of millions at once (CONCURRENT STREAMS AT PEAK): a field of 56 dots lights and pulses; on "watching", Many countries (MANY ISPS): pins light on a small globe. Under them THE GOAL card: a small player playing, "Start fast", "Never stall", "Millions at once". |
| est1 | ESTIMATE lights. ESTIMATE · PRACTICE FIGURES, tag OUR ARITHMETIC. Card PEAK EGRESS: "10M streams" pops on "ten", "× 5 Mbps" on "five", "= 50 Tbps" on "fifty" (result shown as said, no rolling counter); segment dots flow out beside it. |
| est2 | Card ONE SERVER LINK: "10 Gbps" on "ten-gigabit" (MAGLEV'S LINE RATE · ↩ S2E02), a pipe with a few stream dots; "≈ 2,000" (STREAMS AT 5 MBPS) on "two" and the pipe fills with dots. On "So" a third card: → THOUSANDS OF MACHINES, a box ONE PLACE? whose 40 server squares light on "thousands", four clusters of viewer dots (VIEWERS, MANY COUNTRIES) and four long-haul links with dots flowing. On "too" (red mood) the box, its servers and the links turn red and slow; tag LONG-HAUL LINKS CAN'T CARRY IT ALL FROM ONE PLACE. |
| d1 | DESIGN lights (neutral mood). THE WHITEBOARD, tag OUR MODEL ANSWER. On "origin" the Object store (ORIGIN) pops; on "title" one solid bar (a title) fills its MID row; on "cut" the bar splits into six segments (SMALL SEGMENTS); on "several" HIGH and LOW copies slide out above and below (cyan / teal / amber). Panel row 1: Object store = the origin (EACH TITLE: SMALL SEGMENTS, SEVERAL BITRATES · ↩ S3E02). |
| d2 | The Player pops (its own small generic screen, progress bar, quality chip, SPEED meter). On "control" the Control plane (APP SERVICE) pops with its link; a request dot runs Player → Control plane; on "account" ✓ ACCOUNT; on "manifest" a chip MANIFEST + EDGE 1 travels back to the player; on "edge" Edge server (ISP SITE 1) pops, and the segments start flowing Edge 1 → Player (a brief spinner, then playing). Row 2: A control plane, on Play (CHECKS THE ACCOUNT → MANIFEST + WHICH EDGE). |
| d3 | On "near" Edge server (ISP SITE 2) pops; on "inside" a dashed box THE VIEWER'S ISP draws round both edges and the player; on "serve" the Edge 1 → Player link pulses. Row 3: Edge servers near viewers (IDEALLY INSIDE ISPS · SERVE SEGMENTS · ↩ S2E08). |
| abr | On "measures" the SPEED meter fills (green) and the player glows. On "drops" (red mood) the meter falls red, the link thins and goes red, segments thin out. On "lower" (green mood) the arriving segments turn amber, the chip switches HIGH → LOW, ✓ NO STALL. Row 4: The player adapts (MEASURED SPEED → BITRATE · GENERAL BACKGROUND). In the origin, the row being sent glows segment by segment from here on. |
| oc | Card WHAT NETFLIX DESCRIBES · OPEN CONNECT: "Open Connect" (on "Open"), "Pre-filled for each location, before shipping" (on "appliances"), "1,000+" ISP partners with appliances embedded inside (on "thousand"; tag 1,000+ ISP PARTNERS on the ISP box), "Nightly fills and updates" (on "nightly": a moon badge, amber fill segments run Origin → both edges), "Peering at Internet exchanges" and the Internet exchange node (PEERING · APPLIANCES) with its links (line end). The speed meter recovers; the chip goes LOW → MID. |
| scale | SCALE lights. 10× THE SUBSCRIBERS. "×10" badge on the player (on "ten"); the edge servers become stacks + MORE (on "more"); the ISP box glows, tag MOST BYTES STAY IN THE ISP (on "deeper"); moon + amber fills again (on "pre-filled"). Rows: More edges, deeper in networks (SO MOST BYTES NEVER LEAVE THE ISP); Predict, pre-fill in quiet hours (OPEN CONNECT DOES NIGHTLY FILLS); at the line end Live: pre-warm before the event (SCALE ON CONCURRENCY, NOT CPU · HOTSTAR · ↩ S5E05). Chip back to HIGH. |
| fail | FAILURES lights. On "dies" (red mood) Edge 1 turns red with ✕, shakes, its link goes dark, stamp EDGE DIES. On "Traffic" (green mood) the stream moves to Edge 2 (green). On "then" Edge 2 also ✕ (BOTH DOWN); on "Internet" the stream comes up from the Internet exchange (green). On "slows" (amber mood) the Control plane turns amber (SLOW) and a chip NEW PLAY · WAITS spins; on "Playing" (green mood) ✓ STILL PLAYING on the player, whose progress never stopped. Rows: Edge dies → another site; Both ISP sites → Internet exchange; Control plane slow → playing carries on (ONLY NEW PLAY PRESSES WAIT · START LOW · ↩ S5E06). |
| trade | All five phases ✓ (amber mood); the edges are back. SAY IT OUT LOUD · THE TRADE-OFFS. On "pre-filling" amber fill segments run to the edges; Pre-filling spends storage on guesses (AND BANDWIDTH · A MISS COSTS A LONGER TRIP); on "guesses" a red dot takes the long dashed path Origin → Player, tag MISS → A LONGER TRIP. On "Small" the stream turns to many small, fast segments; Small segments switch faster (AND CACHE WELL · BUT ADD REQUEST OVERHEAD); tag + MORE REQUESTS on "add". At the line end: AND ONE MORE: Hardware inside partners' networks needs agreements and support. |
| intv | Neutral mood, the stream flows. IN YOUR INTERVIEW, rows tick on their words: Name the slice (DELIVERY, NOT ALL OF NETFLIX) — the ISP box turns green; Get agreement (ASK BEFORE YOU DRAW); Go deep on it (SEGMENTS · EDGES · THE NUMBERS) — every node lights in turn. **Poster frame** (0.1 s before the line ends). |
| turn | Amber mood. YOUR TURN, tag PRACTICE QUESTION: "A new season drops tomorrow, everywhere." / "What do you pre-fill tonight, and where?" (on "What"); the edges and the exchange turn amber and fill segments + the moon run again (on "pre-fill"); TELL ME IN THE COMMENTS (on "Tell"); NEXT EPISODE · S7E04 / Design ride-hailing (after "comments"). |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| "Design Netflix."; too big for 45 minutes; good candidates say so, then pick a slice; delivery is the slice that decides whether people keep watching | §1 Hook |
| Play should start fast and never stall, for millions at once (STARTS FAST, NEVER STALLS, THE GOAL card) | §1 |
| Out of scope: upload, encoding, recommendations; ✓ scope agreed / "Get agreement" / "Ask before you draw" | §2 (scope), draft header ("Uploading, encoding and recommendations are out of scope"), writing note ("ask the interviewer to agree that scope"), §8 |
| Phases and minutes: Clarify 4, Estimate 3, Design 10, Scale 6, Failures 4 | §2–§6 headings; phase names as in S7E01/S7E02 |
| Clarify: delivery only; on demand with a note on live peaks; phones to TVs, several bitrates per title; tens of millions of concurrent streams at peak; many countries, many ISPs | §2, **[ours]**; tagged OUR ASSUMPTIONS |
| 10M concurrent streams × 5 Mbps = 50 Tbps peak egress | §3, **[ours, practice figures]**; tagged OUR ARITHMETIC · PRACTICE FIGURES. Check: 10,000,000 × 5 Mbps = 50,000,000 Mbps = 50 Tbps |
| One 10 Gbps server link (Maglev's line rate, ↩ S2E02) ≈ 2,000 such streams | §3, **[ours]**. Check: 10,000 Mbps ÷ 5 Mbps = 2,000 |
| Thousands of machines; the long-haul links can't carry it all from one place ("too much for one place" in the voice) | §3, **[ours]** |
| Object store = origin, each title as many small segments at several bitrates; ↩ S3E02 | §4.1 |
| Control plane (Application Service): on Play, checks the account, returns a manifest + which edge server to use | §4.2 (and §9 Q2) |
| Edge servers close to viewers, ideally inside ISPs, serve segments; ↩ S2E08 | §4.3 |
| The player measures speed and switches bitrate; bandwidth drops → next segment at a lower bitrate | §4.4, **[ours, adaptive bitrate as general background]**; the panel row says GENERAL BACKGROUND and the board is tagged OUR MODEL ANSWER |
| Fill path: content copied to edges ahead of time (the amber fill segments) | §4.5 |
| Open Connect: appliances embedded inside 1,000+ ISP partners; pre-filled for each location before shipping; nightly fills and updates; peering at Internet exchanges | §4 (what Netflix publicly describes for Open Connect, S2E08) |
| ×10 subscribers: more edges, deeper in networks, so most bytes never leave the ISP | §5, **[ours]** |
| Predict and pre-fill in quiet hours (Open Connect does nightly fills) | §5 |
| Live: pre-warm before the event, scale on concurrency, not CPU (Hotstar, ↩ S5E05) | §5 |
| An edge dies → traffic moves to another site, then to appliances at Internet exchanges if both ISP sites fail ("as Open Connect's page shows") | §6 first bullet |
| Control plane slow → streams already playing continue (segments come from edges); only new Play presses suffer; start at a low bitrate (↩ S5E06) | §6 second bullet, **[ours]** (the panel label says "then ours") |
| Pre-filling spends storage and bandwidth on guesses; a miss costs a longer trip | §7, **[ours]** |
| Small segments help switching and caching, but add request overhead | §7, **[ours]** |
| Hardware inside partners' networks needs agreements and support | §7, **[ours]** |
| In your interview: name the slice, get agreement, then go deep on it (sub-lines: delivery not all of Netflix; segments, edges, the numbers) | §8 (and §9 recap for the sub-lines) |
| Your turn: a new season drops tomorrow, everywhere; what do you pre-fill tonight, and where? | our practice question, built on §4.5 (fill path), §5 (predict and pre-fill, nightly fills) and §7 (pre-fill on guesses); the answer is not given |
| "ISP SITE 1/2", "EDGE 1", "Upload/Encoding/Recommendations/Delivery" tiles, HIGH/MID/LOW, "APP SERVICE", viewer clusters, the generic player | ours: illustrative labels, no claim (HIGH/MID/LOW stand for "several bitrates"; no bitrate values are claimed) |
| Next episode · S7E04 "Design ride-hailing" | the coordinator's brief and the series plan |

Left out on purpose (time): the live-spike numbers in the voice (Hotstar's 1M+ viewers per minute and the 25.3M
peak, §3; a line was cut to keep the reel under 90 s; Hotstar stays as the Scale row's pre-warm point); "60+ Netflix
data centres" (§4); "a spike beats the forecast → shed non-critical features" and "P0 services must be always up"
(§6 third bullet); Dropbox's Magic Pocket details (only the ↩ S3E02 callback is kept, so the source line doesn't
cite it).

## Checks (23 Dec 2026)

- **Final:** `out/S7E03.mp4`: 1080x1920, 30 fps, h264 + aac, **88.13 s** (2,644 frames), no page errors. Poster
  `out/S7E03_poster.jpg` = 0.1 s before the end of "intv": the whole delivery design (origin with three bitrate rows,
  control plane, two edges in the ISP box, Internet exchange, player) with the three interview rows ticked.
- **Voice, round 1:** 240 words came out at 96.5 s (over 90), and the unprompted read-back heard "added a minute" as
  "at it a minute" and "fill" as "feel". Cut to 214 words: the live-peak line went (Hotstar stays as the Scale row's
  pre-warm point), the hook and the interview close got shorter, "fill" became "pre-fill". **Round 2:** 88.1 s; primed
  and unprompted checks both hear every line as written (only homophones: "and object store", "ISPS", "TVS").
- **Stills before video:** 30 page stills (two per line), then 14 of the changed beats. Fixed: the hook had an empty
  band between the bubble and the player (the player now starts centred and slides down when the tiles arrive); the
  fifth clarify row ("Many countries") came after the line ended (now on "watching"); the player showed a spinner
  for about 5 s while the control plane spoke, which read as a stall (it now starts as soon as the manifest lands,
  and "serve" pulses the link); "+ more", "1,000+ ISP partners", "most bytes stay in the ISP", "+ more requests" and
  "both down" sat on top of labels or nodes (moved to the ISP box's lower edge or below the edges); "small
  segments" touched the LOW row; the Open Connect card sat empty for 3 s (a title now arrives on "Open"); the turn
  question text was stale and its two lines overlapped.
- **mp4 sheet** (every 2.5 s): a different picture in every tile, nothing past the 70 px margins or out of the
  y 230-1410 band, captions never covered, the footer two lines.
- **Unprompted Whisper on the mp4** (faster-whisper small, no prompt, under the kit lock): the script word for word,
  apart from the spellings "TVS" and "ISPS".
- **Loudness:** ebur128 on the mp4: integrated -15.1 LUFS, LRA 2.0 LU.
- Something moves throughout: typing bubbles, the pulsing play button and the playing player, the clock hand and phase
  fills, lighting dot fields and pins, flowing egress and stream dots, the segment row being sent, the speed meter,
  fill segments, failover streams, the long-trip dot, the spinning NEW PLAY chip.
- Counters: no number rolls; each pops whole on its word (10M, 5 Mbps, 50 Tbps, 10 Gbps, ≈ 2,000, 1,000+).

## Unsure / for a person

- The draft is a v0 draft ("a person must re-open the sources and tick the checklist"); every Open Connect fact here
  comes from the draft's §4/§6, not a fresh read of the page.
- "Too much for one place" in the voice compresses §3's "the long-haul links between regions can't carry it all from
  one place"; the screen tag carries the full wording.
- "≈ 2,000 streams at 5 Mbps" is shown as a result (the draft's "~2,000 such streams"). "Thousands of machines" is
  kept as the draft says it; the reel never shows 50 Tbps ÷ 10 Gbps as a single figure.
- The interviewer's agreement (✓ SCOPE AGREED) is staged from the draft's writing note ("ask the interviewer to
  agree that scope"); the walkthrough is ours.
- The player's recovery from LOW back to MID and HIGH as speed returns is general adaptive-bitrate behaviour (the
  draft's [ours] background), not a Netflix claim.
- The voice says "Netflix's Open Connect: appliances inside over a thousand ISP partners"; the draft says "embedded
  appliances inside 1,000+ ISP partners". The screen says "1,000+ ISP partners with appliances embedded inside".

## Kit ideas (not applied: kit/ is shared)

- S7E02's interview clock is now used twice (S7E02, S7E03); a shared `clock()` helper in the kit would keep Season 7's
  phases identical across episodes.
