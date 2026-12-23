**BACKLOG EPISODE: its source (LinkedIn's Kafka paper, NetDB '11) was opened by an automated fetch and still needs a person's read before this reel is published** (draft status "Backlog → proposed for promotion, with a changed primary source"; the promotion checklist is unticked; the copy read was notes.stephenholiday.com/Kafka.pdf, still to confirm against the official proceedings).

# S3E04 · One message, many listeners (LinkedIn's Kafka paper: logs, pub/sub, delivery guarantees)

Draft: `plan_in_depth/Episodes/S3E04_LinkedIn_Kafka_PubSub_Delivery_DRAFT.md` (draft v0, 2026-12-17).
Source: J. Kreps, N. Narkhede and J. Rao (LinkedIn), "Kafka: a Distributed Messaging System for Log Processing",
NetDB '11, 12 Jun 2011. As of: June 2011 (draft §10).
Voice: Kokoro `af_heart`, speed 1.05. 15 lines, 222 caption words, voice.wav 85.3 s.

## Order and how it connects

Hook (every click makes a record; search and ads want it now, the warehouse tonight) -> interview question (how does
every team get every record?) -> naive answer (a classic message queue: push, wait for the ack, delete) -> the paper's
numbers (hundreds of GB a day; real-time uses needed a few seconds) -> where it breaks, in the paper's terms (a full
round trip per message; built for near-immediate reading, so a nightly load piles up; push floods a consumer) -> the
fix: pull, then the log named (split into partitions, append-only, offsets) -> bookmarks per reader, the broker
doesn't track readers, time-based retention, rewind -> consumer groups (work shared inside, every group gets
everything = pub/sub) -> the cost (at-least-once in the paper's words; duplicates after a crash; order only within a
partition) -> in your interview -> your turn (follow/unfollow in different partitions: what might a consumer see?).

