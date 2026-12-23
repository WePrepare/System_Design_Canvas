# S4E01 · When one database isn't enough (Figma: horizontal sharding)

Draft: `plan_in_depth/Episodes/S4E01_Figma_Horizontal_Sharding_DRAFT.md` (draft v0, 2026-12-17).
Source line: Sammy Steele, "How Figma's Databases Team Lived to Tell the Scale", Figma Blog, 14 Mar 2024.
As of Mar 2024 (draft §10). Voice: Kokoro `af_heart`, speed 1.05. 17 lines.

Opens Season 4. S3E09 ended on "every write still hits one primary. When writes are the bottleneck, then what?",
so the hook starts from "your database takes every write" and the draft's own §1 hook (biggest machine you can
rent, tables so big routine maintenance shakes the site). The closing question (add a fifth shard to hashed
keys: which rows move?) hands over to S4E02 "Add a server without moving everything".

## Order

Hook (one database, every write, the biggest box; tables so big maintenance shakes the site) -> interview
("your database is too big. What now?") -> naive answer (split it by feature) -> Figma's scale (2020: one
Postgres on AWS's largest physical instance; almost 100x since) -> they did the naive thing (end of 2022: a dozen
databases, vertical partitioning) -> where it breaks (several TB, billions of rows; vacuums hurt reliability;
max IOPS coming; the smallest unit is a table) -> the concept named (horizontal sharding: split the rows) ->
shard key (UserID / FileID / OrgID) -> hash the key (sequential IDs pile up) -> DBProxy (key: one shard; no key:
scatter-gather) -> result (about 9 months; 10 s partial availability, Sept 2023) -> the cost (no atomic
cross-shard transactions; slower range scans) -> in your interview -> your turn -> next episode S4E02.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook1 | Kicker YOUR DATABASE, legend ● EVERY WRITE (violet). Four machine boxes of growing size; a database icon sits in the smallest with violet write dots falling into it; from "It's" it hops box to box (SCALE UP ↗) into the largest, which glows cyan: pill THE BIGGEST YOU CAN RENT on "biggest". A dashed fifth box "BIGGER?" rises on "rent", gets a red ✗ and NO BIGGER BOX. Below: panel INSIDE IT · TABLES, six table rows whose size bars creep up |
| hook2 | On "big" two of the bars swell across the panel (amber); ROUTINE MAINTENANCE pill and amber sweeps run along them on "maintenance"; THE WHOLE SITE row of six page tiles; on "shakes" (problem mood) the bars turn red, the panel shakes, the tiles turn red and jitter, pill SHAKEN |
| ask | Amber mood. INTERVIEWER bubble types "Your database is too big. What now?"; an App node links to one Database (EVERY TABLE) holding chips Files / Organizations / Users / Comments; cyan dots flow in |
| you | YOU bubble types "Split it by feature."; on "split" the big database dissolves into four databases (Files, Organizations, Users, Comments) that drop in, each linked to the App, dots flowing; pill A DATABASE PER FEATURE |
| stat | FIGMA · 2020 + AS PUBLICLY DESCRIBED. Card (centred): ONE POSTGRES DATABASE in a big glowing machine box (DB icon pops on "Postgres"); "AWS's largest **physical instance**" on "largest". On "Since": ALMOST + "growth of the database stack since 2020" and a 10×10 grid with one violet square (■ = THE 2020 STACK · SKETCH, NOT COUNTED); on "hundredfold" **100x** appears and the grid fills cyan |
| vert | The card slides up (kicker FIGMA · 2020 → 2022); card END OF 2022: twelve database tiles pop in from "done" to "databases" (two named: Figma files, Organizations); "A dozen databases" on "dozen"; VERTICAL PARTITIONING pill; "Related tables, own database · + caching · + read replicas" |
| brk | Problem mood. WHERE IT BREAKS + FIGMA · AS PUBLICLY DESCRIBED. ONE TABLE, rows scrolling in, swells from a small box to fill the top half; border pulses red; pills SEVERAL TB on "terabytes", BILLIONS OF ROWS on "billions". Panel SINGLE TABLES HELD: **Several TB** (on "several"), **Billions** of rows (on "billions") |
| vac | Amber VACUUM sweep runs across the table, which trembles; pill VACUUM RUNNING. Panel: VACUUMS · ESSENTIAL BACKGROUND MAINTENANCE / "Began to **hurt reliability**"; AND THE HIGHEST-WRITE TABLES: an amber bar creeping toward a red mark, "SOON PAST THE MAX IOPS AMAZON RDS SUPPORTS ↑" |
| quote | Top-right chip "YOU: SPLIT IT BY FEATURE" struck through on "help"; three red dashed lines with "?" cross the table's rows; pill SMALLEST UNIT TO MOVE: ONE WHOLE TABLE on "smallest". Panel FIGMA'S POST: the quote "Vertical partitioning couldn't save us here because the smallest unit of partitioning is a single table." with the last clause highlighted on "smallest" |
| name | Fix mood. THIS IS CALLED **Horizontal sharding** / "Split the **rows**, not just the tables." ONE TABLE · ITS ROWS: twelve rows; on "rows" they fly down into Shard 1-4, three each, and turn green, leaving dashed ghost rows in the table ("ONE TABLE · ITS ROWS, NOW ON FOUR SHARDS ↓"); "Same table · its rows spread over machines". Poster frame (just after "sharding") |
| key | THE SHARD KEY "Picks the shard for each row." An EXAMPLE ROW (FileID 4821 · name · owner · …), its key cell violet, draws a link into Shard 3 (cyan). On "Figma": FIGMA'S SHARD KEYS · A FEW, NOT ONE; pills UserID / FileID / OrgID pop on "user" / "file" / "org"; "Almost every table fits one of them" |
| hash | FIGMA · ROUTE BY A HASH OF THE KEY "Not by ID order: by **hash(key)**". IF SHARDS HELD ID RANGES · OUR SKETCH, ← OLDEST IDS / NEWEST IDS → under the shards: ID chips 1001-1008 fall into Shard 4, which fills red and shakes, pill SEQUENTIAL IDS PILE ONTO ONE SHARD on "pile". On "route" a hash(key) box appears; the same eight chips lift out, pass through it and land two per shard (green), pill HASHED: SPREAD EVENLY; "Many keys were auto-increment or timestamp-prefixed · example IDs" |
| proxy | FIGMA · ROUTING EVERY QUERY. EXAMPLE QUERY types `WHERE file_id = 4821`; App -> DBProxy (NEW SERVICE · IN GO · READS THE SQL) -> PGBouncer strip -> Shard 1-4. On "With": an amber query dot goes App -> proxy -> Shard 3 and back green, Shard 3 green, ONE SHARD. On "Without": the query becomes `WHERE name = 'plan'`; the dot splits to all four shards and gathers back, all amber, EVERY SHARD. Panel WHAT THE PROXY DOES: 1 Parses the SQL, plans which shards (on "reads"), 2 Shard key in the query: one shard (on "With"), 3 No shard key: every shard, combined · SCATTER-GATHER · FIGMA KEEPS IT RARE (on "Without") |
| result | Panel FIRST SHARDED TABLE · SEPT 2023: ABOUT **9 months** "to shard the first table" on "nine", nine month ticks lighting; THE SWITCH **10 s** "partial availability on primaries" on "ten"; "No impact on replicas · no latency or availability regressions" |
| cost | Amber, WHAT IT COST THEM. Card "No atomic transactions **across shards**": One transaction (TOUCHES TWO SHARDS) sends two writes: Shard 1 ✓ green, Shard 3 ✗ red, CAN PARTLY SUCCEED, Figma "chose not to support" them · works around failures. Card "Slower **range scans** on the key": SCAN: KEYS 1 → 8 · EXAMPLE, keys scattered two per shard light in order as the scan fans out to all four shards; "Hashing scatters sequential keys · rare for Figma, so accepted"; "Still to solve: sharded schema changes · globally unique IDs · automated re-sharding" |
| intv | Fix mood. IN YOUR INTERVIEW · WHEN THEY SAY "YOUR DATABASE IS TOO BIG": 1 Cheaper steps first (INDEXES · CACHING · READ REPLICAS · SPLIT BY FEATURE) ticks on "cheaper"; 2 Name the shard key, and why (QUERIES INCLUDE IT · IT SPREADS EVENLY) on "shard"; 3 Say how you route (A PROXY OR THE APP · AND QUERIES WITHOUT THE KEY) on "routing"; 4 Say what you give up (CROSS-SHARD TRANSACTIONS · GLOBAL UNIQUE CONSTRAINTS · EASY SCHEMA CHANGES) on "give"; recap card; "On the Canvas: a router labelled "DB proxy" in front of several Relational DB shards" |
| turn | Amber, YOUR TURN + PRACTICE QUESTION · OURS. hash(key) feeding four shards full of rows (4 SHARDS); on "fifth" the four slide apart and a dashed green New shard pops in (+1 SHARD), write dots now go to five; "Which rows have to move?" (amber) on "Which" while rows on every shard blink amber; TELL ME IN THE COMMENTS on "Tell"; NEXT EPISODE · S4E02 "Add a server without moving everything" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Hook: your database already runs on the biggest machine you can rent; some tables so big routine maintenance shakes the whole site; no bigger box | §1 Hook (hypothetical) |
| "Your database takes every write" | ours: the S3E09 hand-over (one primary takes every write), framed as the viewer's hypothetical |
| Interview: "your database is too big. What now?" | §8 ("When an interviewer says 'your database is too big'"), §1 ("What now?") |
| Naive answer: split it by feature, a database per feature (Files, Organizations, …) | §3 naive approach + its diagram labels. "Users", "Comments" are our generic labels |
| Figma, 2020: one Postgres database on AWS's largest physical instance | §2 table |
| Almost 100x growth of the database stack since 2020 ("almost a hundredfold") | §2 table |
| End of 2022: a dozen vertically partitioned databases, related tables like "Figma files" or "Organizations" in their own databases, plus caching and read replicas | §4 |
| Some single tables held several terabytes and billions of rows | §4 |
| Vacuums (essential background maintenance) began to hurt reliability | §4 |
| The highest-write tables would soon exceed the maximum IOPS Amazon RDS supports | §4 |
| "Vertical partitioning couldn't save us here because the smallest unit of partitioning is a single table." (voice: "Splitting by feature can't help. The smallest piece is a whole table.") | §4 quote |
| Horizontal sharding: split the rows, not just the tables | §5 heading + analogy |
| A shard key picks each row's shard | §5 |
| Figma used a few shard keys: UserID, FileID, OrgID; almost every table fits one | §6 |
| Many keys were auto-increment or timestamp-prefixed (sequential) IDs that would pile onto one shard, so they route by a hash of the shard key | §6, §9 Q2 |
| "If shards held ID ranges" pile-up drawing, IDs 1001-1008, OLDEST / NEWEST IDS | our sketch of why sequential IDs pile up (tagged OUR SKETCH · EXAMPLE IDS) |
| DBProxy: a new Go service between the application and PGBouncer; parses the SQL, plans which shards, routes | §6 |
| Query with the shard key -> one shard; without it -> every shard (scatter-gather), which Figma keeps rare | §6, §9 Q3 |
| First horizontally sharded table: about 9 months; shipped Sept 2023 | §2 table, §6, §7 |
| 10 seconds of partial availability on database primaries; no impact on replicas; no regressions in latency or availability | §2 table, §6 |
| Cost: no atomic cross-shard transactions; Figma "chose not to support" them and works around failures | §7 |
| Cross-shard transactions can partly succeed (CAN PARTLY SUCCEED) | §5 ("partial commit failures") |
| Cost: range scans on the shard key get slower because hashing scatters sequential keys; accepted because the pattern is rare for them | §7 |
| Still to solve: sharded schema changes, globally unique IDs, automated re-sharding | §7 (a subset of its list) |
| Interview: cheaper steps first (indexes, caching, read replicas, vertical partitioning); name the shard key and why (queries include it, spreads evenly); say how you route (a proxy or the app) and what happens to queries without the key; say what you give up (cross-shard transactions, global unique constraints, easy schema changes) | §8 points 1-4 (the shard-key reasons are §5 [ours] rules of thumb, as §8 repeats them) |
| Recap: vertical partitioning splits tables; horizontal sharding splits rows | §9 recap |
| On the Canvas: a router labelled "DB proxy" in front of several Relational DB shards | §8 Canvas link |
| Your turn: keys hashed across four shards, add a fifth: which rows have to move? (no answer given) — tag PRACTICE QUESTION · OURS | ours, built on §6 (hash routing) and §7 (automated re-sharding still unsolved); the answer is S4E02's topic |
| Next episode: S4E02 "Add a server without moving everything" | task brief (S4E02 title) |

