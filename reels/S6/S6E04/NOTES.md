# S6E04 reel: "Why writes can be fast" (LSM trees and compaction, from Facebook's RocksDB)

Draft: `plan_in_depth/Episodes/S6E04_Facebook_RocksDB_LSM_Trees_DRAFT.md` (draft v0, 2026-12-17).
Source (draft §10): Dhruba Borthakur, "Under the Hood: Building and open-sourcing RocksDB", Engineering at Meta,
21 Nov 2013. As of: 21 Nov 2013 (the footer says so).
Voice: Kokoro `af_heart`, speed 1.05. 18 lines, 237 caption words, voice 89.81 s.
Callback: Bloom filters were S4E08 (one voiced sentence plus a "bloom filters · see S4E08" tag, no re-telling).
Next card: S6E07 "Consistent across the planet" (S6E05 and S6E06 are backlog; title from the S6E07 draft).

## The script as voiced

hook: Every like, view and message is a tiny write. Billions of them. · ask: The interviewer asks: how do you store
them fast? · you: You say: a sorted tree on disk. Update each key in place. · stat: Sounds right. But Facebook had 1.2
billion people and hundreds of petabytes. · brk: Each tiny update rewrites a whole page, at a scattered spot, every time. ·
brk2: That's write amplification. On flash, extra writes also wear the device out. · name: This is called a
log-structured merge tree. Write now, tidy up later. · how1: A write lands in a memory table, kept sorted, plus a log
on disk. · how2: When memory fills, it's flushed to disk: a sorted file that never changes. · how3: In the
background, compaction merges files: newest values stay, deleted keys go. · read: Reads check memory, then the files.
Bloom filters skip files that can't hold the key. · fb1: Facebook built RocksDB this way, on Google's LevelDB. · fb2:
Next to updating in place, that can mean less write amplification, so flash lasts longer. · fb3: LevelDB compacted
on one thread, and Facebook saw write stalls. RocksDB compacts on many threads. · fb4: In Facebook's tests, random writes ran
ten times faster. · cost: The catch: compaction never stops, and if it falls behind, reads slow down. · intv: In your
interview: write-heavy? Prefer an LSM store, and name compaction's cost. Read-heavy range queries? Maybe a B-tree. ·
turn: Your turn: you delete a key, but an older file still holds it. When is it really gone? Tell me in the comments.