Different from S3E03 (Zomato, Kafka as a queue that lets you answer now and do the rest later): this reel is Kafka's
own design: the log, pull, offsets, bookmarks, retention, consumer groups and the delivery guarantee. S3E03's twist
was about duplicates; this one tests per-partition ordering.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | LINKEDIN · EVERY CLICK. Our own drawing of a generic feed post (Like / Comment / Share, no brand); a cursor clicks again and again, a ripple on each click, each click becomes a violet record chip ("EACH CLICK → A TINY RECORD"). Team cards pop as named: Search (WANTS IT NOW), Ads (WANTS IT NOW), Warehouse (WANTS IT TONIGHT); records fly to Search and Ads and flash them; the warehouse's copies stack in an amber pile, WAITING FOR TONIGHT. |
| ask | Amber INTERVIEWER bubble types "How does every team get every record?"; Clicks (PRODUCERS) on the left, Search / Ads / Warehouse on the right, a "?" box between. |
| you | Cyan YOU bubble types "A message queue. Push each message, wait for the acknowledgement, delete it."; the "?" becomes Message queue (TRACKS EVERY ACK) with four messages under it; on "push" a copy travels to Search (step 1 PUSH lights, the original goes dashed), on "acknowledgement" an amber ack travels back (2 WAIT FOR ACK), on "delete" the message shrinks away with DELETED (3 DELETE) and the rest shift up. |
| stat | LINKEDIN · THE KAFKA PAPER · 2011 + AS THE PAPER DESCRIBES. First a paper card in plain type (title, NetDB '11, Kreps, Narkhede, Rao · LinkedIn, our own document icon), replaced on "hundreds" by the stat card "Hundreds of GB · of new data a day, through Kafka at LinkedIn" with a 24 H ring sweeping. On "real-time" a second card arrives with its phrase: a stopwatch (hand sweeping, no figures) and "A few seconds" · "the delay real-time uses needed"; the phrase pulses as "a few seconds" is said. Below, a schematic timeline FROM ONE CLICK: a dot runs to REAL-TIME USES (SEARCH · ADS), then on to TONIGHT (WAREHOUSE). |
| break | Red. WHY QUEUES DIDN'T FIT + AS THE PAPER DESCRIBES. Panel ONE MESSAGE · ONE ROUND TRIP: Producer → Broker (ACKS EACH); one message goes out, its ack comes back, only then the next; messages WAITING THEIR TURN pile up behind (amber → red). Tags pop: “A FULL TCP/IP ROUNDTRIP” · PER MESSAGE; TOO SLOW FOR THE VOLUME. |
| pile | Second panel UNREAD MESSAGES PILE UP: a Broker (HOLDING) and its buffer filling with unread messages; tag “ASSUME NEAR IMMEDIATE CONSUMPTION”; Warehouse (moon, READS TONIGHT) arrives on "nightly"; on "suffers" the buffer is red, the broker shakes (STRUGGLING) and a stamp PERFORMANCE SUFFERS lands over the pile. |
| pull | PUSH panel: the broker fires messages at a consumer faster than it takes them; its inbox overflows (FLOODED). On "Kafka" (green mood) the push panel dims and the PULL panel lights: Search and Warehouse each send a request to the broker and take the next message, each at its own rate (ITS OWN RATE); tag EACH READS AT ITS OWN PACE; the paper's line “each consumer can retrieve the messages at the maximum rate it can sustain”. |
| name | Green. THE FIX: card THIS IS CALLED / A log / APPEND-ONLY · SPLIT INTO PARTITIONS. A TOPIC: one row of numbered cells (LOG), new cells appended at the right; on "split" it becomes three partitions P0, P1, P2, labelled BROKER 1/2/3, each growing at its own rate. Tags: NEW MESSAGES: ONLY AT THE END ("appended"); a ring around one cell, which keeps its number as the row scrolls + OFFSET = A POSITION, NOT AN ID ("offset"); ON DISK: ~1 GB SEGMENT FILES. |
| book | EACH READER, ITS OWN BOOKMARK + OUR ANALOGY. THE LOG · ONE PARTITION: cells 0–6, five more appended during the beat. Three ribbon bookmarks under the row, each tied to its card (cards ordered Warehouse / Ads / Search so the ties never cross): Warehouse (OFFLINE · TONIGHT) far behind, Ads and Search (ONLINE · NOW) following the head, a dot running down each tie as a reader steps on. Tags: BROKER: DOESN'T TRACK READERS ("broker"); on "typically" the two oldest cells turn amber-dashed and fall away, DELETED BY TIME · TYPICALLY 7 DAYS · READ OR NOT (the warehouse's bookmark is still inside the kept range). Card: “a single piece of software for both online and offline consumption” · THE PAPER, ON KAFKA AT LINKEDIN. Poster frame (end of the line). |
| rewind | A red bug lands on Ads (FOUND A BUG); on "Rewind" its bookmark jumps back along a dashed amber arc (REWIND) to cell 4, then on "read" it re-reads forward (READS AGAIN). |
| groups | CONSUMER GROUPS + AS THE PAPER DESCRIBES. A topic with P0, P1, P2; a Search group with Search 1, 2, 3, each partition's messages going to its one reader (tag INSIDE A GROUP: ONE READER EACH · WORK SHARED). On "Separate" a Warehouse group appears with one consumer that gets every partition's messages (EVERY MESSAGE; tag SEPARATE GROUPS: EVERY MESSAGE · PUB/SUB). Tag A PARTITION: THE SMALLEST UNIT OF PARALLELISM. |
| cost | Amber. THE COST + IN THE PAPER'S WORDS. Quote card “Kafka only guarantees at-least-once delivery.” (glows on "at-least-once") with EXACTLY-ONCE “TYPICALLY REQUIRES TWO-PHASE COMMITS”. Card AFTER A CRASH: a consumer reads cells 0, 1, 2, 3 in turn (each turns green). |
| dup | On "crash" the consumer shakes, ✕, CRASHED; a Replacement takes over and reads 2 and 3 again (amber, ×2; 2 AND 3 AGAIN), then 4 and 5; tag “MAY GET SOME DUPLICATE MESSAGES” and DE-DUPLICATE BY OFFSET OR A UNIQUE KEY · SEE S5E04. On "Order" a card ORDER: WITHIN A PARTITION ONLY: P0's A1 A2 A3 and P1's B1 B2 B3 arrive interleaved (A1 B1 B2 A2 A3 B3); tags IN ORDER WITHIN EACH, NO ORDER ACROSS. |
| tips | IN YOUR INTERVIEW · "Many consumers, same events?" Rows tick on the words: Name the partition key (AND THE ORDER IT GIVES YOU) · Say at-least-once (THE GUARANTEE, PER THE PAPER) · Say how you handle duplicates (DE-DUPLICATE: OFFSET OR A UNIQUE KEY), then unspoken: One group per use (GROUPS SHARE THE WORK INSIDE). A quiet log keeps growing below. |
| turn | Amber. YOUR TURN + WHAT IF. Card "A user follows, then unfollows. The events land in different partitions." A follow chip runs along P0 and an unfollow chip along P1 toward a Consumer (SEES…), again and again, never landing; an amber "?" rocks on it. "What might a consumer see?"; COMMENT YOUR ANSWER; NEXT EPISODE · S3E05 "How do you say *slow down*?". |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Every click on LinkedIn makes a tiny record; search and ads want it now, the warehouse tonight | §1 Hook |
| "How does every team get every record?" (one place, every team reading at its own speed) | §1 Hook; §8 ("many consumers of the same events") |
| Naive answer: a classic message queue: the broker pushes each message, tracks acknowledgements, deletes it once consumed | §3 |
| LinkedIn's Kafka paper, 2011; Kreps, Narkhede, Rao; NetDB '11 | header Anchor, §10 |
| Hundreds of gigabytes of new data a day through Kafka at LinkedIn | §2 |
| A few seconds: the delay real-time uses needed | §2 |
| Timeline: real-time uses (search, ads) within seconds; the warehouse tonight (schematic, not to scale) | §2 + §1 Hook (who wants it now / tonight) |
| Classic queues didn't fit; "a full TCP/IP roundtrip" per message, too slow for the volume | §4 bullet 2 |
| Broker "ACKS EACH" (per-message acknowledgement) | §3, §4 bullet 1 |
| They "assume near immediate consumption"; unread messages pile up (nightly warehouse load) and performance suffers | §4 bullet 4 |
| Push can flood a consumer; pull: "each consumer can retrieve the messages at the maximum rate it can sustain" | §4 bullet 5; §5 idea 3 |
| A log, split into partitions; append-only; messages numbered by offset ("a position, not an ID") | §5 ideas 1–2; header Concept |
| Partitions spread across brokers (BROKER 1/2/3 labels) | §5 idea 1 |
| ~1 GB segment files | §2, §6 |
| Each consumer keeps its own bookmark (its offset) | §5 analogy **[ours]** -> OUR ANALOGY tag; §5 idea 3 (consumers track their own position) |
| Broker doesn't track readers | §5 idea 3 ("brokers are stateless about consumers"), §6 |
| Messages kept typically 7 days, read or not; deleted by time | §2, §5 idea 5, §6 |
| Rewind and read again after a bug | §5 idea 5 |
| "a single piece of software for both online and offline consumption" | §6 (quote, shortened at both ends; words unchanged) |
| Inside one consumer group each message goes to one reader (work shared); separate groups each get every message (pub/sub) | §5 idea 4, §6 |
| A partition is the smallest unit of parallelism | §6 |
| "Kafka only guarantees at-least-once delivery." | §6 Delivery guarantees |
| Exactly-once "typically requires two-phase commits" | §6 Delivery guarantees |
| After a crash, the replacement "may get some duplicate messages"; de-duplicate by offset or a unique key (S5E04) | §6 Delivery guarantees |
| Order holds only within a partition; none across partitions | §6 Delivery guarantees |
| The cost framing (duplicates and per-partition order are what you pay) | §7 bullets 1–2 |
| Checklist: name the partition key (and the order it gives you); say at-least-once; say how you handle duplicates (de-duplicate by offset or a unique key); one group per use | §8 items 2, 3, 4 (item 1 implied: partitions) |
| Twist: follow then unfollow land in different partitions; what might a consumer see? | tests §6 ordering + §7 bullet 2 **[ours, from the guarantee]**; asked, not answered |
| Next: S3E05 "How do you say *slow down*?" | S3E05 draft title |
| Footer: "Simplified, based on public sources, as of June 2011. Kreps, Narkhede and Rao (LinkedIn), …, NetDB '11, 12 Jun 2011." | §10 |

