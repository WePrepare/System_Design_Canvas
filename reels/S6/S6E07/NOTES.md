# S6E07 reel: "Consistent across the planet" (Google Spanner: external consistency, TrueTime, commit wait)

Draft: `plan_in_depth/Episodes/S6E07_Google_Spanner_Global_Consistency_DRAFT.md` (draft v0, 2026-12-17).
Source line: J. C. Corbett et al., "Spanner: Google's Globally-Distributed Database", OSDI 2012. As of: 2012 (draft §10).
Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 221 caption words, voice 88.2 s.
Next card: S7E01 "Forty-five minutes, five phases" (S6E08–E10 are backlog, so the next watchable episode is S7E01).

## Order and how it connects

Hook: a transfer commits in Mumbai, a millisecond later London reads the balance (§1) → interview question: can you
guarantee London always sees it? (§1) → naive answer: stamp each transaction with the server's clock, order by
timestamp (§3) → "Sounds right. Here's where it slips." → where it breaks: server clocks drift; Mumbai 5 ms fast,
London accurate; a later London transaction gets an earlier timestamp; readers see effects without their causes (§4,
**[ours]**, tagged OUR EXAMPLE) → the scale: Spanner's design target, millions of machines, hundreds of data centres,
trillions of rows (§2) → the guarantee named: external consistency, with the paper's definition and its "first at
global scale" claim (§4) → TrueTime: admit nobody knows the exact time; `TT.now()` returns an interval [earliest,
latest] guaranteed to contain the true time (§1, §5) → GPS and atomic clocks; ε in production about 1–7 ms, typically
4 ms, a sawtooth (§2, §5) → commit wait: pick a timestamp, hide the commit until `TT.after(s)` (§5, **[ours, the idea
of commit wait]**, tagged OUR EXPLANATION), with the paper's "slows down to wait out that uncertainty" quote → a read
that starts afterwards gets a later timestamp and sees the transfer (§5 "any transaction that starts afterwards must
get a later timestamp", **[ours]**, tagged) → underneath: Paxos groups with leaders, two-phase commit across groups
(§6) → the cost: every commit waits out the uncertainty (§7 "waiting on purpose", **[ours]**, tagged OUR READING; the
wording is §5's "wait out that uncertainty", and the wait is not sized),
special hardware, GPS receivers and atomic clocks, failures cause "excursions" (§7) → in your interview (§8) → your
turn: a data centre's GPS and atomic clocks fail, what happens to its commits? (practice question, **[ours]**, built on
§5 and §7; answer not given).

S5E07 (Uber's move to Cloud Spanner) gets one silent callback card in the scale beat: "Seen in S5E07 · Uber moved to
Cloud Spanner, the later public service" (draft §10: "Google Cloud Spanner is the later public service (see S5E07)").
The reel does not re-tell S5E07.

## Shot list (line id → what is on screen)

| line | on screen |
|---|---|
| hook | A BANK TRANSFER / "One database, two continents". A wireframe globe (our drawing, no map data) turning slowly; glowing dots for London and Mumbai with cards (DATA CENTRE). On "commits" Mumbai turns green, TRANSFER · COMMITTED ✓, a ripple pulses out; a dashed arc to London draws and green dots travel along it. On "millisecond" a chip A MILLISECOND LATER pops beside London; on "reads" the London card turns amber, READS THE BALANCE · ?, and the tag DOES LONDON SEE THE TRANSFER? |
| ask | THE INTERVIEW (amber). INTERVIEWER bubble types "Can you guarantee London always sees it?"; two cards, Mumbai and London, each with a ticking analog SERVER CLOCK (no numbers), chips T1 and T2. |
| you | YOU bubble types "Stamp each transaction with the server's clock. / Order by timestamp."; on "stamp" the chips become T1 · stamped, T2 · stamped; on "Order" a strip ORDER BY TIMESTAMP T1 → T2. |
| slip | LOOKS FINE (green) on "right"; on "slips" both answer lines are struck through in red, the bubble border turns red, Mumbai's clock jumps ahead and turns red, its chip and the order strip turn red, tag UNTIL THE CLOCKS DISAGREE (red mood). |
| brk | WHERE IT BREAKS, tag OUR EXAMPLE. Mumbai and London clocks; Mumbai's hand drifts ahead; on "five" chip +5 MS FAST (red), London ACCURATE (green). Card WHAT REALLY HAPPENED: T1 · Transfer in (Mumbai), then on "later" T2 · Spend it (London) further right, tag T2 REALLY CAME LATER →. Card WHAT THE TIMESTAMPS SAY: on "fast" T1's stamp slides right past T2 (a ghost stays at its real place), bracket +5 MS; on "earlier" T2 turns red, EARLIER STAMP!. |
| brk2 | Red card A READER, IN TIMESTAMP ORDER: 1 Spend it · London, 2 Transfer in · Mumbai; on "causes" the stamp EFFECT WITHOUT CAUSE slams over it. |
| scale | GOOGLE'S SPANNER, tag DESIGN TARGET · THE PAPER. Card SEEN IN S5E07 / Uber moved to Cloud Spanner, the later public service. A globe spinning; stat cards pop on their words: "millions / of machines", "hundreds / of data centres" (on "hundreds" dots light up across the globe and twinkle; no count shown), "trillions / of rows". |
| name | THE CONCEPT (green). Card THIS IS CALLED / "External consistency" on "external"; the paper's claim “…the first system to provide such guarantees at global scale.” THE PAPER'S CLAIM. Card IF T1 COMMITS BEFORE T2 STARTS…: a sweep line runs left to right; T1's bar fills and a green COMMITS line drops on "commits"; T2's bar starts after it, STARTS on "starts"; on "first" the row "T1's timestamp ? T2's timestamp" and a green "<" pops on "smaller". |
| tt | TRUETIME, tag AS THE PAPER DESCRIBES. A time axis with ticks scrolling left; one cyan dot, ONE CLOCK READING; on "admit" the title "Nobody knows the exact time"; on "nobody" the dot jitters, EXACT? NOBODY KNOWS. On "interval" the dot opens into a band with EARLIEST and LATEST ends; a gold TRUE TIME line wanders inside it; on "holds" tag THE TRUE TIME IS ALWAYS INSIDE. Code card types `TT.now() → [earliest, latest]`, AN INTERVAL GUARANTEED TO CONTAIN THE TRUE TIME. |
| gps | WHAT KEEPS IT SMALL, tag AS THE PAPER DESCRIBES. A GPS satellite (on "GPS") and an atom for ATOMIC CLOCKS (on "atomic") send signal dots into the band; the band narrows on "clocks"; ε marked over each half, ε = THE UNCERTAINTY. On "production" a chart card IN PRODUCTION · ε IS A SAWTOOTH draws a sawtooth; "1 ms" pops on "one", "7 ms" on "seven", "4 ms" and a dashed amber line on "four", tag 4 MS MOST OF THE TIME; a dot then rides the sawtooth. No number shows before it is spoken. |
| wait | COMMIT WAIT, tag OUR EXPLANATION. Card Transfer · Mumbai. Row MUMBAI · TT.now(): the band slides right along the axis with the true-time line inside. On "pick" a gold line s drops at the band's latest edge, THE COMMIT'S TIMESTAMP, chip TIMESTAMP S PICKED; on "hide" chip HIDDEN · WAITING with a spinner, and the quote card “If the uncertainty is large, Spanner slows down to wait out that uncertainty.” THE PAPER. Just after "everywhere" the band's earliest edge passes s: the band turns green, TT.AFTER(S) ✓ · SURELY PASSED, the card turns green, ✓ VISIBLE. |
| wait2 | Row LONDON · A READ STARTS AFTERWARDS: London's own band (violet) on the same moving time; the s line continues down, dashed; on "read" a violet line r drops at London's latest edge, THE READ'S TIMESTAMP, right of s. Card r > s / London sees the transfer / A LATER TIMESTAMP · IT READS AFTER THE COMMIT (turns green on "sees"). **Poster frame** (0.3 s after "transfer"). |
| paxos | HOW SPANNER DOES IT, tag AS THE PAPER DESCRIBES. Two rings of five servers, PAXOS GROUP · SHARD 1 and SHARD 2. On "leaders" crowns drop on each ring's top server, amber dots run from each leader to its four replicas, tag WRITES GO THROUGH EACH GROUP'S LEADER. On "two-phase" a dashed arc joins the two leaders and a dot runs it in a loop: 1 · PREPARE (amber) → back (1 · PREPARED ✓) → 2 · COMMIT (green). Card ONE TRANSACTION · TWO SHARDS · OUR EXAMPLE: Account A · shard 1, Account B · shard 2, tag TWO-PHASE COMMIT ACROSS GROUPS. |
| cost | WHAT IT COSTS (amber). Card Waiting on purpose, tag OUR READING, ONE COMMIT · TIME →: a cyan THE WORK bar, then on "waits" an amber COMMIT WAIT segment grows (pulsing) until "uncertainty", bracket UNCERTAINTY, WAITED OUT on "out" (no length is given). Just after "uncertainty": card Special hardware / IN THE DATA CENTRES: a rack, then GPS RECEIVERS (on "special") and ATOMIC CLOCKS (on "hardware") with signal dots into the rack; line Failures can cause “excursions” from the normal uncertainty. THE PAPER. |
| intv | IN YOUR INTERVIEW: three cards tick on "name", "Consensus", "order" (the latest one pulses): Name the guarantee (EXTERNAL CONSISTENCY? SERIALIZABLE? AND WHY) / Consensus per shard (PAXOS OR RAFT · TWO-PHASE COMMIT ACROSS) / How you order time (TIMESTAMP AUTHORITY · HYBRID CLOCKS · TRUETIME-STYLE · WHAT DISTANCE COSTS). |
| turn | YOUR TURN, tag PRACTICE QUESTION. A data centre rack linked to a GPS satellite and an atom; on "fail" both go grey with red ✕ and the links turn red-dashed; the band below turns amber and pulses; "ε = ? · COMMITS = ?" on "What". "GPS and atomic clocks fail. / What happens to its commits?" (amber), TELL ME IN THE COMMENTS on "Tell", NEXT EPISODE · S7E01 / Forty-five minutes, five phases on "comments" (amber mood). |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| a transfer commits in Mumbai; a millisecond later London reads the balance; can you guarantee London always sees it? (§1: "can you guarantee London sees the transfer, every time") | §1 Hook |
| naive answer: stamp each transaction with the server's clock, order by timestamp | §3 |
| server clocks drift; Mumbai's clock 5 ms fast, London's accurate; a transaction that really happened later in London gets an earlier timestamp; ordering by timestamp puts the later event first; readers could see effects without their causes | §4, **[ours]** (draft §10: "the clock-drift example … [ours]"); tagged OUR EXAMPLE |
| T1 "Transfer in" and T2 "Spend it", the reader's list | our illustration of §4's "effects without their causes"; tagged OUR EXAMPLE |
| Spanner's design target: millions of machines, hundreds of data centres, trillions of rows | §2 (stat callouts, "design target"); tag DESIGN TARGET · THE PAPER |
| S5E07: Uber moved to Cloud Spanner, the later public service | §10 ("Google Cloud Spanner is the later public service (see S5E07)"), S5E07 |
| external consistency: if T1 commits before T2 starts, T1's commit timestamp is smaller than T2's | §4 (quoted definition) |
| "…the first system to provide such guarantees at global scale" (the paper's claim) | §4 (quoted) |
| nobody knows exactly what time it is; admit the uncertainty | §1, §5 heading |
| `TT.now()` returns an interval [earliest, latest] guaranteed to contain the true time; ε is the half-width, the uncertainty | §5 |
| GPS and atomic clocks keep the uncertainty small | §5 (quoted "multiple modern clock references (GPS and atomic clocks)") |
| in production ε is about 1 to 7 ms, a sawtooth; typically 4 ms / "4 ms most of the time" | §2, §5 (quoted) |
| commit wait: pick a timestamp, hide the commit until that time has surely passed everywhere (`TT.after(s)`) | §5, **[ours, the idea of commit wait]**; tagged OUR EXPLANATION |
| "If the uncertainty is large, Spanner slows down to wait out that uncertainty." | §5 (quoted) |
| a read that starts afterwards gets a later timestamp (r > s), so it sees the transfer | §5 ("any transaction that starts afterwards must get a later timestamp", **[ours]**) applied to §1's read; tagged OUR EXPLANATION |
| s drawn at the interval's latest edge, r at London's latest edge, band widths and speeds | our illustration; no figure is claimed |
| data sharded across Paxos groups; each group's writes go through its leader | §6 |
| transactions across groups use two-phase commit (over Paxos) | §6 |
| prepare / commit phases on the 2PC arc; "Account A · shard 1 / Account B · shard 2" | generic two-phase commit labels; the accounts are our example (tagged) |
| the cost: every commit waits out the uncertainty (bracket UNCERTAINTY, WAITED OUT) | §7 ("waiting on purpose", **[ours, reading the paper's mechanism]**), worded with §5's quote "wait out that uncertainty"; tagged OUR READING. The wait is deliberately not sized: it lasts until the whole interval has passed, so it is not ε (coordinator review) |
| special hardware: GPS receivers and atomic clocks in the data centres; failures can cause "excursions" from the normal uncertainty | §7 |
| interview: name the guarantee (serializable / external consistency, and why); consensus groups per shard (Paxos/Raft), two-phase commit across shards; how you order transactions (timestamp authority, hybrid clocks, TrueTime-style bounded clocks); what it costs (write latency across distance) | §8 points 1–4 |
| your turn: a data centre's GPS and atomic clocks fail, what happens to its commits? | **[ours]** practice question built on §5 (the references keep ε small; Spanner waits out large uncertainty) and §7; tagged PRACTICE QUESTION; answer not given |
| Next episode · S7E01 "Forty-five minutes, five phases" | S7E01 draft title |

Generic labels that are ours and carry no claim: the globe wireframe and the dot field (illustration; no count), T1 /
T2, s and r, "Data centre", the clocks (no numbers on them), "Account A / B", "shard 1 / 2", the five-server rings
(the draft's own visual note: "circles of 5 replicas").

No OUR ARITHMETIC tag is needed: no sum or product is shown; every number on screen (5 ms, 1 ms, 7 ms, 4 ms) is the
draft's.

Left out on purpose: the 10-second leader leases, the lock table and two-phase locking, automatic resharding, the
3–5 data centres most apps use, F1's five replicas across the US, lock-free read-only transactions and atomic schema
updates, "logged twice out of expediency", and cross-region write latency [ours] (all §6–§7; no room in 90 s without a
second idea per shot; cross-region cost survives as the interview row's WHAT DISTANCE COSTS).

## Checks (23 Dec 2026)

- **Final:** `out/S6E07.mp4`: 1080x1920, 30 fps, h264 + aac, **88.20 s** (2,646 frames), no page errors in the render
  log (`_tools/render_log.txt`). Poster `out/S6E07_poster.jpg` = 63.51 s (0.3 s after "transfer" in
  `wait2`): the green commit card ✓ VISIBLE, the s line with TT.AFTER(S) ✓, London's band with r right of s, and the
  card r > s · London sees the transfer. `EPISODE.poster` points at the same moment, so a re-render makes the same poster.
  (The first poster, 0.9 s after "everywhere", fell in the pause between lines with the lower half empty; it was
  replaced by the frame from the mp4 rather than re-rendering the video.)
- **Voice** (`_tools/voice_and_check.py`, log `_tools/voice_log.txt`): three voicings. The first ran 95.0 s (over the
  90 s cap), and its prompted pass lost "Clocks drift." and the first gps sentence (their words would have shared one
  timestamp). Trimmed and reworded ("Server clocks drift.", the gps line rebuilt, shorter cost line): 89.5 s, but the
  prompted pass lost "Its guarantee: external consistency" (5 words on one timestamp). Third voicing ("Its guarantee is
  called external consistency", shorter ask and interview lines, pauses 0.3 s): **88.9 s, 224 caption words, every
  line heard as written in the prompted pass, no word with a shared, zero or over-long span**. The unprompted
  line-by-line pass matches apart from spellings: "time stamp", "True time", "data centers", "PAXOs", "it is surely
  passed" for "it has surely passed", "Google Spanner" for "Google's Spanner".
- **Stills before video:** every beat once (`_tools/look.py beats`, 32 frames), then 7 + 6 stills of the changed beats.
  Fixed: zero-width bars showed their 2 px borders as stray vertical lines (the T1/T2 bars in `name`, the COMMIT WAIT
  bar in `cost`); the Paxos ring circles were filled black (SVG default fill); the A MILLISECOND LATER chip sat on the
  London card (now beside the London dot); both city cards said their own name twice (now DATA CENTRE); the dashed s
  line ran through the s label, the TT.after tag and the London row label (now starts below the tag; London label
  right-aligned); the paper's-claim and "excursions" source tags wrapped mid-line (now on their own line); the gps
  chart came in late, leaving the lower half empty for about 2.5 s (now on "uncertainty"); the transaction card in
  `paxos` was taller than its content.
- **mp4 sheet** (`out/sheet.png`, every 2.5 s): a different picture in every tile; nothing past the 70 px margins or
  outside the y 230–1410 band; captions never covered; no digit shows before it is spoken (+5 ms on "five", 1 / 7 / 4 ms
  on their words, millions / hundreds / trillions on theirs); no rolling counters at all. The emptiest moments are the
  0.35 s scene fade-ins at "Then commit wait" and "The cost". Something moves throughout: the turning globe, dots on
  the arc, ticking clocks, typing, the drifting clock hand and sliding stamp, the spinning globe and twinkling dots,
  the sweep line, scrolling ticks and the wandering true-time line, signal dots, the sawtooth and its rider dot, the
  sliding uncertainty bands, the spinner, leader-to-replica dots and the two-phase-commit dot, the pulsing commit-wait
  bar, signal dots into the rack, the pulsing interview row, the dashed failing links and the pulsing band.
- **Unprompted Whisper on the mp4** (`_tools/mp4_check_log.txt`): the whole script word for word, except spellings
  ("Google Spanner", "True time", "PAXO's", "data centers", "it is surely passed") and one slip in the continuous pass:
  "hundreds of data centres" came back as "**Trillions** of data centers, trillions of rows". Checked on its own
  (`_tools/segment_check.py 25.4 31.8`, log `_tools/segment_check_log.txt`): the mp4's audio for that line is heard
  as "millions of machines, hundreds of data centers, trillions of rows" ("hundreds" at 28.70 s), in plain and
  word-timed passes, as both line-level voice checks heard it. It is a repetition slip of the long pass, not the audio;
  the line was left as is.
- **Loudness:** ebur128 on the mp4: integrated −15.1 LUFS, LRA 1.7 LU.

- **Coordinator review fix (same day):** the cost line said "every commit waits about as long as the uncertainty" and
  the bracket "≈ THE UNCERTAINTY"; since the reel defines the uncertainty as ε and the wait lasts until the whole
  interval has passed (about twice ε in the paper), that understated the cost. Now "The cost: every commit waits out
  the uncertainty, and it needs special hardware." and the bracket UNCERTAINTY, WAITED OUT (one line, centred under the
  bracket); anchor moved to "out". Re-voiced: **88.2 s**, every line heard as written in the prompted pass, no shared or
  odd word spans. Stills of the cost beat re-checked; re-rendered to the same file (88.20 s, 1080x1920, 30 fps, no page
  errors); poster made by the render at the same moment (`EPISODE.poster`); mp4 sheet re-checked. Unprompted Whisper on
  the cost line cut from the mp4 (`_tools/segment_check.py 68.5 73.5`): "The cost, every commit waits out the
  uncertainty, and it needs special hardware." The earlier whole-mp4 read-back and loudness above are from the 88.87 s
  render; only the cost line changed.

## Unsure / for a person

- The interviewer's question "can you guarantee London always sees it?" shortens §1's "can you guarantee London sees
  the transfer, every time, without making the whole world wait?" (the "without making the world wait" half comes
  back as the cost beat).
- "Its guarantee is called external consistency": the draft frames external consistency as "the paper's goal" and
  quotes the paper's claim that Spanner is "the first system to provide such guarantees at global scale"; the reel
  calls it Spanner's guarantee on that basis.
- The voice says "the uncertainty in production is about one to seven milliseconds, typically four"; the screen keeps
  the paper's own wording "4 ms most of the time". Draft §2 has "typically about 4 ms", §5 "4 ms most of the time".
- In the commit-wait picture the timestamp s sits at the interval's latest edge and the wait lasts until the earliest
  edge passes it. The draft only says "picks a timestamp, then waits until that timestamp has definitely passed
  everywhere"; placing s at the latest edge is our drawing (it is what makes "anything that starts afterwards gets a
  later timestamp" hold in the picture). No wait length is shown.
- "Spend it" as the later London transaction is our illustration of "effects without their causes" (§4 [ours]).
- The practice question's expected answer (uncertainty grows, so commits wait longer) is not stated in the draft as
  such; it follows from §5 ("If the uncertainty is large, Spanner slows down to wait out that uncertainty") and §7.
- The draft is v0 and its source checklist is not ticked yet; every claim here follows the draft as written.

## Kit ideas (not applied: kit/ is shared)

- `voice.py` silently gives every word of a line one timestamp when the prompted Whisper pass drops the start of the
  line (twice here). A warning in its output when several words share a start time would catch it before stills.
- `render.py video` takes the poster from `EPISODE.poster`; a `render.py poster` command that grabs that frame from the
  existing mp4 would let a poster be moved without a full re-render.
