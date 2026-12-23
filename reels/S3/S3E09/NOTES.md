# S3E09 · One database is a single point of failure (GitHub MySQL: replication, read replicas, lag)

Draft: `plan_in_depth/Episodes/S3E09_GitHub_MySQL_Replication_DRAFT.md` (draft v0, 2026-12-17).
Source line: GitHub, "October 21 post-incident analysis", The GitHub Blog, 30 Oct 2018. As of Oct 2018 (draft §10).
Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 234 caption words.

The draft uses the post for **how GitHub replicates**; the failover story is S5E01. So this reel stays on
replication itself (one primary, many read replicas, async copy, lag, stale reads, catch-up) and only points at
S5E01 for failover. It also goes past S1E07 (one primary + one replica + failover) to a fan of replicas serving
reads, and to what lag does to users.

## Order

Hook (a deleted comment that keeps coming back) -> interview -> naive answer (one big server) -> where it breaks
(reads crowd out writes; one box dies, everything stops) -> GitHub's scale (clusters up to nearly 5 TB, up to
dozens of read replicas) -> the concept named (replication: primary + log, replicas copy it async, reads go to
replicas) -> how GitHub did it (writes to each cluster's primary, most reads to a subset of replicas) -> the catch
(lag: dozens of replicas hours behind in the 2018 incident; stale reads = inconsistent data, the hook paid off) ->
catching up (slower than predicted; more replicas, less load each) -> the cost (copies disagree: 954 writes; a
replica isn't a backup: backups every 4 hours) -> in your interview -> your turn -> next episode S4E01.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook1 | Kicker YOUR PULL REQUEST. Our drawing of a PR window (no logo, no URL): a refresh button, "Pull request · Conversation", three comment rows (YOU / TEAMMATE / YOU, text as grey skeleton bars). On "deleted" a red pill TEAMMATE DELETED IT pops on the teammate's row; on "still" the row gets a pulsing red dashed border and the window's status pill reads STILL THERE. Below: "BEHIND THE PAGE · WHICH COPY ANSWERED?" and three database nodes Copy A / B / C; the page load sends an amber request dot to Copy C and a red answer back |
| hook2 | On "refresh" the refresh icon spins, the page flashes, the teammate's row vanishes, the row below slides up, status GONE (green); the request went to Copy A (green answer). On "Refresh again" it spins again, the row is back, status IT'S BACK (red), the request went to Copy C again (red link). Tags UP TO DATE / UP TO DATE / BEHIND and "Some copies are **behind.**" (problem mood) |
| ask | Amber mood. INTERVIEWER bubble types "Design the database for a site like GitHub."; five App nodes, links converging on one Database (ONE BIG SERVER), a LOAD bar; cyan read dots and violet write dots flow down; legend ● READ ● WRITE |
| you | YOU bubble types "One big server, for every read and write." |
| brk | Problem mood. On "reads": a queue of read dots piles up in front of the database (a few violet writes stuck in it), load bar runs to full and red, the database pulses red; pills MOST TRAFFIC: READS, WRITES WAIT, OUR READING. On "dies": an X, stamp DOWN, links go dashed red, dots stop; on "everything": SINGLE POINT OF FAILURE, all Apps red, both lines of the YOU bubble struck through |
| stat | "GITHUB · 2018" + AS PUBLICLY DESCRIBED. Card MANY MYSQL CLUSTERS: five cylinders grow on "clusters" (HUNDREDS OF GB under the first, NEARLY 5 TB under the last, SIZES DRAWN, NOT TO SCALE); "UP TO NEARLY" + **5 TB** "per cluster, at the largest" (the number appears on "five"). Card EACH CLUSTER: a Primary (ONE PER CLUSTER) with 24 replica icons popping in from "each" to "replicas", copy dots on the fan lines, DRAWN, NOT COUNTED; "Up to **dozens** of read replicas per cluster" on "dozens" |
| name | Fix mood. "THIS IS CALLED" **Replication** (green) + THE GENERAL PATTERN · OUR READING. The diagram used until the cost beat: App servers at the bottom, violet write dots up the left-hand WRITES → path into the Primary (EVERY WRITE), whose LOG strip scrolls with new violet entries on "logs". Panel THE PATTERN: row 1 "Every write goes to the primary's log" lights on "write" |
| copy | Six replicas R1-R6 pop in; teal ASYNC COPY dots stream from the primary to each; each replica's log bar sits a little short of full and wobbles. Row 2 "Replicas copy the log, asynchronously · USUALLY A LITTLE BEHIND" on "copy"; read links and cyan read dots from App servers to R1-R5 on "reads", row 3 "Reads go to the replicas" |
| gh | Kicker GITHUB · 2018 · AS PUBLICLY DESCRIBED, "**Writes** to the primary. **Reads** to replicas."; R1-R5 glow cyan (the read pool), R6 (no read link) dims on "subset". Panel: the post's quote "direct writes to the relevant primary for each cluster, but delegate read requests to a subset of replica servers in the vast majority of cases", "subset of replica servers" highlighted on "subset" |
| lag | Problem mood. "THE CATCH" **Replication lag**. On "lag" R2-R5's log bars fall far behind one by one, they turn red and read BEHIND (R1 stays fresh); copy dots to them slow down; pill HOURS BEHIND THE PRIMARY on "hours". Panel: "IN ONE 2018 INCIDENT · AFTER THE PRIMARIES WERE RESTORED / Dozens of read replicas were "multiple hours delayed behind the primary"" |
| stale | Four requests in turn (big amber dot App -> a replica -> back): R3 (red answer, OLD DATA), R1 (green, FRESH), R4 (red), R5 (red). Panel: WHAT A USER SEES, a mini page whose teammate comment appears and disappears with each answer (pill THE DELETED COMMENT: SHOWN / GONE); "EACH REQUEST: "A GOOD CHANCE" OF HITTING A REPLICA HOURS BEHIND" + **Inconsistent data**. Poster frame (just after "data") |
| catch | "CATCHING UP" "Slower than predicted." Panel: our sketch (OUR SKETCH · SCHEMATIC, NOT GITHUB'S DATA): LAG vs TIME, a dashed PREDICTED straight line and a red ACTUAL · A POWER DECAY curve drawing well above it. On "until" fix mood; on "added": two new replicas (NEW, green) pop in at the ends with copy and read links, "More replicas, less load on each." (green), a green + MORE REPLICAS marker and the curve falls faster in green to zero; the red replicas' bars refill and turn back to normal |
| cost | Amber, "THE COST". Card (centred alone, rises when the next card comes): "Copies can **disagree**", East Coast (PRIMARY) and West Coast (THE OTHER COPY) with write squares — by coast only, since in the incident the West Coast had been promoted (S5E01); ≠ on "disagree"; the East's last three squares turn red and the West has three empty dashed slots on "never"; **954** "writes on one busy cluster never reached the other coast" on "954", RECONCILED BY HAND · THE FAILOVER STORY IS S5E01 |
| backup | "A replica **isn't** a backup": Replica (A LIVE COPY) ≠ Backup (SEPARATE, STORED REMOTELY); BACKUPS "Every **4 hours**" with a clock whose hand sweeps four turns; KEPT FOR MANY YEARS · STORED REMOTELY IN A PUBLIC CLOUD / RESTORING TOOK HOURS: MOSTLY MOVING TERABYTES |
| intv | Fix mood. IN YOUR INTERVIEW · "WHEN THE DESIGN HAS A DATABASE UNDER HEAVY READS": 1 Writes to the primary, reads to replicas (ADD READ REPLICAS) ticks on "writes"; 2 Say what lag means for users (AND WHERE IT MATTERS) on "Say"; 3 Read your own writes (AFTER POSTING: READ THE PRIMARY, OR WAIT) on "read"; then the recap card and "On the Canvas: a Relational DB (primary) with replica nodes · label the arrows "async replication"" |
| turn | Amber, YOUR TURN + PRACTICE QUESTION · OURS. Four Apps send violet writes into one Primary; five replicas below, green, READS: SPREAD on "spread"; on "every write" the write stream thickens and the primary pulses red, WRITES: ONE BOX; "When writes are the bottleneck, then what?" (amber) on "When"; TELL ME IN THE COMMENTS on "Tell"; NEXT EPISODE · S4E01 "When one database isn't enough" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Hook: a comment your teammate deleted is still there; refresh, gone; refresh again, back; different copies of the database, some behind ("Some copies are behind", Copy A/B/C) | §1 Hook |
| Interview: design the database for a site like GitHub; naive answer: one big server for every read and write | §3 (naive approach + its diagram) |
| Reads crowd out writes; most traffic is reads (MOST TRAFFIC: READS, WRITES WAIT); if it dies, everything stops (SINGLE POINT OF FAILURE) — tag OUR READING | §4 [ours] |
| GitHub, 2018: multiple MySQL clusters, from hundreds of GB to nearly 5 TB ("up to nearly 5 TB per cluster, at the largest") | §2 table, §6 |
| Up to dozens of read replicas per cluster | §2 table, §6 |
| One primary per cluster ("the relevant primary for each cluster") | §6 quote |
| Replication: all writes go to the primary, which records them in a log; replicas copy the log, usually asynchronously (a little behind); reads go to replicas — tag THE GENERAL PATTERN · OUR READING | §5 [ours, summary] |
| Quote: "direct writes to the relevant primary for each cluster, but delegate read requests to a subset of replica servers in the vast majority of cases" (voice: "writes to each cluster's primary, and most reads to a subset of replicas") | §6 |
| In one 2018 incident, after the primaries were restored, dozens of read replicas were "multiple hours delayed behind the primary" | §6 "What lag looked like" |
| Reads spread across that pool: each request had "a good chance" of hitting a replica hours behind; users saw inconsistent data | §6 |
| Catching up was slower than predicted, a power decay instead of a linear trajectory | §6 |
| It only improved when they added more read replicas, to cut each replica's load | §6 |
| Lag chart (straight-line prediction vs a power-decay curve, faster after "+ more replicas") — tag OUR SKETCH · SCHEMATIC, NOT GITHUB'S DATA; no values, no times | illustrates §6 |
| Copies can disagree: writes on the East Coast primary that never reached the West Coast; 954 on one busy cluster; reconciled by hand | §2 table, §7 |
| A replica is not a backup | §7 |
| Backups every 4 hours, kept for many years, stored remotely in a public cloud blob service ("stored remotely in a public cloud") | §2 table, §6 |
| Restoring took hours, mostly moving (and preparing) terabytes from remote storage | §7 |
| "The failover story is S5E01" | draft header (anchor note) |
| Interview: add read replicas, writes to the primary, reads to replicas; say what lag means for users and where it matters; read your own writes (after posting, read the primary or wait for the replica) | §8 points 1-2 (read-your-own-writes is [ours], §10) |
| Recap: one primary takes writes; replicas copy and serve reads; lag is the price; backups are separate | §9 recap |
| On the Canvas: Relational DB (primary) with replica nodes; label the arrows "async replication" | §8 Canvas link |
| Your turn: replicas spread the reads, but every write still hits one primary; when writes are the bottleneck, then what? (no answer given) — tag PRACTICE QUESTION · OURS | ours, built on §5 (all writes go to the primary) |
| Next episode: S4E01 "When one database isn't enough" (S3E04/06/07/10 are backlog) | S4E01 draft title |

Generic labels that are ours and carry no claim: App / App servers, Copy A/B/C, R1-R8, NEW, BEHIND, OLD DATA /
FRESH, the skeleton comment rows, the cylinder heights (SIZES DRAWN, NOT TO SCALE), the 24 replica icons (DRAWN,
NOT COUNTED), the log squares and bars (not counts), the four example requests.

Left out on purpose: Orchestrator on Raft (§6) — that is S5E01's story, and it would add a fourth name to the
GitHub beat. "Functional sharding" (§6) — it partly answers the closing question (the answer belongs to S4E01).
"Maintenance means downtime" (§4 [ours]) — cut for time. The whiteboard/teacher analogy (§5, ours) — the diagram
does that job. "Usually milliseconds" (§5 [ours]) — shown only as "usually a little behind", so no number appears
that the source doesn't give.

## The script as voiced (16 lines, 234 caption words)

hook1: You open a pull request. A comment your teammate deleted is still there. · hook2: You refresh, and it's
gone. Refresh again: it's back. · ask: The interviewer asks: design the database for a site like GitHub. · you: You
say: one big server, for every read and write. · brk: But reads crowd out the writes. And if that box dies,
everything stops. · stat: GitHub, 2018: MySQL clusters of up to nearly five terabytes, each with up to dozens of
read replicas. · name: This is replication. One primary takes every write, and logs it. · copy: Replicas copy that
log, usually a little behind, and serve the reads. · gh: GitHub sent writes to each cluster's primary, and most
reads to a subset of replicas. · lag: The catch is lag. In one 2018 incident, dozens of replicas fell hours
behind. · stale: Each request had a good chance of hitting one. Users saw inconsistent data, like your ghost
comment. · catch: Catching up was slower than predicted, until they added replicas to cut each one's load. ·
cost: The cost? Copies can disagree. 954 writes on one busy cluster never reached the other coast. · backup: And a
replica isn't a backup. GitHub kept separate backups, every four hours. · intv: In your interview: writes to the
primary, reads to replicas. Say what lag means, and read your own writes from the primary. · turn: Your turn.
Replicas spread the reads, but every write still hits one primary. When writes are the bottleneck, then what? Tell
me in the comments.

`say` respellings: "twenty eighteen" (stat, lag), "My S Q L" (stat), "nine hundred and fifty-four" (cost).

## Checks (23 Dec 2026)

- **Final:** `out/S3E09.mp4`, 1080x1920, h264 30 fps (2,656 frames) + AAC, **88.5 s**; poster `out/S3E09_poster.jpg`
  = just after "data" in the stale beat (red BEHIND replicas, OLD DATA, the ghost comment shown, "Inconsistent
  data"); reads on its own. `out/sheet.png` from the mp4.
- **Voice:** one round (`_tools/voice_and_check.py`: the kit's `--check`, then an unprompted Whisper read-back per
  line, under one heavy lock; log in `_tools/voice_log.txt`). Prompted: every line as written. Unprompted: every
  line as written apart from homophones ("rights" for writes, "Reed's"/"reeds" for reads) and "My SQL". 234
  caption words, about 2.9 spoken words a second.
- **Unprompted Whisper on the final mp4** (faster-whisper small, no hint; `_tools/after.py`, log in
  `_tools/after_log.txt`): the whole script word for word, apart from "reach" for "reached" and punctuation.
- **Loudness:** integrated -15.0 LUFS, LRA 2.2 LU.
- **Frozen picture:** ffmpeg freezedetect (noise 0.0005, 1.5 s) on the mp4: none.
- **Stills:** about 45 stills over four rounds before the video (`_tools/sheetA-E.png`). Fixed before rendering:
  nodes inside wrapper divs weren't absolutely positioned (the interview's and your-turn's App nodes stacked on
  the bubble; the stale panel's text and the backup card fell into the caption band; the DELETED pill sat on the
  teammate's name); the OLD DATA / FRESH pill sat on the write path (moved beside App servers); the chart's
  PREDICTED label crossed the marker and the curve (now short, along the dashed line); the curve now stays red
  before the "+ more replicas" marker and turns green only after it; the cost card sat alone at the top with the
  lower half empty for ~7 s (now centred, rising when the backup card arrives).
- **After the first render** (mp4 sheet): fixed and re-rendered to the same file: the stat card was empty for
  ~1.2 s before "clusters" (cylinders now grow as the card arrives); the cost card's still stretch got pulsing
  stranded writes and a flickering ≠; the West Coast box was labelled "Replica" (now "West Coast · THE OTHER
  COPY": in the incident the West Coast had been promoted, S5E01). Final sheet: every tile a different picture,
  nothing outside the 70 px margins or the y 230-1410 band, captions never covered, footer two lines.
- Counters: no number counts up; 5 TB appears on "five", "dozens" on "dozens", 954 on "954", "4 hours" with
  "backup"/"every". No rolling sums.

## Unsure / for a person

- 88.5 s: inside 60-90 s but near the top (S5E01 was 88.7 s); 234 caption words, a little over the kit's 220 guide.
- "like your ghost comment" ties the hook to GitHub's incident as a comparison only; the hook itself is the
  draft's hypothetical (§1), never claimed to have happened at GitHub.
- "In one 2018 incident" follows the anchor post (the October 21 post-incident analysis, dated 30 Oct 2018); the
  lag figures are "after the primaries were restored" (shown in the panel's kicker).
- The voice's "most reads to a subset of replicas" paraphrases "in the vast majority of cases"; the quote is on
  screen verbatim.
- "Up to nearly 5 TB" keeps both of the draft's hedges ("up to", "nearly"). The 24 replica icons and five
  cylinders are labelled DRAWN, NOT COUNTED / SIZES DRAWN, NOT TO SCALE.
- The lag chart is our schematic (tagged); the post's "power decay" and "slower than predicted" are qualitative.
- The closing question (writes as the bottleneck) is ours; its answer (sharding) is S4E01's topic and is never
  given. "Functional sharding" (§6) was left out so the answer isn't on screen.
- The draft is v0: its checklist (re-trace every claim to the post) is not ticked.

## Kit ideas (not applied: kit/ is shared)

- `at()` in reel.js can't take a numeric word index (`["hook2", 8]` resolves to `R.t("hook2", 8)` and breaks);
  `R.w(id, n)` handles it, so `at()` could pass numbers through to `R.w`.
- `R.w(id, "word")` always finds the first match; a line that repeats a word ("refresh ... Refresh") needs the
  numeric index. A `R.w(id, "word", 2)` for the second occurrence would read better.
- A shared rule making `.nx`-style nodes absolutely positioned wherever they sit would have avoided this reel's
  first layout fault (nodes inside wrapper divs falling into normal flow).
