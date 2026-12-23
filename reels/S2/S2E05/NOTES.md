# S2E05 reel: Discord, choosing a database (SQL vs NoSQL)

Draft: `plan_in_depth/Episodes/S2E05_Discord_Choosing_A_Database_DRAFT.md` (draft v0, 2026-12-17).
Source: Stanislav Vishnevskiy, "How Discord Stores Billions of Messages", Discord Blog, 13 Jan 2017. As of: 13 Jan 2017.
Voice: Kokoro `af_heart`, speed 1.05. 17 lines, 207 words, voice.wav 87.6 s.

Narration: second person; the draft's §1 hook (a chat app that keeps every message, then slows down
unpredictably), the §3 naive answer ("add more memory"), and a twist to close that tests the concept
(the same choice for a different workload), asked, not answered. The draft's framing note is said
out loud: MongoDB → Cassandra is NoSQL → NoSQL, so "SQL didn't lose, the workload chose".
Different from S4E07 (same company, later post): this reel is about how the first database was
replaced (2015–2017); S4E07 is hot partitions in Cassandra and the move to ScyllaDB (2023).

## Shot list (line id → what is on screen)

| line | on screen |
|---|---|
| hook1 | KEEP EVERY MESSAGE. A `# general` chat card (KEPT FOREVER) fills with message rows; each new message sends a dot down to a Database node. Below, a RESPONSE TIME card draws a flat cyan trace. |
| hook2 | On "slows" the trace turns red and spikes at random; the Database turns amber, then red; tag NEXT SLOW ANSWER: ? |
| ask | THE INTERVIEW (amber). INTERVIEWER bubble types "Your database keeps slowing down. What do you change?"; Client → App service → MongoDB (ONE REPLICA SET · DOCUMENT DB) with a RAM bar, dots flowing. |
| you | YOU bubble types "Nothing. Just add more memory."; the RAM bar grows longer, tag + MORE RAM. |
| slip | The answer is struck through in red, bubble and MongoDB card turn red, the RAM bar turns red. Mood red. |
| stat | DISCORD · 2016 → 2017. Card MESSAGES SENT A DAY: a cyan bar rises to "40 million" (JUL 2016), then a violet bar three times as tall to "120 million +" with a dashed cap for the "+" (JAN 2017). Bars to scale. |
| break | WHERE IT BREAKS (red). Card EVERYTHING ON DISCORD / One MongoDB replica set / BY DESIGN · MIGRATE LATER. A dashed RAM box holds two bars, DATA · messages and INDEX · channel_id, created_at; they grow, "100 million messages stored · NOV 2015" appears, the bars spill past the RAM edge in red (DOESN'T FIT); quote card "…the data and the index could no longer fit in RAM…" DISCORD'S POST. |
| unpred | Stamp UNPREDICTABLE over the quote (poster frame); a card "latencies started to become unpredictable" draws a trace: flat (FAST), then red spikes (SUDDENLY SLOW); tag OUR EXPLANATION. |
| name | THE FIX (green). "SQL or NoSQL?" pills, struck through; card THIS IS CALLED / Choosing by access pattern / DESCRIBE THE WORKLOAD BEFORE NAMING A DATABASE; six question chips (shape, reads, writes, growth, failure, consistency), tag OUR CHECKLIST. |
| measure | 1 · MEASURE THE WORKLOAD (+ HOW DISCORD CHOSE). A 12×6 grid of message blocks; read dots land on random blocks; tag "EXTREMELY RANDOM". A READS / WRITES balance wobbles and settles level; "≈ 50 / 50". |
| servers | Three cards with scrolling message strips: Large public servers, millions / year, a LAST HOUR window hit by reads constantly; Private text servers, 100,000 – 1 million / year, READ RARELY; Voice-heavy servers, under 1,000 / year, a few ticks, "a few messages, scattered on disk". |
| reqs | 2 · WRITE REQUIREMENTS. Seven rows appear (Linear scalability · no manual re-sharding / Automatic failover / Low maintenance / Proven / Predictable performance · alert if API p95 > 80 ms / Not a blob store / Open source); the row being said lights cyan. |
| choose | 3 · CHOOSE. A CASSANDRA column; all seven rows tick green in a cascade; quote card "Cassandra was the only database that fulfilled all of our requirements." Then card BOTH NoSQL: MongoDB (DOCUMENT) → Cassandra (WIDE-COLUMN), "SQL didn't lose. The workload chose." |
| dark | 4 · TEST WITHOUT RISK, tag DARK LAUNCH. App → MongoDB and Cassandra; cyan write dots to both (WRITE BOTH), violet read dots from both (READ BOTH); card IN TESTING: < 1 ms writes, < 5 ms reads. On "switching" Cassandra turns green (PRIMARY), MongoDB fades and is struck through; card "MongoDB phased out · within a week of making Cassandra primary". |
| cost | WHAT IT COST THEM (amber). Card "Weaker consistency, on purpose" (the post: "an AP database" · trades strong consistency for availability) with a seesaw tipping toward Availability. Card "Deletes leave tombstones" (one channel · millions of messages deleted): message blocks turn into tombstones, a loading bar crawls, "20 s to load", tags ABOUT SIX MONTHS IN, CONSTANT 10 s GC PAUSES. |
| tips | IN YOUR INTERVIEW: three cards tick on the words: Describe the workload (reads · writes · growth · consistency) / Pick a family (and say one thing you lose) / Migrate with double writes (write both · compare · then switch). |
| twist | YOUR TURN (amber) + WHAT IF. Card SAME CHOICE · NEW WORKLOAD: "Chat messages" struck, "Bank transfers" in, a dot moving Account A → Account B; "Still Cassandra?"; COMMENT YOUR ANSWER; NEXT EPISODE · S2E06 "The index that costs you consistency". |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| a chat app promises to keep every message forever; then it slows down and you can't predict when | §1 Hook (generic scenario, not attributed to Discord on screen) |
| "nothing, just add more memory"; Client → App service → one MongoDB replica set | §3 Naive approach (text + diagram note) |
| 40 million messages a day, July 2016 | §2 stat table |
| over 120 million a day by January 2017 ("120 million +") | §2 ("120 million+ messages a day by the post (January 2017)") |
| everything in one MongoDB replica set, by design, with a plan to migrate later | §4 bullet 1 |
| index on channel_id and created_at | §4 bullet 2 |
| Nov 2015, 100 million stored messages, data and index no longer fit in RAM | §4 bullet 3 + quote |
| "latencies started to become unpredictable" | §4 quote |
| fast, then suddenly slow (why "unpredictable" hurts) | §4 **[ours]** → on-screen tag OUR EXPLANATION |
| don't open with SQL or NoSQL; describe the workload first; "choosing by access pattern" | §5 title + concept line; §8 item 1 |
| the six questions (shape, reads, writes, growth, failure, consistency) | §5 list, **[ours]** → on-screen tag OUR CHECKLIST |
| reads "extremely random"; read/write ratio about 50/50 | §6 Step 1 |
| large public servers: millions a year, read the last hour constantly; private text servers: 100,000 to 1 million a year, read rarely; voice-heavy: under 1,000 a year, few messages scattered on disk | §6 Step 1 |
| requirements: linear scalability (no manual re-sharding), automatic failover, low maintenance, proven, predictable performance (alert when API p95 > 80 ms), not a blob store, open source | §6 Step 2 |
| "Cassandra was the only database that fulfilled all of our requirements" | §6 Step 3 quote |
| both are NoSQL; MongoDB = document, Cassandra = wide-column; "SQL didn't lose, the workload chose" | header framing note ("Both are NoSQL… not 'SQL lost'. Say so."); §5 family table |
| dark launch: wrote to and read from both before switching | §6 Step 4 |
| in testing: writes sub-millisecond (< 1 ms), reads under 5 ms | §6 Step 4 |
| MongoDB phased out within a week of making Cassandra primary | §6 Step 4 |
| weaker consistency, chosen on purpose; "an AP database" that "trades strong consistency for availability" | §7 bullet 1 |
| deletes leave tombstones; about six months in, one channel where millions of messages had been deleted took 20 seconds to load; constant 10-second GC pauses | §7 bullet 2 |
| interview checklist | §8 items 1–3 |
| twist: the same choice for bank transfers, still Cassandra? | hypothetical, testing §5 question 6 (consistency) and §7; asked, not answered |
| next episode S2E06 "The index that costs you consistency" | S2E06 draft title |
| footer: "Simplified, based on public sources, as of 13 Jan 2017. Stanislav Vishnevskiy, …, Discord Blog." | §10 |

Our own pictures, not claims: the chat rows, the response-time traces (no axis numbers), the RAM bars
(their lengths are illustrative; only "100 million stored" and "no longer fit in RAM" are claims), the
read grid, the balance, the message-tick strips (density only suggests the per-year ranges), the
seesaw, the tombstone blocks and the loading bar. The two message-a-day bars are drawn to scale
(40 : 120). No rolling counters anywhere, so no paused frame can show a false number.

Not used: "under two months to build the first version, early 2015" (§2), "MongoDB sharding:
complicated to use and not known for stability" (§4), the 100 million/day December 2016 figure (left
out so the reel never shows two different "100 million"s), the edit-and-delete broken-row story
(§7), the vehicle analogy and the family table beyond the two names (§5). No logos; "Discord",
"MongoDB", "Cassandra" in plain type only.

