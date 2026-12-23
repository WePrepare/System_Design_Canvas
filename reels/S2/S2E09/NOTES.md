# S2E09 · Capstone: scale the v0 (Season 2 capstone)

Draft: `plan_in_depth/Episodes/S2E09_Capstone_Scale_The_V0_DRAFT.md`.
Anchor (reused from S1E07 / S1E08): Satya Sarangi, "Working with PostgreSQL", Zerodha Tech Blog, 22 Apr 2021.
As of: 22 Apr 2021 (draft §9). The brief, its numbers, the ranking and the model answers are **[ours]**, practice
figures; every Zerodha fact is from the post, as the draft summarises it (§5, §6 Q1).

Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 222 caption words.
Order follows the S1E08 capstone shape: hook (your version 0 works, then ten times everything) -> the brief
(v0 -> v1, practice figures) -> step 1: rank the bottlenecks (the break, in red) -> step 2: change the design,
cheapest first, box by box, each Season 2 idea ticking off as it lands -> compare with what Zerodha did -> the cost
(a three-year report) -> in your interview -> your turn. End card: S3E01 "When the cache is full, what goes?"

## The script as voiced

hook: Your version 0 works. Then it takes off: ten times the customers, a nightly file ten times bigger. ·
ask: Your interviewer asks: what breaks first, and what do you change, in what order? · brief: Practice numbers:
20 million customers, about 2,000 report requests a second at peak. · rows: 200 million new rows a night. Data
heading past 20 terabytes. · rank: Rank before you change anything. Report reads hurt first: ten times as many,
each a heavy query. · rest: Then the nightly import. Then old data on costly machines. Web servers are easiest. ·
fix: Don't leap to shards. Cheapest first: more app servers behind the load balancer. · cache: A cache for report
results, so sorting and filtering skip the main database. · repl: Read replicas, if reads still dominate. Mind the
lag after the import. · split: Only then, split by time: current year on the big machine, older years on cheaper
ones. · zer: At Zerodha, the cache came first: a separate Postgres database holding report results, rebuilt every
night. · shard: Then about 20 terabytes, split by financial year over four shards. · link: Older years on smaller
servers, linked back: no query rewrites. Under two hours, zero schema changes. · cost: The cost: a three-year
report crosses the network. Slower, but rare. · intv: In your interview: stateless tier, cache, replicas, then
shards. Say what triggered each. · turn: Your turn: why split by year, not by customer? Tell me in the comments.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | "SEASON 2 · CAPSTONE" + tag YOUR VERSION 0 · S1E08. The S1E08 design on a dashed board (Load balancer, App server A and B, Primary, Replica, Nightly import), requests flowing calmly, "✓ WORKS" on "works". Two cards arrive dim below: CUSTOMERS (one row of 20 cyan dots) and NIGHTLY FILE (one file). On the first "ten" a "×10" stamp and the crowd grows to 200 dots (amber); requests on the board multiply and turn amber, the primary warms amber. On "nightly" the file card lights and the import glows violet; on the second "ten" a second "×10" and nine more files pop; on "bigger" the primary turns red and shakes |
| ask | Mood amber. INTERVIEWER bubble types "What breaks first, and what do you change, in what order?"; the brief table slides in dim below |
| brief / rows | Mood neutral. Tags OUR PRACTICE BRIEF · V1 and solid PRACTICE FIGURES · NOT ZERODHA'S. Table V0 · S1E08 -> V1 · NOW; each row lights and its v1 value pops as said: CUSTOMERS 2 million -> **20 million** (on "20"), REPORT REQUESTS AT PEAK ≈ 200/s -> **≈ 2,000/s** (on "2,000"), NIGHTLY NEW ROWS 20 million -> **200 million** (on "200"), TOTAL DATA a few TB -> **past 20 TB** · HEADING (on "20"); ×10 chips and a bar that grows from a tenth to full on the three ×10 rows |
| rank / rest | Mood problem (from "Report"). "STEP 1 · FIND THE FIRST BOTTLENECK" + OUR MODEL ANSWER · RANK BEFORE YOU CHANGE. App servers (≈ 2,000 REQ/S) -> Primary (REPORT READS): on "Report" the primary goes red and requests pile up in a red WAITING queue; "10× READS" on "ten", "HEAVY QUERY" on "heavy" (primary shakes). Four rows slide in dim with "?" badges and are ranked as named: 1 Report reads on the primary (10× READS · EACH A HEAVY QUERY, FIRST TO HURT, red); 2 The nightly import window (200 MILLION ROWS BEFORE MORNING, amber, on "import"); 3 Old data on costly machines (MOST REPORTS ASK FOR RECENT MONTHS, amber, on "old"); 4 Web servers (STATELESS · ADD MORE, EASIEST, green, on "web"; the app node turns green) |
| fix | Mood fix. "STEP 2 · CHEAPEST FIRST" + OUR MODEL ANSWER. Load balancer, App A, App B and a red, overloaded Primary (WRITES · IMPORT), red requests running straight to it. A dashed red chip "Shard it first?" is struck through on "leap" and fades on "cheapest". On "more" two new App boxes pop (badge 1); the load balancer glows on "load". Tracker chips at the bottom tick: S2E01 Scale out, S2E02 Balancing |
| cache | Report cache (RESULTS KEPT) pops between the apps and the primary (badge 2), the direct lines fade; two in three requests stop at the cache and turn green, the rest go on; primary goes red -> amber. S2E07 Caching ticks |
| repl | Two Replicas (REPORT READS) pop beside the primary (badge 3); misses now go to the replicas, replication dots flow; primary turns cyan. On "lag": tag LAG AFTER THE IMPORT, the right replica turns amber and its replication dots slow down and turn amber. S1E07 Replicas ticks |
| split | The primary's subtitle becomes CURRENT YEAR (on "current"), BIG MACHINE tag and a pulse on "big"; two "Older years" boxes pop below (badge 4) and violet data chips move down to them; CHEAPER turns green on "cheaper". S2E06 Sharding ticks. **Poster frame** (end of the line - 0.1 s): the whole v1 with all five chips ticked |
| zer | Mood neutral. "COMPARE · WHAT ZERODHA DID" + AS PUBLICLY DESCRIBED · THE 2021 POST. "1 · CACHE FIRST" + ✓ YOUR STEP 2. Card Hot cache: A SEPARATE POSTGRES (on "separate"); eight result-table glyphs fill one by one on "report" (EACH REPORT'S RESULT: ITS OWN TABLE); "↻ REBUILT EVERY NIGHT" on "rebuilt", after which the glyphs drop and refill in a loop; SQL-JOBBER QUEUES HEAVY QUERIES with amber queue dots at the end of the line. The shard picture below is already there, dim |
| shard | "2 · THEN SHARD · BY FINANCIAL YEAR" lights; tiles: **≈ 20 TB** MOVED on "20"; Primary · CURRENT FINANCIAL YEAR lights on "financial" (+ ✓ YOUR STEP 4); three "Older years · SMALLER SERVER" boxes and **4** SHARDS on "four" |
| link | Violet data chips move down to the three smaller servers on "older", which turn green on "smaller"; dashed links draw on "linked" with POSTGRES_FDW / NO QUERY REWRITE (green on "rewrites"); "SKIPPED A SHARDING EXTENSION (CITUS): IT WOULD MEAN REWRITING HUNDREDS OF QUERIES" on "rewrites"; **< 2 h** TO SHARD on "under"; **0** SCHEMA CHANGES on "zero" |
| cost | Mood amber. "THE COST · A THREE-YEAR REPORT" + FROM THE POST. Report (3 YEARS) fans out over dashed links to Current year (PRIMARY) and two Older year nodes on "three"; amber result chips crawl back; THE NETWORK on "network". Two bars: RECENT-MONTHS REPORT fills fast, THREE-YEAR REPORT · SLOWER crawls; "NO PARALLEL WORK ACROSS NODES" on "Slower"; a strip of report chips, nearly all short and green, one tall amber (MOST REPORTS ASK FOR RECENT MONTHS); "RARE · ACCEPTABLE" on "rare" |
| intv | Mood neutral. "IN YOUR INTERVIEW · Scaling is a sequence, not a leap." Four rising steps light as said: 1 Stateless tier, 2 Cache, 3 Replicas, 4 Shards, a green dot hopping up each; "WHY NOW?" tags pop on every step on "triggered"; SAY WHAT TRIGGERED EACH STEP |
| turn | Mood amber. "YOUR TURN" + PRACTICE QUESTION · OUR STRESS TEST. Card "Why split by year, not by customer?" A grid (YEARS -> across, CUSTOMERS down): on "year" the newest column lights cyan with dashed cuts between columns; on "customer" a row lights amber with dashed cuts between rows; the two alternate, both shown from "Tell" (no answer given); By year / By customer chips; "?" bobbing; COMMENT YOUR ANSWER; "NEXT · SEASON 3 · S3E01 · When the cache is full, what goes?" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Season 2 capstone; it grows the S1E08 version 0 ("YOUR VERSION 0 · S1E08") | header; capstone note under it; §2 ("Same product as S1E08") |
| The v0 pieces on the board (load balancer, two app servers, primary, replica, nightly import) | S1E08's model answer (S1E08 draft §4), which the reader "opens ... and grows" (header note) |
| Ten times the customers; the nightly file ten times bigger | §1 |
| "What breaks first, and what do you change, in what order?" | §1 |
| 2 million -> 20 million customers; about 200/s -> about 2,000/s report requests at peak; 20 million -> 200 million nightly new rows; a few TB -> heading past 20 TB — tagged PRACTICE FIGURES · NOT ZERODHA'S, OUR PRACTICE BRIEF · V1 | §2 table + "All practice figures, not Zerodha's"; checklist item 1 |
| ×10 on the first three rows (and the 1 : 10 bars) | §1 ("ten times"), and each v1 figure in the §2 table is ten times its v0 figure |
| "≈ 2,000 REQ/S" on the app servers in step 1 | §2 |
| Rank before changing anything | §3 ("rank these ... before changing anything") |
| 1 Report reads on the primary: ten times the reads, each a heavy query, first to hurt | §3 item 1 [ours] |
| 2 The nightly import window: 200 million rows before morning | §3 item 2 [ours] |
| 3 Old data on expensive ("costly") machines; most reports ask for recent months | §3 item 3 [ours] |
| 4 Web servers: stateless, add more, easiest | §3 item 4 [ours] |
| Don't leap to shards / "Shard it first?" struck through | §7 ("a sequence, not a leap"); §4 item 4 ("Split the data only now") |
| Cheapest first: more app servers behind the load balancer | §4 heading + item 1 [ours] |
| A cache for report results, so sorting and filtering skip the main database | §4 item 2 [ours] |
| Read replicas, if reads still dominate; lag after the nightly import | §4 item 3 [ours] |
| Only then, split by time: current year on the big machine, older years on cheaper ones | §4 item 4 [ours] |
| Tracker: S2E01 Scale out, S2E02 Balancing, S2E07 Caching, S2E06 Sharding; S1E07 Replicas | header ("Concepts brought together"); §4 cites S2E01, S2E02, S2E07; S1E07 = primary + replica (S1E08's toolkit) |
| Zerodha: cache first; a separate Postgres database as a hot cache; each report query's result its own table; rebuilt every night | §5 bullet 1 ("dropped and rebuilt every night") |
| sql-jobber queues heavy queries | §5 bullet 1 |
| Then shard, by financial year; about 20 TB; four shards | §5 bullet 2 |
| Primary keeps the current financial year; older years on smaller servers; linked back with postgres_fdw so queries need no rewrite | §5 bullet 2 |
| Under two hours (< 2 h); zero schema changes | §5 bullet 3 |
| Skipped a sharding extension (Citus): it would mean rewriting hundreds of queries | §5 bullet 4 |
| ✓ YOUR STEP 2 (cache) / ✓ YOUR STEP 4 (split by time) | §5 heading + visual note (the reader's v1 next to Zerodha's); §4 items 2 and 4 |
| As publicly described · the 2021 post | §5 ("As publicly described in the post"); §9 |
| A three-year report crosses the network, no parallel work across nodes, slower; acceptable because rare — FROM THE POST | §6 Q1 ("Model, from the post") |
| Most reports ask for recent months | §3 item 3 |
| Scaling is a sequence, not a leap: stateless tier, cache, replicas, shards; say what triggered each step | §7 |
| Your turn: why split by year, not by customer? (PRACTICE QUESTION · OUR STRESS TEST; answer not given) | §6 Q3 (model answer [ours] not shown) |
| Next: S3E01 "When the cache is full, what goes?" | S3E01 draft title |
| Footer: source and "as of 22 Apr 2021"; "Brief and figures: our practice exercise." | §9 |

Pictures, not claims: the crowd (20 dots -> 200, it shows ×10 only, no unit per dot), the file icons (1 -> 10), the
request dots and the WAITING queue, the eight result-table glyphs (no count claimed), the two report bars in the cost
scene (no times on them, not to scale), the strip of report chips (one tall chip among 24 shows "rare", not a ratio),
the grid in YOUR TURN (6 x 5 cells, no labels), the two "Older years" boxes in our model answer (the draft gives no
count for our split; Zerodha's three smaller servers are drawn only in the compare scene).

Left out on purpose: §6 Q2 (the cache dies at 8 p.m.) and the cache's no-fsync / no-replication setting, the "during
off-market hours" and "snapshot, link, drop partitions" sharding steps, and "each year the oldest year moves to a
cheaper node": one stress test and one twist keep the reel under 90 s. The §6 Q3 model answer is not shown because it
is the YOUR TURN question. The draft also lists CDN (S2E08) and choosing a database (S2E05) among the concepts brought
together, but none of its steps uses them, so the tracker shows only the five ideas the steps use.

## Checks (23 Dec 2026)

- **Final:** `out/S2E09.mp4`, 1080x1920, 30 fps, h264 + aac, **85.9 s** (2,576 frames), 18.9 MB; poster = the whole v1
  design with all five chips ticked (end of `split` - 0.1 s); `out/sheet.png` from the render.
- **Voice:** Kokoro af_heart, speed 1.05; 16 lines, 222 caption words, about 2.6 spoken words a second (plus
  pauses). Two voice rounds (`_tools/voice_and_check.py`: kit `voice.py --check`, then every line read back with no
  prompt, one heavy lock; logs in `_tools/voice_log.txt`):
  1. Every line came back as written, prompted. Unprompted, "a separate Postgres holding" was heard as "a separate
     post goes holding". The line became "a separate Postgres database holding report results".
  2. Final: every line as written, prompted and unprompted, except the brand name ("Xeradha") and the homophone
     "cache" / "cash".
- **Unprompted Whisper on the final mp4** (faster-whisper small, no prompt, `_tools/after.py`, log in
  `_tools/after_log.txt`): the whole script word for word, except "Zerodha" heard as "zero adha" (the caption spells
  it) and "then shards" as "than shards".
- **Loudness:** ebur128 on the mp4: integrated -15.1 LUFS, LRA 1.7 LU.
- **Frozen picture:** ffmpeg freezedetect (noise 0.0005, 1.5 s) on the mp4: none.
- **Stills before video:** 23 stills over every beat, then 8 of the beats I changed. Fixed before rendering: the
  footer ran to three lines (source shortened to S1E08's wording); the lower half was empty for 2 s at the start
  (the two ×10 cards now arrive dim at 0.6 s and light on their words) and for 6 s at the start of the compare
  (the shard picture and the four tiles now wait there dim and light as said); "HEAVY QUERY" wrapped and the
  primary's subtitle ran past its box in step 1; the POSTGRES_FDW label sat on a link and its moving chips; THE
  NETWORK label sat on a link; "CUSTO-MERS" broke across two lines; the cost scene's "rare" strip arrived 1 s
  before the cut (now on "Slower"); a full-width "rare · acceptable" pill.
- **After the render:** the sheet (35 frames, one every 2.5 s) checked: nothing outside the 70 px margins or the
  y 230-1410 band, captions never covered, footer two lines, every number appears as it is said (no counters roll),
  the strike on "Shard it first?" lands on "leap". No re-render needed.

## Unsure / for a person

- 85.9 s is near the 90 s ceiling. The next trim would be "Rank before you change anything." (about 1.8 s).
- The draft lists S2E05 (choosing a database) and S2E08 (CDN) among the concepts brought together, but its steps and
  the Zerodha story use neither. I did not invent a CDN or database-choice step: the tracker shows the five ideas the
  steps use (S2E01, S2E02, S2E07, S1E07 replicas, S2E06). Say if the capstone should name the other two.
- "Don't leap to shards" / "Shard it first?" is our framing of §7 ("a sequence, not a leap") and §4 ("split the data
  only now"); the draft has no interviewee answer to strike, so there is no YOU bubble.
- "Costly machines" paraphrases the draft's "expensive machines"; "rebuilt every night" shortens "dropped and rebuilt
  every night"; "Under two hours" = "less than two hours". Screen text for Citus says "it would mean rewriting
  hundreds of queries" (the draft: "would add a column to every sharded table and mean rewriting hundreds of
  queries").
- "✓ YOUR STEP 2 / 4" claims our model answer matches what Zerodha did on those two points (cache first, then split
  by year). Zerodha's post as summarised doesn't mention extra app servers or read replicas, so nothing on screen
  says they did those.
- The draft is v0: its checklist (re-trace every Zerodha fact to the post) is not ticked yet.

## Kit ideas (not applied: kit/ is shared)

- `R.w` only finds a word's first use in a line; a capstone repeats words ("ten times ... ten times"). A
  `R.w(id, word, n)` for the n-th use would replace the page's own `WN()` helper.
