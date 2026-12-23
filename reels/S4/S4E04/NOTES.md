# S4E04 · How do you number a billion tweets? (Twitter Snowflake: unique IDs)

Draft: `plan_in_depth/Episodes/S4E04_Twitter_Snowflake_Unique_IDs_DRAFT.md` (draft v0, 2026-12-17).
Source line: Twitter, Snowflake README, GitHub twitter-archive/snowflake, branch snowflake-2010 (archived).
As of 2010 (draft §10). Voice: Kokoro `af_heart`, speed 1.05. 18 lines.

S4E01 ended its cost beat on "Still to solve: … globally unique IDs", and showed sequential IDs piling onto one shard;
this episode answers "who hands out the next number once writes are spread over many machines?". The draft's title
says "a billion tweets" as a figure of speech (its writing note: the README gives no tweet counts), so the reel never
says or shows "a billion": the hook is "You hit post. It needs a number no other post will ever have." The closing
question (two generators get the same machine ID) is ours, tagged PRACTICE QUESTION · OURS, and is not answered.
Next episode card: S4E05 "How does Uber find the nearest driver?".

## Order

Hook (your post needs a number nobody else will ever get; one database counts 1, 2, 3; now many machines at once,
none may stop to ask the others) -> interview ("who hands out the next number?") -> naive answers (let the database
count; random UUIDs) -> Twitter's real case (MySQL -> Cassandra, no sequential ID generator) -> what the IDs needed
(10,000+/s per process, 2 ms target, no coordination, time-sortable, under 64 bits) -> where it breaks (central
counter = bottleneck + single point of failure [ours]; UUIDs = 128 bits, no time order) -> the concept named (build
the number from parts: Snowflake) -> the layout (41 time / 10 machine / 12 sequence, lighting bit by bit; 63 bits
fits signed 64 [ours]) -> sizes (≈69 years, up to 1,024 machines, 4,096 per machine before roll-over; ≈4 million/s
in theory vs 10,000+ needed [ours]) -> two machines in one millisecond don't clash -> IDs sort roughly by time
(k-sorted within 1 s, aiming for 10's of ms; a Thrift server in Scala) -> the catch: backwards clocks (refuses until
time passes the last ID; NTP advice) -> the cost (rough order; machine IDs to hand out [ours]; IDs leak time [ours])
-> in your interview -> your turn -> next episode S4E05.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook1 | YOU HIT POST. A post card: its three text lines type in, the Post button presses on "post"; on "number" a dashed ID slot pops with an amber pulsing "?"; on "no other" a wall of 24 small posts pops in, each with its own lit barcode (EVERY OTHER POST · ITS OWN NUMBER); NEVER REPEATED, EVER on "ever" |
| hook2 | ONE DATABASE · IT JUST COUNTS. Three posts on the left, One database (next: n) on the right; on "one", "two", "three" a green packet runs to each post and #1, #2, #3 pop; the counter steps to next: 4; EASY |
| hook3 | MANY MACHINES · ALL AT ONCE. The database splits into six machines M1-M6 (each "next ?"), posts rain into all six; dashed links between them get red ✗s; DATA CENTRE A / B; on "once" the machines turn amber and jitter; NONE MAY STOP TO ASK THE OTHERS |
| ask | Amber mood. INTERVIEWER bubble types "Who hands out the next number?"; four App boxes and one Relational DB · NEXT NUMBER arrive below |
| you | YOU bubble types "Let the database count. / Or random UUIDs."; request dots run App -> DB and its #n counter climbs; LOOKS FINE on "count"; on "UUIDs" a RANDOM UUID · EXAMPLE panel types 9b2f4e71-0c3a-4d58-a6e2-7f13c08d5b94, "No counter to ask · made anywhere" |
| stat | TWITTER · SNOWFLAKE + FROM ITS README · 2010. MOVING: MySQL -> Cassandra with row dots travelling across; on "sequential" a red ✗ SEQUENTIAL IDS under Cassandra and the README quote with its key clause highlighted red |
| needs | Card WHAT THE IDS NEEDED: **10,000+** rolls up on "10,000" (IDs a second per process, at minimum), a One process node streaming ID dots, "Target response: 2 ms · plus network latency"; three rows tick on their words: No coordination between machines / Sortable by time (WITHOUT LOADING THE OBJECTS) / Under 64 bits |
| brk1 | Red mood. WHERE IT BREAKS; YOU: LET THE DATABASE COUNT chip struck on "single". Panel ONE CENTRAL COUNTER + OUR EXPLANATION: six Apps -> one Counter, request dots flowing; on "bottleneck" a queue of amber dots builds, the counter shakes, BOTTLENECK; on "single" a red ✗, every App turns red, SINGLE POINT OF FAILURE · EVERY WRITER WAITS |
| brk2 | Counter panel slides up; YOU: RANDOM UUIDS chip struck on "no". Panel RANDOM UUIDS: THE LIMIT: UNDER 64 BITS dashed frame; on "128" 64 amber bits fill the frame and 64 more red bits land outside it, 128 BITS; three example UUIDs tagged MADE 1ST/2ND/3RD; on "time" they sort by value (SORTED BY VALUE ↓) into 2ND, 3RD, 1ST, tags red, NO TIME ORDER |
| name | Green mood. THE IDEA "Build the number from parts."; an empty 64-cell strip (ONE ID · 64 BITS); blocks Time / Machine / Sequence pop on "parts" and fly into the strip's field positions on "Snowflake"; THIS IS CALLED **Snowflake**, "An ID built from parts, no coordination."; TWITTER · FROM ITS README |
| bits | The strip lights bit by bit: 41 time bits (cyan) on "41", 10 machine bits (violet) on "10", 12 sequence bits (green) on "12"; labels TIME · 41 BITS / MACHINE · 10 / SEQUENCE · 12 with coloured rules; column heads Time (MS · CUSTOM EPOCH), Machine ID (SET PER MACHINE), Sequence (A RUNNING COUNT); panel THE SAME BITS, AS DIGITS · EXAMPLE types each field's 0s and 1s in step with the cells (= machine 7, = 5); then "41 + 10 + 12 = 63 bits · fits a signed 64-bit integer · OUR ARITHMETIC" |
| sizes | Under each column on its word: ABOUT **69 years** (a bar fills 0 -> ≈69 years), UP TO **1,024** machines (a 32×32 grid fills, ■ = ONE MACHINE), PER MACHINE **4,096** IDs before it rolls over (a 64×64 grid fills, PROTECTED WITHIN THE SAME MS); on "rolls" the OUR ARITHMETIC panel: "4,096 per ms × 1,000 ≈ 4 million a second", NEEDED: 10,000+ A SECOND as a tiny amber bar beside a long green one. **Poster** (just before "two") |
| two | Columns fade, the main strip dims. MACHINE 7 · EXAMPLE and MACHINE 12 · SAME MILLISECOND strips mint together; a cyan box round both time fields (SAME TIME BITS), a violet box round the machine fields, which blink (DIFFERENT); NO CLASH · TWO DIFFERENT IDS on "clash" |
| sort | Machine 3 / 7 / 12 send six ID chips (M3 · made +0 ms …) into a list, grouped by machine; on "sort" the list reorders by ID into +0, +1, +2, +3, +4, +6 ms (SORTED BY ID), the times light green in order on "roughly"; SORT BY ID ≈ SORT BY TIME; panel SNOWFLAKE · AS ITS README DESCRIBES IT: "A network service: a Thrift server, written in Scala" / "“k-sorted”: in order within 1 s, aiming for 10's of ms" |
| clock | Amber, THE CATCH: CLOCKS + FROM ITS README. ID generator · MACHINE 7 · EXAMPLE streaming ID chips (MAKING IDS); timeline CLOCK · MILLISECONDS · EXAMPLE (…409-…416) with the clock cursor and a LAST ID marker moving together; on "backwards" (red mood) the clock jumps back to …411 (← BACK 3 MS), the gap to LAST ID shades red, the generator turns red "⏸ Refuses to make IDs" and the stream stops; on "refuses" THE README quote with the refusal highlighted; on "catches" the cursor passes LAST ID, MAKING IDS AGAIN, and KEEP CLOCKS HONEST: Use NTP to keep clocks accurate / Better: an NTP mode that never moves the clock backwards |
| cost | WHAT IT COSTS. Card "Order is only rough" (FROM ITS README): two ID chips (M3 +4 ms, M7 +2 ms) keep swapping places, "Made a few ms apart on different machines: either order", Accepted: they “already don't guarantee in-order delivery”. Card "Machine IDs must be handed out" (OURS): five machines get #1-#5, "10 bits · each generator gets its own · never reused by accident". Card "Every ID leaks its creation time" (OURS): a strip whose time field is scanned, an arrow to a ticking clock "Made at…", "Anyone can read roughly when it was made" |
| intv | Green, IN YOUR INTERVIEW · WHEN THE DESIGN NEEDS UNIQUE IDS ACROSS SHARDS: 1 Rule out one central counter (BOTTLENECK · SINGLE POINT OF FAILURE · UNLESS SCALE IS SMALL) on "rule"; 2 Compare UUIDs with Snowflake (UUID: NO COORDINATION · 128 BITS · NO TIME ORDER / SNOWFLAKE: 64 BITS · TIME ORDER · MACHINE IDS + SANE CLOCKS) on "compare"; 3 Plan for backwards clocks on "plan"; recap card; "On the Canvas: an “ID service” Application Service beside the writers" |
| turn | Amber, YOUR TURN + PRACTICE QUESTION · OURS. Generator A and Generator B, both with a MACHINE ID 7 badge joined by an amber dashed line, SAME · BY MISTAKE; their strips light only the (identical) machine bits; both send IDs to Posts; an amber "?" rocks beside it on "What"; "Same machine ID. What happens?"; TELL ME IN THE COMMENTS; NEXT EPISODE · S4E05 "How does Uber find the nearest driver?" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Hook: every new post needs a number no other post will ever have; on one database it counts 1, 2, 3; now many machines (several data centres) create posts at once and none may stop to ask the others | §1 Hook |
| Interview: "Who hands out the next number?" | §1 (its closing question) |
| Naive answers: let the database count (auto-increment); random UUIDs; diagram of App boxes all calling one "next number" Relational DB | §3 (text + diagram note) |
| Twitter was moving from MySQL to Cassandra; "there is no sequential id generation facility in Cassandra, nor should there be." (voice: "which offers no sequential ID generator") | §4 |
| At least 10,000 IDs a second per process | §2 table, §6 checklist |
| Target response 2 ms, plus network latency (screen only) | §2 table |
| No coordination between machines ("machines generating ids should not have to coordinate with each other") | §4 |
| Sortable by time, without loading the objects | §4 |
| Under 64 bits | §2 table, §4 |
| A central counter is a bottleneck and a single point of failure — tagged OUR EXPLANATION | §4 **[ours]**, §8 point 1 |
| Random UUIDs are 128 bits and don't sort by time | §4 ("Compact"), §8 point 2, §9 Q3 |
| Build the number from parts | §5 heading |
| 41 bits of time (milliseconds, custom epoch), 10 bits machine ID (configured), 12 bits sequence | §5 table |
| 41 + 10 + 12 = 63 bits, fits a signed 64-bit integer — tagged OUR ARITHMETIC | §5 **[ours]** |
| About 69 years of time | §5 table |
| Up to 1,024 machines (32 × 32 grid = 1,024 squares, "■ = one machine") | §5 table, §2 table |
| 4,096 IDs per machine before the sequence rolls over, protected within the same ms (64 × 64 grid = 4,096) | §5 table |
| 4,096 per ms × 1,000 ≈ 4 million a second per machine, in theory; needed 10,000+ — tagged OUR ARITHMETIC | §5 **[ours]** |
| Two machines mint in the same millisecond; their machine bits differ, so no clash | §5 visual note + analogy |
| Time comes first, so IDs sort roughly by time | §5 ("roughly in time order") |
| Snowflake is a network service: a Thrift server written in Scala | §6 |
| "k-sorted": ordered within 1 s (promised), aiming for 10's of ms | §6 |
| If a clock moves backwards, Snowflake refuses to generate IDs until a time after the last time it generated one (quoted on screen) | §6, §7, §9 Q2 |
| Keep clocks accurate with NTP; better, an NTP mode that never moves the clock backwards | §6 |
| Clock jumps back 3 ms, generator paused until the clock passes the last ID (EXAMPLE) | §6 visual note |
| Cost: order is only rough — IDs made a few ms apart on different machines may sort in either order; accepted because they "already don't guarantee in-order delivery" | §7 |
| Cost: machine IDs must be handed out (10 bits, each generator its own, never reused by accident) — tagged OURS | §7 **[ours]** |
| Cost: every ID leaks its creation time — tagged OURS | §7 **[ours]** |
| In your interview: rule out a central counter (bottleneck, SPOF, unless scale is small); compare UUIDs (no coordination, 128 bits, no time order) with Snowflake (64 bits, time ordered, needs machine IDs and sane clocks); say what you do when a clock goes back | §8 points 1-3 |
| Recap: time + machine + sequence = unique, roughly time-ordered 64-bit IDs without coordination, as long as clocks don't run backwards | §9 recap |
| On the Canvas: an "ID service" Application Service beside the writers | §8 Canvas link |
| Your turn: two generators get the same machine ID by mistake — what happens? (not answered) — PRACTICE QUESTION · OURS | ours, built on §7 ("never reuse one by accident") |
| Next episode: S4E05 "How does Uber find the nearest driver?" | task brief (S4E05 title) |

