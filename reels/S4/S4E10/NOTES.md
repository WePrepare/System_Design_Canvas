# S4E10 · Capstone: match riders and drivers (Season 4 capstone)

Draft: `plan_in_depth/Episodes/S4E10_Capstone_Match_Riders_And_Drivers_DRAFT.md` (draft v0, 2026-12-17).
Anchors (draft §9): Isaac Brodsky, "H3: Uber's Hexagonal Hierarchical Spatial Index", Uber Engineering, 27 Jun 2018;
Jakob Holdgaard Thomsen, "Designing Schemaless, Uber Engineering's Scalable Datastore Using MySQL", Uber Engineering,
12 Jan 2016. As of: 2016 and 2018. The brief, its numbers and the model answers are **[ours]** and tagged on screen
(PRACTICE FIGURES · NOT UBER'S, OUR ARITHMETIC, OUR MODEL ANSWER, OUR STRESS TEST). Every Uber fact is from §6.

Voice: Kokoro `af_heart`, speed 1.05. 17 lines, 216 caption words, voice.wav 89.5 s.
Shape follows the S1E08 / S2E09 capstones: hook -> the brief (practice figures) -> step 1: estimate -> step 2: draw
it, box by box, with Season 4 chips ticking as each idea lands -> the stress test (a concert, hot key) -> compare
with what Uber described (H3, then Schemaless and its driver index) -> the cost (where you accept lag) -> in your
interview -> your turn. End card: S5E01 "43 seconds that became 24 hours" (Season 5's first episode).

## The script as voiced

hook: You tap Request. Nearby, a driver's phone should buzz within moments. · hook2: Prices should follow how busy
the area is. And billing must happen exactly once. · ask: Your interviewer says: design ride matching for one big
city. · brief: Practice numbers: 50,000 drivers, each sending a location every 4 seconds. 2,000 ride requests a
minute. · est: Estimate: 12,500 location writes a second. Only about 33 requests. · point: Locations are
high-volume and disposable. Trips are precious. Different stores. · loc: Driver pings update an in-memory cache:
cell ID to drivers. · match: Matching reads the request's cell and its neighbours, then offers the trip. · price:
Pricing counts supply and demand per cell. · trips: Trips go to a store sharded by trip UUID, which spreads
evenly. Events feed billing. · hot: A concert ends: one cell becomes a hot key. Split it finer, coalesce reads,
raise prices. · uber: Uber built H3 for pricing and dispatch. Surge measures supply and demand in hexagons. ·
schem: Trips went to Schemaless: sharded MySQL, cells never overwritten. A new trip triggers billing. · idx: Its
driver index is eventually consistent, usually well under 20 milliseconds behind. · cost: The cost: My trips can
briefly miss a trip that just ended. · intv: In your interview: split disposable from durable, choose each shard
key, say where you accept lag. · turn: Your turn: billing fails mid-charge. How do you retry without charging
twice? Tell me in the comments.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | SEASON 4 · CAPSTONE + tag ONE FLOW · EVERY SEASON 4 IDEA. A city map on a hex grid (A BIG CITY · OUR SKETCH) sweeps in from the centre; cars drift; your amber pin pulses under a "Request" pill. On "tap" a ripple and the pill presses; on "Request" it fills cyan, "Requested". On "Nearby" a green dashed line runs to the nearest car; on "buzz" that car turns green with buzz rings, NEW TRIP tag shakes, the pill becomes "✓ Matched"; WITHIN MOMENTS tag on "moments". Three dim tiles below: MATCH lights cyan on "buzz" |
| hook2 | PRICE lights amber on "Prices"; your cell and its six neighbours warm amber; on "busy" more amber rider dots crowd in. BILL lights green on "billing"; a "×1" stamp on "once" |
| ask | Mood amber. INTERVIEWER bubble types "Design ride matching for one big city."; the brief card slides in dim |
| brief | Tags OUR PRACTICE BRIEF · V1 and solid PRACTICE FIGURES · NOT UBER'S. Three rows, each number popping as said, each tagged PRACTICE FIGURE: DRIVERS ONLINE AT PEAK **50,000** (a field of 120 car dots sweeps in), EACH SENDS A LOCATION **every 4 s** (six phones, each pinging on its own 4-second cycle), RIDE REQUESTS AT PEAK **2,000 / min** (amber dots trickle across) |
| est | STEP 1 · ESTIMATE + solid OUR ARITHMETIC. "50,000 drivers ÷ 4 s" -> **12,500** pops on "12,500", LOCATION WRITES PER SECOND, EACH TINY · SHORT-LIVED, a full cyan bar. "2,000 requests ÷ 60 s" -> **≈ 33** pops on "33", REQUESTS PER SECOND, EACH NEEDS A NEARBY-DRIVERS LOOKUP, a sliver of an amber bar (same scale) |
| point | Mood green. Two cards: LOCATION DATA (dots flicker in and fade out, tags HIGH-VOLUME, DISPOSABLE on their words) and TRIP DATA (green trip blocks stack and stay, tags LOW-VOLUME, PRECIOUS). On "Different": Cache · IN MEMORY under locations, Sharded store · DURABLE under trips |
| loc | STEP 2 · DRAW IT + OUR MODEL ANSWER. Driver app, Rider app, Load balancer (STATELESS SERVICES) pop. On "pings" Location pops and cyan pings run Driver app -> load balancer -> Location; on "in-memory" the Cache box (IN MEMORY · CELL ID -> DRIVERS) pops with a hex map of drivers, each pinging its cell. WHAT FLOWS legend lights DRIVER PINGS. Chip S4E05 GEO CELLS lights on "cell" |
| match | Matching (CELL + NEIGHBOURS) pops; an amber request runs Rider app -> Matching; the request's cell lights on "cell", its ring of six on "neighbours", the drivers inside glow; on "offers" a green line to one driver and a green dot runs back to the Driver app, which turns green |
| price | Pricing (PER CELL) pops; dots read counts from the cache; SUPPLY, then on "demand" amber rider dots fill a few cells, which tint amber, DEMAND > SUPPLY; Pricing turns amber |
| trips | Trip store (SHARDED · BY TRIP UUID, three shards S1 S2 S3) pops; on "sharded" the shards pop and trip writes land in turn, the three fill bars growing evenly; key label turns green on "UUID"; + DRIVER INDEX on "evenly". Event stream (TRIP EVENTS) on "Events", Billing on "billing", violet events flowing. Chips S4E01 SHARDING, S4E04 UNIQUE IDS |
| hot | Mood red on "concert": the legend gives way to A CONCERT ENDS · HOT KEY; 30 red dots flood one cell, which pulses red with red rings; Cache box red; HOT KEY label and chip S4E07 on "hot". Mood green on "split": the cell splits into seven finer cells (FINER CELLS), row 1 ticks; on "coalesce" row 2 ticks and five red reads merge into one green; on "raise" row 3 ticks, the finer cells go amber, PRICE ↑ |
| uber | COMPARE · WHAT UBER DESCRIBED + AS PUBLICLY DESCRIBED · THE H3 POST, 2018. H3 / "Uber's hexagonal hierarchical spatial index"; PRICING and DISPATCH tags on their words; the quote "…for efficiently optimizing ride pricing and dispatch". A hex map sweeps in; on "dispatch" a cell and its ring light with `kRing(cell, 1)`, and ✓ YOUR MATCHING · CELL + NEIGHBOURS; SURGE · SUPPLY AND DEMAND PER HEXAGON on "Surge"; cyan driver dots on "supply", amber rider dots on "demand"; on "hexagons" cells where demand beats supply tint amber, ✓ YOUR PRICING · SUPPLY AND DEMAND PER CELL |
| schem | AS PUBLICLY DESCRIBED · THE SCHEMALESS POST, 2016. "Schemaless" + SHARDED MYSQL · JSON CELLS; three MYSQL SHARD boxes holding BASE / STATUS / NOTES / FARE cells. On "never" new cells append at the bottom, CELLS NEVER OVERWRITTEN; on "new" BASE · NEW TRIP appends (cyan); on "triggers" a dashed amber TRIGGER path runs to Billing (PICKS UP THE TRIP); then a green dot writes STATUS · BILLED back as a new cell; ✓ YOUR EVENT STREAM; "SCHEMALESS ACTS AS AN ASYNCHRONOUS EVENT BUS." |
| idx | DRIVER INDEX · SHARDED BY DRIVER UUID, TRIP TIME + CITY COPIED IN · ONE QUERY, ONE SHARD. Trip written -> Driver index along a dashed line; dots slow down and turn amber on "eventually" (EVENTUALLY CONSISTENT tag), LAG: USUALLY WELL UNDER 20 MS on "20"; on "behind" the index turns green, CAUGHT UP; callbacks S2E06 INDEX LAG · S4E03 CONSISTENCY · S4E09 MODELLING |
| cost | Mood amber. THE COST · WHERE YOU ACCEPT LAG + OUR MODEL ANSWER · STRESS TEST. Trip ends -> Trip store (WRITTEN, green) -> Driver index (CATCHING UP, amber dot crawling). A phone "My trips": the newest row is a dashed empty slot, red NOT HERE YET on "miss"; THE INDEX MAY LAG BY A FEW MS on "briefly"; at the line's end the index turns green (UP TO DATE) and "✓ Your trip · just now" slides in; SHOW THE TRIP FROM THE WRITE PATH, OR ACCEPT A BRIEF DELAY |
| intv | IN YOUR INTERVIEW. "Know what your data is worth." Three rows tick on their words: Split disposable from durable (LOCATIONS -> CACHE · TRIPS -> SHARDED STORE), Choose each shard key (LOCATIONS BY CELL · TRIPS BY TRIP UUID), Say where you accept lag (STALE LOCATIONS · THE DRIVER INDEX). SEASON 4, IN ONE DESIGN: eight chips light in turn (S4E01 Sharding, S4E02 Hash ring, S4E03 Consistency, S4E04 Unique IDs, S4E05 Geo index, S4E07 Hot keys, S4E09 Modelling, S2E06 Index lag) |
| turn | Mood amber. YOUR TURN + PRACTICE QUESTION · OUR STRESS TEST. "Billing fails mid-charge." then, on "How", "How do you retry without charging twice?". Trip ends (BASE WRITTEN) -> Billing (CHARGE) -> Card (RIDER PAYS); ATTEMPT 1 bar fills to half and turns red on "fails", ✕ FAILED MID-CHARGE; RETRY bar fills on "retry"; CHARGED TWICE? + a bobbing "?" on "twice". COMMENT YOUR ANSWER on "Tell"; NEXT · SEASON 5 · S5E01 "43 seconds that became 24 hours" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| A driver's phone should buzz "within moments"; the price should reflect how busy that part of town is; billing must happen exactly once | §1 Hook |
| "Design ride matching (v1) for one (large) city" | §2 The brief |
| 50,000 drivers online at peak, a location every 4 seconds; 2,000 ride requests a minute; tagged PRACTICE FIGURES · NOT UBER'S | §2 (practice figures, "not Uber's") |
| 50,000 ÷ 4 = 12,500 location writes a second, each tiny and short-lived; 2,000 ÷ 60 ≈ 33 requests a second, each needing a nearby-drivers lookup; tagged OUR ARITHMETIC; the bars are drawn to the same scale | §3 [ours] |
| Location data high-volume and disposable, trip data low-volume and precious: different stores | §3 "The point" [ours] |
| Client apps; load balancer -> stateless application services | §4 items 1–2 |
| Location service keeps "cell ID -> drivers in that cell" in an in-memory cache, updated by driver pings; cells from a geospatial index (S4E05) | §4 item 3 |
| Matching reads the request's cell plus a ring of neighbours and offers the trip | §4 item 4 |
| Pricing counts supply and demand per cell | §4 item 5 |
| Trip store: sharded, durable, with an index for a driver's trips | §4 item 6 |
| Event stream from the trip store to billing | §4 item 7 |
| Locations by cell, trips by trip UUID "since UUIDs spread evenly" | §5 Q1 model [ours] (OUR MODEL ANSWER tag) |
| Locations can be a few seconds stale; trips must not be lost; the driver index can lag (interview row 3, STALE LOCATIONS · THE DRIVER INDEX) | §5 Q2 model [ours] |
| A concert ends: one cell becomes a hot key (S4E07); split the cell into finer resolution, cache and coalesce reads, raise prices there | §5 Q3 model [ours] |
| Uber built H3 "for efficiently optimizing ride pricing and dispatch" (quoted); surge "by measuring supply and demand in hexagons" | §6 H3 |
| `kRing(cell, 1)`: the cells within k steps | §6 H3 |
| Schemaless: trip data, sharded MySQL, JSON cells never overwritten (append-only) | §6 Schemaless |
| BASE / STATUS / NOTES / FARE as separate cells | §6 ("base trip, billing status, notes, fare adjustments… separate columns") |
| BASE written -> trigger -> billing picks it up and bills; the result written back as STATUS; "Schemaless acts as an asynchronous event bus." | §6 Triggers (voice simplifies to "A new trip triggers billing") |
| Driver index sharded by driver UUID, trip time and city copied in, one query on one shard; eventually consistent, usually well under 20 ms behind | §6 driver_partner_index |
| My trips can briefly miss a just-finished trip; the index may lag by a few ms; show it from the write path or accept a brief delay | §7 stress test 2 (model) |
| Interview checklist: separate disposable from durable; locations by cell, trips by an even key; know where you accept lag | §8 Recap |
| Your turn: billing fails halfway through a charge (answer not given: STATUS cells + idempotency, S5E04) | §7 stress test 1 |
| Season chips: S4E01 sharding, S4E02 consistent hashing ("Hash ring"), S4E03 consistency, S4E04 IDs, S4E05 geospatial, S4E07 hot keys, S4E09 data modelling, S2E06 index trade-off | Draft header, "Concepts brought together" |
| Source line: Brodsky "H3" 27 Jun 2018; Thomsen "Designing Schemaless" 12 Jan 2016; as of 2016 and 2018; brief = our practice exercise | §9 |

Illustrative interface labels with no facts in them: "Request / Requested / ✓ Matched", NEW TRIP, DRIVER DROPS OFF,
RIDER PAYS, "Your trip · just now", the skeleton rows in My trips. Maps, dot counts and shard counts are our
drawings, not data (A BIG CITY · OUR SKETCH).

## Checks

- `voice.py --check` (prompted) and an unprompted line-by-line Whisper pass (`_tools/voice_and_check.py`, log in
  `_tools/voice_log.txt`). First take was 91.9 s, and unprompted Whisper heard "rider" as "writer", "append-only"
  as "a pen d'Honley" and "Writing" as "riding". Fixed by rewording: "You tap Request", "the request's cell",
  "sharded MySQL, cells never overwritten", "A new trip triggers billing", and trimming to 89.5 s. Left as is: "cell" heard as "sell"
  unprompted (a true homophone; the prompted pass that times the captions hears "cell"), and "Schemaless" as
  "Schemalus" (a proper noun, as in S2E06).
- Stills of every beat (37 moments) before any video; fixed: footer at 3 lines (shortened), brief tags colliding,
  trip-store labels overflowing (S1/S2/S3, BY TRIP UUID), H3 legend over dots (backed), Schemaless extra cells
  overflowing and the STATUS write-back line crossing a tag (rerouted), NOT HERE YET over the phone title (moved
  into the empty row), interview heading wrapping, the "?" over the retry bar, Event stream subtitle overflowing,
  and a stronger hot-key pulse. Changed beats re-checked in stills.
