# S5E07 reel: "The saga that Uber moved away from" (sagas vs a strongly consistent database)

Draft: `plan_in_depth/Episodes/S5E07_Uber_Sagas_vs_Spanner_DRAFT.md` (draft v0, 2026-12-17).
Source line: Uber Engineering, "Building Uber's Fulfillment Platform for Planet-Scale using Google Cloud Spanner",
Uber Blog. As of: 29 Sep 2021 (draft §10). The draft's correction is followed: the story rests on this post, not
on Uber's Cadence article.
Voice: Kokoro af_heart, speed 1.05. 16 lines, 227 caption words, voice 88.1 s.

## Order

Hook: a driver taps Accept, and four records must change together (§1). Then the interview question and the naive
answer, "write them one by one, undo the earlier ones", which is a saga (§3). Then the scale (§2), and Uber's old
design: sagas on NoSQL, trading consistency for availability (§4). Next, where a saga slips: steps run forward,
step 2 fails, step 1's undo runs back and fails too (the §4 visual, **[ours]** per the draft's note). Then the
post's "manual intervention" quote (§4). The other way is one transaction in a strongly consistent database (§5).
Uber benchmarked four options and moved to Spanner (§6): transactions across tables, external consistency,
replicas voting. The cost is latency from its own data centres, fixed with the transaction coalescer (§7, §6).
The reel closes with the interview checklist (§8) and a practice question, then the Next card for S5E09 "Break
it on purpose" (S5E08 is backlog).

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook | A DRIVER ACCEPTS A TRIP. Our own phone drawing ("New trip request", a pickup and drop on a little map, "A rider is waiting", green Accept); a finger taps Accept, the button reads "Accepted ✓". On their words four records slide in, each linked to the phone: Driver (available), Trip (no driver), Rider's screen (searching…), Offer (open to others). On "together" each shows its pending change in amber (→ busy, → driver set, → driver found, → withdrawn); tag MUST CHANGE TOGETHER. |
| hook2 | Four write dots leave the phone. Three land and turn green with ticks; on "fails" a red bolt cuts the trip write, the Trip record turns red, "→ driver set" is struck out, red ✕ (red mood). Two red cards pop in: "A driver on two trips" (a driver linked to Trip A and Trip B) and "A trip with no driver" (Trip, DRIVER ? slot pulsing). |
| ask | Amber INTERVIEWER bubble types "How do you keep them in step?"; App service and three shards (Driver, Trip, Offer, each ITS OWN SHARD) pop in. |
| you | YOU bubble types "Write them one by one. If a step fails, undo the earlier ones."; writes 1, 2, 3 run in turn, each shard ticks green; on "undo" dashed amber arcs run back under the shards, "↺ UNDO THE EARLIER STEPS". |
| slip | "✓ sounds right"; a card "THIS IS A saga" pops in on "saga"; on "slips" the first undo arc turns red with an amber "?" and a red tag AND IF AN UNDO FAILS? (red mood). |
| stat | UBER · FULFILLMENT PLATFORM, "as the post describes". "billions" pops on its word with "of database transactions a day" and a stream of transaction ticks; "millions" / "of concurrent users" with a grid of user dots twinkling on; "10,000+" / "cities" with city dots lighting across. No number is shown before it is spoken. |
| old | UBER'S OLD DESIGN, "as the post describes": Driver / Trip / Offer, each a NOSQL SHARD; a saga dot walks the dashed line under them, lighting each shard in turn: "SAGAS COORDINATE WRITES ACROSS THEM". Card THE TRADE IT MADE: a knob slides from the middle to Availability, Consistency is struck out; tag "AP, IN CAP TERMS"; quote card "…traded consistency to achieve high availability", "Uber's post, on the old architecture" (amber mood). |
| fail | WHERE A SAGA SLIPS, tag OUR EXAMPLE. Steps 1 Driver (SET BUSY), 2 Trip (ASSIGN DRIVER), 3 Offer (WITHDRAW). A cyan cursor walks: step 1 goes green with a tick on "busy"; a dot heads to step 2, a bolt cuts it on "fails", and step 2 turns red with ✕; step 3 greys out, "NEVER RUNS". On the second "Step", the undo card (dashed amber, "↺ Driver · UNDO: SET FREE") appears, with "← BACK: THE UNDO"; an amber dot runs back along the return path and a bolt cuts it on "fails"; the undo turns red. WHAT THE RECORDS SAY updates live: Driver available → busy → "busy · undo failed"; Trip "no driver · write failed" (red mood). |
| stuck | Stamp STUCK under the records. |
| quote | Quote card: "In some cases, the failure of a Saga might also result in an inconsistent state of entities that often required manual intervention." (Uber's post); "manual intervention" lights amber and a person-with-wrench icon pops in with the tag MANUAL FIX. **Poster frame** (0.2 s before the line ends). |
| name | THE OTHER WAY, "One transaction", "in a strongly consistent database" (green mood). Card COMMIT: three green dots travel together inside one bracket and Driver / Trip / Offer flip at once (busy, driver set, withdrawn), tick, ALL OF IT CHANGED. Card ABORT: a bolt, the same three rows unchanged, NONE OF IT CHANGED. Tags "all or nothing · correctness is the database's job" and OUR SUMMARY. |
| sp1 | HOW UBER DID IT, "as the post describes", BENCHMARKED: CockroachDB, FoundationDB, Sharded MySQL, Cloud Spanner; a scan passes over each ("tested"); Cloud Spanner turns green "✓ chosen", the others dim. WHY SPANNER · THE POST: ✓ "provided all the functional requirements", ✓ "scaled horizontally with our benchmarks", ✓ and it was managed. |
| sp2 | CLOUD SPANNER, "as uber's post sums it up". The three shards fly together into ONE STRONGLY CONSISTENT DATABASE; a cyan bracket wraps Driver, Trip and Offer, and on "tables" all three flip together; tag ONE TRANSACTION · MANY TABLES. EXTERNAL CONSISTENCY: numbered transactions cross a commit line one at a time, quote "as if all transactions were executed sequentially". PAXOS · REPLICAS VOTE ON EVERY COMMIT: three replicas tick in turn, VOTED · COMMITTED. |
| cost | WHAT IT COST, "as the post describes" (amber mood). Uber's own data centres ↔ Cloud Spanner, "each call adds distance": op dots go there and back one at a time, each filling an amber bar in ROUND TRIPS IN ONE TRANSACTION. Row "Latency on every call / requests started in Uber's own data centres". On "batched" a Transaction coalescer (MANY OPS → ONE RPC) appears, one BATCH packet makes a single round trip, one green bar; row "Batch them: one round trip / the transaction coalescer · one RPC" ticks; footnote "also built in-house: a custom Spanner client, foreground vs background transaction priorities". |
| intv | IN YOUR INTERVIEW, "Several records that must agree:", rows tick on their words: One database? A transaction (it supports transactions · all or nothing) / Separate services? A saga (each step + its undo · what users see between) / Plan for a failed undo (retries · alerts · manual repair). |
| turn | YOUR TURN, PRACTICE QUESTION. Trip card (DRIVER ASSIGNED ✓, DRIVER BUSY ✓); Rider's screen card (spinner "Searching…", NEVER UPDATES), and a write dot to it is cut again and again; "Undo the whole trip, or retry the update?"; UNDO? / RETRY? flicker (no answer chosen); TELL ME IN THE COMMENTS; NEXT EPISODE · S5E09 "Break it on purpose" (amber mood). |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| A driver accepts; the driver (busy), the trip (has a driver), the rider's screen (updates), the offer to other drivers (withdrawn) must change together | §1 Hook |
| One failed write could leave a driver on two trips, or a trip with no driver | §1 |
| "How do you keep them in step?" (records in different places) | §1 ("How do you keep many records in step when they live in different places?") |
| Naive answer: each entity on its own shard, write them one by one, undo the earlier ones if a later write fails = a saga; App service → Driver / Trip / Offer shards with undo arrows going back | §3 (and its diagram note) |
| billions of database transactions a day on the Fulfillment Platform | §2 |
| millions of concurrent users | §2 |
| over 10,000 cities | §2 |
| The old design: NoSQL shards, sagas coordinating writes across entities | §4 |
| "…traded consistency to achieve high availability"; AP in CAP terms | §4 (quoted) |
| Step 1 (driver busy) succeeds, step 2 (trip assigned) fails, step 1's undo fails too; the driver is stuck busy with no trip; a person "manual fix" | §4 visual note; the example is **[ours]** (draft header: "Our saga example is [ours]"); tagged OUR EXAMPLE |
| "In some cases, the failure of a Saga might also result in an inconsistent state of entities that often required manual intervention." (voice: "could leave entities inconsistent, often needing manual intervention") | §4 (quoted) |
| The other way: one transaction in a strongly consistent database; all writes commit, or none do | §5 table (How: "all writes commit atomically, or none do") |
| "correctness is the database's job" | §5 table, **[ours, summary]**; tagged OUR SUMMARY |
| Uber benchmarked CockroachDB, FoundationDB, sharded MySQL and Cloud Spanner, and moved to Spanner | §6 |
| "provided all the functional requirements", "scaled horizontally with our benchmarks", managed | §6 (quoted; "managed" from the same sentence) |
| Spanner: strongly consistent; multi-row, multi-table transactions (voice: "transactions across tables") | §6 |
| External consistency: "as if all transactions were executed sequentially" (voice: "as if they ran one after another") | §6 (quoted), §9 Q2 |
| Paxos-based replication; replicas vote on every commit | §6 |
| Requests started in Uber's own (on-prem) data centres, so each Spanner call added latency / distance | §7 point 1, §6 |
| Transaction coalescer: batch operations into one RPC (voice: "one round trip") | §6, §7 point 1, §9 Q3 ("batching cut round trips") |
| Also built in-house: a custom Spanner client; foreground vs background transaction priorities | §6, §7 point 2 |
| Interview: one database with transactions → a transaction; separate services → a saga, each step + its undo, what users see between; plan for a failed undo (retries, alerts, manual repair) | §8 points 1–3 |
| Your turn: the trip is assigned but the rider's screen never updates. Undo, or retry? | **[ours]** practice question built on the §1 scenario and §8 point 2; tagged PRACTICE QUESTION; answer not shown |
| Next episode · S5E09 "Break it on purpose" | S5E09 draft title (S5E08 is backlog) |

Generic labels that are ours and carry no claim: the phone UI ("New trip request", pickup/drop, "A rider is
waiting"), record values (available, searching…, driver found, open to others), "Trip A / Trip B", the three
replica boxes (the draft gives no replica count), the transaction numbers T1, T2… in the commit lane, the round-trip
bars and the four op dots in the cost scene (no count or latency figure is claimed), "each call adds distance".

Left out on purpose: the 20 drivers/couriers per core (§2, §4, "other pain": it pulled the story away from sagas);
Ringpop, gossip, hotspots and deployment cycles (§4); the holiday-booking analogy (§5, [ours]; no room in 90 s);
pessimistic locking / two-phase commit (§6); "rethinking code written for NoSQL" (§7 point 3, not voiced, to keep
the cost beat on one idea).

## Checks (23 Dec 2026)

- **Final:** `out/S5E07.mp4`: 1080x1920, 30 fps, h264 + aac, **88.1 s** (2,643 frames), no page errors.
  Poster `out/S5E07_poster.jpg` = 0.2 s before the end of "quote": the saga steps with both bolts, the records
  "busy · undo failed" / "no driver · write failed", the STUCK stamp, and the post's quote with MANUAL FIX.
- **Voice:** first pass 234 words came to 89.7 s, too close to 90 s, so 8 words were trimmed (hook, ask, slip,
  fail, cost) and the pause after "Cloud Spanner" was raised to 0.55 s so the three reasons can be read: 227 words,
  88.1 s. `voice.py --check` (primed): every line heard as written, both passes.
- **Unprompted read-back** (faster-whisper small on the final mp4, no prompt, under the kit lock): the whole script
  word for word except "one right fails" for "one write fails" (homophone), "Old no SQL design" for "Its old NoSQL
  design" (the "Its" is soft), and the spelling "centers". The captions show the text; left as is.
- **Loudness:** ebur128 on the mp4: integrated -15.0 LUFS, LRA 1.8 LU.
- **Stills before video:** 32 page stills (two per line) across every beat, then 13 of the changed beats. Fixed:
  `EPISODE.poster` used the word helper for "end" and threw, so no header code or moods; the trip-write bolt sat
  by the rider's-screen link (moved next to Trip); a stray saga dot above the shards (now on a line under them,
  lighting each shard); both bolts in the saga scene covering the step labels; the STUCK stamp over the Trip row
  (moved below the rows); MANUAL FIX wrapping; the "one transaction · many tables" tag over the Spanner box title;
  the external-consistency lane running empty after 3 s (now a numbered loop); the "×4" packet label (a count the
  draft doesn't give, now BATCH); "a long way" (now "each call adds distance", the draft's word); "no undo steps
  to write" (now the draft's "correctness is the database's job"); the empty start of the name scene.
- **After the render:** the mp4 sheet (every 2.5 s) shows a different picture in every tile, nothing past the
  70 px margins or out of the y 230-1410 band, captions never covered. The first stat card sat empty for about
  1.5 s before "billions" was said: its transaction stream now starts as the card enters (no number shown before
  it is spoken), and the reel was re-rendered to the same file. Something moves throughout: typing, write dots,
  bolts, the saga cursor, the transaction stream, the commit lane, votes, round trips, the UNDO?/RETRY? flicker.

## Unsure / for a person

- The interviewer's line "How do you keep them in step?" is ours, shortened from the hook's question (§1).
- "Uber's Fulfillment Platform: billions… millions… over 10,000 cities" is said in the present tense of the post
  (as of Sep 2021, in the footer). The draft does not say whether the old or new architecture carried these figures,
  so the reel ties them to the platform and not to the saga era.
- The voice paraphrases the manual-intervention quote ("could leave entities inconsistent, often needing manual
  intervention"); the screen shows the exact words.
- "Uber benchmarked four options and moved to Cloud Spanner": the draft says benchmarked and that Spanner met the
  requirements; "moved to" follows the post's title (built on Spanner).
- The draft is v0: its checklist (re-trace every claim to the post, confirm author names) is not ticked yet.

## Kit ideas (not applied: kit/ is shared)

- A `look.py` like this one (stills of every line, tiled 5 to an image) would save each agent writing its own.
- `voice.py --check` could print the total against the 90 s ceiling, so a long script is caught before stills.