## Checks

- `voice.py --check`, round 1: 17 lines, 222 words, 94.8 s, every line heard as written, but over 90 s.
  Tightened hook2, slip ("Sounds right. It isn't."), stat (dropped the spoken "2017"; the screen keeps
  JAN 2017), measure, servers, reqs, choose, cost, tips, twist; pauses 0.25–0.4 s. Round 2: 17 lines,
  207 words, 87.6 s, every line heard as written ("SQL"/"NoSQL" voiced as "S Q L"/"No S Q L").
- Stills of all 25 beats looked at before any video; fixed:
  - chat rows never showed (a ramp written high → low; R.ramp needs a < b);
  - "+ MORE RAM" covered the MongoDB sub-label: card widened, tag moved to the header row;
  - the SQL / NoSQL strike-through never drew: its id `s5` was also the scene's id;
  - the latency card's FAST / OUR EXPLANATION / SUDDENLY SLOW tags sat on the trace: moved above it;
  - the RAM box only appeared 2 s into the line, leaving the screen bare: now with "MongoDB";
  - seesaw boxes collided at the centre: beam widened;
  - the loading track ran past its card (a kit-free `position: relative` beat my absolute class);
  - "WRITES · SUB-MILLISECOND READS" read as one label: shortened to WRITES / READS;
  - "20 s" set in Inter (the mono face spaced it out).
  12 changed beats re-checked in stills.
