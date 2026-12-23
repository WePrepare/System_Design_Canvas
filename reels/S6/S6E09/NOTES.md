**BACKLOG EPISODE: keep this reel off the page until a person has re-read the source.** The draft's status is
"Backlog (was a GAP) → proposed for promotion, with a new anchor": Jay Kreps's essay was read once (2026-12-17) by an
automated fetch, and the promotion checklist (re-read and record the claims, record the anchor in the Sources file,
move S6E09 into Season 6) is not ticked.

# S6E09 · Process it tonight, or process it now? (batch vs stream; Lambda vs Kappa, from LinkedIn's experience)

Draft: `plan_in_depth/Episodes/S6E09_LinkedIn_Batch_vs_Stream_Processing_DRAFT.md` (draft v0, 2026-12-17).
Source line: Jay Kreps, "Questioning the Lambda Architecture", O'Reilly Radar, 2 Jul 2014. As of: Jul 2014 (draft §10).
Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 236 caption words, voice.wav 85.8 s.
Next card: S7E01 "Forty-five minutes, five phases" (S6E08–E10 are backlog, so the next watchable episode is S7E01).

The draft asks for an opinion essay to be framed as "Kreps argues…", not as settled fact: the voice says "He argues",
"His alternative", "He suggested calling it", and the screen tags say AS KREPS DESCRIBES IT, HIS ARGUMENT · 2014,
AS KREPS PROPOSED, KREPS'S STEPS.

## Order and how it connects

