# S3E02 reel: Where do a billion files live? (Dropbox Magic Pocket: blob / object storage)

Draft: `plan_in_depth/Episodes/S3E02_Dropbox_Magic_Pocket_Blob_Storage_DRAFT.md` (draft v0, 2026-12-17).
Anchor: James Cowling, "Inside the Magic Pocket", Dropbox Tech, 6 May 2016. As of: 6 May 2016 (draft §10).
Footer: "Simplified, based on public sources, as of 6 May 2016. James Cowling, “Inside the Magic Pocket”, Dropbox
Tech, 6 May 2016."
Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 223 caption words, voice.wav 81.8 s.

## Order and how it connects

Hook (a photo dropped in a shared folder is on a friend's phone in seconds; drives fail every day; where does it
live?) -> interview question (the draft's title) -> naive answer (one big file server, nightly backup, §3) ->
where it breaks (OUR EXPLANATION, §4) -> the stat (Magic Pocket, multi-exabyte in about six months) -> the
concept named (object storage: blocks, one index, copies in many places) -> how Magic Pocket does it (4 MB
immutable blocks, SHA-256 names, the Block Index on sharded MySQL, two zones within a second, erasure coding
later) -> the cost (one Master per cell caps a cell at around 100 PB) -> in your interview -> your turn (the
Master is down: can you still open your photo? = §9 question 3, answer not given) -> next: S3E03.
S3E01 (before) ends on cache eviction; this one moves from "where copies live in memory" to "where files live".

## The script as voiced

hook1: You drop a photo into a shared folder. Seconds later, it's on your friend's phone. · hook2: Hard drives
fail every day. So where does that photo actually live? · ask: Your interviewer asks: where do a billion files
live? · you: You say: one big file server. Back it up every night. · break1: Sounds fine. But one server holds
only so many disks. At scale, disks fail constantly. · break2: A nightly backup can lose a day of uploads. And one
building can flood. · stat: Dropbox built Magic Pocket. It grew to multiple exabytes in about six months. · name:
The idea is object storage: blocks, one index, and copies in many places. · blocks: Files are split into blocks
of up to 4 MB. A block never changes. · hash: Each one is named by a hash of its contents, usually SHA-256. ·
index: A Block Index maps each hash to its place: a giant sharded MySQL cluster. · zones: Each block lives in at
least two zones, copied to another zone within one second. · ec: Later, they're erasure coded: pieces plus
parity. Lost pieces can be rebuilt, with less space than whole copies. · cost: The cost? One Master per storage
cell caps each cell at around a hundred petabytes. · tips: In your interview: immutable blobs named by hash, a
database index, copies across zones. · twist: That Master watches the disks. It goes down. Can you still open
your photo? Tell me in the comments.

`say` respellings: "four megabytes", "shah two fifty-six" (heard as "SHA256" unprompted; "S H A two fifty-six"
was heard as "SH256"), "My S Q L".

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook1 | ONE PHOTO, EVERY DEVICE. A photo (our drawing) floats, then drops into a "Shared folder" card on "drop"…"folder" and the folder bumps; three dim devices (Laptop, Phone, Friend's phone) wait below; on "Seconds" dots run folder -> laptop and phone, the photo appears on their screens, tag IN SECONDS; the friend's phone lights green on "friend's"; a sync trickle keeps running. |
| hook2 | A row of ten drives; six turn red with an X one by one from "fail" (tag HARD DRIVES FAIL EVERY DAY); on "where" the folder fades and a big amber "?" pops in its place. |
| ask | THE INTERVIEW (amber). INTERVIEWER bubble types "Where do a billion files live?"; a Users node pops on "billion". |
| you | YOU bubble types "One big file server. / Back it up every night."; File server node (ONE BIG BOX · FOLDERS) pops on "file", upload dots flow Users -> server; Backup node (EVERY NIGHT) + moon on "night", a slow violet dot runs server -> backup. |
| break1 | "Sounds fine" tag; on "But" both YOU lines are struck through in red, the bubble and the server turn red, dots go red (mood red). Then WHERE IT BREAKS + OUR EXPLANATION: a server card "ONE FILE SERVER" with 24 slots that fill with disks up to "disks" (tag ONLY SO MANY DISKS); a NEW UPLOADS card pops with red upload dots piling up (NO ROOM LEFT); from "fail" seven disks turn red and shake (DISKS FAIL CONSTANTLY). |
| break2 | The server fades; NIGHTLY BACKUP card: moon "LAST BACKUP" on the left, a timeline whose "NOW" cursor runs right while upload dots appear along it; on "lose" they turn red and drop away (A DAY OF UPLOADS LOST). A building (lit windows) appears; water rises from "building", windows go dark; tags ONE BUILDING / CAN FLOOD / OR LOSE POWER. |
| stat | DROPBOX · MAGIC POCKET, "AS THE POST DESCRIBES · MAY 2016"; card "Magic Pocket / DROPBOX'S IN-HOUSE STORAGE SYSTEM"; card "PROTOTYPES: DOUBLE-DIGIT PETABYTES" with a 22x6 grid, 2 cells lit, filling to all on "grew"…"exabytes" (tag NOT TO SCALE), "multi-exabyte" pops on "exabytes"; card "about 6 months / the time that growth took" with six month segments filling to "months". |
| name | THE FIX (green). Card THIS IS CALLED / Object storage / also called blob storage pops on "object"; tiles BLOCKS (four squares pulsing), ONE INDEX (ledger rows cycling), COPIES IN MANY PLACES (a block in two boxes, a dot between) enter on their words. Poster frame (end of the line). |
| blocks | MAGIC POCKET · BLOCKS + AS THE POST DESCRIBES. A bar "a file" cracks and splits into four blocks on "split"; "≤ 4 MB" on each on "4"; a close-up card "ONE BLOCK, CLOSE UP": a big block with scrolling hex bytes, "Up to 4 MB / ENCRYPTED CHUNKS OF FILES"; on "A block" it switches to "Never changes / EDITS ARE RECORDED HIGHER UP, IN A SEPARATE SYSTEM (FILEJOURNAL)", locks appear on every block on "never", a pencil darts at the big block and bounces off with a red ✕. |
| hash | MAGIC POCKET · NAMES. A scan passes over each block in turn while its name types under it (seeded hex, e.g. "a01f…8c": illustration); the close-up shows "ITS NAME / SHA-256(block) / = a01f…8c"; FOR MOST USES tag on "usually". |
| index | MAGIC POCKET · THE INDEX. Blocks and names slide up; a "Block Index" card (HASH → CELL · BUCKET · CHECKSUM); each name flies into a row whose three columns fill as grey bars; on "giant" five more rows fill in; on "sharded" the rows split into SHARD 1/2/3; on "MySQL" the header becomes MySQL · SHARDED and the tag A GIANT SHARDED MySQL CLUSTER enters. |
| zones | MAGIC POCKET · ZONES. Three zone cards US WEST / US CENTRAL / US EAST; a block drops into West on "block"; tag AT LEAST TWO ZONES on "two"; on "copied" a dot carries a copy along a dashed arc to East while a stopwatch ring fills, tag WITHIN 1 SECOND on "within"; at the end West turns red (DOWN) and East green (STILL SAFE). |
| ec | LATER · ERASURE CODING + OUR EXPLANATION (amber). The zones shrink to the top; a "BUCKET · 1 GB" card of blocks; on "erasure" it flies apart into four cyan pieces and two violet parity pieces (tag ILLUSTRATION); PIECES / PARITY labels on their words; on "Lost" one piece turns red and drops, leaving a dashed hole; on "rebuilt" green dots run from the other five into the hole and the piece pops back green (LOST PIECES REBUILT); on "less" two bars: FULL COPIES (long) vs ERASURE CODED (shorter), tag LESS SPACE. |
| cost | WHAT IT COST (amber). A dashed "STORAGE CELL" with three racks of storage boxes (OSDs), LEDs blinking; Master (ONE PER CELL) pops on "Master" with dashed lines to the racks; a capacity bar fills to half on "storage cell" ("A cell: around 50 PB raw"); on "caps" a red limit line ("Limit: around 100 PB") and "One Master per cell / caps each cell at around 100 PB"; hatched headroom fills to the line by "hundred", the line pulses; on "petabytes" CELL, CELL, + NEW and "More space? Bring up a new cell". |
| tips | IN YOUR INTERVIEW: three cards tick on "hash", "index", "zones": Immutable blobs, named by hash (CONTENT HASH OR ID · NEVER EDITED IN PLACE) / A database index (HASH → WHERE THE BLOB LIVES) / Copies across zones (REPLICATE NOW · ERASURE CODE LATER); then "+ A CDN in front for reads · S2E08". |
| twist | YOUR TURN (amber). "A storage cell": Master (WATCHES THE DISKS) above five OSDs, amber dots run down dashed lines to them, the OSDs light in turn; a phone "You, opening your photo" below; on "goes down" the Master turns red and shakes (DOWN), the dots stop; on "Can" the phone gives way to "Can you still open your photo?"; COMMENT YOUR ANSWER on "Tell"; NEXT EPISODE · S3E03 "Don't make the customer wait for the kitchen". |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| A photo dropped in a shared folder appears on laptop, phone and a friend's phone in seconds | §1 Hook |
| Hard drives fail every day; where does that photo actually live? | §1 Hook |
| "Where do a billion files live?" (the interviewer's question) | the draft's title |
| One big file server, in folders, backed up every night | §3 Naive approach |
| One server holds only so many disks; disks fail constantly at scale; a nightly backup can lose a day of uploads; one building can flood or lose power | §4, marked [ours] -> OUR EXPLANATION tag |
| "No room left" for new uploads once the server is full | our picture of §4's "only so many disks" ([ours], under the OUR EXPLANATION tag) |
| Magic Pocket, Dropbox, built in-house | §6 (MP), §7 "Building it in-house" |
| Grew from double-digit-petabyte prototypes to multi-exabyte, in about 6 months | §2 stat table; §7 first bullet |
| The lit-cell grid is NOT TO SCALE (illustration of growth, no ratio claimed) | ours, labelled |
| Object storage (also called blob storage): blocks, an index, copies in many places | header "Concept"; §5 heading |
| Files split into blocks of up to 4 MB; a block never changes once written; "encrypted chunks of files" | §2; §6 "Immutable blocks" |
| Edits are recorded higher up, in a separate system (FileJournal) | §6 "Immutable blocks" |
| A block's name is the SHA-256 hash of the block, "for most uses" (voice: "usually") | §6 "Names are hashes" |
| Block Index: hash -> cell, bucket, checksum; "a giant sharded MySQL cluster" | §6 "The index is a database you already know" |
| Shards drawn as three groups; hash strings and row values are illustration | ours (no shard count in the draft) |
| Zones in western, central and eastern US; each block in at least two zones; cross-zone copy within one second | §2; §6 "Zones" |
| One zone DOWN, the other copy STILL SAFE | §1 hook (no single data centre can lose it) + §5 "spread copies across failure zones" |
| Blocks grouped into 1 GB buckets; new uploads replicated; later erasure coded for storage efficiency | §6 "Buckets and volumes" |
| Erasure coding = pieces plus parity, lost pieces rebuilt, less extra space than full copies | §5 pattern, marked [ours] (§10) -> OUR EXPLANATION tag; the 4 + 2 pieces are labelled ILLUSTRATION; the bars carry no numbers |
| One Master per cell; it watches disks (and triggers repairs) | §6 "A master that isn't in the data path" |
| A single Master caps a cell at around 100 PB | §7 second bullet |
| A cell: around 50 PB raw; storage boxes (OSDs); add space by bringing up a new cell | §6 "Cells" |
| Interview checklist: immutable blobs named by content hash or ID; metadata in a database index; replicate now, erasure code later, multiple zones; a CDN in front for reads (S2E08) | §8 items 2, 3, 4 |
| The Master is down: can you still open your photo? | §9 question 3 (answer, "no live traffic flows through it", §6, not said or drawn) |
| Next episode S3E03 "Don't make the customer wait for the kitchen" | `S3E03_Zomato_Kafka_Async_Queues_DRAFT.md` title |

Not used: OSD capacities (>1 PB each, >8 PB per rack), "dumb" boxes, HDD vs SSD, the "tax records from 1997"
quote, "durability is non-negotiable" (no time on screen to read them), router saturation and "simple over
clever" (§7 bullets 1 and 3: the voice has room for one cost). No logos; Dropbox in plain type only; our own
diagrams. Devices, drive counts, slots, upload dots, piece counts and hex names are illustration, not data.

## Checks

- `_tools/voice_and_check.py` (voice.py --check + unprompted line-by-line Whisper), round 1: four lines wrong
  unprompted: `name` "an index" heard "and index" -> "one index"; `hash` "S H A two fifty-six" heard "SH256" ->
  say "shah two fifty-six"; `zones` "copied across" heard "Cop it across" -> "copied to another zone"; `ec`
  "full copies" heard "full coppers" -> "whole copies". Rewordings tried first in isolation
  (`_tools/try_lines.py`, 11 candidates). Round 2: all 16 lines heard as written, prompted and unprompted
  (only "my SQL", "discs", "they are": spelling).
- Stills of every beat (39 frames) looked at once before video. Fixed: break1 left 60% of the band empty for 5 s
  (bigger server with 24 slots + a NEW UPLOADS pile; backup and building take over at break2); blocks / hash left
  the top and bottom thirds empty for 9 s (blocks moved up, a ONE BLOCK, CLOSE UP card added for 4 MB / never
  changes / SHA-256); zones left the lower half empty (zone cards and arc enlarged, shrink to the top for erasure
  coding); the hook's "?" sat on the folder text (folder fades out); the hook's devices now wait dim from the
  start; tips card text wrapped "hash" alone (44 px); twist gained the phone. Bugs found in review: numeric word
  anchors in `from`/`to`/moods (the engine only takes word strings there), the wrong hole element, rebuild lines
  drawn over the pieces, headroom bar anchored at the bottom. Changed beats re-checked in 24 + 4 stills.
- Counters: no rolling numbers anywhere. "multi-exabyte", "about 6 months", "around 50 PB", "around 100 PB" are
  fixed text shown on their words; the grid and bars are illustrations without figures.