Generic labels that are ours and carry no claim: App, Shard 1-4, the machine boxes and their sizes, the table
rows and bars, the six site tiles, the 10×10 grid (SKETCH, NOT COUNTED), the example row "FileID 4821 · name ·
owner", the example queries `WHERE file_id = 4821` / `WHERE name = 'plan'`, the example transaction across Shard 1
and Shard 3, the scan "keys 1 → 8" and how those keys are spread, the hash spread of IDs 1001-1008.

Left out on purpose: the options Figma evaluated (CockroachDB, TiDB, Spanner, Vitess, NoSQL) and "only months of
runway remaining" (§6) — a fifth name in a crowded beat; colos (§6) — a second new term; logical before physical
sharding (§6) — no time to show it well; the library analogy (§5, ours) — the row diagram does that job; the full
"what sharding takes away" list (§5) — the cost beat and checklist carry the main ones.

## The script as voiced (17 lines)

hook1: Your database takes every write. It's already on the biggest machine you can rent. · hook2: Some tables are so big that routine maintenance shakes the whole site. · ask: The interviewer asks: your database is too big. What now? · you: You say: split it by feature. · stat: Figma, 2020: one Postgres database on AWS's largest physical instance. Since then, their database stack grew almost a hundredfold. · vert: By the end of 2022, they had done just that, with a dozen separate databases. · brk: Still, some single tables held several terabytes and billions of rows. · vac: Background maintenance began to hurt reliability. · quote: Splitting by feature can't help. The smallest piece is a whole table. · name: So split the rows. This is horizontal sharding. · key: A shard key picks the shard for each row. Figma used a few, like user ID, file ID or org ID. · hash: Sequential IDs would pile onto one shard, so they route by a hash of the key. · proxy: A new proxy reads each query. With the key, it goes to one shard. Without it, to every shard. · result: The first table took about nine months. The switch: ten seconds of partial availability. · cost: The cost? No atomic transactions across shards, and slower range scans. · intv: In your interview: cheaper steps first. Then your shard key, your routing, and what you give up. · turn: Your turn. Keys are hashed across four shards. You add a fifth. Which rows have to move? Tell me in the comments.

