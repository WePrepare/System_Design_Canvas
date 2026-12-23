# S4E08 reel: "Knowing it's not there without touching the disk" (Google Bigtable, Bloom filters)

**Title used:** "Knowing it's not there without touching the disk". The shell's working title "Counting without
touching the disk" is wrong for this topic (it is about *membership*, not counting). The draft's header writing note
recommends this retitle: *"The title says 'counting'; this episode is about membership ('is it there?'), not
counting. Consider retitling to 'Knowing it's not there without touching the disk'."* (draft, note under the header;
also its Checklist item "Decide on the title (membership, not counting)").

Draft: `plan_in_depth/Episodes/S4E08_Google_Bigtable_Bloom_Filters_DRAFT.md` (draft v0, 2026-12-17).
Source line: F. Chang et al., "Bigtable: A Distributed Storage System for Structured Data", OSDI 2006. As of: 2006
(draft §10). Reddit's view counting (only listed in the Sources file) is not used, as the draft says.
Voice: Kokoro `af_heart`, speed 1.05. 15 lines.

## Order

Hook: a library checks every shelf for a book it never had (§1) -> interview + naive answer: check every file that
could hold the row (§3) -> the scale: petabytes, thousands of servers, more than sixty products (§2) -> where it
breaks: a read checks all the files; not in memory, many disk accesses; worst case a row that doesn't exist (§4) ->
the concept named: Bloom filter, a small bit array in memory, "definitely not" or "maybe" (§5, §9 recap) -> how it
works: bits, hash functions, any 0 = definitely not, all 1s = maybe, false positives but no false negatives (§5,
[ours], tagged OUR EXAMPLE) -> how Bigtable did it: SSTables, filters per SSTable in memory, clients opt in, only the
"maybe" files are opened, most lookups for missing rows don't touch disk (§2, §6) -> the cost: memory on every server,
a wrong maybe still costs a read, opt-in (§7) -> in your interview (§8) -> your turn: the crawler (§9 Q3) -> next
episode S4E09 "Design the data first" (the S4E09 draft's title).

## The script as voiced

hook: You ask a library for a book it never had. The librarian checks every shelf. Not here. · ask: Your interviewer
asks: a row might be in any of several files on disk. How do you find it? · you: You say: check every file that could
hold it. · stat: Google built Bigtable for petabytes, on thousands of servers. More than sixty Google products used it.
· brk1: The paper says a read must check all those files. Not in memory? That may mean many disk accesses. · brk2:
Worst case: a row that doesn't exist. Every file opened, nothing found. · name: The fix: a Bloom filter. A small bit
array in memory that says definitely not, or maybe. · how1: Start with bits, all zero. To add a key, a few hash
functions each set one bit. · how2: To check a key, look at its bits. Any zero? Definitely not. All ones? Maybe. Go
and look. · fp: A maybe can be wrong. A no never is. · bt1: In Bigtable, the files are called SSTables. Clients can
ask for a Bloom filter on each, held in memory. · bt2: A lookup opens only files that say maybe. The paper says most
lookups for missing rows don't need to touch disk. · cost: The cost: memory on every server. And a wrong maybe still
costs a disk read. · tips: In your interview: put the filter before the expensive check. Say what a wrong maybe costs,
and how you rebuild it. · twist: Your turn: a web crawler must skip URLs it already visited. Where would a Bloom filter
help? Tell me in the comments.

`say` respellings (bt1 only): "Big Table" (unprompted Whisper heard "Bigtable's" as "Victables" and "In Bigtable" as
"In Bictable"), "S S tables". Captions keep "Bigtable" and "SSTables".

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | A HUGE LIBRARY. Card YOU ASK FOR types "A book it never had". Card THE SHELVES: four shelves of our drawn book spines; an amber librarian dot with a trail walks every aisle (serpentine), the shelf being searched lights cyan, searched shelves dim; a clock's hand sweeps fast. On "Not" a red stamp NOT HERE; AN HOUR LATER (amber) by the clock. |
| ask | Amber mood, THE INTERVIEW. INTERVIEWER bubble types "A row might be in any of several files on disk. How do you find it?"; an App node pops on "row", a card DATABASE · FILES ON DISK on "several", FILE 1–5 on "files", links on "disk". |
| you | YOU bubble types "Check every file that could hold it."; from "check" a cyan dot runs App → FILE 1, 2, 3… in turn (each lights as visited), FILE 4 turns green with ✓ FOUND, repeats; CHECKS EACH FILE IN TURN; LOOKS FINE at the end. |
| stat | GOOGLE · BIGTABLE PAPER · 2006. Card BUILT FOR **Petabytes** (on "petabytes") OF DATA · THE DESIGN TARGET, a grid of data blocks filling; card ACROSS **Thousands** (on "thousands") OF COMMODITY SERVERS, a wave of server tiles; card USED BY MORE THAN **60** (on "sixty", nothing shown before) GOOGLE PRODUCTS AND PROJECTS, a ring of dots; AS OF THE PAPER. |
| brk1 | Red mood, WHERE IT BREAKS. Small YOU bubble "Check every file that could hold it." Server (memory) above a dashed MEMORY ▲ / DISK ▼ line, GET ROW, a red-handed clock; FILE 1–5 on disk. From "read" a dot visits file after file (each lights), red tally strokes pile up under DISK ACCESSES. Quote “…has to read from all SSTables that make up the state of a tablet.” THE PAPER · ON EVERY READ; on "many" it swaps to “…we may end up doing many disk accesses.” THE PAPER · IF THEY'RE NOT IN MEMORY, and the YOU line is struck through in red. On "Not" card OUR EXPLANATION "Disk seeks are slow next to memory". |
| brk2 | GET ROW: BOB (red) + NOT IN ANY FILE on "exist"; the note becomes "Worst case: every file read, nothing found"; on "Every" a red dot opens each file in turn, each turns red with ✕ EMPTY, tallies keep adding; on "nothing" a red stamp NOTHING FOUND. |
| name | Green mood, THE CONCEPT. THIS IS CALLED **Bloom filter** on "Bloom". Card IN MEMORY with 16 bits (a scan light runs along them), A SMALL BIT ARRAY on "bit", BITS, NOT THE KEYS · STAYS SMALL. On "definitely" a green box Definitely not · SKIP THE DISK; on "maybe" an amber box Maybe · GO AND LOOK and a Disk node below it; dots drop out of the filter: green ones stop at "Definitely not", amber ones go on to Disk. **Poster frame** (end of this line). |
| how1 | HOW IT WORKS + OUR EXAMPLE. 20 bits pop in, all 0, numbered 0–19. On "add" a chip ADD alice; on "hash" boxes h1 h2 h3 pop, violet lines key → hashes, green lines hashes → bits 3, 9, 14, which flip to 1 on "set". Right after, ADD carol (+ ONE MORE KEY) sets 1, 9, 17. Card ADDED SO FAR · THE FILTER KEEPS ONLY THE BITS: alice, carol. |
| how2 | CHECK bob → bits 6, 9, 14 ringed; on "Any" bit 6 (a 0) rings red and pulses; on "Definitely" card Definitely not · BIT 6 IS 0 · NO DISK TOUCHED. On "All" CHECK alice → 3, 9, 14 ringed green; on "Maybe" card Maybe · ALL ITS BITS ARE 1 · GO AND LOOK; on "Go" an amber dot runs to Disk, which turns green, ✓ FOUND. |
| fp | CHECK erin (NEVER ADDED) → 3, 14, 17 ringed amber; card Maybe · ITS BITS WERE SET BY ALICE AND CAROL; the dot goes to Disk, Disk turns red, ✕ NOT THERE; FALSE POSITIVE: A WRONG MAYBE on "wrong"; NO FALSE NEGATIVES: A NO IS NEVER WRONG on "no". |
| bt1 | HOW BIGTABLE DID IT + AS THE PAPER DESCRIBES. Card SERVER MEMORY; dashed DISK ▼ line; five files labelled SSTABLE pop on "files"; ORDERED, IMMUTABLE FILES · BLOCKS TYPICALLY 64 KB on "SSTables"; on "Clients" CLIENTS OPT IN · PER LOCALITY GROUP and the quote “A Bloom filter allows us to ask whether an SSTable might contain any data for a specified row/column pair.” THE PAPER; on "Bloom" a BLOOM badge (8 mini bits) pops above each SSTable with a dashed link down to it; the memory card glows on "held". |
| bt2 | GET ROW: ALICE. A dot checks the badges left to right: NO, NO, MAYBE (amber), NO, NO; on "maybe" it goes down only into SSTable 3, which opens green; the other four dim. On "most" GET ROW: BOB (red): every badge says NO; on "touch" a green stamp NO DISK TOUCHED over the files. Card LOOKUPS FOR ROWS THAT DON'T EXIST: "Many disk accesses" struck through on "missing", → "most don't need to touch disk" on "need", THE PAPER. |
| cost | Amber, WHAT IT COST THEM. Card Memory on every server · THE PAPER: “A SMALL AMOUNT OF TABLET SERVER MEMORY”, seven server tiles pop on "memory", an amber memory bar fills in each on "every server". Card A wrong maybe still costs a disk read + OUR EXPLANATION: a MAYBE tag sends an amber dot to Disk, ✕ EMPTY, repeating. Card Opt-in, for certain applications · CLIENTS TURN IT ON PER LOCALITY GROUP · THE PAPER. |
| tips | IN YOUR INTERVIEW: three cards tick on "put", "Say", "rebuild": A Bloom filter before the expensive check (USERNAMES TAKEN · URLS CRAWLED · ROWS ON DISK) / Say what a wrong maybe costs (FALSE POSITIVES, YES · FALSE NEGATIVES, NEVER) / Its size, and how you rebuild it (MORE BITS PER KEY, FEWER WRONG MAYBES · NO DELETES WITHOUT EXTRA TRICKS). RECAP · A SMALL BIT ARRAY: 12 bits with a scan light, "Definitely not, / or maybe". |
| twist | Amber, YOUR TURN + PRACTICE QUESTION. Card A WEB CRAWLER · SKIP URLS ALREADY VISITED: url chips stream over Crawler → Visited, SEEN IT?; two dashed slots, one before the Crawler and one between Crawler and Visited, an amber "Bloom filter?" hops between them (no answer chosen). "Where would a Bloom filter help?" on "Where"; TELL ME IN THE COMMENTS on "Tell"; NEXT EPISODE · S4E09 "Design the data first" on "comments". |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| a (huge) library asked for a book it never had; the librarian checks every shelf; "not here"; an hour later | §1 Hook |
| naive answer: check every file that could hold the row; files on disk; the lookup visits each file in turn | §3 (and its diagram note) |
| Google · Bigtable paper · 2006; the source line | §10 |
| built for petabytes of data, across thousands of (commodity) servers; "the design target" | §2 ("petabytes of data across thousands of commodity servers, Bigtable's design target") |
| more than sixty Google products and projects used it; "as of the paper" | §2 |
| a read must check all the files; quote "…has to read from all SSTables that make up the state of a tablet." | §4 (quoted) |
| not in memory: may mean many disk accesses; quote "…we may end up doing many disk accesses." | §4 (quoted) |
| disk seeks are slow next to memory; OUR EXPLANATION | §4 **[ours]** |
| worst case: a row that doesn't exist; every file read, nothing found | §4 **[ours]** (and its visual note: five files, each empty, a stopwatch) |
| Bloom filter: a small bit array in memory that says definitely not, or maybe | §5 concept line; §9 recap |
| stores bits, not the keys, so it stays small | §5 **[ours]** ("It never stores the keys themselves, so it stays small") |
| start with bits all 0; a few hash functions each set one bit; any 0 → definitely not; all 1s → maybe, go and look | §5 How it works **[ours]**, tagged OUR EXAMPLE |
| 20 bits; alice sets 3, 9, 14; bob hits bit 6 = 0 → definitely not, no disk touched | §5 visual note **[ours]** |
| carol sets 1, 9, 17; erin (never added) hits 3, 14, 17 → a wrong maybe | our illustration of §5's false positive (tagged OUR EXAMPLE); no claim about real data |
| a maybe can be wrong (false positive); a no is never wrong (no false negatives) | §5 ("sometimes says 'maybe' wrongly (a false positive), but never says 'no' to a real guest (no false negatives)") |
| SSTables: ordered, immutable files; blocks typically 64 KB | §2, §6 |
| clients can ask for a Bloom filter on each SSTable; "clients opt in · per locality group"; held in (tablet server) memory | §6 ("Clients can ask for Bloom filters to be created for SSTables in a particular locality group"); §9 recap ("one per SSTable"); §6 quote on tablet server memory |
| quote "A Bloom filter allows us to ask whether an SSTable might contain any data for a specified row/column pair." | §6 (quoted) |
| a lookup opens only the files that say maybe | §6 visual note |
| most lookups for missing rows don't need to touch disk; "many disk accesses" → "most don't need to touch disk" | §6 (quoted: "most lookups for non-existent rows or columns do not need to touch disk"); §2; §4 for "many disk accesses" |
| the cost: memory on every server; "a small amount of tablet server memory" | §7 first bullet (and the §6 quote) |
| a wrong maybe still costs a disk read; OUR EXPLANATION | §7 second bullet **[ours]** |
| opt-in, for certain applications; clients turn it on per locality group | §7 third bullet; §6 |
| in your interview: a Bloom filter before the expensive check (usernames taken, URLs crawled, rows on disk) | §8 point 1 and its lead-in |
| say what a wrong maybe costs; false positives yes, false negatives never | §8 point 2 |
| its size, and how you rebuild it; no deletes without extra tricks | §8 point 3 |
| more bits per key, fewer wrong maybes | §5 **[ours]** |
| your turn: a web crawler must skip URLs it already visited; where would a Bloom filter help? PRACTICE QUESTION | §9 Q3 (a practice question, **[ours]**); answer not given (the "Bloom filter?" tag alternates between two slots) |
| Next episode · S4E09 "Design the data first" | S4E09 draft title |

Left out on purpose: the bouncer analogy (§5) to keep one analogy (the library, §1); the "drastically reduces the
number of disk seeks" quote (§6) is not voiced, only the "small amount of tablet server memory" part of it is used in
the cost beat; Reddit (not used by the draft).

## Checks

- **Final:** `out/S4E08.mp4`, 1080x1920, 30 fps, h264 + aac, **83.7 s** (2512 frames). Poster `out/S4E08_poster.jpg`
  (end of "name": Bloom filter card, the bit array, Definitely not / Maybe, Disk), sheet `out/sheet.png`.
- **Voice** (`_tools/voice_and_check.py`, log `_tools/voice_log.txt`): 15 lines, 251 caption words, 83.75 s. Prompted
  and unprompted per-line Whisper both clean after two fixes to bt1: "Bigtable's files" was heard "Victables files"
  (reworded to "In Bigtable, the files…"), then "In Bictable" (voice reads "Big Table"; captions unchanged).
  Remaining differences are spelling only ("disc", "may be" for "maybe", "60").
- **Stills** (`_tools/look.py beats`, two per line) before any video: fixed the YOU answer wrapping "it" alone, big
  stat words touching their grids, a garbled tally (now plain groups of five), the NOT IN ANY FILE tag touching the
  bubble, flow dots crossing the "stores bits" tag and SKIP DISK colliding with "Definitely", the key notes sitting on
  the hash lines, the recap tag running past the right margin, and URL chips over the twist's slots. Changed beats
  re-checked in stills.
- **Sheet of the first mp4:** every beat reads; one fault: the "name" beat's dots landed on the "Definitely not" text.
  Fixed (dots stop at each box's top edge, the amber ones reappear under Maybe and go on to Disk), re-checked in
  stills, re-rendered to the same file.
- **Unprompted Whisper on the mp4** (`_tools/voice_and_check.py --mp4`, log `_tools/after_log.txt`): matches the
  script word for word (punctuation, "60" and "bloom" lower-case aside). The re-render uses the same voice.wav, so the
  audio is unchanged.
- **Loudness:** -15.0 LUFS integrated, LRA 2.2 LU.
- No counter shows before its word: "60" pops on "sixty"; Petabytes / Thousands pop on their words; the tally has no
  digits and starts empty. Bit values (0/1) and bit numbers 0–19 are the draft's §5 example; carol and erin's
  positions are ours, under OUR EXAMPLE.

## Unsure

- **Second example key.** The draft's example has one key (alice: 3, 9, 14) and one lookup (bob: bit 6 is 0). To show
  a false positive honestly I added carol (1, 9, 17) and erin (never added, 3, 14, 17). They're illustration under the
  OUR EXAMPLE tag, but they go beyond the draft's diagram note.
- **"Many disk accesses" → "most don't need to touch disk"** puts two paper quotes side by side under LOOKUPS FOR ROWS
  THAT DON'T EXIST. The first quote is about reads in general when the SSTables aren't in memory; the draft's §9 Q2
  answer ties them together ("especially for rows that don't exist"), but the paper doesn't put it as a before/after.
- **Twist slots.** The "Bloom filter?" tag alternates between "before the crawler" and "between the crawler and the
  visited store". The second is the draft's answer; the alternation doesn't choose one, but a viewer may read it as a
  hint.
- The paper's term "tablet" stays in one quote card ("…all SSTables that make up the state of a tablet") and the
  "tablet server memory" quote; the voice never says it.
