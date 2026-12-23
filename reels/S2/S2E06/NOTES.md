# S2E06 reel: "The index that costs you consistency" (Uber Schemaless: indexes and transactions)

Draft: `plan_in_depth/Episodes/S2E06_Uber_Schemaless_Index_Tradeoffs_DRAFT.md` (draft v0, 2026-12-17).
Anchor: Jakob Holdgaard Thomsen, "Designing Schemaless, Uber Engineering's Scalable Datastore Using MySQL",
Uber Engineering, 12 Jan 2016. As of: 12 Jan 2016 (draft §10). Concept: `indexing` (related: eventual consistency).

Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 227 caption words, voice.wav 82.9 s.
Order: hook (the driver's query, draft §1) -> the interview + the naive answer (§3) -> the real numbers (§2) ->
where it breaks (§4, then the [ours] sharding problem) -> the concept named (§5) -> the trade ([ours], §5) ->
how Uber did it (§6) -> the cost (§7) -> in your interview (§8) -> your turn (§9 Q3) -> next: S2E07.

## The script as voiced

hook: A driver opens the app: my trips in Bengaluru, last week. · ask: Your interviewer asks: how do you make
that fast? · you: You say: one database, an index on driver and city. Done. · stat: Sounds right. But in early
2014, Uber was running out of database space for trip data. · single: It all sat on one Postgres instance. Uber
expected it to fail by year's end. · split: So split trips over many machines. Now a trip and its index entry may
sit on different ones. · sync: And keep both in step, in one transaction? Two machines coordinate on every write. ·
name: Here's the idea: an index is a second copy you must keep in step. · library: Like a catalogue card for every
new book. · trade: File the card at once, with two-phase commit: correct, but slow, and stuck if anyone's down. Or
a moment later: fast, briefly behind. · uber: Uber built Schemaless on sharded MySQL. Each index has a shard
field, like the driver's ID: one lookup, one shard. · choice: Its indexes are eventually consistent: two-phase
commit would add significant overhead. · lag: The lag? Usually well below 20 milliseconds. · cost: The cost:
users may see stale data in the indexes. · tips: In your interview: name the shard field. With the write, or
after? If after, why is a short lag fine? · turn: Shard an index by trip status: paid or unpaid. The post calls
that detrimental. Why? Tell me in the comments.

`say` respellings: "twenty fourteen", "Postgress" (as S1's Postgres line), "My S Q L", "driver's I D",
"twenty milliseconds". "Bengaluru" and "Schemaless" needed none.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | A DRIVER'S QUESTION. A phone (our drawing) rises; eight trip rows pop in on "driver opens"; the search field types "my trips · Bengaluru · last week"; on "Bengaluru" the "Other city" rows dim, on "week" the "Earlier" rows dim; the three that match glow cyan |
| ask | Mood amber. INTERVIEWER bubble types "My trips in Bengaluru, last week. How do you make that fast?"; an App node pops |
| you | YOU bubble types "One database. An index on driver and city. Done."; ONE RELATIONAL DATABASE card with a Trips table pops on "one database", an Index panel (book icon, "driver · city →" entries) on "index", entries light on "driver"/"city"; on "Done" a lookup dot runs App -> index entry -> trip row, both light green; tag ONE LOOKUP · FAST |
| stat | "Sounds right" tag; then mood red, UBER · EARLY 2014 (+ AS THE POST DESCRIBES): card **Early 2014** "Running out of database space for trip data"; a TRIP DATA cylinder (DATABASE SPACE) fills cyan -> amber -> red as five "+ NEW CITY" chips drop in; quote "Each new city 'pushed us to the precipice'" — THE POST |
| single | Node "Postgres · ONE INSTANCE" on "one"; a year bar EARLY 2014 -> END OF THE YEAR, a red marker runs along it; on "fail": **"would fail to function"** "Uber's expectation, without a new store · the post"; the cylinder (near full, red) shakes and the Postgres node turns red |
| split | NOW SPLIT IT + OUR EXPLANATION. The naive answer, struck through on "split"; four machines (A–D) pop, trips fly into them (this driver's trips amber, on A, B, D); on "trip" one amber trip on A rings; on "index entry" its entry in Machine C's INDEX · DRIVER strip rings; a dashed amber arc draws from one to the other; tag TRIP AND ITS INDEX ENTRY · DIFFERENT MACHINES |
| sync | Arc fades; a Write · NEW TRIP node with lines to A and C; dots go up to both ("ready?"), come back green ("ok"), the write node flashes green, again and again; a queue of WRITES WAITING grows amber -> red; tags ONE TRANSACTION, then TWO MACHINES AGREE · EVERY WRITE |
| name | Mood green. THE IDEA: card AN INDEX IS **a second copy** (pops on "second") "you must keep in step."; two panels THE DATA (books on shelves) and THE INDEX (the card catalogue); on "keep" a new book drops onto the shelf as a new card slides into the drawer, a green dashed link joins them; tag NEW BOOK · NEW CARD · IN STEP |
| library | OUR ANALOGY tag; the panel subtitles brighten; a second new book + card pair on "new book" |
| trade | TWO WAYS TO FILE THE CARD + OUR EXPLANATION. Lane AT ONCE · TWO-PHASE COMMIT: a book on the shelf waits (spinner, "waits for the card") while its card travels to the catalogue; both tick on "correct"; a second book's card crawls on "slow"; on "stuck" the catalogue turns red DOWN, the card bounces mid-way, the spinner goes red, tag STUCK; chips CORRECT / SLOW / STUCK IF ANYONE'S DOWN light on their words. Lane A MOMENT LATER · EVENTUALLY CONSISTENT (on "Or"): books land at once (tick, FAST), each card follows a beat later, tag BEHIND -> CAUGHT UP; chip BRIEFLY BEHIND |
| uber | UBER · SCHEMALESS + AS THE POST DESCRIBES. "Schemaless" types; "Key-value store · append-only, sharded MySQL"; five MySQL cylinders with trips (this driver's amber in three of them); three DRIVER INDEX shards pop on "Each index"; tag SHARD FIELD: THE DRIVER'S ID; the driver's three entries fly into the one middle index shard; a "My trips? · one driver" node; on "one lookup" a dot travels to that shard only (others dim), it turns green; tag ONE LOOKUP · ONE SHARD |
| choice | Mood green. UBER'S CHOICE: card "The post: 'The indexes are **eventually consistent**'"; quote "Consistent ones 'would need to introduce 2PC in the writes, which would incur significant overhead'" — THE POST · 2PC = TWO-PHASE COMMIT; "2PC" struck on "significant"; below, a MySQL · trips cylinder and a DRIVER INDEX card: each new trip lands in the cylinder, its entry follows a beat later (tag BEHIND -> CAUGHT UP) |
| lag | Tag THE LAG; a ticking clock over the arrow; **< 20 ms** "'well below 20ms' · most of the time". **Poster frame** (end of this line) |
| cost | Mood amber. WHAT IT COSTS: the phone again, "My trips", toast "New trip saved"; the top row is a blinking dashed placeholder "NOT IN THE INDEX YET"; tag STALE, FOR A MOMENT; quote "Schemaless users may see stale data in the indexes." — THE POST; at the line's end the new row slides in, green, NEW |
| tips | IN YOUR INTERVIEW: three cards tick on "field", "after?", "fine?": Name the shard field (where the index lives · e.g. the driver's ID) / With the write, or after? (and what a reader sees in between) / If after: why a short lag is fine (for this feature); recap "An index is a second copy. Across shards: two-phase commit, or a short lag." |
| turn | Mood amber. YOUR TURN + PRACTICE QUESTION: "Shard an index by trip status:" types, PAID and UNPAID chips; twelve PAID/UNPAID entry pills bob above six index shards marked "?" (not placed, so the answer isn't shown); THE POST ON SHARD FIELDS: UUID best / City ID "suboptimal" / Status "detrimental" (row turns red on "detrimental"); **Why?**; COMMENT YOUR ANSWER; Next · S2E07 "Remembering the answer" |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| a driver asks "my trips in Bengaluru, last week" | §1 Hook |
| the naive answer: one (relational) database, an index on driver and city, done | §3 ("Keep trips in one relational database. Add an index on `driver_id` and `city`. Done.") |
| Uber, early 2014, running out of database space for trip data | §2 table (early 2014) |
| trip data on a single Postgres instance | §4 |
| each new city "pushed us to the precipice" | §4 (quote) |
| "would fail to function", by the end of the year, without a new store (voice: "Uber expected it to fail by year's end") | §2 table |
| split over many machines: a trip and its index entry may be on different machines; one transaction = two machines coordinating on every write | §4, marked [ours] -> OUR EXPLANATION tag |
| an index is a second copy you must keep in step | §5 heading |
| library: books on shelves = data, card catalogue = index, new book -> new card | §5 analogy ([ours] per §10) -> OUR ANALOGY tag |
| at once with two-phase commit: correct, slower, stuck (blocked) if any participant is down; or later: fast, briefly behind (stale) | §5 "The trade [ours]" -> OUR EXPLANATION tag |
| Schemaless: key-value store on append-only sharded MySQL | §6 "What they built" |
| every index has a shard field; for the driver index, the driver's ID; an index query goes to a single shard | §6 "Indexes that hit one shard" |
| "The indexes are eventually consistent" | §6 "The consistency choice" (quote) |
| "would need to introduce 2PC in the writes, which would incur significant overhead" | §6 (quote) |
| lag "well below 20ms" most of the time (voice "usually"; clock "< 20 ms" is the draft's own visual note in §5) | §2 table, §6 |
| "Schemaless users may see stale data in the indexes." | §7 (quote) |
| interview checklist (shard field / where the index lives; same transaction or after, what a reader sees; why a short lag is acceptable) | §8 items 1–3 |
| recap: an index is a second copy; across shards, exact step needs a distributed transaction, or accept a short lag | §9 recap |
| twist: shard by status (paid/unpaid) | §9 question 3 |
| shard-field advice: UUIDs best, city IDs "suboptimal", status fields "detrimental" | §7 "Rules on the shard field" |
| Next: S2E07 "Remembering the answer" | S2E07 draft title |
| footer: "Simplified, based on public sources, as of 12 Jan 2016. Jakob Holdgaard Thomsen, '…', Uber Engineering." | §10 |

No trip counts anywhere (the draft says don't add any). The draft hook's "hundreds of machines" became "many
machines". "Uber" and "Schemaless" in plain type only; no logos; our own diagrams. The phone, the trip rows,
"Other city" and the PAID/UNPAID pills are illustrations, not data.

Not used: the five requirements and "operational trust" quote (§6), the Cassandra/Riak/MongoDB comparison and
scatter-gather (§6), the Redis write buffer and billing (§4), triggers and immutable cells (§6), denormalised
indexes / "trade storage for fast query lookup" (§6, §7), the immutable shard field and the [ours] "building and
owning a database" cost (§7). The twist's answer (few distinct values, so entries pile onto a few shards; §9) is
not said or shown.

## Checks

- `voice.py --check`: all 16 lines heard as written (note: `--check` gives Whisper the line text as a prompt, so
  it can hide mishearings; the unprompted pass below is the stricter test).
- Stills of every beat (34 frames) looked at once before any video; fixed:
  - footer ran to three lines: dropped the date from `EPISODE.source` (the "as of 12 Jan 2016" already says it);
  - s4: the dashed arc (trip on A -> its index entry on C) was hidden under the machine cards: now on its own top
    svg layer, routed under the machines through A's empty half, tag moved below it; it fades when `sync` starts;
  - s4: "INDEX · DRIVER" wrapped onto the bars: `white-space: nowrap`; "ready?/ok" labels hidden near the node;
  - s6: ticks sat on the SHELF / CATALOGUE labels, the spinner and tag sat on the lane header, the catalogue card
    stopped short of the box centre: ticks to the bottom-right corners, spinner inside the shelf, tags centred
    above the dashed line, office centre corrected (785);
  - s3: the near-full red fill read as empty: stronger fill; year card trimmed;
  - s8: "eventually consistent”" touched the card edge (84 -> 76 px); the clock was offset twice (CSS margin +
    `popc` translate) and covered THE LAG tag: margin removed, diagram moved up, tag above the clock;
  - s9: the "New trip saved" toast vanished after a second: it stays until the list catches up;
  - s11: PAID/UNPAID pills overlapped and jumped when wrapping: now a fixed 6 x 2 grid that bobs in place.
- Render 1 (82.7 s): mp4 sheet looked at, no layout faults, no blank stretch (the longest near-empty moment is
  ~0.8 s at the start of `choice`, while its card fills). Unprompted Whisper on the mp4: everything as written
  except "Keep both in step" heard as "Take both in step", "write" as "right" (homophone), "Schemaless" as
  "Schemalys", "an index" as "and index". Reworded the one real slip: "And keep both in step, in one
  transaction?" (two anchors in s4 moved by one word).
- Render 2 (final, same file): unprompted Whisper on 22–37 s: "...and keep both in step in one transaction, two
  machines coordinate on every right. Here's the idea..." (all other lines are unchanged audio: Kokoro is
  deterministic per line). Row of the new sheet covering s3–s5 re-checked.
- Loudness: integrated -15.0 LUFS, LRA 1.9 LU.
- Skipped `video --half` (machine shared); stills + the mp4 sheet instead.
- Kit idea (not applied): `voice.py --check` passes `initial_prompt=line text`; an optional unprompted mode
  would catch slips like "Keep" -> "Take" before the render.

## Final render

`out/S2E06.mp4`: 1080x1920, 30 fps, h264 + AAC, 82.9 s (2,487 frames). Poster `out/S2E06_poster.jpg` = the
lag beat ("eventually consistent", the 2PC quote, the clock and "< 20 ms"), t = end of `lag` + 0.2 s.
Sheet `out/sheet.png` from the mp4.

## Unsure

- "Uber expected it to fail by year's end" shortens the post's "would fail to function" (its infrastructure,
  without a new store, by the end of the year). The screen shows the exact quote and "without a new store".
- The voice paraphrases "pushed us to the precipice" away; the quote is only on screen, labelled THE POST.
- The clock reads "< 20 ms" (the draft's own visual note), with "'well below 20ms' · most of the time" under it;
  the voice says "usually well below 20 milliseconds".
- "Two machines coordinate on every write" and the two-lane trade are [ours] (tagged OUR EXPLANATION); the post
  itself only says 2PC "would incur significant overhead".
- The twist shows the post's verdicts (UUID best, city ID "suboptimal", status "detrimental") but not why;
  the answer (§9: few distinct values pile entries onto a few shards) is left for the comments.
- The draft is v0 and its checklist is unticked: a person should re-open the post and confirm the quotes.
