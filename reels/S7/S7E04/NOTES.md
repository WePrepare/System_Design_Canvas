# S7E04 reel: "Design ride-hailing" (a full interview walkthrough)

Draft: `plan_in_depth/Episodes/S7E04_Design_Ride_Hailing_DRAFT.md` (draft v0, 2026-12-17).
Source line: "Uber blog: H3 (Brodsky, 2018); Schemaless (Thomsen, 2016); Fulfillment Platform (2021). Walkthrough: ours."
(draft §10). As of: "2016, 2018 and 2021" (draft §10, "As of"). Voice: Kokoro `af_heart`, speed 1.05, 18 lines, 212 words.
`say` respellings: "45" -> "forty-five", "H3" -> "H three", "ID" -> "I D", "20" -> "twenty" (the captions show the text).
The last page episode of the series (S7E05, S7E06 are backlog), so it ends on a **series end card**, not a Next card:
"That's the series." + "Start again · S1E01 · You tap Order. What actually happens?".

## Order and how it is built

Season 7 adds no new concept: one interview plays phase by phase while one whiteboard grows. The **interview clock**
is S7E03's (S7E01's five phases, the draft's minutes from its §2–§6 headings: CLARIFY 4 · ESTIMATE 3 · DESIGN 10 ·
SCALE 6 · FAILURES 4). It pops in just before Clarify; the active phase glows cyan and fills while its lines play;
finished phases turn green with a ✓. The minutes are never added up or spoken.