- Full render (one pass, no `--half`): sheet from the mp4 matches the stills; no blank or frozen
  stretch; poster reads on its own.
- Unprompted Whisper on the final mp4: word for word with the script, apart from spelling only
  ("NoSQL" → "no SQL" ×2, "fifty-fifty" → "50-50", "twenty" → "20").
- Loudness: integrated -15.1 LUFS, LRA 1.8 LU.
- Kit idea: R.ramp silently breaks when a > b (Math.max(b - a, 1e-6)); a fade-out written as
  ramp(y, 10, -40) hid every chat row. A console warning in the kit would catch it.

## Final render

`out/S2E05.mp4`: 1080x1920, 30 fps, h264 + AAC, 87.6 s (2,629 frames). Poster `out/S2E05_poster.jpg`
= the UNPREDICTABLE stamp over the RAM overflow (t ≈ 31.1 s). Sheet `out/sheet.png`. Rendered once,
one file name, no other copies.

## Unsure

- "Over 120 million by January": the voice drops "2017" for time; the bar's date label says JAN 2017.
- The hook's "keep every message forever" is the draft's generic §1 scenario. Nothing on screen says
  Discord promised it.
- "In testing" (< 1 ms writes, < 5 ms reads) sits under the dark launch diagram. The draft puts both
  in Step 4 but doesn't say whether those numbers came from the dark launch itself.
- The twist (bank transfers) is our hypothetical, aimed at the consistency question. Its answer is not
  given.
