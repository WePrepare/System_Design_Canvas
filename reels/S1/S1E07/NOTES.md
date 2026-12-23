# S1E07 · Can one database pair run a stock broker? (Zerodha: a baseline of one primary and one replica)

Draft: `plan_in_depth/Episodes/S1E07_Zerodha_Baseline_Primary_Replica_DRAFT.md`.
Source: Satya Sarangi, "Working with PostgreSQL", Zerodha Tech Blog, 22 Apr 2021.
As of: 22 Apr 2021, Console's databases only (draft §10). The footer says so.

Voice: Kokoro `af_heart`, speed 1.05. 14 lines, 224 caption words (more spoken: "ninety-nine percent",
"twenty twenty").

## Order

Hook (the advice) -> interview -> naive answer 1 breaks -> naive answer 2 breaks -> Zerodha did neither: two
machines (the stat) -> the concept named (primary + replica, failover) -> why it lasted (99% of writes at night)
-> how they made the pair last (four tools) -> the cost (copied data, the ceiling) -> 2020: shards, ~20 TB in
under two hours, zero schema changes -> "could've pushed this setup further" -> in your interview -> your turn.
The draft gives two opposite naive answers (§3); both get a short beat, because the episode's point is the third
path between them.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | Kicker "THE ADVICE STARTUPS GET", "Plan for **millions** of users." A lone server box (large) shrinks into place on "millions" and a grid of ~100 server boxes pops in around it, lights blinking; tags MANY SERVERS / SHARDED DATABASES / EVERYTHING DISTRIBUTED pop on "millions", "users", "day"; "From day one." in amber on "day" |
| ask | Amber INTERVIEWER bubble types "Design the database for a new app. Where do you start?"; below, Users → App → a pulsing dashed "?" slot, request dots flowing |
| you | Cyan YOU bubble types "One database. If it dies, restore from a backup."; the slot becomes a Database node on "database", dots reach it; a Backup node (LAST COPY) pops under it on "backup" |
| dies | Problem mood. On "dies" the database goes red (DOWN), a ✕ lands, it shakes; requests pile up in red in front of it; App, then Users go red (WAITING), tag EVERYTHING WAITS. On "restore": a "RESTORING FROM BACKUP…" card with a slow amber bar, amber dots climb from the backup; tag OUR READING. On "recent": "WRITES SINCE THE LAST BACKUP" blocks; on "lost" they turn to dashed red outlines, tag MAY BE LOST, the YOU bubble is struck through |
| big | YOU · TRY 2 bubble types "Then a distributed cluster, from day one."; Users (A FEW, SO FAR) → App → a ring of six DB nodes popping in one by one, linked, chatter dots circling, a bobbing amber "?" in the middle. On "never" (problem mood): nodes dim to IDLE, tags MORE MACHINES TO RUN / HARDER QUERIES / PAYING FOR SCALE THAT MAY NEVER COME, OUR READING; the bubble is struck through |
| zer | "ZERODHA · CONSOLE" + AS PUBLICLY DESCRIBED; "One of India's largest brokers" / "Console: its reports and history product". On "did": two cards NAIVE ANSWER 1 "One DB + a backup", NAIVE ANSWER 2 "A cluster, day one"; on "neither" both are struck, stamp DID NEITHER. On "years": a card "FOR YEARS, ITS REPORTS DATABASE RAN ON" with two blinking racks (PRIMARY, REPLICA); a huge "2" pops on "two", "machines"; then 32 CORES · 64 GB RAM · EACH and "FOR THE FIRST SEVERAL YEARS" (held 0.9 s after the line) |
| name | Fix mood. "THIS IS CALLED" + **Primary + replica** (green), tag THE GENERAL PATTERN · OUR READING. App → Primary (TAKES EVERY WRITE): write dots; Replica (COPIES EACH ONE) pops on "replica", a green "CONTINUOUS COPY →" stream. Footer card (camera icon): "AT ZERODHA · Simple failover replicas, and AWS disk snapshots for backups". On "if the primary fails": the primary goes red with a ✕ and drops away (FAILED), the replica slides into its place and becomes "Primary · WAS THE REPLICA", tag FAILOVER · PROMOTED, writes resume (held 0.8 s). Poster frame: both boxes lit, copy flowing, just before the failure |
| night | "WHY TWO MACHINES LASTED". A chart (TRADING HOURS ☀ / AFTER HOURS · NIGHT ☾; lanes READS, WRITES; tag OUR SKETCH · SCHEMATIC, NOT ZERODHA'S DATA): a time cursor sweeps the day, cyan read bars grow; on "99%" the big **99%** "of writes happen at night" + "END-OF-DAY JOBS LOAD THE EXCHANGES' DATA DUMPS", the cursor sweeps the night and violet write bars grow; on "after" an amber line along the empty night reads, tag PRACTICALLY NIL; "Heavy writing when nobody is reading. / Heavy reading when nothing is written." |
| tune | Fix mood. "MAKE THE PAIR LAST" + BEFORE ADDING MACHINES. Primary + Replica (32 CORES each) with a copy stream; a dashed "+ machine · NOT YET" gets a ✕ on "machines". Four cards slide in as said: 1 Fewer joins (denormalised data, materialised views, foreign keys dropped), 2 Monthly partitions (most reports cover about a month; daily was slower to query), 3 Nightly cleanup (VACUUM ANALYZE every night, auto-vacuum off for bulk-loaded tables), 4 A cache made of Postgres (each report its own small table, sql-jobber, rebuilt every night); each lit card sends pulses into the pair. Then "“stored and served billions of rows just fine” · the post, on the original pair" |
| cost | Amber, "THE COST". "Copied data in many places.": ONE VALUE (amber cell) flies into six child rows ("FEWER JOINS, SAME VALUE IN MANY ROWS"). On "ceiling": "A CEILING · WHAT WORRIED THEM ON ONE PRIMARY", a chart where a DATA line climbs toward a dashed red "CEILING · ONE PRIMARY" (OUR SKETCH); rows slide in: Nightly imports + vacuuming: "unbearably slow" (on "imports"), Crash recovery: too long, at this data size (on "crash") |
| shard | "ZERODHA · 2020" + TO BE "FUTURE PROOF". One big cylinder ("ONE") splits into four green shards on "shards", query dots dropping into each; "AS OF APR 2021 · FOUR SHARDS · HUNDREDS OF BILLIONS OF ROWS". Cards: ~20 TB "close to 20 TB of data" (counts up, ends on "terabytes"), <2 h "to shard and come back online" (a ring sweeps), 0 "schema changes" (on "zero") |
| push | Fix mood, "AND YET": a quote card types "I feel we could've pushed this setup further." · THE POST'S AUTHOR, APR 2021; the pair below with copy dots; on "pushed": "THE LESSON · Tune the pair first. Know the signals for moving on." (held 0.9 s) |
| intv | "IN YOUR INTERVIEW · "Design the database for a new app."": 1 Primary + replica + backups (simple · survives a machine failure), 2 Say what you'd tune first (indexes · partitions · caching), 3 Name the signal to shard (slow nightly imports · recovery time · old data on expensive machines); each ticks as said; then "THIS IS YOUR VERSION 0 · YOU DRAW IT IN S1E08" |
| turn | Amber, "YOUR TURN": "Zerodha's replica held every row. Why still take **disk snapshots**?"; Primary (EVERY WRITE) → Replica (EVERY ROW) with a copy stream; on "snapshots" a camera (DISK SNAPSHOT) pops at the end of a dashed line and flashes every 2.2 s, a bobbing "?"; COMMENT YOUR ANSWER on "Tell"; "NEXT EPISODE · S1E08 · CAPSTONE · Draw version 0" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Startups are told to plan for millions of users from day one: many servers, sharded databases, everything distributed | §1 Hook |
| "Design the database for a new app" (early scale) | §8 |
| Naive 1: one database, restore from backup if it dies | §3 |
| It dies: everything waits for the restore, writes since the last backup may be lost — tag OUR READING | §4 [ours] |
| Naive 2: a distributed cluster from day one (ring of six nodes with a "?", the draft's Diagram B) | §3 (+ its diagram note) |
| More machines to run, harder queries, paying for scale that may never come — tag OUR READING ("IDLE", "A FEW, SO FAR" illustrate it) | §4 [ours] |
| Zerodha, one of India's largest brokers; "did neither" (a third path) | §1, §4 ("points at a third path") |
| Console, its reports and history product; covers Console's databases only (footer) | header (anchor), §10 |
| For years, the database behind its reports ran on two machines; "for the first several years" | §1, §2, §6 |
| One primary and one replica, 32 cores and 64 GB RAM each (also "32 CORES" on the pair in the tune beat) | §2, §6 |
| A primary takes every write; a replica keeps a continuous copy; if the primary fails the replica is promoted (failover) — tag THE GENERAL PATTERN · OUR READING | §5 [ours, general pattern] |
| At Zerodha: simple failover replicas, and AWS disk snapshots for backups | §6 |
| 99% of writes happen at night; end-of-day jobs load the exchanges' data dumps | §4 |
| After trading hours, activity drops to "practically nil" | §4 |
| Heavy writing when nobody is reading, heavy reading when nothing is written | §4 |
| Chart of reads/writes over a day — tag OUR SKETCH · SCHEMATIC, NOT ZERODHA'S DATA (no times, no values) | illustrates §4 |
| They tuned before adding machines | §5 last line, §6 "making the pair last, not adding machines" |
| Fewer joins: denormalised data, materialised views, foreign keys dropped | §6 |
| Monthly partitions: most reports cover about a month; daily was slower to query | §6 |
| Nightly cleanup: VACUUM ANALYZE nightly, auto-vacuum off for bulk-loaded tables | §6 |
| A cache made of Postgres: each report its own small table (sql-jobber), rebuilt every night | §6 |
| "stored and served billions of rows just fine" | §6 |
| Cost: denormalised data is copied data, the same value in many places | §7 |
| The ceiling, what worried them on one primary: nightly imports and vacuuming "unbearably slow", crash recovery too long because of data size | §7 |
| Ceiling chart — tag OUR SKETCH | illustrates §7 |
| 2020: moved to shards, to be "future proof" ("early last year" by the post's date) | §6 |
| As of Apr 2021: four shards, hundreds of billions of rows | §2 |
| Close to 20 TB; sharding took under two hours to come back online; zero schema changes | §2 |
| "I feel we could've pushed this setup further" (voice: "the author felt they could have pushed the pair further") | §6 |
| The lesson: tune the pair first, know the signals for moving on | §9 recap |
| Interview: primary + replica + backups (simple, survives a machine failure); say what you'd tune first (indexes, partitions, caching); name the signal to shard (slow nightly imports, recovery time, old/cold data on expensive machines) | §8 points 1-3 |
| "This is your version 0 · you draw it in S1E08" | §8 Canvas link |
| Your turn: the replica held every row; why still take disk snapshots? (answer not given) | §9 Q1, §6, §5 point 4 |
| Next: S1E08 · Capstone · "Draw version 0" | S1E08 draft title |

Never phrased as "one server" (the draft's framing rule): the voice says "two machines", the screen "2 machines ·
PRIMARY · REPLICA". The big cylinder in the shard beat is labelled "ONE" (one primary database), not one server.

Left out on purpose: 40,000–50,000 queries per second at peak (§2): a fourth number on an already full shard beat,
and it is a 2021 figure for the largest database after sharding, easy to misread as the pair's load. The third
worry (old financial years on the same expensive machines, §7) shows only in the interview checklist ("old data on
expensive machines", §8); on the cost beat it would have been on screen for under half a second. Monthly
partitions slowing inserts as the month goes on (§7) and the temporary daily table: one cost beat keeps the reel
under 90 s. The answer to the closing question (a replica copies mistakes too, §5 point 4) is deliberately never
said or shown.

## The script as voiced (14 lines, 224 caption words)

hook: Startups are told: plan for millions of users from day one. · ask: So your interviewer asks: design the
database for a new app. · you: You say: one database. If it dies, restore from a backup. · dies: Then it dies.
Everything waits for the restore, and recent writes may be lost. · big: So you go big: a distributed cluster
from day one, for scale that may never come. · zer: Zerodha, one of India's largest brokers, did neither. For
years, its reports database ran on two machines. · name: A primary takes every write. A replica keeps a copy of
each one, and takes over if the primary fails. · night: Why did that last? 99% of writes happen at night. After
trading hours, activity drops to practically nil. · tune: And they tuned before adding machines: fewer joins,
monthly partitions, nightly cleanup, a cache made of Postgres. · cost: The cost? Copied data in many places. And
a ceiling: they worried about slow nightly imports and long crash recovery. · shard: In 2020 they moved to
shards. Splitting close to 20 terabytes took under two hours, with zero schema changes. · push: Even then, the
author felt they could have pushed the pair further. · intv: In your interview: start with a primary, a replica
and backups. Say what you would tune first, and what makes you shard. · turn: Zerodha's replica held every row.
So why still take disk snapshots? Tell me in the comments.

`say` respellings: "Zero dah" for Zerodha (lines zer, turn), "Postgress" (tune), numbers read out (night, shard).

## Checks (23 Dec 2026)

- **Final:** `out/S1E07.mp4`, 1080x1920, 30 fps, h264 + aac, **83.0 s** (2,490 frames); poster = the concept
  reveal with both boxes lit and the copy stream flowing (word 14 of `name` - 0.3 s); `out/sheet.png` from the mp4.
- **Voice:** Kokoro af_heart, speed 1.05; about 2.9 spoken words a second. Four voice rounds
  (`_tools/voice_and_check.py`: the kit's `--check`, then an unprompted Whisper read-back per line):
  1. Unprompted: "Zerodha" came back "Ziradha", "copies" came back "cop is", "Postgres" came back "postcards",
     "you'd" was dropped. `_tools/try_words.py` + `variants.txt` tried 19 phrasings in isolation: "Zero dah",
     "keeps a copy of each one", "Postgress" and "you would" read back right; applied.
  2-4. Holds added after `zer` (0.9 s), `name` (0.8 s) and `push` (0.9 s) so the stat, the failover and the
     lesson stay on screen long enough to read.
  Final, unprompted, line by line: every line as written, except homophones ("rights" for writes, "disc" for
  disk) and the name heard as "Zero DA" (how it is said).
- **Independent read-back:** faster-whisper small on the final mp4, no prompt (`_tools/after.py`): the whole
  script word for word, apart from homophones ("planned for", "right", "clean up") and "Zero DA".
- **Loudness:** ebur128 on the mp4: integrated -15.1 LUFS, LRA 2.2 LU.
- **Frozen picture:** ffmpeg freezedetect (noise 0.0005, 1.5 s) on the mp4: none.
- **Stills:** about 75 stills of every beat before the video, over three voice timings. Fixed before rendering:
  the tool-card icons were inline spans and filled the whole card (cards ran over the pair); the 32 cores / 64 GB
  specs showed for 0.5 s (now 2 s, and they pop instead of counting, so no in-between numbers flash); the copy
  stream showed ~1 s before the failover (now ~1.7 s, failover keyed to "if the primary fails"); naive card 1
  wrapped; the try-2 strike landed as the scene left; flying copies crossed the child-table header; the ✕ marks
  covered "Primary" and "+ machine"; the failover tag wrapped; the third cost reason was on screen 0.4 s (dropped);
  a draft writing note ("never 'one server'") had slipped onto the stat card (removed); empty stat card for
  1.4 s before "two" (machines now come in on "years").
- **After the render:** the mp4 sheet + 25 frames pulled from the mp4 itself. Fixed and re-rendered to the same
  file: the cut from "2 machines" to "Primary + replica" overlapped two text-heavy scenes for ~0.25 s (now a clean
  cut; it dims for ~0.2 s). Nothing outside the 70 px margins or the y 230-1410 band; captions never covered;
  footer is two lines.

## Unsure / for a person

- "Zerodha" is voiced as "Zero dah" (Kokoro's own reading came out "Ziradha"). Close to the usual Indian
  pronunciation but not exact; a person should listen.
- "did neither" is our framing of the draft's "points at a third path". Zerodha's setup (failover replica + disk
  snapshots) is a bit like naive answer 1 plus a replica; the reel never claims otherwise.
- "In 2020 they moved to shards" follows the draft's reading of "early last year" against the post's date. The
  four-shard count is labelled "as of Apr 2021"; the reel does not say they went straight to four.
- The ~20 TB card counts up (passing 5 to 19) and ends on "terabytes", like S1E01/S1E02's cards.
- "the author felt" paraphrases the post's quote, which is shown verbatim on screen ("I feel we could've pushed
  this setup further"), attributed to the post's author.
- The draft is v0: its checklist (re-trace every claim to the post) is not ticked yet.
- The closing question's answer (a replica copies a bad delete too, §5 point 4) is never given, on purpose.

## Kit ideas (not applied: kit/ is shared)

- Scene crossfades overlap two scenes at ~50 % for ~0.3 s; with two text-heavy scenes that reads as clutter.
  `R.scene` could take a `cut: true` option (outgoing finishes before incoming starts).
- `.ico` / icon spans inside non-flex blocks are inline, so width/height are ignored and the SVG fills its
  container; `reel.css` could set `display: inline-block` on `.ico`.
- `voice.py --check` could add the unprompted per-line pass (`_tools/voice_and_check.py` does it under the lock).