Our own pictures, not claims: the feed post, the cursor and record chips, the waiting pile, the round-trip
animation and its waiting messages (count illustrative), the buffer (illustrative), the stopwatch (no figures), the
timeline (schematic), the push/pull rates, the offset numbers in cells (positions only), which cells get deleted,
where each bookmark sits, the rewind distance, the crash replay (which offsets repeat), the A1…B3 arrival order (one
possible interleaving), the follow/unfollow chips. No counters anywhere: the stat cards hold phrases from the draft
("Hundreds of GB", "A few seconds"), each shown only when its words are spoken.

Not used: §4 bullets 1 and 3 as voice or tags ("often overkill", "losing a few pageview events…", "weak in
distributed support"), kept out for time; §6 sendfile ("2 of the copies and 1 system call") and "works well in
practice"; §7 bullet 3 (a consumer more than the retention period behind loses data, [ours]); §9 questions; the
logbook itself (we use bookmarks from the same analogy). No logos; "LinkedIn" and "Kafka" in plain type only; the
paper's title in plain type as a citation.

## Checks

- `voice.py --check`, round 1: 15 lines, 222 words, 85.2 s; every line heard as written (hyphenated words come back
  split at the hyphens: Whisper's tokens).
- Unprompted Whisper on the first full render heard two things wrong, so the lines were reworded and re-voiced:
  "Search wants it now, ads too" -> heard "adds to the warehouse" (a listener could too) -> now "Search and ads want
  it now. The warehouse, tonight."; "and how you de-duplicate" -> heard "how you to duplicate" -> now "and how you
  handle duplicates" (the screen row says it the same way, with DE-DUPLICATE: OFFSET OR A UNIQUE KEY under it).
  "So" dropped from the pull line to keep the count at 222. `voice.py --check`, round 2: 15 lines, 222 words,
  85.3 s, every line heard as written.
- Stills of all 28 beats looked at before any video. Fixed:
  - the footer ran to three lines: source shortened to "Kreps, Narkhede and Rao (LinkedIn)", now two lines;
  - the bookmarks in the log beat jumped to the end of the log (position bug), and their ties crossed: positions
    now step one cell per read, and the cards are ordered Warehouse / Ads / Search to match the bookmarks;
  - the REWIND arc ran into the broker tag: tags moved under the cards, the quote card lower;
  - "A few seconds" wrapped onto its label: one line at 84 px;
  - the "Hundreds of GB" card showed its label with no figure before the word: a paper card holds the slot until
    "hundreds", then the stat card replaces it;
  - the kicker ran into the AS THE PAPER DESCRIBES tag: now "Why queues didn't fit";
  - PERFORMANCE SUFFERS ran off the right edge and sat under the pile: now over the pile, on top, opaque;
  - the pushed message sat on the Search node's icon: it fades as it arrives;
  - the replacement's "SAW 2 AND 3 TWICE" overflowed its node: nodes widened, text "2 AND 3 AGAIN";
  - the cost beat sat still for 4 s under the quote: the crash card now arrives with "the paper's words" and its
    reads run through the quote.
  14 changed beats re-checked in stills.
- First full render, sheet: "A few seconds" card sat ~2 s with its label but no phrase (it popped only on "few"):
  the phrase now arrives with the card and pulses on "few". Re-checked in stills.
- Second render, poster: where Search and Ads share a cell their ties crossed: ribbon offsets swapped, re-checked in
  stills, re-rendered to the same file (audio unchanged).

## Final render

`out/S3E04.mp4`: 1080x1920, 30 fps, 85.27 s (2,558 frames), h264 + aac; `out/S3E04_poster.jpg` (poster = end of
the "book" line: the log, three bookmarks, retention and the paper's online/offline quote); `out/sheet.png`.
- Sheet (one frame every 2.5 s) checked: no blank or frozen stretch, captions in the band, nothing off the scene band,
  footer two lines.
- Unprompted Whisper (small, int8) on the mp4 after the re-voice: the transcript matches the script word for word
  (no differences reported).
- Loudness: integrated -15.1 LUFS, LRA 1.8 LU.

## Unsure

- The hook's "every click makes a tiny record; search, ads, warehouse" is the draft's own §1 framing, not a line
  from the paper; the timeline's SEARCH · ADS under REAL-TIME USES follows that hook. A person reading the paper
  should confirm it fits what the paper says about LinkedIn's consumers.
- "Hundreds of gigabytes a day" is said without "of new data" (the card says "of new data a day").
- 222 caption words, two over the brief's 150–220; the voice is 85.2 s, inside 60–90 s, so I kept it.
- The source copy is not the official proceedings (draft §10 flags it); every quote here should be re-checked against
  the official copy.