`say` respellings: "one point two billion"; "Rocks D B", "Level D B"; "L S M"; "B tree". Captions keep the text.

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook | EVERY TAP · A WRITE. Tiles Like (heart), View (eye), Message (chat) pop on their words; a stream of dots runs from each down to a Database node (ON DISK). On "tiny" the tag EACH ONE = A TINY WRITE; on "Billions" the dots turn into a dense rain, the node turns amber (WRITE AFTER WRITE) and shakes, big "Billions" / OF TINY WRITES. |
| ask | Amber mood. INTERVIEWER bubble types "How do you store them fast?" |
| you | YOU bubble types "A sorted tree on disk. Update each key in place."; a dashed DISK · A SORTED TREE frame with a ROOT, two PAGEs and four LEAFs pops on "sorted"; from "update" an "update key" chip walks root → page → leaf every second, the leaf lights cyan and one key cell flashes; FIND ITS PAGE → REWRITE IT IN PLACE. |
| stat | "Sounds right": ✓ SOUNDS RIGHT. From "But": FACEBOOK · 2013, AS OF THE POST. Card PEOPLE USING FACEBOOK, "1.2 billion" pops on "1.2" (hidden before), a wave of person dots lights; card DATA STORED AND ACCESSED, "Hundreds of petabytes" pops on "hundreds", a grid of blocks fills. |
| brk | Red mood. WHERE IT BREAKS + OUR EXPLANATION. Card PAGES ON DISK: twelve pages; an amber seek dot jumps to a scattered page every 0.8 s, leaving dashed seek lines; each target page turns red and a red sweep rewrites the whole page while one key cell lights cyan. Tags 1 KEY CHANGED → WHOLE PAGE REWRITTEN (on "whole") and SEEK · A SCATTERED SPOT EVERY TIME (on "scattered"). |
| brk2 | Card Write amplification · BYTES WRITTEN PER BYTE CHANGED: CHANGED (a tiny cyan bar) vs WRITTEN (a red bar filling on "amplification"). On "flash" a Flash row with a WEAR meter that fills with every page rewrite; EXTRA WRITES WEAR THE DEVICE OUT on "wear". |
| name | Green mood. THIS IS CALLED, "LSM tree", LOG-STRUCTURED MERGE TREE. Card OUR ANALOGY: Notebook · WRITE IT DOWN NOW (milk 2, bread 1, tea 1, eggs 6, jam 3 jotted in arrival order; "tea 1" crossed out on "now") → Ledger · TIDY UP LATER (bread 1, eggs 6, jam 3, milk 2 slide in sorted on "tidy"; tea dropped); footers = MEMORY + A LOG / = SORTED FILES ON DISK. |
| how1 | HOW AN LSM TREE WORKS + OUR DIAGRAM; step chips 1 WRITE · 2 FLUSH · 3 COMPACT · 4 READ (the current one green). App node (WRITES) sends chips E=9, B=2, F=7, A=4 into the MEMTABLE · SORTED (four slots, kept in key order, fill bar); each also sends a violet copy down to the LOG · APPEND-ONLY strip on disk (FOR SAFETY lights on "log"). Rows L0, L1 (B=1 D=1 F=1), L2 (A=1 C=1 E=1 G=1 H=1). |
| how2 | The fourth write lands on "fills": memtable amber, FULL. On "flushed" the sorted contents drop to L0 as an SSTable file (lock icon) and the memtable empties; 🔒 SORTED · NEVER CHANGES on "never". New writes D✕ (a delete, red), B=3, C=5, H=6 fill it again. |
| how3 | Second flush: L0 now holds two files. On "merges" both L0 files and the L1 file slide into L1 and become one strip MERGING… of eleven sorted cells (A=4 B=3 B=2 B=1 C=5 D✕ D=1 E=9 F=7 F=1 H=6); COMPACTION · IN THE BACKGROUND with a spinning gear. On "newest" B=3 and F=7 glow green, the older B=2, B=1, F=1 are struck and float away (NEWEST VALUES STAY); on "deleted" D✕ and D=1 are struck red and float away (DELETED KEYS GO); the six survivors close up into one SSTABLE: A=4 B=3 C=5 E=9 F=7 H=6. Writes G=2, K=4 keep landing in the memtable throughout. **Poster frame** (just after the file closes up). |
| read | App turns READS. "get E": the probe dot visits the memtable (✕ NOT IN MEMORY), then L1, whose filter badge says BLOOM: MAYBE; the file opens green, E=9 lights, GET E → E=9 ✓ FOUND IN L1. On "Bloom" the tag BLOOM FILTERS · SEE S4E08; "get Z": memtable ✕, L1 BLOOM: NO (dims), L2 BLOOM: NO (dims), GET Z → NOT HERE · NO FILE OPENED. |
| fb1 | FACEBOOK · ROCKSDB · 2013 + AS THE POST DESCRIBES. Card RocksDB · EMBEDDABLE KEY-VALUE STORE · C++ · OPEN-SOURCED 2013 pops on "RocksDB"; LSM DESIGN on "way", with the quote card "New writes occur to new places in the storage, and a background compaction process eliminates duplicates and processes delete markers." — THE POST ("new places" lit); LevelDB · GOOGLE slides in underneath on "LevelDB", ▲ BUILT ON ▲. |
| fb2 | Card VS AN UPDATE-IN-PLACE B-TREE + OUR ILLUSTRATION: two FLASH WEAR meters fed by the same writes, Update in place fills in big red steps, RocksDB in small green ones; LESS WRITE AMPLIFICATION on "less", LASTS LONGER on "longer"; quote "with less write-amplification, flash devices will last longer" — THE POST · IT "CAN" GET THIS VS AN UPDATE-IN-PLACE B-TREE on "flash". |
| fb3 | Red mood, WHY NOT JUST LEVELDB? Panel LevelDB · SINGLE-THREADED COMPACTION: writes → an L0 pile that grows → one gear (1 THREAD) → L1; on "stalls" the pile is full and red, incoming writes stop red, stamp WRITE STALL, tag SIGNIFICANT 99TH-PERCENTILE LATENCY. On "RocksDB" (green mood, kicker WHAT ROCKSDB CHANGED) panel RocksDB · MULTI-THREADED COMPACTION: four gears (MANY THREADS), the pile stays low, writes keep flowing. |
| fb4 | Card IN FACEBOOK'S TESTS · VS LEVELDB: "faster random writes" on "random", AND BULK LOADS · AS THE POST REPORTS; "10×" pops on "ten" (hidden before). |
| cost | Amber, THE CATCH. Card Compaction never stops: a big spinning gear, CPU and DISK meters busy, USES CPU AND DISK ALL THE TIME on "never". Card IF IT FALLS BEHIND · L0 · FILES WAITING TO BE MERGED: the pile grows from 2 to 6 SSTables, an amber probe checks file after file, a clock; READS SLOW DOWN on "reads" + "our explanation: more files for each read to check". |
| intv | IN YOUR INTERVIEW, "Logs, metrics, messages, likes:"; rows tick on "Prefer", "name", "Read-heavy", the latest one pulsing: Write-heavy? An LSM store (ROCKSDB, CASSANDRA, SCYLLADB · SEQUENTIAL WRITES) / Name compaction's cost (CPU AND DISK · BLOOM FILTERS FOR READS) / Read-heavy range queries? (A B-TREE STORE MAY SUIT BETTER). |
| turn | Amber, YOUR TURN + PRACTICE QUESTION. Memtable G=2, K=4; on "delete" a red "delete D" chip lands as D✕; on "older" AN OLDER FILE (A=1 D=1 G=1 J=1) appears below the disk line; on "holds" D=1 glows amber, STILL HOLDS D; a bobbing "?" on "When"; "When is it really gone?"; TELL ME IN THE COMMENTS and NEXT EPISODE · S6E07 "Consistent across the planet" on "Tell". |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| Every like, view and message is a tiny write; billions of them | §1 Hook |
| Naive answer: a sorted tree (B-tree) on disk; find a key's page and update it in place | §3 |
| Facebook · 1.2 billion people using Facebook, as of the post (2013) | §2 (and §10 for the date) |
| Hundreds of petabytes of data stored and accessed | §2 |
| Each small update rewrites a whole page, at a scattered spot each time (seeks) | §4 **[ours]**; tagged OUR EXPLANATION |
| Write amplification = bytes written per byte changed | §5 amplification triad **[ours]** (same tag) |
| On flash, extra writes wear the device out | §4 **[ours]** |
| "This is called a log-structured merge tree" (LSM tree) | header concept; §5; §6 quote ("log-structured merge tree") |
| "Write it down now, tidy up later"; notebook jotted in order, merged into a sorted ledger, crossed-out entries dropped | §5 title and analogy (**[ours]**, §10); tagged OUR ANALOGY; the item names are ours |
| A write goes to an in-memory sorted table plus a log on disk for safety | §5 step 1 **[ours, summary]**; under OUR DIAGRAM |
| When memory fills it is flushed to disk as an immutable sorted file (SSTable) | §5 step 2 |
| Compaction merges files in the background, keeping the newest value and dropping deleted keys | §5 step 4; §6 quote ("eliminates duplicates and processes delete markers") |
| Reads check memory, then the files; Bloom filters skip files that can't hold the key; see S4E08 | §5 step 3; header note "Bloom filters were S4E08; link back" |
| Levels L0 / L1 / L2 and files merging down into the next level | our diagram (OUR DIAGRAM), after §6's "level style" compaction; no level sizes or counts claimed |
| RocksDB: Facebook's embeddable (persistent) key-value store in C++, open-sourced 2013, built on Google's LevelDB, LSM design | §6 |
| Quote "New writes occur to new places in the storage, and a background compaction process eliminates duplicates and processes delete markers." | §6 (quoted) |
| Compared with an update-in-place B-tree it can get less write amplification; quote "with less write-amplification, flash devices will last longer" | §4 (the post's two points; the "can" hedge kept in the voice and the attribution) |
| Flash-wear meters (fast red vs slow green) | our illustration, tagged OUR ILLUSTRATION; no figures |
| LevelDB's compaction was single-threaded; Facebook saw write stalls (the draft says "Meta saw"; the company was Facebook in 2013); significant 99th-percentile latency | §6 "Why not just LevelDB" |
| RocksDB compactions are multi-threaded ("many threads"; four gears are only a picture) | §6 "Two compaction styles … compactions are multi-threaded" |
| 10× faster random writes (and bulk loads) than LevelDB, in Facebook's tests (the draft's "Meta's tests") | §2 stat row |
| Compaction is ongoing; it uses CPU and disk all the time; if it falls behind, reads get slower | §7 point 1 |
| More files for each read to check | §7 point 2 **[ours]**; labelled "our explanation" |
| Interview: write-heavy (logs, metrics, messages, likes) → prefer an LSM store (RocksDB, Cassandra, ScyllaDB), sequential writes; mention compaction's cost and Bloom filters for reads; read-heavy range queries → a B-tree store may suit better | §8 points 1–3 and its lead-in |
| Your turn: you delete a key but an older file still holds it; when is it really gone? | **[ours]** practice question built on §5 step 4 and §6's "processes delete markers"; tagged PRACTICE QUESTION; no answer shown |
| Next episode · S6E07 "Consistent across the planet" | S6E07 draft title |

