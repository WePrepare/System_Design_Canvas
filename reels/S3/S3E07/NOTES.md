**BACKLOG EPISODE: its source still needs a person's read.** The Earlybird paper was opened by an automated fetch (from a copy, not the official proceedings) and not yet read by a person. Make the reel now; publish it only after a person reads the paper and ticks the draft's checklist.

# S3E07 reel: "Find any tweet from ten seconds ago" (Twitter Earlybird: search and inverted indexes)

Draft: `plan_in_depth/Episodes/S3E07_Twitter_Earlybird_Search_Index_DRAFT.md` (draft v0, 2026-12-17, Backlog -> proposed).
Source line: Busch et al. (Twitter), "Earlybird: Real-Time Search at Twitter", ICDE 2012. As of: fall 2011 (draft §10:
"Fall 2011 figures, ICDE 2012"). The Twitter blog post returned 403 and is not used or cited.
Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 241 caption words.

## Order

Hook: a story breaks, everyone searches (§1) -> interview + naive answer: tweets in a database, scan for the word (§3) ->
the scale: 250M+ tweets and 2B+ searches a day, fall 2011 (§2) -> where it breaks: scan every row for every search; a
normal index can't find a word inside text (§4 [ours]) -> the concept named: inverted index, the book index (§5) -> how
Twitter did it: Earlybird on Lucene, hash partitioning, index on arrival, the Blender (§6) -> inside one Earlybird:
segments, one writer / many readers, newest first; 50 ms and within 10 s (§6, §2, §4) -> the cost: tweets only; every
search fans out (§7) -> in your interview (§8) -> your turn (ours) -> next episode S3E08.

## The script as voiced

hook1: A big story breaks. Within seconds, people search for it. · hook2: They want posts from a moment ago, not an hour
ago. · ask: Your interviewer asks: design search for a site like Twitter. · you: You say: put tweets in a database, and
scan for the word. · stat: Twitter, fall 2011: over 250 million tweets a day. Over 2 billion searches a day. · brk: Scan
every row, for every search? Hopeless. And a normal database index can't find a word inside the text. · name: You need
an inverted index, like the index at the back of a book. · inv: Each word points to the tweets that contain it. A search
looks up each word's list, and combines them. · early: Twitter's Earlybird is built on Lucene. New tweets are split
across servers by a hash, and indexed as they arrive. · blend: A front end, the Blender, sends each query to multiple
servers, then merges and re-ranks the results. · seg: Each server fills one small segment at a time, about 8.4 million
tweets, while searches keep reading. · new: Each word's list is read newest first. An average query takes 50
milliseconds. · fresh: And a new tweet is usually searchable within 10 seconds. · cost: The cost? An engine built only
for tweets. And every search hits every partition, then waits to merge. · tips: In your interview: use an inverted index.
Say how fast posts reach it, and how each search fans out. · turn: Your turn: what if you split tweets by time, not by
hash? Tell me in the comments.

