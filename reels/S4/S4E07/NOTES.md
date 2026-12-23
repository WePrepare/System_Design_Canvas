# S4E07 reel: Discord, hot keys and hot partitions

Draft: `plan_in_depth/Episodes/S4E07_Discord_Hot_Partitions_DRAFT.md` (draft v0, 2026-12-17).
Source: Bo Ingram, "How Discord Stores Trillions of Messages", Discord Blog, 6 Mar 2023. As of: 6 Mar 2023.
Voice: Kokoro `af_heart`, speed 1.05. 17 lines, 226 words, voice.wav 88.6 s.

Narration: second person; the draft's §1 hook (a server pings everyone, a crowd opens one channel), the
series' "Sounds right. Here's where the round slips away.", and a twist to close (coalescing only merges
identical requests; the draft's §7 point, asked, not answered).

The reference reel about a hot key (likes on one row) taught the pacing: a red HOT KEY stamp, one row
lit red while its neighbours idle, a queue that visibly builds. Its content and look were not used.

## Shot list (line id → what is on screen)

| line | on screen |
|---|---|
| hook1 | ONE BIG SERVER. A channel list (#general, #announcements, #memes, #help, #music) with a "readers now" bar each; a crowd of dots grows under it, label HUNDREDS OF THOUSANDS OF PEOPLE. On "pings", a new-message card with an amber `@everyone` pill; a red `@` badge on #announcements sends out rings. |
| hook2 | The crowd rushes up into #announcements; its readers bar fills amber → red while the others stay low. |
| ask | THE INTERVIEW. Amber INTERVIEWER bubble types "How do you serve those messages?" |
| you | YOU bubble types "Partition by channel, / read straight from the database." API → a 3×3 cluster of nodes, dots flowing in; tag PARTITION KEY = CHANNEL. |
| slip | Both answer lines struck through in red, bubble border red, nodes 2, 4, 9 turn red, packets go only to them. Mood red. |
| stat | DISCORD · AS OF MAR 2023. Card TRILLIONS "of messages stored" with a stream of message bars. Card CASSANDRA NODES FOR MESSAGES: 12 lights up on "12", counts to 177 with a 177-square grid filling, "2017 → start of 2022". |
| part | WHERE IT BREAKS. Card PARTITION KEY "channel + time bucket" with a #announcements chip; nine node tiles, each holding two channel chips; three copies of #announcements fly to nodes 2, 4, 9; tag × 3 COPIES. |
| hot | Card IN CASSANDRA "Reads cost more than writes" (voice: "In Cassandra, reads cost more than writes"). A crowd of reads streams up the gaps into the three nodes; their load bars fill, they turn red and shake; stamp HOT PARTITION. Mood red. Poster frame. |
| quorum | Card QUORUM READS AND WRITES "They wait on these nodes"; HOT PARTITION moves to a pill; queries for other channels (violet) queue beside the hot nodes and turn amber (WAITING); #memes, #help, #music chips on those nodes turn amber with spinners; the other nodes' load bars turn amber; quote card "…it frequently affected latency across our entire database cluster." DISCORD'S POST. |
| name | THE FIX (green). Ten users each send a red line to the Database (SAME QUERY × MANY, database shakes); card THIS IS CALLED / Request coalescing / "same row, same moment → one query, shared"; the ten lines merge into one, a gold dot goes to the database once (ONE QUERY), green copies fan back (SHARED WITH ALL). |
| svc | HOW DISCORD DID IT. API → Database; a dashed layer DATA SERVICES · RUST with three instances grows in between (NEW LAYER); card "New services between the API and the database · roughly one gRPC endpoint per database query · no business logic". |
| once | A burst of identical requests reaches one instance; the first turns gold (WORKER), the rest line up (SUBSCRIBED); the worker goes to the database (1 QUERY), comes back, and every waiting request turns green and returns. Quote card: "If multiple users are requesting the same row at the same time, we'll only query the database once." |
| route | A box "consistent hash(channel ID)" appears on the path; violet / cyan / amber requests always land on their own instance (#memes, #announcements, #help); tag SAME CHANNEL → SAME INSTANCE; quote "…so all requests for the same channel go to the same instance." |
| scylla | DISCORD · AFTER. Card "Cassandra → ScyllaDB · message nodes": 177 counts down to 72 as 105 of the 177 squares fade and the rest turn green; amber quote "Hot partitions can still be a thing in ScyllaDB" (the post; why the data services came first). Then card p99 · FETCHING HISTORICAL MESSAGES: BEFORE 40–125 ms red range bar, AFTER 15 ms green bar, the old figure struck through. |
| cost | WHAT IT COST THEM (amber). Card "One more layer to run" (API → data services → database, the middle box pulsing); card "A huge migration · trillions of messages, no downtime" with a bar that races then stalls, tag LAST RANGES STALLED ON OLD TOMBSTONES. |
| tips | IN YOUR INTERVIEW: three cards tick on the words: Name the hot key (and what it does to its neighbours) / Coalesce identical reads (one database query, shared) / Route by key, add a cache (same key → same instance). |
| twist | YOUR TURN (amber) + WHAT IF. A crowd of differently coloured requests goes through one data service to different rows of "#announcements · old messages" (ALL DIFFERENT); "Will coalescing still help?"; COMMENT YOUR ANSWER. |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| a server with hundreds of thousands of people; someone pings everyone; in the next minute a huge crowd opens the same channel | §1 Hook (scenario). "Hundreds of thousands of people" is the post's own phrase (§4); the hook's "half a million members" was not used, because no source gives it |
| channel names (#general, #memes …) and the 3×3 cluster | our illustration (the footer says "Simplified") |
| "partition by channel, read straight from the database"; PARTITION KEY = CHANNEL | §3 Naive approach |
| Discord, as of Mar 2023 | header (anchor 6 Mar 2023); §10 |
| trillions of messages stored | §2, title of the post |
| Cassandra nodes for messages 12 → 177, 2017 → start of 2022 | §2 stat table |
| partition key = channel + time bucket; a channel's recent messages together, copied to three nodes | §4 |
| in Cassandra, reads cost more than writes; concurrent reads hotspot a partition = hot partition | §4 |
| reads and writes used quorum; queries touching those nodes slow down, other channels too | §4, §9 Q1 answer |
| "…it frequently affected latency across our entire database cluster." | §4 quote |
| request coalescing: same row at the same time → one database query; first request = worker, later ones subscribe, the worker returns the row to everyone | §6 |
| "If multiple users are requesting the same row at the same time, we'll only query the database once." | §6 quote |
| data services in Rust between the API and the database; roughly one gRPC endpoint per database query; no business logic | §6 |
| consistent hash-based routing keyed by channel ID; "so all requests for the same channel go to the same instance" | §6 |
| moved to ScyllaDB; 177 nodes → 72 | §2, §6 After |
| "Hot partitions can still be a thing in ScyllaDB" — why the data services came first | §6 |
| p99 for fetching historical messages 40–125 ms → 15 ms | §2, §6 After |
| cost: one more layer to run | §7 |
| cost: a huge migration, trillions of messages, no downtime; last token ranges stalled on old tombstones | §6 migration, §7 |
| interview checklist | §8 items 1–2 (name the hot key and its neighbours; coalesce + route by key + cache) |
| twist: a thousand people each open a different old message; will coalescing still help? | §7 [ours] "coalescing only helps identical requests", asked as a question, not claimed. "A thousand people" is a hypothetical, as in the draft's own §5 example |

No [ours] arithmetic or reasoning is stated as fact on screen, so no OUR ARITHMETIC / OUR READING tag
was needed. The worker/subscriber animation draws the post's description; the code-free diagrams are ours.
Not used: compactions / GC pauses / "frequently paged" (§4), 9 TB vs 4 TB disks, inserts 5–70 ms → 5 ms,
migrator 3 months → 9 days, 3.2M messages/s, May 2022 switch (all §6), "split hot keys" (§5, §8.3), to
keep the reel under 90 s and the numbers few. No logos; "Discord", "Cassandra", "ScyllaDB" in plain type.

## Checks

- `voice.py --check`, round 1: 18 lines, 91.4 s, all heard as written, but over 90 s. Tightened stat,
  once, route; merged the ScyllaDB and p99 lines; made the cost line longer so its two cards can be read.
  Round 2: 17 lines, 224 words, 87.8 s, every line heard as written ("ScyllaDB" is voiced as "Silla D B",
  "p99" as "P ninety-nine", "API" / "ID" spelled).
- Stills of every beat (37 frames, then 14 more after fixes) looked at before any video; fixed:
  - HOT PARTITION stamp was hard to read over the node tiles: now on a dark red-bordered band;
  - S6: the API node touched the kicker; the layer label and NEW LAYER tag sat on the request paths;
    WORKER and SUBSCRIBED tags covered the instance label; request dots crossed the hash box text; the
    bottom half was empty during "svc": moved the API down, made the label a legend on the layer's border,
    moved the tags off the paths, dots now hide inside the hash box and the instance, added a card;
  - S8: dots ran across the "data services" label: they now show only in the gaps;
  - S10: dots crossed the "Data service" label and the card header: they hide inside the node and fade
    at the card's edge;
  - chip text 21 → 23 px; checklist cards made larger.
- First full render (87.8 s) → sheet, poster and 10 frames pulled from the mp4 all matched the page.
  Unprompted Whisper on the mp4 heard two lines wrong: "Reads cost more than writes there" came back as
  "Nodes cost more than rights there", and "Does coalescing help?" as "With coalescing help". Reworded
  to "Reading costs more than writing there" and "Will coalescing still help?", re-voiced, re-rendered.
  Second unprompted pass: the twist was right, but the first word of the reads line was still lost
  ("Coalescing costs more than writing there"), so a soft line onset, not the word. Reworded to the
  draft's own sentence "In Cassandra, reads cost more than writes." (anchors in that line shifted by one),
  re-voiced, re-rendered to the same file. "ScyllaDB" comes back as
  "SillaDB": that is Whisper's spelling of the right sound, left as is.
- Third unprompted pass (final mp4) matches the script word for word, except: "In Cassandra," → "When
  Cassandra" (line-initial word again; the card on screen reads IN CASSANDRA), "ScyllaDB" → "SillaDB",
  "neighbours" → "neighbors", "a thousand" → "1,000" (spelling only).
- Loudness (final): integrated -15.1 LUFS, LRA 1.9 LU.
- Kit idea: three line-initial words in a row were the ones Whisper lost. voice.py trims each line to
  30 ms before the first sample above 0.01; a softer onset (an "R", an "In") may start below that.
  A 60–80 ms lead would be worth testing.
- Kit idea: the caption pill has no amber style, so `amber` mood lines show a cyan pill (same in S2E07).

## Final render

`out/S4E07.mp4`: 1080x1920, 30 fps, h264 + AAC, 88.6 s (2,657 frames). Poster `out/S4E07_poster.jpg`
= the HOT PARTITION stamp over the red nodes (t ≈ 33.9 s). Sheet `out/sheet.png` from the mp4.
Rendered three times to the same file (two voice fixes after unprompted Whisper); no other copies.

## Unsure

- The line-initial "In" of "In Cassandra, reads cost more than writes" is heard by Whisper as "When".
  The sense survives and the card says IN CASSANDRA; a person listening should hear "In". Not chased
  further (each round costs a voice + render slot on a shared machine).

- p99 "40–125 ms": the post gives a range for Cassandra, not one number; shown as a range bar, voiced
  only as "fell to 15 milliseconds".
- "Discord · as of Mar 2023" heads the stat card; the node counts themselves are 2017 and start of 2022.
- The after-numbers (72 nodes, 15 ms) followed the move to ScyllaDB plus the data services; the reel
  does not split credit between them, and neither does the draft.