Hook (§1): the interviewer types "Design Uber."; YOU says it is too big for 45 minutes and asks for the core loop.
The whole company as five tiles (Riders, Drivers, Maps, Prices, Payments); Maps is struck (NOT ROUTING, §2); the
core loop (find a driver, agree a trip, bill it once, §1) plays on a plain generic phone of our own (dark map, square
car dots, a pin, a "Request" button; no app styling copied). → **Clarify** (§2, OUR ASSUMPTIONS) → **Estimate** (§3,
OUR ARITHMETIC: the method only, no figures, because the draft gives none and says not to reuse S4E10's) →
**Design** on the whiteboard (§4, OUR MODEL ANSWER): a generic city map with our own hexagon grid, drivers streaming
locations, matching from a cell and its ring, surge per hexagon, a sharded trip store that fires billing → **Scale**
(§5) and the old stack's limit → **Failures** (§6): two trips at once, sagas vs Cloud Spanner, billing exactly once
→ **the trade-offs out loud** (§7) → in your interview (§8) → your turn (our practice question, not answered) →
series end card.

Callbacks, short and silent (tags only): ↩ S4E05 (H3, the map tag and design row 1), ↩ S5E07 (the saga quote),
↩ S2E06 (Schemaless), ↩ S4E07 (hot cells), ↩ S6E07 (the benchmark), ↩ S5E04 (idempotency), ↩ S4E10 (the
estimate method).

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook | Amber mood. SEASON 7 · INTERVIEW MASTERY, tag A FULL WALKTHROUGH. Amber INTERVIEWER bubble: a caret blinks, then types "Design Uber." on "design". The generic phone rises in, centred: car dots drive the roads, a rider pin pulses, the Request button breathes. |
| slice | On "Too" the phone slides down-left into its slot; THE WHOLE COMPANY tiles pop (Riders, Drivers, Maps, Prices, Payments); tag TOO BIG FOR 45 MINUTES pops on "45". YOU bubble types "Too big for 45 minutes. Can I take the core loop?". On "core" (neutral mood) Maps dims, is struck, NOT ROUTING; on "loop" the other four glow. THE CORE LOOP rows tick in on their words: 1 Find a nearby driver (REQUEST → MATCH) — the phone shows "Finding a driver…", then "Driver found", one car turns green; 2 Agree a trip (NEVER LOSE IT) — a green route draws and the car drives it; 3 Bill it once (NEVER DOUBLE-BILL IT) — "Paid ✓ · BILLED ONCE". |
| clar | The clock pops; CLARIFY lights. CLARIFY · ASK FIRST, tag OUR ASSUMPTIONS. Rows slide in: Core loop only (REQUEST, MATCH, TRIP, PAYMENT · NOT ROUTING, NOT ETAS IN DEPTH); Many cities (DESIGN PER CITY OR REGION) with pins lighting on a small globe; Surge pricing (WHEN DEMAND EXCEEDS SUPPLY) with a DEMAND bar outgrowing SUPPLY. On "never" the card CONSISTENCY NEEDS: A driver / NEVER ON TWO TRIPS (a car linked to Trip A ✓ and, on "two", Trip B struck red ✕); on "driver" A trip / BILLED ONCE (Trip → Bill, green on "trips"). |
| est | ESTIMATE lights. ESTIMATE · THE METHOD, tag OUR ARITHMETIC. Card LOCATION WRITES PER SECOND: "Drivers (COUNT)" + ASK on "ask", "÷ Seconds (PER UPDATE)" + ASK on "seconds", "=" on "divide", "Writes / s (LOCATION WRITES)" on "location". A road of cars pings on the update rate; from "divide" the writes arc into a Location service box whose bar pulses. ↩ S4E10 SHOWS THE METHOD. No figures. |
| est2 | Card TWO KINDS OF DATA. On "high-volume": Locations (HIGH VOLUME · SHORT-LIVED) — dots flash in and fade, all over. On "low-volume": Trips (LOW VOLUME · PERMANENT) — blocks drop in one by one and stay stacked. |
| d1 | DESIGN lights. THE WHITEBOARD, tag OUR MODEL ANSWER. A plain city map (roads, a river) with 14 drivers; on "Drivers" the Locations node (CELL → DRIVERS · IN MEMORY) pops and every driver pings; writes fly from drivers to the node. On "cells" our hexagon grid draws in from the centre and cells holding drivers tint; IN MEMORY on "memory"; tag UBER'S H3 · HEXAGONS · ↩ S4E05 on "H3". Row 1: Locations → cells, in memory (H3 HEXAGONS · NEIGHBOURS VIA KRING · ↩ S4E05). |
| d2 | On "rider" a rider pin drops; on "requests" Matching (NEARBY CELLS → RANK → OFFER) pops and a request dot runs to it; on "search" a query runs Matching → Locations and the rider's cell turns green; on "neighbours" its six neighbours light and three drivers in them pulse; on "rank" chips 1, 2, 3; on "offer" a green dashed OFFER line to driver 1, who turns green. Row 2: Match from a cell + neighbours (RANK THE CANDIDATES · OFFER THE TRIP). |
| d3 | On "Surge" Pricing (SUPPLY VS DEMAND, PER HEXAGON) pops; on "Count" the quote tag "SUPPLY AND DEMAND IN HEXAGONS" and row 3 Price per hexagon (SUPPLY VS DEMAND · SURGE · AS THE H3 POST SAYS); on "demand" violet rider dots gather in four cells; on "hexagon" those cells turn amber, SURGE. |
| d4 | On "Trips" the Trip store (DURABLE · SHARDED BY TRIP ID, three shards) pops; on "sharded" a trip record drops from Matching into a shard, which lights on "ID". On "Finishing" driver 1 drives to the rider, then both ride a green line to a flag. On "fires" Billing (ON TRIP END · AN EVENT) pops and an event dot runs Trip store → Billing; BILLED ✓ on "bill". Row 4: Trips: durable, sharded; end → bill (BY TRIP ID + A DRIVER INDEX · SCHEMALESS · ↩ S2E06). |
| scale | SCALE lights. On "shard" the Locations node becomes a stack; on "region" BY REGION, a dashed region line splits the map, REGION A / REGION B. On "concert" (red mood) a stadium icon lands in one cell, a crowd of rider dots swarms it, the cell pulses red, HOT CELL. On "Split" (green mood) the cell becomes seven smaller hexagons, the crowd spreads, FINER CELLS. Rows: Locations: shard by region (KEEP IN MEMORY · DROP OLD UPDATES); Trips: an evenly spread key (UUIDS, PER SCHEMALESS'S ADVICE); Hot cell: split finer, coalesce reads (A STADIUM AFTER A CONCERT · OURS · ↩ S4E07). |
| limit | Amber mood. Card KNOW WHERE YOUR OLD DESIGN HITS LIMITS: an empty ONE CORE chip; on "20" "20" pops, the chip fills with 20 amber dots (one per online driver/courier), "online drivers/couriers per core"; on "core" UBER'S PREVIOUS FULFILLMENT STACK · 2021 POST; at the line end "Gossip coordination slowed the cluster as nodes were added." |
| fail | FAILURES lights; red mood. Card THE QUESTION TO EXPECT: "A driver accepts two trips at once." On "Expect" a second rider pin appears; on "accepts" both riders' offers run to driver 1 (TRIP A, TRIP B) and records land in two shards; on "two" the lines, the driver and the records turn red, stamp TWO TRIPS?, the Trip store goes red; BREAKS THE RULE FROM CLARIFY: a driver is never on two trips. |
| fail2 | A SAGA ACROSS SHARDS: Driver (STEP 1 · → BUSY) ticks green on "sagas"; the dot reaches Trip (STEP 2 · → DRIVER SET), which fails red ✕ on "could"; the quote "an inconsistent state of entities that often required manual intervention" (UBER'S FULFILLMENT POST, 2021 · ↩ S5E07), ⚒ MANUAL FIX on "manual". On "So" (green mood) the two boxes merge into Cloud Spanner (MULTI-ROW, MULTI-TABLE TRANSACTIONS · EXTERNAL CONSISTENCY), kicker A STRONGLY CONSISTENT DATABASE · UBER, 2021; on "Spanner" BENCHMARKED FIRST · ↩ S6E07: CockroachDB, FoundationDB, sharded MySQL, Cloud Spanner ✓, and "Driver and trip change in one transaction." On the board the Trip store turns green (ONE TRANSACTION: DRIVER + TRIP), rider 2's offer fades, ✕ DRIVER BUSY. |
| bill | BILL EXACTLY ONCE · ↩ S5E04. Billing (IDEMPOTENCY KEY ON THE CHARGE) lights green. A CHARGE · KEY chip runs to Charge: CHARGED ✓; on "retry" RETRY · SAME KEY runs in, the box shakes, CHARGED ONCE ✓; on "twice" SAME KEY → NO SECOND CHARGE and EXACTLY ONCE on the board. SCHEMALESS · EACH ATTEMPT IS A NEW STATUS CELL: STATUS · ATTEMPT, then STATUS · RETRY stack up; "Recorded, not overwritten." |
| trade | All five phases ✓; amber mood. SAY IT OUT LOUD · THE TRADE-OFFS, tag OURS. Strong consistency costs latency (UBER BUILT A TRANSACTION COALESCER TO CUT ROUND TRIPS) with + LATENCY on the Trip store; on "Trip history" a MY TRIPS card on the map whose newest row fills late, EVENTUAL, row Trip history can lag (EVENTUAL IS FINE FOR "MY TRIPS" AND ANALYTICS); on "lossy" some location writes turn red and drop, LOSSY OK on Locations; on "can't" NEVER LOST on the Trip store; row Locations lossy, trips never (DROP A STALE PING, NEVER A TRIP). |
| intv | Neutral mood. IN YOUR INTERVIEW, rows tick on their words: Say early what must be strong (A DRIVER ON ONE TRIP · A TRIP BILLED ONCE) — STRONG on the Trip store, EXACTLY ONCE on Billing, both green; …and what doesn't (TRIP HISTORY · ANALYTICS · LOCATIONS) — EVENTUAL and LOSSY OK stay up; That sentence frames the rest (OF A RIDE-HAILING INTERVIEW). **Poster frame** (0.1 s before the line ends): the whole board, labelled, with all three rows ticked. |
| turn | Amber mood. YOUR TURN, tag PRACTICE QUESTION: "The rider cancels as the driver accepts." A red cancel dot leaves the rider and a green accept dot leaves the driver, both heading for the Trip store; on "Which" "Which write wins?" and a pulsing ? on the Trip store; TELL ME IN THE COMMENTS on "Tell". |
| end | The board dims and leaves; the clock goes. SYSTEM DESIGN IRL / "That's the series." / S1 … S7 chips tick green in turn; on "series" the card START AGAIN · S1E01 / "You tap Order. What actually happens?" (held through the tail). |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| "Design Uber."; riders, drivers, maps, prices, payments: a whole company in one question; in 45 minutes you can't do everything; do the core loop well: find a nearby driver, agree a trip, never lose or double-bill it | §1 Hook |
| Phases and minutes: Clarify 4, Estimate 3, Design 10, Scale 6, Failures 4 | §2–§6 headings; phase names as in S7E01–S7E03 |
| Clarify: core loop only (request, match, trip, payment; not maps routing, not ETAs in depth); many cities, design per city/region; surge when demand exceeds supply; a driver can't be on two trips; a trip is billed once | §2, **[ours]**; tagged OUR ASSUMPTIONS |
| Estimate: ask for the driver count and the seconds between updates (the draft's "update rate", said as an interval so the voice matches the division on screen); drivers ÷ seconds per update = location writes per second; S4E10 shows the method | §3, **[ours]**; tagged OUR ARITHMETIC. No figures: the draft gives none and says not to reuse S4E10's numbers, so the reel shows the method only |
| Two kinds of data: high-volume, short-lived locations; low-volume, permanent trips | §3 |
| Location service: drivers send locations, each mapped to a cell, cell → available drivers kept in memory; Uber's H3 uses hexagonal cells; kRing for neighbours (↩ S4E05) | §4.1 |
| Matching: look up the rider's cell plus neighbours, rank candidates, offer the trip | §4.2 |
| Pricing: count supply and demand per hexagon; quote "supply and demand in hexagons" (the H3 post: surge "by measuring supply and demand in hexagons in each city") | §4.3 |
| Trip store: durable, sharded by trip ID, with a driver index (Schemaless, ↩ S2E06) | §4.4 |
| Billing triggered by trip completion, as an event | §4.5 |
| Locations: shard by region/cell, keep in memory, drop old updates | §5 first bullet |
| Trips: shard by an evenly spread key (UUIDs, per Schemaless's advice) | §5 second bullet |
| Hot cells: a stadium after a concert; split into finer resolution and coalesce reads (↩ S4E07) | §5 third bullet, **[ours]**; the row says OURS |
| Uber's previous fulfillment stack handled only 20 online drivers/couriers per core; gossip coordination slowed the cluster as nodes were added | §5 fourth bullet (Uber's 2021 post) |
| "A driver accepts two trips at once" is the question to expect | §6 |
| Sagas across shards: each step needs a compensating action; quote "an inconsistent state of entities that often required manual intervention" (↩ S5E07) | §6 first bullet |
| Uber moved fulfillment to Cloud Spanner for multi-row, multi-table transactions with external consistency, after benchmarking CockroachDB, FoundationDB, sharded MySQL and Spanner (↩ S6E07) | §6 second bullet |
| Billing exactly once: idempotency keys on the charge (↩ S5E04); Schemaless writes each billing attempt as a new STATUS cell, so retries are recorded, not overwritten | §6 third bullet |
| Strong consistency for driver/trip state costs latency; Uber built a transaction coalescer to cut round trips | §7, **[ours]** framing; tagged OURS |
| Eventual consistency is fine for "My trips" lists and analytics | §7 |
| Location data can be lossy; trip data cannot | §7 |
| Say early which data needs strong consistency and which doesn't; that one sentence frames the rest of the interview | §8 (sub-lines from §2 and §9 recap / Q3) |
| Your turn: the rider cancels as the driver accepts; which write wins? | our practice question, built on §2 (consistency needs) and §6; the answer is not given |
| The phone, the city map, the hexagon grid, 14 drivers, rider pins, REGION A/B, TRIP A/B, rank chips 1-2-3, shard count, STATUS · ATTEMPT/RETRY, "Driver and trip change in one transaction" | ours: illustrative drawing, no claim |
| End card: "That's the series." / Start again · S1E01 · "You tap Order. What actually happens?" | the coordinator's brief (S7E05, S7E06 are backlog) |

Left out on purpose (time, and the rule that a number appears only on its spoken word): H3's 16 resolutions (§4.1)
and Schemaless's index lag "well under 20 ms" (§7) are not on screen; S4E10's figures are not reused (§3 note).

## Checks (23 Dec 2026)

- **Final:** `out/S7E04.mp4`: 1080x1920, 30 fps, h264 + aac, **88.41 s** (2,652 frames), no page errors. Poster
  `out/S7E04_poster.jpg` = 0.1 s before the end of "intv": the whole board labelled (LOSSY OK, EVENTUAL, STRONG,
  EXACTLY ONCE), all five phases ✓, the three interview rows ticked.
- **Voice, round 1** (212 words, 87.2 s): prompted check clean; the unprompted read-back heard "Uber's cells: H3
  hexagons" as "h3-hex-seconds". Reworded to "Uber's H3 makes them hexagons." **Round 2** (87.8 s, tail 2.2 s so the
  end card holds): every line heard as written, prompted and unprompted. **Round 3**, after the first mp4 Whisper
  pass heard "Trip lists can lag" as "Triplets can lag": now "Trip history can lag" (the draft's §9 wording). 87.9 s.
  **Round 4** (coordinator review): "ask for drivers and update rate, then divide" was wrong arithmetic (a rate is
  multiplied); now "ask for drivers, and seconds between updates. Divide: location writes a second.", matching the
  screen (Drivers ÷ Seconds per update = Writes / s). The ÷ Seconds card now lands on "seconds". Prompted and unprompted
  checks hear the line as written. 88.4 s.
- **Stills before video:** 36 page stills (two per line), then 7 of the changed beats. Fixed: the footer ran to three
  lines (source line shortened); clarify's "billed once" box appeared 0.15 s before the scene left (now on "driver" /
  "trips"); the estimate card sat empty until "drivers" (now on "ask"); the H3 quote tag wrapped past the map (now
  just the quote); Matching's subtitle ran past its node (now NEARBY CELLS → RANK → OFFER); the limit card's chip
  read as an empty box until "20" (now labelled ONE CORE); the end card sat high and its S1E01 card arrived in the
  last second (moved down, now on "series", with a slow glow through the tail); wording tightened to the draft
  (NOT ROUTING, NOT ETAS IN DEPTH; COUNT, not ONLINE; the hot-cell row marked OURS; the gossip line word for word).
- **mp4 sheet** (every 2.5 s): a different picture in every tile, nothing past the 70 px margins or out of the
  y 230–1410 band, captions never covered, the footer two lines.
- **Unprompted Whisper on the final mp4** (faster-whisper small, no prompt, under the kit lock): the script word for
  word, apart from "neighbors" (spelling), "ranked drivers" for "rank drivers", and commas for colons.
- **Loudness:** ebur128 on the mp4: integrated -15.0 LUFS, LRA 1.8 LU.
- Something moves throughout: typing bubbles, the phone's cars, route and status, the clock hand and phase fills,
  pins and demand bars, pinging cars and arcing writes, the location rain and the stacking trips, drivers wobbling in
  their cells with pings and writes streaming to Locations, request / query / trip / bill dots, surge and hot cells
  pulsing, the crowd, the saga dot, the charge chips, dropped red writes, the racing cancel / accept dots, the
  season chips and the end card's glow.
- Numbers: none rolls. "45" pops on its word (the YOU bubble types it after it is said); "20" and its 20 dots pop on
  "20". The clock's minutes are shown unspoken, as in S7E02/S7E03. H3's 16 resolutions and the "under 20 ms" index
  lag are left off the screen because they are never spoken.

## Unsure / for a person

- The draft is a v0 draft ("a person must re-open the sources and tick the checklist"); every Uber fact here comes
  from the draft, not a fresh read of the posts.
- The estimate shows the method with no numbers. That follows the draft (§3 gives no figures and its note says not to
  duplicate S4E10's), but it is less concrete than S7E03's estimate. A person could add practice figures to the
  draft, marked [ours], if they want a worked example.
- The voice says "Uber's old stack handled only 20 online drivers or couriers per core"; the draft says "its previous
  fulfillment stack". The screen says UBER'S PREVIOUS FULFILLMENT STACK · 2021 POST.
- "Failed sagas could leave states needing manual fixes" compresses the quote ("an inconsistent state of entities
  that often required manual intervention"); the screen carries the quote word for word.
- The trip store on the board turns green as ONE TRANSACTION: DRIVER + TRIP when Spanner is named. Spanner held
  Uber's fulfillment state (2021) while Schemaless was the trip datastore (2016); the board is our single model answer,
  and the panel names the 2021 move as Uber's.

## Kit ideas (not applied: kit/ is shared)

- Season 7's interview clock is now in three episodes (S7E02, S7E03, S7E04): a shared `clock()` helper in the kit
  would keep the phases identical.