`say` respellings: "twenty eleven", "two hundred and fifty million", "two billion" (stat); "eight point four million"
(seg); "fifty milliseconds" (new); "ten seconds" (fresh). No respelling for Earlybird or Lucene.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook1 | Kicker A BIG STORY BREAKS; a red ● BREAKING pill pops on "breaks" and pulses. LATEST POSTS: our drawn feed cards ("what a final!", "cricket final, last over"…, coloured dots for avatars, ages "now / 1s / 2s") arrive slowly, then flood in after "breaks". POSTS ABOUT IT: a red line runs flat, then spikes on "breaks"; FLASH CROWD pill. A search box (placeholder "Search", blinking caret) types "cricket final" on "search" |
| hook2 | Two cards: THEY WANT "A moment ago" ✓ JUST POSTED (on "moment"); NOT "An hour ago" ✗ OLD NEWS, struck through (on "hour") |
| ask | Amber mood. INTERVIEWER bubble types "Design search for a site like Twitter."; Client → App → Database (RELATIONAL) with dots on the links; a "tweets · text" table fills row by row |
| you | YOU bubble types "Put tweets in a database. Scan for the word."; the Database node lights; code `SELECT * FROM tweets WHERE text LIKE '%final%'`; a cyan scan line sweeps the table, two rows light MATCH; LOOKS FINE |
| stat | TWITTER · FALL 2011 + FROM THE PAPER · ICDE 2012. Card TWEETS A DAY: dots stream into a database cylinder whose rows pile up (NEW ROWS, ALL DAY); **250M+** appears on "250". Card SEARCHES A DAY waits dim, brightens on the second "Over": amber search dots rain onto the cylinder (SEARCHES, ALL DAY); **2B+** appears on "2" |
| brk | Problem mood. WHERE IT BREAKS + OUR EXPLANATION. Small YOU bubble "Scan for the word." The tweets table races past faster and faster under a red scan line; SEARCHES WAITING piles up amber chips; EVERY ROW · EVERY SEARCH (on "every"); HOPELESS stamp and the YOU line struck through on "Hopeless" (chips turn red). Below, waiting dim, then lit on "normal": A NORMAL DATABASE INDEX ON TEXT · SORTED BY HOW EACH TWEET STARTS, five sorted rows (A, C, N, R, W); on "inside" the word "final" glows red in three scattered rows; "“final” is scattered. The index can't jump to it."; → SCAN EVERY ROW AGAIN |
| name | Fix mood. THIS IS CALLED **Inverted index**. Card THE INDEX AT THE BACK OF A BOOK: seven page thumbnails, an index list (osmosis / photosynthesis / pollination with page marks); on "book" "photosynthesis" lights and dashed arrows jump to two pages, which light. "Look it up. Jump to the pages." DON'T READ THE WHOLE BOOK · OUR ANALOGY. THE PAPER'S DEFINITION: “a mapping from vocabulary terms to postings lists” |
| inv | TWEETS T1–T5 (ours: "what a match!", "cricket tonight?", "cricket final: last over", "rain at the final", "cricket final, live") and WORD → ITS LIST OF TWEETS: cricket / final / rain / live. From "points" each word draws coloured links back to the tweets that contain it; each link adds a tweet chip to the word's list (cricket T2 T3 T5, final T3 T4 T5, rain T4, live T5); dots run along the links. On "looks" a search box types "cricket final", the cricket list lights, then the final list on "list"; rain/live dim. On "combines" T3 and T5 turn green in both lists and in the tweet column; IN BOTH: T3 T5; "Look up each word's list · keep the tweets in both · no scan of every tweet". **Poster frame** (on "combines" + 0.8 s) |
| early | TWITTER · EARLYBIRD + AS THE PAPER DESCRIBES. New tweets → Tokenise (+ ANNOTATE) → Hash (PARTITION), dots on the links; three Earlybird boxes (SERVER 1–3), each with a strip of postings bars that keeps growing; BUILT ON LUCENE · FOR TWEETS (on "Lucene"). Panel ONE TWEET, ON ARRIVAL · OUR EXAMPLE: T5 "cricket final, live" → tokens cricket / final / live, + ANNOTATED, E.G. LANGUAGE; on "hash" `hash(T5) → Earlybird, server 2` (server 2 lights); on "indexed" INDEXED AS THEY ARRIVE + "Indexed now: its words join their lists" |
| blend | Blender (FANS OUT · MERGES) and Your search below; RESULTS panel with dashed empty rows. A query dot rises to the Blender, fans out to all three Earlybirds, which turn amber, SCORING TWEETS; green answers return; repeats every 2.2 s. + THE USER'S LOCAL SOCIAL GRAPH. On "merges" result rows (tagged E1/E2/E3) slide in; on "re-ranks" they swap order; MERGED · RE-RANKED |
| seg | INSIDE ONE EARLYBIRD + 12 SEGMENTS · AT THE TIME. Indexer (ONE WRITER) feeds green dots into the current segment; S1–S8 full, S9 fills and on "time" is full, S10 starts ("Fills one segment, then the next"); S11–S12 dashed. On "while" Searches (MANY READERS) appear, cyan dots read from filled segments while the writer keeps writing. EACH SEGMENT HOLDS ABOUT **8.4M** tweets ≈ 2²³ (on "8.4"). THE PAPER: “a single-writer, multiple-reader lock-free algorithm”; INDEXING CONTINUES WHILE QUERIES RUN |
| new | ONE WORD'S LIST: final → T2 T3 T5 T6 T8 T9 along ← OLDER … NEWER · START HERE; a green marker starts at the newest end and walks left, lighting each chip; **Newest first**; “an access pattern that is foreign to standard web search engines”. Tile AVERAGE QUERY **50 ms** (on "50") |
| fresh | A NEW TWEET'S TRIP: Posted → (INDEXED ON ARRIVAL) → Found, a tweet chip travelling and turning green; "Usually searchable within seconds". Tile USUALLY SEARCHABLE WITHIN **10 s** (on "10") |
| cost | Amber, THE COST. Card "Built only for tweets"; THE PAPER, ON ITS OPTIMISATIONS: “may not be applicable in the general case”; BUILT FOR ✓ tweets slides in, THE GENERAL CASE "? may not apply" pulses. Card EVERY SEARCH FANS OUT + OUR EXPLANATION (dim until "every"): Blender fans a query to P1–P6, all light; five answer quickly, P4 stays amber and pulses (WAITING ON P4), then MERGED ✓; repeats; "The merge waits for the slowest partition"; MORE NETWORK, TAIL LATENCY |
| tips | Fix mood. IN YOUR INTERVIEW · WHEN THE DESIGN NEEDS SEARCH: 1 Use an inverted index, not scans (A SEARCH ENGINE OR LUCENE-BASED SERVICE) on "use"; 2 Say how posts reach it, how fast (FROM THE WRITE PATH · SECONDS?) on "Say"; 3 Partition it; fan out, then merge (AND HOW RESULTS ARE ORDERED) on "how each". Recap card; "On the Canvas: a Search Index node, fed by an Event Stream from the write path" |
| turn | Amber, YOUR TURN + PRACTICE QUESTION · OURS. TODAY: SPLIT BY HASH: New tweets → P1–P4 (BY HASH), dots spread at random; on "time" the label becomes WHAT IF: SPLIT BY TIME?, the partitions turn amber (WHICH TIME?), an OLDEST → NEWEST axis appears, the dots dim. "What if you split tweets by time, not by hash?" (amber); TELL ME IN THE COMMENTS; NEXT EPISODE · S3E08 "From refreshing the page to live updates" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| A big story breaks; within seconds people search for it; they want what was posted a moment ago, not an hour ago | §1 Hook |
| FLASH CROWD (posts arrive in a spike) | §4 (the paper: documents arrive in spikes, "flash crowds") |
| "cricket final" as the example query | §5 visual note ("a query 'cricket final' intersects two lists") |
| Interview: design search for a site like Twitter (our framing of the hook's question) | §1, title |
| Naive answer: store tweets in a database, scan for the word; Client → App → Relational DB; `WHERE text LIKE '%word%'` (shown with 'final') | §3 + its diagram note |
| Twitter, fall 2011: over 250 million tweets a day (250M+) | §2 table ("250 million+ tweets per day (Fall 2011)") |
| Over 2 billion searches a day (2B+) | §2 table ("2 billion+ search queries per day") |
| FROM THE PAPER · ICDE 2012 | §2 ("Source: Earlybird paper, ICDE 2012") |
| Scanning every row for every search is hopeless (OUR EXPLANATION) | §4 [ours] |
| A normal database index on the text can't find a word inside the text; "sorted by how each tweet starts", "final" scattered (OUR EXPLANATION) | §4 [ours] ("doesn't help with 'contains this word'"); why = our explanation |
| Inverted index; the index at the back of a book; look it up, jump to the pages, don't read the whole book (OUR ANALOGY) | §5 analogy ([ours] per §10) |
| "a mapping from vocabulary terms to postings lists" | §5 (the paper's words) |
| Each word points to the tweets containing it; a search looks up each word's list and combines them; T3 ∩ T5 | §5 + visual note |
| Earlybird is built on Lucene, adapted for tweets ("Built on Lucene · for tweets") | §6 |
| Tweets are tokenised and annotated (e.g. language), then hash partitioned across Earlybird servers ("split across servers by a hash"), indexed as soon as they arrive | §6 Ingestion |
| `hash(T5) → Earlybird, server 2` (ONE TWEET, ON ARRIVAL · OUR EXAMPLE) | ours, illustrating §6 |
| The Blender parses the query and sends it, with the user's local social graph, to multiple Earlybird servers; each scores tweets; the Blender merges and re-ranks | §6 Querying |
| Each Earlybird has multiple segments, 12 at the time ("12 SEGMENTS · AT THE TIME") | §6 |
| Each segment about 2²³ ≈ 8.4 million tweets ("about 8.4 million") | §6 |
| New tweets fill one segment before moving to the next | §6 |
| "a single-writer, multiple-reader lock-free algorithm"; indexing continues while queries run | §6 |
| Each word's list is read newest first (reverse chronological) | §6 Newest first; §4 |
| "an access pattern that is foreign to standard web search engines" | §4 (the paper's words) |
| An average query takes 50 milliseconds (50 ms) | §2 table ("50 ms average query latency") |
| A new tweet is usually searchable within 10 seconds (10 s, "usually" kept) | §2 table |
| The cost: a specialised engine, built only for tweets; "may not be applicable in the general case" (on its optimisations) | §7 |
| Every search hits every partition, then waits to merge; MORE NETWORK, TAIL LATENCY (OUR EXPLANATION) | §7 [ours] ("costs network and tail latency") |
| Interview: inverted index (search engine or Lucene-based service), not database scans; how posts get from the write path into the index and how fast (seconds?); partitioning, fan out and merge; how results are ordered | §8 points 1-4 |
| Recap: an inverted index maps each word to the posts that contain it; partition it, fan out, merge; index on arrival, read newest first | §9 recap |
| On the Canvas: a Search Index node, fed by an Event Stream from the write path | §8 Canvas link |
| Your turn: what if you split tweets by time, not by hash? (no answer given) — PRACTICE QUESTION · OURS | ours, built on §6 (hash partitioning) |
| Next episode: S3E08 "From refreshing the page to live updates" | S3E08 draft title |

Pictures, not claims: the feed cards, their texts and ages; the spike's shape (no numbers); the cylinders and their
fill (not to scale); the five-row table; the search chips piling up; T1–T9 and their texts; the book's pages and
entries (no page numbers); three Earlybird boxes (SERVER 1–3, a drawn count); the postings bars; the result rows; which
segments are full (S1–S8) and which is filling; six partitions P1–P6 and which one is slow (drawn, not measured); four
partitions in the question. No count of servers, partitions or results is claimed anywhere.

Left out on purpose: the hook's "a normal search engine rebuilds its index every so often" (§1; a second idea in a
4-second hook); "the timestamp is the most important signal" quote (§4; "newest first" carries it); the paper's
"Updater" and freshness-vs-ranking (§7, third cost: time); Elasticsearch by name (§8; the on-screen point says "a search
engine"); the partition/broker/replication background (§5; replication is not shown, partitioning is shown through
Earlybird); "100M+ active users" (only in the draft's checklist, not its stat table).

## Checks (23 Dec 2026)

- **Final:** `out/S3E07.mp4`, 1080x1920, h264 30 fps (2,579 frames) + AAC, **86.0 s** (85.97), 20.5 MB. Poster
  `out/S3E07_poster.jpg` = the inverted index just after "combines": words linked back to T1-T5, cricket and final lists
  lit, T3/T5 green, IN BOTH T3 T5, the "cricket final" search box; reads on its own. `out/sheet.png` from the mp4.
- **Voice:** two rounds with `_tools/voice_and_check.py` (kit `voice.py --check`, then each line read back with no
  prompt; log `_tools/voice_log.txt`). Round 1 (85.7 s): prompted all as written; unprompted, "how queries fan out" came
  back "how queer is fan out" -> reworded to "how each search fans out". Round 2 (86.0 s): prompted every line as
  written; unprompted the same apart from "early bird" (Earlybird), "leucine" (Lucene), "words list" (word's).
- **Stills before video:** 38 stills over every beat (`_tools/sheetA.png`, `sheetB.png`), then 18 of the changed beats
  (`sheetC.png`). Fixed: the search-box icon and text, the segment / newest-first / trip panels and the your-turn
  axis were in normal flow and piled on each other (their groups now position children); the bottom half was empty for
  3-7 s in the interview (the table now fills row by row from the question), the stat (the searches card waits dim), the
  break (the index card waits dim) and the Earlybird beat (nodes enter on "Earlybird"; a ONE TWEET, ON ARRIVAL panel
  fills the lower half during the ingest line; the results panel shows dashed empty rows); racing rows ran under the
  EVERY ROW pill (they fade out above it); the social-graph pill ran into the results panel (moved under Your search);
  "The merge waits for the slowest partition" wrapped onto the pills; a "4/6 ANSWERED" counter (a count of drawn
  partitions) became "WAITING ON P4"; "? not promised" became "? may not apply" (closer to the quote).
- **After the render** (one mp4 sheet + one unprompted Whisper pass, `_tools/after.py`, log `_tools/after_log.txt`):
  sheet: every tile a different picture, nothing outside the 70 px margins or the y 230-1410 band, captions never
  covered, footer two lines, numbers appear only with their words (250M+, 2B+, 8.4M, 50 ms, 10 s; no rolling counters).
  Whisper (faster-whisper small, no prompt): the whole script word for word, apart from "early bird", "words list" and
  punctuation. Freeze (freezedetect n=0.0005, d=1.5 s): **none**. Loudness: **-15.2 LUFS** integrated, LRA 2.0 LU.
  Nothing needed fixing, so no second render.

## Unsure / for a person

- The draft's header says the paper "was opened and read in full on 2026-12-17 (via a copy)"; the brief says the read was
  an automated fetch. Either way no person has read it from the official proceedings and the checklist is unticked:
  every figure here (250M+, 2B+, 50 ms, within 10 s, 12 segments, ≈ 8.4M, Lucene, hash partitioning, Blender, lock-free,
  reverse chronological) waits on that read.
- "Twitter, fall 2011" puts the season on both numbers; the draft dates only the tweet figure ("250 million+ tweets per
  day (Fall 2011)"), and gives the 2B+ queries in the same table from the same paper.
- "split across servers by a hash" paraphrases "hash partitioned across Earlybird servers".
- "multiple servers" follows the draft ("to multiple Earlybird servers"); the cost beat's "every search hits every
  partition" is the draft's [ours] reasoning and carries the OUR EXPLANATION tag.
- "≈ 2²³" and "about 8.4M" both come from the draft ("about 2²³ ≈ 8.4 million"); 2²³ = 8,388,608.
- The your-turn question (split by time instead of hash) is ours; its answer is never shown.
- Whisper, unprompted, hears "Earlybird" as "early bird" and "Lucene" as "leucine": the voice says them correctly; captions
  show the right spelling.
- 241 caption words is above the kit's 150–220 guide; the reel still runs inside 90 s.
