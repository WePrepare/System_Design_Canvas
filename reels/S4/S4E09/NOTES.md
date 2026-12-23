# S4E09 reel: Discord, "Design the data first" (data modelling)

Draft: `plan_in_depth/Episodes/S4E09_Discord_Data_Modelling_DRAFT.md` (draft v0, 2026-12-17).
Sources: Stanislav Vishnevskiy, "How Discord Stores Billions of Messages", Discord Blog, 13 Jan 2017 (the model);
Bo Ingram, "How Discord Stores Trillions of Messages", Discord Blog, 6 Mar 2023 (how it held up).
As of: Jan 2017 and Mar 2023 (the draft's §10 "2017 for the model, 2023 for how it held up").
Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 223 words, voice.wav 84.2 s.

Narration: second person; a relatable opening (a channel loads, newest messages in order), the draft's §3
naive answer ("copy the old table, with an index on channel_id and created_at"), the series' "Sounds right.
Here's where the round slips away.", and a twist that tests the concept (a new access pattern), asked,
not answered.

Kept apart from the other two Discord reels: S2E05 is *which* database (MongoDB → Cassandra, the workload
chose); S4E07 is *traffic* (hot partitions, request coalescing, ScyllaDB). This one is the *shape of the
key*: partition key, clustering key, the time bucket, and not writing nulls. It points at S4E07 for hot
partitions and at S4E04 for Snowflake IDs, as the draft asks.

## Shot list (line id → what is on screen)

| line | on screen |
|---|---|
| hook1 | OPEN A CHANNEL. A `# general` card (NEWEST AT THE BOTTOM) fills with seven message rows, top to bottom; dots stream up from a Database node; tags INSTANT and IN ORDER pop on their words. |
| ask | THE INTERVIEW (amber). INTERVIEWER bubble types "How would you store the messages?" |
| you | YOU bubble types "Copy the old table, / index on channel_id + created_at."; a table card "messages · the old table" (channel_id, created_at, author, content); a dashed cyan bracket round the first two columns and the pill INDEX (CHANNEL_ID, CREATED_AT). |
| slip | Both answer lines struck through in red; bubble, table, bracket and pill turn red; tag AN INDEX CAN'T FIX A WRONG LAYOUT. Mood red. |
| keys | WHERE IT BREAKS · CASSANDRA. Card PRIMARY KEY · TWO PARTS "( partition key, clustering key )"; four node tiles; a `#general` chip flies to NODE C, which lights; a card "Partition · #general · on node C" with CLUSTERING KEY = created_at; its six rows (t1…t5) shuffle into order; quote "You can think of a partition as an ordered dictionary." DISCORD'S 2017 POST. |
| tie | Kicker turns red; "CLUSTERING KEY = created_at" struck through; the two `t4` rows turn red with a bracket and tag WHICH COMES FIRST?; quote "…two messages can have the same creation time." |
| grow | WHERE IT BREAKS · DISCORD, 2017. A tall partition "#general · key: channel only" fills with message slabs from the bottom; tag ↑ GROWS FOREVER; card CASSANDRA "…advertises that it can support 2GB partitions"; card BUT LARGE PARTITIONS: garbage-collection pressure / "cannot be distributed around the cluster"; card DISCORD'S IMPORTS with a filling bar and amber dots feeding the stack; on "100" the stack crosses the dashed 100 MB line, turns red, and three WARN · PARTITION > 100 MB lines appear. |
| name | THE FIX (green). Card THE RELATIONAL HABIT "Tables first, queries later" (an index covers the gaps), struck on "tables"; tag QUESTIONS FIRST → THEN THE LAYOUT; card THIS IS CALLED / Data modelling / AROUND ACCESS PATTERNS; five step pills pop: 1 QUERIES · 2 PARTITION · 3 CLUSTERING · 4 BUCKET · 5 SPREAD, tag OUR STEPS · THE ORDER TO THINK IN. |
| chan | The step pills move to the top and stay through the cost; 1 QUERIES lights. HOW DISCORD DID IT · 2017; quote "…all queries operate on a channel"; card PRIMARY KEY "( ____ , ____ )"; three partitions #general / #memes / #help fill with their own messages; on "channel is the partition key" `channel_id` fills the first slot (PARTITION), 2 PARTITION lights, tag ONE CHANNEL = ONE PARTITION. |
| sort | 3 CLUSTERING lights; `message_id` fills the second slot (CLUSTERING); #general grows into a full partition view whose rows carry violet ID chips of rising length; tags UNIQUE and SORTS BY TIME, line SNOWFLAKE IDS · SEE S4E04; a cyan bar sweeps down all rows, tag ONE RANGE SCAN. |
| bucket | 4 BUCKET lights. HOW DISCORD DID IT · TIME BUCKETS. Key card "PRIMARY KEY · BUCKET WORKED OUT FROM THE MESSAGE ID" changes from `(channel_id, message_id)` to `((channel_id, bucket), message_id)` with `bucket` popping in amber, PARTITION / CLUSTERING under the two parts; one red gauge over the 100 MB line, tag ONE PARTITION · GROWS FOREVER; the strip "#general · a large channel · all its messages" splits into bucket 1–4. |
| days | Tags ~10 DAYS under each bucket; four gauges fill, all below the 100 MB line, turn green, tag EACH BUCKET UNDER 100 MB; card 2023 · SIX YEARS LATER "Same channel + bucket key, now on ScyllaDB". Poster frame. |
| nulls | HOW DISCORD DID IT · SKIP THE NULLS. Card THE AVERAGE MESSAGE · 16 COLUMNS: 16 cells; 4 turn cyan on "4", "4 of 16 columns set"; the other 12 fill with "null" + a tombstone glyph, tag 12 NULLS WRITTEN; on "stopped" they clear and the quote "…only write non-null values." appears; on "tombstones" a card "A null write makes a tombstone · a delete marker". |
| cost | WHAT IT COST THEM (amber). Card "Quiet channels: several queries": four sparse buckets, read newest → oldest, each lighting amber, tag ONE QUERY PER BUCKET, quote "…rarely active Discords will have to query multiple buckets to collect enough messages over time."; card "Buckets fix size, not popularity": a busy bucket whose size gauge reads SIZE OK, hit by a stream of reads that turn red on "popularity", tag HOT PARTITION · SEE S4E07; pill 5 SPREAD lights amber. |
| tips | IN YOUR INTERVIEW: three cards tick on their words: List the top queries first (before you draw any table) / Choose keys that serve them (partition + clustering key · say why) / Say how partitions stop growing (and what a very busy key does). |
| twist | YOUR TURN (amber) + WHAT IF. Card THE MESSAGES TABLE `((channel_id, bucket), message_id)`; card NEW QUERY types "One user's messages, across all channels"; a "One user" node sends dots to eight channel partitions (#general … #dev), which light amber; "Does this table still work?"; COMMENT YOUR ANSWER; NEXT EPISODE · S4E10 "Capstone: match riders and drivers". |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| a channel opens; newest messages appear instantly, in order | §1 hook, our relatable opening (no claim about Discord) |
| "copy the old table, with an index on channel and created_at"; table "messages" with an index on channel_id, created_at | §3 Naive approach (text + diagram note). The columns author / content are our illustration |
| relational habit: tables first, queries later, an index covers the gaps; "an index can't fix a wrong layout"; start from the questions | §1 Hook |
| Cassandra's primary key has two parts; the partition key picks the node (and where on disk); the clustering key orders rows inside the partition | §4 |
| "You can think of a partition as an ordered dictionary." | §4 quote |
| created_at fails as the sort key: "two messages can have the same creation time" | §4 quote; §9 Q1 |
| partitioning by channel alone → partitions grow forever | §4 |
| Discord's imports warned of partitions over 100 MB | §4 ("imports produced warnings about partitions over 100 MB") |
| Cassandra "advertises that it can support 2GB partitions" | §4 quote |
| large partitions: garbage-collection pressure; "cannot be distributed around the cluster" | §4 |
| the concept: data modelling around access patterns | header "Concept" line; §5 title |
| the five steps (queries → partition key → clustering key → bucket → check the spread) | §5 "[ours, summary]" → on screen tagged OUR STEPS |
| "all queries operate on a channel" → partition by channel | §6 quote |
| cluster by message ID, not time; Snowflake IDs, unique and sorted by time (S4E04); key (channel_id, message_id) | §6; §2 stat table |
| loading a channel is one range scan | §6 |
| a time bucket joins the partition key: ((channel_id, bucket), message_id); bucket worked out from the message ID | §6; §2 stat table |
| about 10 days per bucket kept even the largest channels under 100 MB | §6 ("about 10 days per bucket for the largest channels kept them comfortably under 100 MB"); §2 |
| 2023, six years later: the same channel + bucket key, now on ScyllaDB | §6 last bullet ("Six years later (2023 post)") |
| the average message sets 4 of 16 columns; 12 nulls were being written | §2 stat table; §6 |
| nulls become tombstones (delete markers); they changed to "only write non-null values" | §6 quote; §9 Q3 |
| quiet channels must query several buckets; "rarely active Discords will have to query multiple buckets to collect enough messages over time." | §7 bullet 1 + quote |
| buckets fix size, not popularity; a busy bucket can still become a hot partition (S4E07) | §7 bullet 2 |
| interview checklist (list the top queries first; keys that serve them, say why; how partitions stop growing, and what a very busy key does) | §8 items 1–3 |
| twist: one user's messages across all channels; does this table still work? | §7 bullet 3 **[ours]** ("a new access pattern may need a new table"), asked as a question, never answered or stated |
| next episode S4E10 "Capstone: match riders and drivers" | S4E10 draft title |
| footer: "Simplified, based on public sources, as of Jan 2017 and Mar 2023. Vishnevskiy, …; Ingram, …; Discord Blog." | §10 |

Our own pictures, not claims: the channel names (#general, #memes …), node A–D, the t1…t5 ordering labels
(no clock times shown), slab and gauge heights (only "over 100 MB" and "under 100 MB" are claims, so no axis
values), the ID chips' rising bars (no real IDs), "bucket 1–4", which 4 of the 16 cells are set (the draft
doesn't say which columns), the reader in the quiet-channel card. No counters roll anywhere, so no paused
frame can show a false number; "4" and "of 16" appear on their own words. The only [ours] reasoning on
screen is the five steps, tagged OUR STEPS; the [ours] cabinet analogy was not used (the bucket split shows
the same idea), and the [ours] "changing the key later is a migration" is only asked in the twist.

Not used: "jump to a message" / "latest 50" query examples (§5, [ours]), "recent messages: query buckets from
now backwards until enough are found" (§6; shown only as the reader in the cost card), the active-majority
reason quiet channels were accepted (§7). No logos; "Discord", "Cassandra", "ScyllaDB" in plain type.

## Checks

- `voice.py --check`, round 1: 16 lines, 223 words, 84.2 s; every line heard as written (only
  punctuation differs). No respellings needed beyond "I D" and spoken numbers.
- Stills of all 27 beats looked at before any video; fixed:
  - footer ran to three lines: source line shortened to two;
  - the flying `#general` chip covered the NODE C label: chip lands lower, labels moved to the tile top;
  - "PARTITION · #GENERAL" wrapped and sat under the GROWS FOREVER tag: smaller label, one line;
  - falling message dots crossed the #general / #memes / #help labels: they now start below the labels;
  - "3 CLUSTERING" pill text touched its border: pill text 20 px, tighter tracking;
  - the 12 NULLS WRITTEN tag ran into the card label: moved between the cells and "4 of 16".
  Five changed beats re-checked in stills.
- Full render (one pass, no `--half`, as the machine is shared): `out/sheet.png` from the mp4 matches the
  stills; no blank or frozen stretch; something moves in every frame (dots, typing, fills, the scan bar).
- Unprompted Whisper on the final mp4: word for word with the script, apart from spelling only
  ("modelling" → "modeling", "Discord's" → "Discords" ×2, "ten" → "10", "4" → "four") and one word
  boundary: in the `you` line "created at" came back as "create it at". The same words were heard right
  in the per-line `--check` and in the `tie` line ("Created at can't be that sort key"), and the bubble on
  screen reads `created_at`, so it was left as is rather than spend another voice + render slot.
- Loudness: integrated -15.1 LUFS, LRA 1.8 LU.
- Kit idea (repeat of S4E07's): the caption pill has no amber style, so `amber` lines show a cyan pill.

## Final render

`out/S4E09.mp4`: 1080x1920, 30 fps, h264 + AAC, 84.2 s (2,525 frames). Poster `out/S4E09_poster.jpg` =
the bucketed key `((channel_id, bucket), message_id)` over four green gauges under the 100 MB line, ~10 DAYS
tags and the 2023 card (t ≈ 55.1 s). Sheet `out/sheet.png` from the mp4. Rendered once; no other copies.

## Unsure

- "Created at" as two spoken words: a listener should hear the column name; Whisper once heard
  "create it at" in context (see Checks).
- "Even the largest channels" in the voice: the draft says the ~10-day bucket was sized "for the largest
  channels"; the reel doesn't claim every channel uses the same window.
- The 2023 card says "same channel + bucket key, now on ScyllaDB": the draft quotes the 2023 post's
  description (channel + a static time-window bucket); it doesn't say the window is still ten days, so the
  card doesn't either.
- "Discord's imports warned of partitions over 100 MB": the draft says imports produced the warnings; the
  reel doesn't say when or how many.