233 caption words. `say` respellings: "twenty twenty", "Post-gres", "A W S's" (stat), "twenty twenty-two" (vert), "I D" / "I Ds" (key, hash).

## Checks

- **Final:** `out/S4E01.mp4`, 1080x1920, h264 30 fps (2,637 frames) + AAC, **87.9 s**; poster `out/S4E01_poster.jpg`
  = just after "sharding" (Horizontal sharding, the table's dashed ghost rows "now on four shards ↓", four shards
  of green rows); reads on its own. `out/sheet.png` from the mp4.
- **Voice:** four rounds (`_tools/voice_and_check.py`: the kit's `--check`, then an unprompted Whisper read-back per
  line, under one heavy lock; last log in `_tools/voice_log.txt`), plus one `_tools/try_lines.py` round on four
  wordings of one line. Fixed: "dozen databases" was heard unprompted as "dozen-dayer bases" (now "a dozen separate
  databases"); "row's shard" as "rose shard" and "org IDs" as "org ideas" (now "the shard for each row", "user ID,
  file ID or org ID"); "Postgres" as "poster's" (say "Post-gres"); the break line came back from the prompted pass
  as "Thanks for watching!" (a Whisper hallucination, so its word times were guessed) in two wordings, so it is
  now "Still, some single tables held…", which both passes hear exactly; it was also split into two lines (brk,
  vac). Final prompted pass: every line as written. Unprompted: as written apart from the homophone "right" for
  "write", "a WS's" for "AWS's", "IDS" and punctuation. 233 caption words, about 2.65 spoken words a second.
- **Unprompted Whisper on the final mp4** (faster-whisper small, no hint; `_tools/after.py`, log in
  `_tools/after_log.txt`): the whole script word for word, apart from "right" for "write", "a WS's" for "AWS's",
  "100 fold" for "hundredfold", "IDS" and punctuation.
- **Loudness:** integrated -15.0 LUFS, LRA 1.7 LU.
- **Frozen picture:** ffmpeg freezedetect (noise 0.0005, 1.5 s) on the mp4: none.
- **Stills:** 27 stills of every beat, then 23 more after fixes (`_tools/sheetA0-1.png`, `sheetB0`, `sheetC0`,
  `sheetD0`). Fixed before the render: the 2020 machine had no database icon; the "■ = the 2020 stack" label ran
  past the card and the "100x" label touched the grid; the ghost box's "Bigger?" sat under its ✗; falling ID chips
  covered the NEWEST IDS label (range labels moved under the shards); ONE SHARD sat under Shard 1, not Shard 3;
  "9 months" wrapped onto two lines; the stat card's right half was empty for ~6 s (the grid and the 2020 square
  now arrive on "2020"); the sharding beat's middle went empty once the rows left (the table now keeps dashed ghost
  rows, "now on four shards ↓"); the cost's second card arrived late (its frame now comes on "atomic").