Generic labels that are ours and carry no claim: the post cards and their barcodes, App boxes, M1–M6 and "Data
centre A/B" (the draft's "several data centres"), the example UUID strings and their "made 1st/2nd/3rd" order, the
counter's running "#n", the example bit patterns (time bits seeded, machine 7 / 12, sequence 5 / 0), Machines 3 / 7 /
12 and their "+n ms" IDs, the clock ticks …409–…416 and the 3 ms jump (EXAMPLE), Generators A / B.

Left out on purpose: Instagram's scheme (draft: listed only, not used); the ticket analogy (§5, ours) — the parts
blocks flying into the strip do that job; "a billion" (figure of speech, see above).

## The script as voiced (18 lines, 221 caption words)

hook1: You hit post. It needs a number no other post will ever have. · hook2: On one database, that's easy: one, two,
three. · hook3: But now posts land on many machines at once. · ask: The interviewer asks: who hands out the next number? ·
you: You say: let the database count. Or random UUIDs. · stat: Twitter hit this moving from MySQL to Cassandra, which
offers no sequential ID generator. · needs: They needed at least 10,000 IDs a second per process. No coordination.
Sortable by time. Under 64 bits. · brk1: One central counter? A bottleneck, and a single point of failure. · brk2: Random
UUIDs? 128 bits, and no time order. · name: So build the number from parts. This is Snowflake. · bits: 41 bits of time,
10 of machine ID, 12 of sequence. · sizes: About 69 years, up to 1,024 machines, and 4,096 IDs each before the sequence
rolls over. · two: Two machines, one millisecond? Their machine bits differ, so no clash. · sort: Time comes first, so
the IDs sort roughly by time. · clock: The catch: if a clock runs backwards, Snowflake refuses to work until time catches
up. · cost: The cost? Order is only rough, machine IDs must be handed out, and every ID leaks its creation time. · intv:
In your interview: rule out one counter, compare UUIDs with Snowflake, plan for backwards clocks. · turn: Your turn: two
generators get the same machine ID. What happens? Tell me in the comments.

