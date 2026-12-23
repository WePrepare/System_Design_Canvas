# S6E05 reel: "Remember every change, not just the latest" (event sourcing, Netflix downloads)

Draft: `plan_in_depth/Episodes/S6E05_Netflix_Downloads_Event_Sourcing_DRAFT.md` (draft v0, 2026-12-17).
**Backlog episode**: the draft says Episodes 1–2 of the Netflix post were read once on 2026-12-17 and a person must
still re-read them and approve (draft checklist unticked). The reel is made to the same standard but stays off the
page until that is done.
Source line: K. Casella, P. Avery, R. Reta, J. Breuer, "Scaling Event Sourcing for Netflix Downloads", Episodes 1–2,
Netflix Technology Blog. As of: Sept 2017 (draft §10).
Voice: Kokoro `af_heart`, speed 1.05. 17 lines, 239 caption words, voice 84.9 s.

## Order and how it connects

Hook: you download a film for a flight; its licence has rules (how long, how many devices, how many renewals,
varying by studio); a month later: "why can't I download this again?" (§1) → interview question "how do you store
licences?" → naive answer: one row per licence, update it when it changes (§3) → "Sounds right. Here's where it
slips." → where it breaks: the row says three downloads used; how did it get to three? each update erased the step
before (§1 hook's "counter says 3", §3 diagram, §4 quote; tagged OUR EXAMPLE) → Netflix's stakes: "what would it
take?" to launch in nine months, every member at once; licensing turned stateful; "a maze of restrictions" (§2, §4)
→ what they wanted: look back in time to debug a change in state; a document database was flexible but not
traceable (§4) → the concept named: event sourcing; store the events, not the state (§5 definition) → replay in
order rebuilds the state, replay to any point in time to debug (§5) → command / event (past tense) / aggregate (§5)
→ how Netflix applied it: the five-step flow, the command handler validates against the current state before
events are created (§6) → the cost: replays slow down as history grows, snapshots; events are forever, versioning
(§7, **[ours]**, tagged OUR EXPLANATION; the series only names snapshotting and versioning, §6) → in your
interview (§8) → your turn: a licence renewed by mistake, delete the event or add a new one? (practice question,
**[ours]**, built on §5 "immutable"; answer not given). Next card: S6E07 "Consistent across the planet" (S6E06 is
also backlog).

Cassandra is **not** named anywhere (draft header: not in Episodes 1–2). Data versioning and snapshotting are only
named as what the next post covers (§6), and our own one-line explanation of each is tagged OUR EXPLANATION (§7).

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook | A FILM FOR A FLIGHT. A plain phone screen of our own (an abstract poster, grey title bars, one button). On "download" the button's ring fills ("Downloading…"), on "flight" it turns green "Downloaded" and READY FOR THE FLIGHT appears. On "licence" a card THE LICENCE comes in; its rules pop on their words: How long it lasts / How many devices / How many renewals; tag VARIES BY STUDIO. |
| hook2 | Card "A month later" (calendar shakes, "you want it again"); the phone button turns red "Can't download" with a jolt; a YOU · TO SUPPORT bubble types "Why can't I download this again?". |
| ask | Amber INTERVIEWER bubble types "How do you store licences?" (amber mood); an empty table card TABLE · LICENCES · ONE ROW EACH (id, downloads_used, expires). |
| you | YOU bubble types "One row per licence. Update it when it changes."; on "row" an INSERT chip puts 1 in the cell; on "Update" an UPDATE → 2 chip hits the cell, the old 1 falls away in red, and a SQL block types `UPDATE licences SET downloads_used = 2 WHERE id = 'L-1';` with "-- the old 1 is gone"; on "changes" UPDATE → 3, the 2 falls away, the SQL now says 3 and "-- the old 2 is gone". |
| slip | ✓ SOUNDS RIGHT; on "slips" it dims, the mood turns red, tag OUR EXAMPLE. |
| brk | The 3 cell turns red on "three"; the SQL block gives way to HOW DID IT GET TO 3? and three dashed slots with pulsing "?"; on "erased" the slots go red, tag OVERWRITTEN · NO HISTORY; the post's quote "once the data is mutated you lose valuable context to the cause of the change and what the previous state was". |
| stat | NETFLIX · DOWNLOADS, AS THE POSTS DESCRIBE. Card: a bar fills from EARLY 2016 to LATE NOV 2016 · LAUNCH, "from “what would it take?” to launch"; the 9 pops on "nine" with "months". Card MEMBERS: 60 dim dots all light green at once on "every"; tag EVERY MEMBER · WORLDWIDE · AT THE SAME TIME. |
| stat2 | THE LICENSING SERVICE: STATELESS → switch → STATEFUL (red) on "stateful"; "needed “when all of our existing systems were stateless”". Card "“a maze of restrictions”" · STUDIO RULES: a red maze line draws through chips per device / per member / downloads / renewals / differ by studio / they change. |
| look | WHAT THEY WANTED: a clock whose hand sweeps backwards with a red trail, "◀◀ rewind the licence"; quote card "Given the longevity of the data, we wanted the ability to look back in time to debug a change in state." (Netflix's post), the two phrases light on their words; DOCUMENT DATABASE: FLEXIBLE / NOT TRACEABLE. |
| name | THIS IS CALLED "Event sourcing" (green mood). A STORED STATE card (downloads used 3, ACTIVE); on "state" the 3 is struck through; on "Store" it turns into AGGREGATE · ? and the EVENT LOG · APPEND-ONLY builds, one card at a time: #1 Licence acquired, #2 Played, #3 Licence released, #4 Licence acquired, #5 Licence released, #6 Licence acquired; tag OUR EXAMPLE; the post's definition quote below. |
| replay | A cyan playhead runs down the log; each passed card turns green and the AGGREGATE rebuilds (downloads used 1, 1, 1, 2, 2, 3; status ACTIVE / CLOSED); REBUILT, NOT STORED. **Poster frame** (0.15 s before "Replay": all six green, aggregate 3 · ACTIVE). On "Replay" the playhead jumps back to #4: aggregate 2 · ACTIVE, tag AS OF EVENT #4; quote line "played in order, building up an aggregate view" · replay to any point in time "an excellent debugging tool". |
| parts | THREE PARTS, AS THE POSTS DESCRIBE. COMMAND · A REQUEST types "Renew licence" ("asks for a change · checked before it happens"); on "records" a "renew licence" chip drops into EVENT · A FACT, which reads "Licence renewed", the "ed" lights green on "past", a lock pops ("past tense · immutable · never edited"); AGGREGATE · THE CURRENT STATE: chips acquired / played / renewed → a box "LICENCE L-1 renewed", "built from the stream of events". |
| flow | HOW NETFLIX DID IT, AS EPISODE 2 DESCRIBES: REST service (receives the request) → Aggregate Service (loads aggregate · builds command) → Command Handler (is this change valid?) → Event Handler (applies events → new state) → Repository Service (saves the events) → Event Store (over the backing database). A "renew licence" chip travels down the lane, each node lights as it passes; at the Command Handler its label reads "checking the current state…" then "valid for the current state ✓" with a green check on "valid"; on "events" a "licence renewed" chip appears and runs through Event Handler and Repository into the store, whose fifth slot fills. |
| cost | WHAT IT COSTS, OUR EXPLANATION (amber mood). HISTORY ONLY GROWS: 22 log rows draw in; card "Replay from the start" fills slowly in amber while an amber playhead crawls down the rows, tag ⏳ SLOWER AND SLOWER. On "Snapshots" the log opens and a green SNAPSHOT · SAVED STATE band drops in; card "From a snapshot" fills in under a second over only the rows after it, tag ONLY WHAT'S NEWER. |
| cost2 | Card "Events are forever": a locked "Licence renewed v1" event; "its meaning changes?" on "Changing"; on "versioning" v1 → v2 and tag → VERSIONING; footnote NETFLIX'S EPISODE 2: THE NEXT POST COVERS SNAPSHOTTING AND DATA VERSIONING. |
| intv | IN YOUR INTERVIEW, "Audit trail? “Why is it in this state?”": rows tick on their words: Append immutable events (past tense · append-only · derive the state) / Validate commands first (against the current state) / Snapshots + versioning (fast rebuilds · events that evolve). |
| turn | YOUR TURN, PRACTICE QUESTION (amber). A log #1 Licence acquired, #2 Played, #3 Licence renewed; #3 turns red and jolts, tag BY MISTAKE; a dashed "#4 ?" slot pulses on "add". "Delete the event, or add a new one?"; DELETE #3? / ADD #4? flicker (no answer chosen); TELL ME IN THE COMMENTS; NEXT EPISODE · S6E07 "Consistent across the planet". |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| A film downloaded for a flight; the licence has rules: how long it lasts, how many devices, how many renewals; they vary by studio | §1 Hook |
| A month later: "Why can't I download this again?" (to support) | §1 Hook |
| Naive answer: one row per licence, update it when it changes; the table `licence(id, downloads_used, expires)` | §3 (quoted answer and diagram) |
| The row says three downloads used; how did it get to three? | §1 Hook ("because the counter says 3. How did it get to 3?"), §3 diagram (`downloads_used=3`); the 1 → 2 → 3 updates and the SQL are our illustration, tagged OUR EXAMPLE |
| Each update erased the step before; quote "once the data is mutated you lose valuable context to the cause of the change and what the previous state was" | §4 (quoted) |
| Nine months, from "what would it take?" (early 2016) to launching downloads (late Nov 2016) | §2 stat table |
| Every member worldwide got it at the same time | §2 stat table ("all members worldwide · got the feature at the same time") |
| Licensing had to become stateful, "when all of our existing systems were stateless" | §2 (stateless → stateful), §4 (quoted) |
| Studio rules: "a maze of restrictions": per device, per member, on downloads and renewals, differ by studio, change | §4 |
| "Given the longevity of the data, we wanted the ability to look back in time to debug a change in state." | §4 (quoted) |
| A document database: flexible, but not traceable | §4 |
| Event sourcing: store the events that changed the state, not the state; quote "Instead of persisting the data model itself, you persist the events that lead to a change in the data." | §5 (quoted definition) |
| Events "played in order, building up an aggregate view"; replaying to any point in time is "an excellent debugging tool" | §5 (quoted) |
| Event names acquired, played, released (in the log), renewed (parts, turn) | §6 licence lifecycle (acquired, played, paused, renewed, released) |
| The log's sequence and the aggregate's values (downloads used 1-3, ACTIVE / CLOSED), "as of event #4" | **ours**, an illustration of §5 replay; tagged OUR EXAMPLE |
| Command = a request to change state ("renew licence"); event = an immutable fact in the past tense ("licence renewed"); aggregate = the current state built from the stream of events | §5 three parts |
| The five-step flow: REST service → Aggregate Service (loads the aggregate, builds the command) → Command Handler → Event Handler (applies events → new state) → Repository Service → Event Store (an abstraction over the backing database) | §6 steps 1-5 |
| The command handler checks the change is valid for the current state; only then are events created | §6 step 3, §9 Q3 |
| "If not valid" is not shown as a separate path; the node only says "valid for the current state ✓" | §6 step 3 |
| History only grows, so replays slow down; a snapshot saves the state so you replay only what's newer | §7 point 2, **[ours]**; tagged OUR EXPLANATION |
| Events are forever; changing an old one's meaning needs versioning | §7 point 3, **[ours]**; tagged OUR EXPLANATION |
| Netflix's Episode 2: the next post covers snapshotting and data versioning | §6 (named only; not described) |
| Interview: append immutable, past-tense events and derive state; validate commands first (against the current state); mention snapshots and versioning; "Audit trail? Why is it in this state?" | §8 points 1-3 and its lead-in |
| Your turn: a licence renewed by mistake; delete the event or add a new one? | **[ours]** practice question built on §5 ("immutable"); tagged PRACTICE QUESTION; answer not shown |
| Next episode · S6E07 "Consistent across the planet" | S6E07 draft title; S6E06 is backlog, so skipped (per the brief) |
| Source line: Casella, Avery, Reta, Breuer, Netflix Technology Blog, Episodes 1–2; as of Sept 2017 | §10 |

Generic drawings that are ours and carry no claim: the phone screen and poster, the calendar, the licence id "L-1",
the "…" expiry, the 60 member dots, the clock, the 22 log rows, the v1/v2 badge, the "#4 ?" slot.

Left out on purpose: the "0 fallbacks / If licensing goes down, there is no playback" stat (§2; no room, and it is
about availability, not event sourcing); "paused" (§6, no room in the log); "serving millions of users around the
world in a relatively short time" (§6; "millions" would be a second scale number with no figure behind it); the
bank-statement analogy (§5, [ours]: the log + aggregate shows the same idea); read models (§8 point 4); Cassandra
(not in Episodes 1–2, per the draft header).

## Checks (23 Dec 2026)

- **Final:** `out/S6E05.mp4`: 1080x1920, 30 fps, h264 + aac, **84.9 s** (2,548 frames), no page errors in the render
  log. Poster `out/S6E05_poster.jpg` = 0.15 s before "Replay": the full event log, aggregate rebuilt to 3 · ACTIVE.
- **Voice:** 239 caption words, 84.9 s. Primed `--check`: every line heard as written. Unprompted line-by-line pass:
  every line right apart from the spelling "license" and, in `parts`, "asks for change" (the "a" is very short in
  Kokoro's read; the caption and the primed pass have it). Left as is.
- **Unprompted read-back of the final mp4** (faster-whisper small, no prompt, under the kit lock): the whole script
  word for word, apart from "license"/"licenses" spellings, punctuation, and the same dropped "a" in "asks for a
  change".
- **Loudness:** ebur128 on the mp4: integrated -15.0 LUFS, LRA 1.9 LU.
- **Stills before video:** 34 page stills (two per line) across every beat, then 12 of changed or mid-animation
  beats. Fixed before rendering: the lower half of the naive-row beat was empty for ~5 s (now a SQL UPDATE block
  types under the table, its value changing 2 → 3, "-- the old N is gone"); "REBUILT, NOT STORED" wrapped onto two
  lines and ran into AS OF EVENT #4 (smaller, one line); the aggregate label touched the card edge (shortened to
  AGGREGATE); the maze line ran off into empty space (redrawn through the rule chips, card shortened, shown earlier);
  in the flow, the travelling chips covered the node sub-labels (nodes narrowed to 570 px, chips ride a lane on the
  right, the Command Handler's own label now changes to "checking the current state…" / "valid for the current state ✓").
- **After the render:** the mp4 sheet (every 2.5 s) shows a different picture in every tile, nothing past the 70 px
  margins or out of the y 230–1410 band, captions never covered, no frozen stretch. No re-render was needed.

## Unsure / for a person

- **Backlog:** the draft's promotion checklist (re-read Episodes 1–2 and record each claim) is not ticked. Every
  quote on screen is copied from the draft's quotes, not from the post itself.
- "Netflix went from 'what would it take?' to launch in nine months": the draft's §2 row says nine months from early
  2016 to late Nov 2016; the voice keeps the draft's framing and doesn't claim a fixed deadline.
- "Every member at once" / "every member · worldwide · at the same time" follows §2 ("all members worldwide got the
  feature at the same time").
- "Licensing had to turn stateful, under a maze of studio rules" joins two §4 points into one sentence.
- The hook's "a month later" and the "3" are the draft's own hook example (§1), not Netflix figures; the row, the
  SQL and the log values are tagged OUR EXAMPLE.
- The event log's "downloads used" counting each "licence acquired" is our illustration, not how Netflix counts
  downloads (the posts' licence rules are not described at that level in the draft).
- The interviewer's line "How do you store licences?" is ours, built from §3.

## Kit ideas (not applied: kit/ is shared)

- A short article between two stressed words ("asks for a change") can vanish in Kokoro's read at 1.05; the primed
  check hides it because the prompt contains the word. The unprompted line-by-line pass (as in S6E03's tool) is
  what catches it.