Hook: a story breaks, the news app must rank it in seconds; then the ranking code changes, recompute everything (§1)
→ interview question: process it tonight, or now? (the episode title) → naive answer: let the events pile up all day,
a nightly batch job crunches the pile (§3 [ours]) → "Sounds right. Here's where it slips." → where it breaks, side by
side: batch results are always hours old; stream it all and never look back, and a bug fix can't reach past results
(§3 [ours]; the BATCH / STREAM table is §5's [ours, summary], tagged OUR SUMMARY) → the usual answer to both, the
Lambda architecture: the same records feed a batch system and a stream system; logic written twice; results stitched at
query time (§4, §2 stats) → Kreps, who helped build LinkedIn's real-time processing, argues keeping both in step is
painful and not fixable (§4, §6) → the concept named: stream only, "Kappa architecture" (§5, §2) → how it works, in his
steps: keep the log in Kafka (e.g. 30 days); a job rewinds by restarting from an earlier offset (§6, callback to
S3E04); start a second job from the start, writing to a new table; when it catches up, switch readers and stop the old
job (§5 steps 1–4) → the cost: storage, LinkedIn kept more than a petabyte of Kafka storage online (§7, §2); replays
need extra capacity, huge recomputations may still suit batch (§7 [ours], tagged OUR READING) → in your interview
(§8) → your turn: the bug is older than your log, how do you fix those results? (practice question, [ours]).

S3E04 (LinkedIn's Kafka paper: the log, offsets, rewind) gets one silent card in the Kappa beat: "Seen in S3E04 · Each
Kafka reader keeps its own offset." The draft links them ("Related: `event-streaming` (S3E04)"; §6 "(S3E04)"). The
reel does not re-tell S3E04.

## Shot list (line id → what is on screen)

| line | on screen |
|---|---|
| hook | A STORY BREAKS. Our drawing of a generic news app (NEWS · TOP STORIES, skeleton rows). On "breaks" a red ● BREAKING story drops in on top and the others slide down. On "rank" a RANKING card: the breaking story's red bar grows while a stopwatch ring fills (no numbers); on "seconds" it climbs to the top, IN SECONDS. On "ranking" a RANKING CODE card `rank(story):` with `- old rule`; on "changes" `+ new rule`, the old one struck, v1 → v2, THE CODE CHANGES. On "recompute" EVERY PAST RESULT: 48 result cells, an amber sweep turns each amber then green, RECOMPUTE EVERYTHING. |
| ask | Amber INTERVIEWER bubble types "Process it tonight, or now?"; with it, a ONE DAY OF EVENTS card: a sun starts along a dotted sky arc, a dashed bin. |
| you | YOU bubble types "Let the events pile up all day. A nightly batch job crunches the pile."; on "events" violet event dots drop into the bin one by one (48), the sun crosses the sky; on "nightly" the sun gives way to a moon, a NIGHTLY BATCH JOB gear appears; on "batch" a RESULTS card; on "crunches" the gear spins fast, the pile turns amber and is pulled into the gear, results rows fill green. |
| slip | ✓ SOUNDS RIGHT on "Sounds"; on "slips" the YOU text is struck through in red (every wrapped line), the bubble and the RESULTS card turn red, red mood. |
| brk | WHERE IT BREAKS. Two cards side by side. BATCH (the whole pile, once a night): amber pile still growing, ☾ NEXT RUN: TONIGHT, results grey; on "hours" HOURS OLD and the results card turns red; the table card (OUR SUMMARY) shows Fresh results · batch ✕ hours old. On "Stream": STREAM (each event as it arrives): cyan dots flow one by one through a spinning job into RESULTS · LIVE, a live bar wobbles; Fresh results · stream ✓ seconds. On "back" small dots leave the job and fade, ✕ NOT KEPT. On "bug" a bug icon in the job (red); on "fix" a FIX V2 chip slides into it (green), Fix the past · batch ✓ just rerun; on "past" the past rows turn red, PAST RESULTS STAY WRONG, stream ✕ can't rerun. **Poster frame** (end of this line). |
| lambda | THE LAMBDA ARCHITECTURE, tag AS KREPS DESCRIBES IT. A strip of 12 record cells (THE SAME RECORDS · NEVER CHANGED, above it). On "both" two cards pop, Batch system (HIGH THROUGHPUT · HOURS) and Stream system (LOW LATENCY · SECONDS), and the stat **2** systems; on "records" violet dots run down both forks; each card lights on its word. |
| twice | On "logic" a code box `def logic(r): ...` COPY 1 in the batch card; on "twice" the same code types into the stream card, COPY 2 · THE SAME LOGIC, both boxes red, stat **2** copies of the logic (red mood). On "stitched" a Merge at query time box with cyan dots running in from both cards; on "query" an App chip below. |
| kreps | JAY KREPS · LINKEDIN, tag HIS ARGUMENT · 2014. Card: generic person icon with a pulsing ring, "Helped build LinkedIn's real-time data processing", USING KAFKA AND SAMZA on "real-time". On "LinkedIn's" BATCH COPY and STREAM COPY code cards (both v1, output bars cyan); on "keeping" the batch copy gets `rule_b(r) + new`, v1 → v2; on "step" the stream copy shows `rule_b(r) old`, its output bar turns red, a pulsing ≠ between them. On "painful" the quote card “…exactly as painful as it seems like it would be. I don't think this problem is fixable.” — JAY KREPS, ON TWO CODEBASES IN STEP; the last sentence glows red and a NOT FIXABLE stamp slams over the copies on "fixable"; then + RUNNING AND DEBUGGING TWO SYSTEMS. |
| name | HIS ALTERNATIVE (green), tag AS KREPS PROPOSED. Diagram: a log strip with a green pulse running along it (THE LOG · KEPT) → Stream system (ONE COPY OF THE LOGIC, spinning) → Output table; a dashed ghost Batch (SECOND COPY). On "only" a red ✕ on the ghost, ✕ NOT NEEDED, stat **1** system, one copy of the logic. On "calling" THIS IS CALLED, and on "Kappa" "Kappa architecture"; then the quote “Maybe we could call this the Kappa Architecture, though it may be too simple of an idea to merit a Greek letter.” — Kreps. |
| keep | HOW IT WORKS, tag KREPS'S STEPS. A KAFKA LOG strip scrolling left (NEW EVENTS → at the right, the oldest fading off the left); Stream job · v1 (LIVE) with its marker at the head, Output table · v1, App readers reading it (cyan line). On "thirty" a green bracket KEPT · SAY 30 DAYS over the strip. On "rewinds" a dashed arc from v1's marker back to a blinking EARLIER OFFSET marker, and the card SEEN IN S3E04 · Each Kafka reader keeps its own offset. Step chips 1 · KEEP THE LOG lit. |
| replay | On "reprocess" chip 2 · REPLAY. On "second" the earlier-offset marker slides to the start of the log and becomes v2 (green): Stream job · v2, REPLAYING FROM THE START; its marker races right, the cells it has read turn green; on "table" New table · v2 fills row by row. |
| switch | v2's marker reaches the head on "catches": ✓ CAUGHT UP, v2 · CAUGHT UP, chip 3 · SWITCH. On "switch" the app's line swings from table v1 to table v2 and turns green. On "stop" v1 stops (grey, its gear still), red ✕ on job v1 and table v1, STOPPED · DELETED, chip 4 · STOP OLD JOB. |
| cost | WHAT IT COSTS (amber). Card Storage for history, REPROCESS N DAYS → KEEP N DAYS OF LOG; ten disk icons light one by one; on "more" "more than a petabyte" (petabyte glows on its word), OF KAFKA STORAGE LINKEDIN KEPT ONLINE · AS THE ESSAY STATES. |
| cost2 | Card Replays need extra capacity, tag OUR READING, MORE PARALLEL WORKERS, TO CATCH UP FAST: six lanes fill at once on "capacity". On "huge": card with a spinning gear, "Huge recomputations / may still suit batch", tag OUR READING · AN ARGUMENT, NOT A PROOF. |
| intv | IN YOUR INTERVIEW · "Analytics or derived data in the design?" Three rows tick on "ask", "Seconds", "Hours": Ask how fresh it must be (SECONDS? OR HOURS?) / Seconds: stream + replay (RETAINED LOG · REPLAY INTO A NEW OUTPUT) / Hours: batch may be simpler (DON'T WRITE THE LOGIC TWICE WITHOUT A REASON). A HOW FRESH? slider wavers, then goes to SECONDS (STREAM ON A RETAINED LOG) and then to HOURS (BATCH). |
| turn | YOUR TURN, tag PRACTICE QUESTION. A log: dashed empty cells NO LONGER KEPT, solid cells under YOUR LOG KEEPS THIS; a results row below. On "older" a red bug drops into the no-longer-kept part, THE BUG STARTED HERE; on "those" the results from there on turn red. "The bug is older than your log. How do you fix those results?" (amber), TELL ME IN THE COMMENTS on "Tell", NEXT EPISODE · S7E01 / Forty-five minutes, five phases on "comments" (amber mood). |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| a news app must rank a breaking story within seconds, and recompute everything when the ranking code changes | §1 Hook |
| naive answer: let events pile up all day, a nightly batch job crunches them | §3 [ours] ("Run everything as nightly batch jobs") |
| batch results are always hours old | §3 [ours] ("Results are always hours old") |
| stream it all and never look back: a bug fix can't reach past results | §3 [ours] ("Run everything as a stream and never look back. Then a bug fix can't be applied to past results.") |
| side-by-side: batch = hours old, just rerun; stream = seconds, can't rerun (naive, nothing kept) | §5 [ours, summary] ("Batch: high throughput, high latency, simple reruns. Stream: low latency, continuous output"), tagged OUR SUMMARY; "can't rerun" is §3's naive stream |
| Lambda: the same (immutable) records feed a batch system and a stream system; logic implemented twice; results stitched at query time | §4 (Kreps's description, quoted) |
| card sublabels HIGH THROUGHPUT · HOURS / LOW LATENCY · SECONDS | §5 [ours, summary] + §8 ("seconds? hours?") |
| **2** systems, **2** copies of the logic | §2 ("2 · systems, and two copies of the logic, in the Lambda architecture") |
| Kreps helped build LinkedIn's real-time data processing, using Kafka and Samza | §6 ("involved in building out the real-time data processing infrastructure at LinkedIn using Kafka and Samza") |
| he argues keeping both in step is painful and not fixable; quote “…exactly as painful as it seems like it would be. I don't think this problem is fixable.” | §4 (quoted) |
| + running and debugging two systems | §4 ("the operational burden of running and debugging two systems is going to be very high") |
| his alternative: stream only; **1** system, one copy of the logic | §2 ("1 · system in Kreps's alternative"), §5 |
| "Kappa architecture" and the quote “Maybe we could call this the Kappa Architecture, though it may be too simple of an idea to merit a Greek letter.” | §5 (quoted) |
| keep the log in Kafka, say 30 days | §5 step 1, §2 ("e.g. 30 days of log retained in Kafka, to be able to reprocess 30 days of data") |
| a job rewinds by restarting from an earlier offset; S3E04 card: each Kafka reader keeps its own offset | §6 ("a stream processor keeps an offset per partition", "changing the consumer's position to go back and reprocess data is as simple as restarting the job with a different offset" (S3E04)) |
| to reprocess, start a second job from the start of the log, writing to a new table | §5 step 2 |
| once it catches up, switch readers over, and stop the old job (and delete the old table: STOPPED · DELETED) | §5 steps 3–4 |
| the four step chips (keep the log, replay, switch, stop old job) | §5 steps 1–4 |
| the cost: storage; reprocess N days → keep N days of log | §7 ("Storage for history. Reprocessing N days means retaining N days of the log.") |
| LinkedIn kept more than a petabyte of Kafka storage online | §2 ("more than a petabyte · of Kafka storage LinkedIn kept online (as stated in the essay)"); checklist: sentence confirmed in the fetched text |
| replays need extra capacity (more parallel workers, to catch up fast) | §7 [ours] ("Bursty capacity. Replay jobs need extra parallelism to catch up quickly"), tagged OUR READING |
| huge recomputations may still suit batch; an argument, not a proof | §7 [ours] ("It's an argument, not a proof. Some workloads (huge historical recomputations) may still fit batch tools better"), tagged OUR READING |
| interview: analytics or derived data; ask how fresh (seconds? hours?); seconds → stream on a retained log, replay into a new output; hours → batch may be simpler; don't write the logic twice without a reason | §8 points 1–4 |
| your turn: the bug is older than your log, how do you fix those results? | **[ours]** practice question built on §7 ("Reprocessing N days means retaining N days of the log") and §6 (HDFS mirroring) / §7 (batch may still fit); tagged PRACTICE QUESTION; answer not given |
| Next episode · S7E01 "Forty-five minutes, five phases" | S7E01 draft title |

Generic labels that are ours and carry no claim: the news app drawing, the story rows and ranking bars, `rank(story)`
with "old rule / new rule", v1 / v2, the 48 result cells, the sun / moon day, the event dots and pile, `def logic(r):`
and `rule_a / rule_b`, the output bars, the disk icons (ten, decorative, no count), the six capacity lanes, the
freshness slider.

No OUR ARITHMETIC tag is needed: no sum or product is shown. The only numbers on screen are the draft's 2, 2, 1 and
30 days, plus step ordinals 1–4 and the version labels v1 / v2. Each stat appears on its word: 2 systems on "both",
2 copies on "twice", 1 system on "only", 30 days on "thirty", "more than a petabyte" on "more". There are no counters.

Left out on purpose: Kreps rejecting the claims that streaming is inherently lossy and that Lambda "beats the CAP
theorem" (§4; a second idea per shot); frameworks that compile to both helping "a little" (§4); HDFS / Hive mirroring
(§6; it is part of the practice question's possible answers, so it is not shown); comparing both output tables, e.g. an
A/B test, before switching (§6); "two outputs for a while" (§7). The kitchen analogy (§5 [ours]) is not used: the
diagram carries the idea.

## Checks (23 Dec 2026)

- **Voice** (`_tools/voice_and_check.py`, log `_tools/voice_log.txt`): one voicing, **85.8 s**, 16 lines, 236 caption
  words. The prompted pass heard every line as written. The unprompted line-by-line pass also matched, apart from
  spellings and punctuation ("30 days", "linked in", "re-computations", "real -time"). Word spans: one glitch only,
  in `switch`, where "and" shares its start with "stop" (60.33 s, 0.05 s span), so the "and" pill is skipped in the
  captions. It was left as is: re-voicing for one skipped pill wasn't worth a heavy job.
- **Stills before video:** every beat once (`_tools/look.py beats`, 32 frames), then 10 stills of the changed beats.
  Fixed before the first render: the arrows into and out of the nightly batch job showed before the job did; the moving
  "not kept" dots ran over their ✕ NOT KEPT label (label moved below the trail); the Lambda record dots ran over THE
  SAME RECORDS label (moved above the strip); the v2 · REPLAYING label ran into v1 · LIVE as v2 neared the head (v2's
  label is now clamped left of v1's); the Kreps quote card was taller than its text; "batch" was orphaned on a line of
  its own in the cost card (now two balanced lines). Poster moved to the batch-vs-stream side-by-side (end of `brk`).
- **First render:** 85.78 s, 1080x1920, 30 fps, h264 + aac, 2,573 frames, no page errors. **mp4 sheet** (every
  2.5 s): a different picture in every tile; nothing past the 70 px margins or outside the y 230–1410 band; captions
  never covered; no number before its word; no counters. Two soft spots, fixed: for about 1.3 s at "process it
  tonight" only the interviewer bubble was on screen (the day card now comes in with the question), and for about 2 s at
  the start of the Kreps beat only a static card showed (the two copies now come in on "LinkedIn's", and the avatar ring
  pulses). Also fixed: the stream copy's output bar was grey instead of cyan before it turns red.
- **Unprompted Whisper on the mp4** (`_tools/mp4_check_log.txt`): the whole script word for word, apart from
  punctuation, "30 days" and "re-computations". The audio is unchanged by the re-render (same voice.wav).
- **Loudness:** ebur128 on the mp4: integrated −15.2 LUFS, LRA 1.8 LU.
- **Final render** (same file, after the three fixes): `out/S6E09.mp4`, **85.78 s**, 1080x1920, 30 fps, h264 + aac,
  2,573 frames, no page errors (`_tools/render_log.txt`). Poster `out/S6E09_poster.jpg` = end of `brk` (23.57 s): the
  Batch and Stream cards side by side (HOURS OLD / PAST RESULTS STAY WRONG) over the OUR SUMMARY table, all four cells
  filled. `EPISODE.poster` points at the same moment. The re-rendered mp4 sheet was checked again: the day card is in at
  "process it tonight", and the two copies are in at "LinkedIn's real-time".

## Unsure / for a person

- **Backlog:** the essay has not been re-read by a person (draft checklist). Every claim follows the draft as written.
- "Jay Kreps helped build LinkedIn's real-time processing" shortens §6's "involved in building out the real-time data
  processing infrastructure at LinkedIn using Kafka and Samza"; the card keeps "real-time data processing" and "using
  Kafka and Samza".
- "He argues keeping both in step is painful, and not fixable" compresses §4's quote about "maintaining code that needs
  to produce the same result in two complex distributed systems"; the on-screen quote is the draft's own words.
- "He suggested calling it the Kappa architecture" follows "Maybe we could call this the Kappa Architecture"; the full
  sentence is on screen.
- "LinkedIn kept more than a petabyte": the essay says "keeps" (present tense, 2014); the voice uses "kept" because the
  reel is as of Jul 2014.
- The "never changed" label on the Lambda records renders §4's "immutable sequence of records".
- The hook's news app is the draft's own hook; that LinkedIn ran a news ranking this way is not claimed anywhere.
- The practice question's expected answers (re-run from a batch copy such as the HDFS mirror, accept it, or keep a
  longer log) are not stated in the draft as such.
