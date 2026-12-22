# S1E08 · Capstone: draw version 0 (Season 1 capstone)

Draft: `plan_in_depth/Episodes/S1E08_Capstone_Draw_Version_Zero_DRAFT.md`.
Anchor (reused from S1E07): Satya Sarangi, "Working with PostgreSQL", Zerodha Tech Blog, 22 Apr 2021.
As of: 22 Apr 2021 (draft §10). The brief, its numbers and the model answer are **[ours]**, practice figures.

Voice: Kokoro `af_heart`, speed 1.05. 17 lines, 224 caption words.
Order follows the draft's capstone shape (it has no single company story): hook (the first ten minutes) ->
the brief -> the givens -> step 1 estimate -> step 2 draw version 0, box by box, each Season 1 idea ticking
off as it lands -> compare with Zerodha's real version 0 -> stress test (the break, in red) -> in your
interview -> your turn. The break comes late on purpose: in a capstone the "naive design" is your own
version 0, and the stress test is where it is pushed until something fails.

## The script as voiced

hook: Design round, first ten minutes. A blank board. · v0: Draw version 0: the smallest system that works,
and survives one machine dying. · ask: Your interviewer says: build a broker's reports app. · brief: Customers
check trades after hours. Every night, a big trade file must load. · givens: Practice numbers: two million
customers. One in ten opens a report each evening, five requests each, over four hours. · rows: Plus 20 million
trade rows a night, loaded in two hours. · est: Estimate first: a million requests an evening. About 70 a second.
Maybe 200 at peak. · load: The nightly load: about 2,800 rows a second, while almost nobody reads. · point: Reads
and writes come at different times, so one primary database can take both. · draw: Now draw one request's
journey: DNS, a load balancer, two app servers, so one can fail. · db: REST over HTTPS. A primary takes every
write. A replica follows, ready to take over. · night: A worker loads the nightly file. Snapshots go to object
storage. · zer: At Zerodha, the real version 0 ran for years on two machines: a primary and a replica, plus disk
snapshots. · break: Now break it: a bad delete. The replica copies it too. · save: The snapshot saves you, not
the replica. · intv: In your interview: estimate first, draw small, and name what fails. · turn: Your primary
dies at 9 PM. What happens to reports, and what might you lose? Tell me in the comments.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | "SEASON 1 · CAPSTONE". A dashed, gridded blank board ("DESIGN ROUND · FIRST TEN MINUTES", a "10 MIN" ring sweeping, a caret blinking); "A BLANK BOARD" as it is said, the board's edge pulses. Below: "SEASON 1 · YOUR TOOLKIT", six chips pop one by one: S1E01 Request journey, S1E02 DNS, S1E03 API styles, S1E05 Estimation, S1E06 Availability, S1E07 Primary + replica |
| v0 | "DRAW" + **Version 0** writes itself on the board; tags "✓ THE SMALLEST SYSTEM THAT WORKS" and "✓ SURVIVES ONE MACHINE DYING" appear as said; two machine boxes, one goes red with a ✕ on "dying", the other glows green; a highlight sweeps across the toolkit chips |
| ask | Amber INTERVIEWER bubble types "Build version 0 of a stock broker's reports app."; tag OUR PRACTICE BRIEF; the two brief cards slide in dim (mood: amber) |
| brief | Card AFTER TRADING HOURS lights on "Customers": "Customers log in to see trades and P&L reports.", a moon, a MY REPORTS screen whose P&L bars grow on "trades". Card EVERY NIGHT lights on "Every": "The exchanges send a big file of the day's trades."; a file slides in on "big", rows flow into a Database node, a LOAD BEFORE MORNING bar fills from "load" |
| givens | "THE GIVENS" + solid tag PRACTICE FIGURES · NOT ZERODHA'S. **2,000,000** customers (a crowd of 200 dots ripples in) on "two"; **10%** "open a report on a typical evening" on "One", and one dot in ten lights amber; **× 5** report requests each on "five"; OVER 4 EVENING HOURS, a 4-segment bar with requests flowing, on "four" |
| rows | **20,000,000** new trade rows each night (on "20"); TO LOAD IN 2 HOURS, a 2-segment bar with rows streaming, on "two" |
| est | "STEP 1 · ESTIMATE · S1E05" + OUR ARITHMETIC tag. EVENING · REPORTS: 2,000,000 × 10% × 5 = **1,000,000** requests an evening (result on "million"); 1,000,000 ÷ 14,400 s (4 HOURS = 14,400 S) **≈ 70 / s** on "70"; peak, maybe 3× **≈ 200 / s** on "200"; an EVENING · READS block fills with traffic |
| load | NIGHT · TRADE FILE: 20,000,000 ÷ 7,200 s **≈ 2,800 rows / s** on "2,800", "WHILE ALMOST NOBODY IS READING" on "nobody"; a NIGHT · WRITES block fills with denser traffic |
| point | Mood: fix. A cursor sweeps across the two blocks (each lights only while the cursor is in it); both feed **One primary · TAKES BOTH, IN TURN** (the active block's dots run down to it); tag "ZERODHA'S POST: 99% OF WRITES HAPPEN AT NIGHT" on "both" |
| draw | "STEP 2 · DRAW VERSION 0" + OUR MODEL ANSWER. Boxes land as named: Client (WEB · MOBILE) on "journey", DNS on "DNS" (a lookup dot goes out and back), Load balancer (PEAK ≈ 200 REQ/S) on "load", App server A and B on "two"; request dots run down the journey; on "fail" B turns red with a ✕ and a ONE CAN FAIL tag for 1.6 s while every dot goes through A. A tracker of six chips at the bottom ticks green as each Season 1 idea lands (S1E05 Estimate first, then S1E01 Journey, S1E02 DNS, S1E06 Nines) |
| db | "HTTPS · REST" labels the client → load balancer arrow (S1E03 ticks); Primary (TAKES EVERY WRITE) on "primary" with READS + WRITES on its arrows; Replica on "replica" with a REPLICATION arrow and copy dots (S1E07 ticks); "CAN TAKE OVER" turns green on "take" |
| night | Worker (≈ 2,800 ROWS/S) on "worker", violet NIGHTLY BULK INSERT dots up into the primary; Object store (BACKUPS) on "Snapshots", an amber snapshot chip travels primary → object store with the NIGHTLY SNAPSHOT label. All seven pieces and five labelled arrows on screen: **poster frame** (end of the line - 0.1 s) |
| zer | "COMPARE · ZERODHA'S REAL VERSION 0" + AS PUBLICLY DESCRIBED · CONSOLE'S DATABASES. Card FOR THE FIRST SEVERAL YEARS: Primary and Replica (each 32 CORES · 64 GB RAM; EC2 INSTANCE / FAILOVER), drawn dim, lighting green on their words, copy dots between; **2 machines** on "two". Quote "a single master-replica setup on two 32 core, 64 GB RAM EC2 instances" — THE 2021 POST (from "version"); row AWS disk snapshots · FOR BACKUPS (dim, lights on "snapshots"); YOUR VERSION 0 HAD: Primary ✓ Replica ✓ Snapshots ✓, each ticking on its word; KEPT FAST WITH: monthly partitions · denormalised tables · materialised views |
| break | Mood: problem. "STRESS TEST · WHAT IF?" + OUR SKETCH. Primary and Replica tables (six rows each) with replication dots, and an Object store with LAST NIGHT'S SNAPSHOT below. "> DELETE FROM trades;" types on "bad delete"; the primary's rows go red and vanish one by one, the primary shakes (ROWS GONE); the replication dots turn red on "replica" and the replica's rows vanish on "copies" (COPIED THE DELETE) |
| save | Mood: fix. The object store lights green on "snapshot", a green RESTORE arrow draws up to the primary, whose rows come back green on "saves"; on "not" the replica is struck through and dims; "A replica is not a backup." |
| intv | "IN YOUR INTERVIEW · Your first ten minutes:" rows tick as said: Estimate first (PER SECOND · WHEN READS AND WRITES HAPPEN) · Draw small (THE SMALLEST SYSTEM THAT WORKS · EVERY ARROW MEANS SOMETHING) · Name what fails (THEN SAY WHAT YOU'D FIX FIRST, AND WHY); "VERSION 0 · SMALL · CORRECT / HONEST ABOUT WHAT CAN FAIL" |
| turn | Mood: amber. "YOUR TURN" + PRACTICE QUESTION · OUR STRESS TEST. Card "Your primary dies at 9 PM." + "What happens to reports, and what might you lose?" (on "What"); App → Primary → Replica with traffic; on "dies" the primary goes red, shakes, ✕ on its corner, traffic stops; "9 PM" tag; a bobbing "?" over a dashed replica; "Reports?" and "Lost?" chips pop and alternate, both lit together from "Tell" (no answer given); COMMENT YOUR ANSWER; "NEXT · SEASON 2 · S2E01 · A famous site runs on very few servers. How?" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Season 1 capstone; the toolkit: request journey (S1E01), DNS (S1E02), API styles (S1E03), estimation (S1E05), availability (S1E06), primary + replica (S1E07) | header ("Concepts brought together") |
| Design round, first ten minutes; "10 MIN"; "Your first ten minutes" | §8 |
| Version 0 = the smallest system that works, and survives one machine dying | §1 |
| The brief: build version 0 of a stock broker's reports app; customers log in after trading hours to see trades and P&L reports; every night the exchanges send a big file of the day's trades, loaded before morning — tagged OUR PRACTICE BRIEF | §2 |
| 2,000,000 customers; 10% open a report on a typical evening ("one in ten" in the voice); 5 report requests each; over 4 evening hours; 20,000,000 new trade rows each night; to load in 2 hours — tagged PRACTICE FIGURES · NOT ZERODHA'S | §2 table + "practice figures, not Zerodha's"; checklist item 1 |
| 2,000,000 × 10% × 5 = 1,000,000 requests an evening | §3 [ours] (OUR ARITHMETIC tag) |
| 1,000,000 ÷ 14,400 s ≈ 70 per second (4 hours = 14,400 s) | §3 [ours] |
| Peak maybe 3× ≈ 200 per second ("maybe" kept in voice and screen) | §3 [ours] |
| 20,000,000 ÷ 7,200 s ≈ 2,800 rows per second, while almost nobody is reading | §3 [ours] |
| Reads and writes happen at different times, so one primary can take both | §3 "The point", §9 Q1 |
| Zerodha's post: 99% of writes happen at night | §3 (and S1E07 §4) |
| The seven pieces: Client (web/mobile), DNS, Load balancer, two App servers (so one can fail), Primary (takes every write), Replica (follows, can take over), Worker (nightly import), Object store (backups/snapshots) — tagged OUR MODEL ANSWER | §4 items 1–7, header ("model answer [ours]") |
| Arrow labels: HTTPS · REST (client → load balancer), READS + WRITES (apps → primary), REPLICATION (primary → replica), NIGHTLY BULK INSERT (worker → primary), NIGHTLY SNAPSHOT (primary → object store) | §5 |
| "PEAK ≈ 200 REQ/S" on the load balancer, "≈ 2,800 ROWS/S" on the worker (under OUR MODEL ANSWER) | §3 [ours] |
| Zerodha's real version 0, as publicly described; Console's databases | §6 heading + "As publicly described"; S1E07 anchor note (the post covers Console's databases) |
| For the first several years ("ran for years" in the voice) | §6 |
| Two machines; primary and replica; 32 cores, 64 GB RAM, EC2 instances | §6 quote |
| Quote: "a single master-replica setup on two 32 core, 64 GB RAM EC2 instances" — the 2021 post | §6 |
| Failover replica; AWS disk snapshots for backups | §6 |
| Your version 0 had: primary, replica, snapshots (matching nodes glow) | §6 visual note |
| Kept fast with monthly partitions, denormalised tables, materialised views | §6 |
| A bad delete: the replica copies it; the snapshot saves you, not the replica — "DELETE FROM trades;" and the restore are OUR SKETCH | §7 Q2, §4 item 7 ("a replica copies mistakes too"), §9 Q2 |
| "Last night's snapshot" | §5 (Primary → Object Store: nightly snapshot) |
| A replica is not a backup | §4 item 7; S1E07 §9 Q1 |
| Interview: estimate first; draw the smallest system that works, every arrow means something; name what fails, then what you'd fix first and why | §9 recap, §8 |
| Version 0: small, correct, honest about what can fail | §8 ("small, correct, and honest about its single points of failure") |
| Your turn: the primary dies at 9 PM; what happens to reports, and what might you lose? (PRACTICE QUESTION · OUR STRESS TEST; answer not given) | §7 Q1 |
| Next: S2E01 "A famous site runs on very few servers. How?" | S2E01 draft title |

Pictures, not claims: the P&L bars, the 200-dot crowd (it shows one in ten, no unit per dot), the hour bars,
the evening / night blocks (no clock times on them, not to scale), the table rows in the stress test.

Left out on purpose: the later Postgres cache for report results (sql-jobber) and §7 Q3 (reports 10x → cache
before sharding): one stress test keeps the reel under 90 s. The §7 Q1 model
answer (promote the replica; seconds or minutes of errors; writes lost if replication lagged) is not shown,
because it is the YOUR TURN question. "Console" as a product name appears only in the compare tag.

## Checks (23 Dec 2026)

- **Final:** `out/S1E08.mp4`, 1080x1920, 30 fps, h264 + aac, **86.4 s** (2,593 frames), 18.6 MB; poster = the
  finished version 0 with all six Season 1 chips ticked (end of `night` - 0.1 s); `out/sheet.png` from the mp4.
- **Voice:** Kokoro af_heart, speed 1.05; 17 lines, 224 caption words, about 2.9 spoken words a second. Two
  voice rounds (`_tools/voice_and_check.py`: kit `voice.py --check`, then every line read back with no prompt,
  one heavy lock):
  1. Every line came back as written except "Zerodha's real version 0?", heard as "Xerod has real version zero".
     `_tools/try_name.py` tried seven phrasings in isolation: the possessive is always heard as "Zeroed his";
     the non-possessive "At Zerodha, ..." came back closest ("ZeroAdha"). The line became "At Zerodha, the real
     version 0 ran for years on two machines: a primary and a replica, plus disk snapshots."
  2. Final: every line as written, unprompted; only the brand name ("Xeradja") and the homophone "write" /
     "right" differ.
- **Unprompted Whisper on the final mp4** (faster-whisper small, no prompt): the whole script word for word,
  except "Zerodha" heard as "Xeradha" (Whisper doesn't know the name; the caption spells it), "every write" as
  "every right" (same sound), and "A worker" as "The worker" (the per-line pass heard "A worker").
- **Loudness:** ebur128 on the mp4: integrated -15.1 LUFS, LRA 1.8 LU.
- **Frozen picture:** ffmpeg freezedetect (noise 0.0005, 1.5 s) on the mp4: none.
- **Stills before video:** about 45 stills over every beat plus the page sheet. Fixed before rendering: the
  lower three-quarters empty during the interviewer line (both brief cards now slide in dim and light on their
  words); a canvas label under the moving estimate lines (moved into the primary's subtitle "TAKES BOTH, IN
  TURN"); an empty compare card for 1.5 s, then a hole where the snapshot row landed late (pair, quote,
  snapshot row and match chips now arrive dim from the start and light on their words); the replica
  strike-through crossing its title (now through the rows); the ✕ covering "Primary" in YOUR TURN (now on the
  corner); "VIEWS" wrapping alone; an interview heading with an orphan word.
- **After the render:** the mp4 sheet + 18 frames pulled from the mp4 (8 looked at full size: givens, the
  point, the build at "two app servers", the finished diagram, compare, the delete, the restore, your turn):
  nothing outside the 70 px margins or the y 230-1410 band, captions never covered, footer two lines, results
  appear as they are said (no counters roll), the strike on the replica lands on "replica". No re-render needed.

## Unsure / for a person

- 86.4 s is near the 90 s ceiling. The next trim would be "Practice numbers:" (7.5 s line), but the voice saying
  the numbers are practice figures is worth keeping.
- The draft's Canvas note says the reader wires the seven pieces themselves ("do not pre-place them"); the reel
  draws them in order as the model answer, tagged OUR MODEL ANSWER.
- "PEAK ≈ 200 REQ/S" on the load balancer and "≈ 2,800 ROWS/S" on the worker reuse the [ours] estimates inside
  the diagram; they sit under the OUR MODEL ANSWER tag, not a second OUR ARITHMETIC tag.
- "At Zerodha, the real version 0 ran for years" paraphrases "for the first several years"; the screen keeps
  "FOR THE FIRST SEVERAL YEARS" and the post's own words as a quote.
- The ~0.7 s at the start of the interviewer line shows only the bubble before the dim cards arrive.
- The draft is v0: its checklist (re-trace every Zerodha fact to the post) is not ticked yet.

## Kit ideas (not applied: kit/ is shared)

- A `dimIn(el, t, a, full)` helper (slide in dim, light on a word) fixed three empty-band faults here; it would
  suit the kit next to `R.enter`.
- `voice.py --check` could print an unprompted read-back too: the prompted pass printed "Zerodha's" correctly
  while the unprompted one showed the name is never heard.