`say` respellings: "U U I Ds" / "U U I D's" (you, brk2, intv), "My S Q L" (stat), "I D(s)" throughout, and the numbers
spelled out (ten thousand, sixty-four, a hundred and twenty-eight, forty-one, ten, twelve, sixty-nine, one thousand and
twenty-four, four thousand and ninety-six).

## Checks

- **Final:** `out/S4E04.mp4`, 1080x1920, h264 30 fps (2,675 frames) + AAC, **89.2 s**; poster `out/S4E04_poster.jpg`
  = just before "two": Snowflake, the lit 41/10/12 strip, 69 years / 1,024 / 4,096 with their grids, and the OUR
  ARITHMETIC panel; reads on its own. `out/sheet.png` from the mp4.
- **Voice:** three rounds (`_tools/voice_and_check.py`: the kit's `--check`, then an unprompted Whisper pass per line,
  under one heavy lock; log in `_tools/voice_log.txt`). Round 1 was 93.6 s (over 90), so I cut words ("That's", "per
  machine", "central" in intv, "by mistake" in turn), trimmed pauses and the tail. Unprompted mishearings fixed: "same
  millisecond" was heard as "say a millisecond" (now "one millisecond"); "which has no" as "which is no" (now "which
  offers no"); "stops making IDs" as "making ideas" (now "refuses to work"); "so IDs sort" as "so ideas sort" (now "so the
  IDs sort"). Final prompted pass: every line as written. Final unprompted pass: as written apart from "my SQL", "IDS" /
  "UUIDS" capitals and punctuation.
- **Unprompted Whisper on the final mp4** (faster-whisper small, no hint; `_tools/after.py`, log `_tools/after_log.txt`):
  the whole script word for word apart from "UU IDs", "my SQL", "ID s", and **"1096" for "4,096"**. The per-line
  unprompted pass and the prompted pass on the same audio both hear "4,096", so I read it as a whole-file decoding slip
  and did not re-voice.
- **Loudness:** integrated -15.1 LUFS, LRA 2.1 LU.
- **Frozen picture:** ffmpeg freezedetect (noise 0.0005, 1.5 s): none.
- **Stills:** 21 stills of every beat (`_tools/sheetA0-2.png`), then 10 + 6 re-checks of the changed beats
  (`sheetB0`, `sheetC0`). Fixed before the render: the strip labels MACHINE · 10 and SEQUENCE · 12 touched; the column
  sub-labels ran into each other; "next: ?" overflowed the machine boxes; the hook's database beat sat high and the
  machines beat low; the bits beat left the lower half empty (added THE SAME BITS, AS DIGITS panel); the UUID panel sat
  empty through brk1 (now enters with brk2, and the counter panel is centred until then); the cost chips overflowed and
  overlapped while swapping (compact chips, swap in steps, passing above/below); the turn's "same machine ID" pill
  crossed the links (now a dashed line + label between the badges); the poster time landed in the next beat.
- After the first render, the mp4 sheet and poster showed the "41 + 10 + 12 = 63 bits … OUR ARITHMETIC" line about 16 px
  past each 70 px margin; shrunk (measured 147-933 px) and re-rendered to the same file.
- Counters: 10,000+ is hidden until "10,000" and rolls up in 0.5 s from that word; the DB "next: n" / "#n" counters are
  hand-outs, not stats, and start at 1; no equation ever shows a rolling value (63 bits and 4 million appear whole).

## Unsure / for a person

- 89.2 s: inside 60-90 s but near the top.
- "Twitter hit this moving from MySQL to Cassandra" is our framing of §4 ("Twitter was moving from MySQL to Cassandra,
  and there is no sequential id generation facility in Cassandra"); the README is quoted verbatim on screen. No date is
  said; "2010" appears only as the source branch.
- The voice says "Snowflake refuses to work until time catches up"; the README (on screen) says it refuses to generate
  ids until a time after the last time it generated one.
- "About 69 years" is the draft's figure; the bar's "≈ 69 years" end label and "one per millisecond" just restate §5's
  41-bit millisecond time field.
- The 4,096 grid and the "before it rolls over · protected within the same ms" wording follow §5; "4,096 per ms × 1,000
  ≈ 4 million a second" is the draft's [ours] arithmetic and is tagged OUR ARITHMETIC.
- The ID bit patterns, the 3 ms clock jump (§6's visual note) and the machine numbers are examples, tagged EXAMPLE.
- The draft is v0: its checklist (re-trace every claim to the README) is not ticked.
- Kit idea (not applied): Whisper on the whole mp4 can mishear a number that every per-line pass hears right ("1096"
  for "4,096"); after.py could also run per line on the mp4's audio to tell the two apart.