- **Source check on labels:** removed "connection pooling" under PGBouncer and "still growing" on the table (the
  draft says neither); "neighbouring keys" -> "sequential keys" (the draft's word).
- **mp4 sheet:** every tile a different picture; nothing outside the 70 px margins or the y 230-1410 band; captions
  never covered; footer two lines.
- Counters: none. 100x appears on "hundredfold", Several TB on "several", Billions on "billions", 9 months on
  "nine", 10 s on "ten"; the 100-square grid fills with "hundredfold" (one square = the 2020 stack, SKETCH, NOT
  COUNTED). No rolling sums.

## Unsure / for a person

- 87.9 s: inside 60-90 s but near the top; 233 caption words, over the kit's 220 guide (S3E09 was 234 / 88.5 s).
- "Your database takes every write" is our framing of the S3E09 hand-over; the rest of the hook is the draft's §1
  hypothetical, never claimed to be Figma.
- "Since then, their database stack grew almost a hundredfold" follows §2 ("almost 100x growth of Figma's database
  stack since 2020"). The 10×10 grid draws 100 squares for "almost 100x"; it is tagged SKETCH, NOT COUNTED.
- "Background maintenance" in the voice = vacuums (§4: "essential background maintenance"); the screen names them.
- The voice's "The smallest piece is a whole table" paraphrases the post; the quote is on screen verbatim.
- "Sequential IDs" covers the draft's "auto-increment or timestamp-prefixed" (§6; §9 Q2 itself says "sequential");
  the screen gives the draft's wording. The ID-range pile-up drawing is ours (tagged OUR SKETCH · EXAMPLE IDS):
  it shows why sequential keys would pile up, not how Figma's shards were laid out.
- "The switch: ten seconds of partial availability" — the screen adds "on primaries" and "no impact on replicas"
  (§6). "Sept 2023" is on screen only.
- CAN PARTLY SUCCEED on the cross-shard transaction is §5's "partial commit failures"; the example transaction and
  shards are ours.
- The closing question (add a fifth shard to hashed keys: which rows move?) is ours; its answer belongs to S4E02
  and is never given. It leans on §7 listing automated re-sharding as unsolved, but doesn't claim anything about it.
- The draft is v0: its checklist (re-trace every claim to the post) is not ticked.
- Kit idea (not applied): when Whisper's prompted pass hallucinates a whole line ("Thanks for watching!"),
  `voice.py` silently spreads the words evenly; it could warn when no caption word matched, or fall back to an
  unprompted pass for that line.