Generic labels that are ours and carry no claim: the key=value pairs (A=4, B=2, D✕ …), page numbers, ROOT / PAGE /
LEAF, "get E" / "get Z", the notebook items, the pile sizes, the gear counts, the CPU/DISK meter wobble.

Left out on purpose: the ~50 µs network hop and "twice as slow", which is why RocksDB is embedded (§2, §4): a second
idea with no room in 90 s; the 30% random-read figure (§2); ~1 million ops/s on striped flash (§6); level vs universal
compaction styles and pluggable parts (§6); "not a distributed database" (§6); tuning and the unfinished areas of 2013
(§7); the S4E07 Discord callback (§7).

## Checks (23 Dec 2026)

- **Voice** (`_tools/voice_and_check.py`, log `_tools/voice_log.txt`): first voicing 97.0 s (252 words), too long, so
  the script was cut to 235 words with shorter pauses: 89.1 s. Prompted check clean. The unprompted per-line pass heard
  "lands an assorted table" for "lands in a sorted table", so how1 was reworded ("lands in a memory table, kept
  sorted"); third voicing **89.25 s**, no words sharing one timestamp, none under 50 ms. What the unprompted pass still
  gets wrong is homophones only: "right" for "write" (hook, name, how1, fb3), "reeds" for "reads", "bee tree", "level DB".
- **Stills before video** (`_tools/look.py beats`, two per line, then 13 chosen moments): fixed "Hundreds of
  petabytes" wrapping onto the block grid; the log's APPEND-ONLY label covered by the first log cell; the memtable
  showing FULL a line early (batch 1 now spreads across how1, so the fourth write lands on "fills"); the "get E" result
  showing for only 0.35 s (probe 2 now starts on "Bloom" and both results stay); the fb1 frame sitting empty for 2 s
  (the quote now comes in on "way"); the WRITE STALL stamp covering the pile; the "delete D" chip starting over the
  PRACTICE QUESTION tag. RocksDB's panel props were visible before the panel (now tied to its reveal).
- **Final:** `out/S6E04.mp4`: 1080x1920, 30 fps, h264 + aac, **89.81 s** (2,694 frames), no page errors in the render
  log (`_tools/render_log.txt`). Poster `out/S6E04_poster.jpg` = the end of how3 (the compacted L1 file A=4 B=3 C=5
  E=9 F=7 H=6 with B=3 and F=7 still green, step 3 COMPACT lit, COMPACTION · IN THE BACKGROUND, NEWEST VALUES STAY /
  DELETED KEYS GO). Sheet `out/sheet.png`.
- **mp4 sheet** (every 2.5 s): a different picture in every tile; nothing past the 70 px margins or out of the
  y 230–1410 band; captions never covered; "1.2 billion" and "10×" appear only on their words (hidden, not zero, before).
  The longest stretch with nothing moving is about 1.1 s at the start of fb1 (RocksDB card in, quote not yet in).
  Something moves throughout: write dots, typing, the walking "update key" chip, person dots and blocks, the seek dot
  and page sweeps, wear meters, jotted notes, write chips and log dots, flushes, the merge, probes, flash-wear meters,
  piles and gears, CPU/DISK meters, the read probe, the row pulse, the bobbing "?".
- **Unprompted Whisper on the mp4** (`_tools/voice_and_check.py --mp4`, log `_tools/after_log.txt`): the script word for
  word except homophones and spelling: "right" for "write" (hook, brk2, name's "Write now"), "level DB", "bee tree",
  "Newest value stay", "compactions" without the apostrophe, "10" and "1.2" as digits. The captions show the text; left.
- **Loudness:** ebur128 on the mp4: integrated −15.1 LUFS, LRA 1.6 LU (after the review re-render).

- **Coordinator review (23 Dec):** `brk` said "somewhere new every time", which sounded like the LSM side ("new
  writes occur to new places"); now "at a scattered spot, every time" (draft §4 [ours]: "at a scattered location"),
  and the tag reads SEEK · A SCATTERED SPOT EVERY TIME. `fb3`/`fb4` said "Meta"; in 2013 the company was Facebook, so
  both lines and the 10× card now say Facebook (the footer keeps the blog's name, Engineering at Meta). Pauses trimmed
  by 0.05 s on seven lines. Re-voiced: **89.81 s**, prompted check clean, the three lines heard as written (only
  "right stalls"); stills of brk, fb3 and fb4 re-checked; re-rendered to the same file. The new mp4 sheet is clean, and the unprompted mp4 pass hears "at a scattered spot every
  time", "Facebook saw write stalls", "In Facebook's tests" as written.

## Unsure / for a person

- **"1.2 billion people"** is the post's figure "as of the post" (2013); the voice says "Facebook had", the screen says
  FACEBOOK · 2013 · AS OF THE POST.
- **10×**: the draft's §2 row pairs "10x / 30%" with "random writes and bulk loads / random reads". The reel uses 10× for
  random writes (and bulk loads on screen) and leaves out the 30%.
- **"Next to updating in place, that can mean less write amplification, so flash lasts longer"** joins the post's two
  sentences from §4 (B-tree comparison, flash quote). The flash-wear meters are our illustration, with no figures.
- **"LevelDB compacted on one thread, and Facebook saw write stalls"** puts the two §6 points side by side without
  saying one caused the other; the draft lists both under "Why not just LevelDB".
- **Levels L0/L1/L2**: the draft names "level style" compaction but gives no level layout; the rows are our diagram.
- **The practice question** (a deleted key still in an older file) is ours, built on §5/§6; the draft's own §9
  questions are not used.
- The draft is v0: its checklist (re-trace every claim) is not ticked yet.

## Kit ideas (not applied: kit/ is shared)

- Whisper's write/right confusion is constant across the series; a homophone list in `voice.py --check` would stop
  each agent re-deciding it.
