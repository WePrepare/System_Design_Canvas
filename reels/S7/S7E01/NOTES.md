# S7E01 reel: "Forty-five minutes, five phases" (the interview framework)

Draft: `plan_in_depth/Episodes/S7E01_Interview_Framework_Five_Phases_DRAFT.md` (draft v0, 2026-12-17). First reel of
Season 7, "Interview mastery": no new concept, just how to run the round.
Source line: Rick Reed, "That's 'Billion' with a 'B': Scaling to the next level at WhatsApp", Erlang Factory SF,
7 Mar 2014, plus "Phase times are ours" (the draft's header: the phases and timings come from the M08 module plan
§2.2, the Canvas's own interview round, not from the talk). As of: 7 Mar 2014 (draft §10).
Voice: Kokoro `af_heart`, speed 1.05. 15 lines, 205 caption words, voice 87.8 s. `say` respellings only for numbers
("45", "4/3/10/6/4", "27", "2014", "40 billion", "460,000", "10x", "150").
Next card: S7E02 "Design a chat system" (series plan row S7E02).

## Order and story

The brief's story: a candidate who jumps straight to boxes and runs out of time, then the same interview replayed
on a clock split into the five phases, each phase filling its slice while the design grows on a whiteboard.

Hook: "Design WhatsApp", 45 minutes, a blank whiteboard (§1) → the naive run: most people panic and draw a database,
talk while they draw and hope (§1, §3), while a 45:00 clock runs down → where it breaks, tagged OUR READING: no
questions, wrong product; no numbers, wrong size; time runs out before scale and failures (§3 **[ours]**) → the people
who do well do the same five things in the same order every time (§1) → the clock: Clarify 4, Estimate 3, Design 10,
Scale 6, Failures 4 (§2) → 27 minutes of structure, the rest of the 45-minute slot is intros, follow-ups and your
questions (§2 **[ours]**, tagged OUR ARITHMETIC) → the replay, tagged OUR WORKED EXAMPLE (§4, §10: "the worked-example
answers ... are [ours]"), phase by phase on the ring clock: clarify questions and the written answers, the 2014
givens and the per-second sum, the talk's parts, scale out + partition with the talk's 150 chat servers at about a
million phones each, two failures with the talk's write-back cache → WhatsApp's four habits from the talk, mapped
onto the phases (§5) → the cost: rough edges, say so out loud (§7 **[ours]**, tagged OUR ADVICE) → in your interview
(§8) → your turn: which phase do candidates skip most often? (§9 Q1; its answer, estimation, is not given).

How the earlier reels' "In your interview" beats fit: the replay is one interview with every phase in it; the
Estimate phase carries a "↩ S1E05 · the estimation recipe" callback (§4.2: "Use S1E05's recipe"). No other episode
is named, because the draft names no other.

## Shot list (line id → what is on screen)

| line | t (s) | on screen |
|---|---|---|
| hook | 0.40 | SYSTEM DESIGN ROUND (amber). INTERVIEWER bubble types "Design WhatsApp."; a TIME LEFT card pops on "45" showing 45:00; the whiteboard slides in (NOTES column with empty dashed lines, a drawing area); on "blank" the faint words BLANK WHITEBOARD pulse; an amber marker dot blinks on the empty board. |
| naive | 4.08 | The clock starts counting down (true mm:ss, sped up). On "panic" the marker jitters; on "database" a Database box draws itself first (stroke drawing, the marker riding the stroke); on "talk" a Server box and its link, on the second "draw" a Cache box, on "hope" a Load balancer; a YOU bubble types "So, a database. Then a server, a cache…"; tag HOPE THEY LIKE IT. The notes stay empty. |
| brk | 8.43 | Red mood, tag OUR READING. On "questions" QUESTIONS: NONE in the notes and a pill Clarify · SKIPPED; on "product" WRONG PRODUCT beside the boxes (they turn red); on "numbers" NUMBERS: NONE and Estimate · SKIPPED; on "size" WRONG SIZE beside the red Database; on "time" Design · BOXES ONLY; the clock reaches 00:00 on "runs" (red, TIME'S UP, pulsing); on "scale" and "failures" Scale · NO TIME and Failures · NO TIME. |
| name | 15.07 | THE PEOPLE WHO DO WELL (green). An empty ring (the clock face); on "five" the centre shows 5 / PHASES and five rows drop in, in order: 1 Clarify, 2 Estimate, 3 Design, 4 Scale, 5 Failures, each with what you produce (§2 table); tag SAME ORDER · EVERY TIME on "order"; on "every" a highlight runs down the rows in a loop. |
| clock | 19.10 | Each phase name lights its row; its slice sweeps into the ring (sized by its minutes), the hand riding the sweep; its "N min" chip pops on its number word; the centre shows that phase's minutes (no number before it is said). |
| rest | 24.91 | On "27" the centre shows 27 / MINUTES with OUR ARITHMETIC; the hand laps the full ring; bar THE 45-MINUTE SLOT fills with the five phase colours to 27/45, label "Five phases · 27 min" + OUR ARITHMETIC; on "rest" the hatched remainder and THE REST; "Intros," "follow-ups," "your questions" pop on their words. **Poster frame** (0.1 s before the line ends). |
| clar | 29.93 | SAME INTERVIEW · REPLAYED, tag OUR WORKED EXAMPLE. Top: a small ring clock with all five slices drawn faint; a panel (SAME QUESTION / Design WhatsApp, then PHASE 1 OF 5 / Clarify / 4 MIN / YOU PRODUCE …). From "Clarify" the hand sweeps slice 1 and the centre counts down 4:00 → 0:00. The board: YOU ASK bubbles pop on their words ("One-to-one or groups?", "Media?", "Delivery receipts?", then "Online status?", "How many users?"); the notes type the questions as they're asked; on "Write" each bubble gets a ✓, tag ← WRITTEN IN THE NOTES, and the answers type into the notes in green: 1:1 + group text / under 1 s, online / offline: stored until delivered (OUR EXAMPLE). |
| est | 35.40 | Phase 2 of 5, Estimate, 3 MIN, countdown 3:00 → 0:00. Card GIVENS · THE TALK, 2014: "40 billion / messages out a day" on "40"; "÷ 86,400 seconds in a day" on "day"; "≈ 460,000 / messages out a second" + OUR ARITHMETIC on "460,000"; "Peak: 712,000 out a second · the talk"; chip ↩ S1E05 · THE ESTIMATION RECIPE. The notes type 19B in / day, 40B out / day, 147M connections, 40B ÷ 86,400 (OUR ARITHMETIC), ≈ 460K out / s, peak 712K out / s. |
| des | 42.59 | Phase 3 of 5, Design, 10 MIN. The card gives way to the diagram: three phones on "phones"; Chat servers (persistent connections) on "chat"; links and dots flowing both ways on "connected"; Offline storage (until delivered) on "Offline", a message dot drops into it and waits on "wait"; SERVICES Account / Profile / Push / Group after "storage"; mms · MEDIA with a dashed link and a violet dot on "Media"; tag PARTS THE TALK'S SYSTEM OVERVIEW NAMES. |
| scale | 49.96 | Phase 4 of 5, Scale, 6 MIN. Tag INTERVIEWER: "TRAFFIC 10×." on "traffic"; six more phones on "10x"; on "Add" the one Chat servers box becomes three Chat · server boxes (each phone links to one, more dots); on "partition" four amber shards under Offline storage, tag PARTITIONED; on "150" ~150 CHAT SERVERS + THE TALK · 2014; on "million" ~1M PHONES EACH. |
| fail | 58.10 | Phase 5 of 5, Failures, 4 MIN (red mood from "dies"). On "dies" the middle chat server turns red with ✕, its phones' links go red and dashed; on "reconnect" they swing to the other two servers (green), tag PHONES RECONNECT TO OTHERS; on "Storage" it turns amber, SLOW, and a backlog of amber dots piles up above it; on "write-back" a Write-back cache box appears and the backlog moves into it, dots flow fast into the cache and on; on "absorb" (green mood) the cache turns green, quote “CAN ABSORB OVERLOADS VIA SYNC DELAY” / THE TALK. The ring fills completely; the centre shows ✓ / DONE at the end. |
| habits | 65.89 | WHATSAPP'S FOUR HABITS, tag AS THE TALK NAMES THEM. A row of the five phase pills; four dim cards appear at once, then fill on their words: Decouple (isolate bottlenecks · prefer asynchrony → DESIGN, FAILURES), Parallelize (spread work over workers and partitions → SCALE), Optimize / patch (find the real bottleneck, fix that → SCALE), Monitor / measure ("bottlenecks show as backlog" → FAILURES); the mapped phase pills glow as each card lands. |
| cost | 71.74 | WHAT IT COSTS YOU (amber), tag OUR ADVICE. "Rough edges, everywhere." on "rough"; the WhatsApp design in miniature, every box dashed amber with ROUGH tags, dashed links crawling. On "Say" a YOU · OUT LOUD bubble types "I'd go deeper here, given time."; THE CLOCK MOVES ON: a phase bar with the hand moving from Design into Scale. |
| intv | 76.45 | IN YOUR INTERVIEW. Card TOP OF THE BOARD types "CLARIFY · ESTIMATE · DESIGN · SCALE · FAILURES" on "write", then a phase bar with a dot running along it. Three rows tick on "write", "Keep", "Move" (the latest pulses): Write the five phases first (at the top of the board · before you start) / Keep your notes visible (questions · answers · numbers) / Move on when time's up (come back if there's time). |
| turn | 81.84 | YOUR TURN, tag PRACTICE QUESTION. The five-phase ring with the phase names around it; on "which" a big amber "?" in the centre and one slice lit, the hand hopping from phase to phase every half second and never settling; "Which phase do candidates skip most often?" (amber); TELL ME IN THE COMMENTS on "Tell"; NEXT EPISODE · S7E02 / Design a chat system on "comments" (amber mood). |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| "Design WhatsApp." 45 minutes, a blank whiteboard | §1 |
| Most people panic and draw a database | §1 |
| They talk while they draw, and hope (tag HOPE THEY LIKE IT) | §3 ("Start drawing. Talk while you draw. Hope the interviewer likes it.") |
| No questions → wrong product; no numbers → wrong size; time runs out before scale and failures | §3, **[ours]**; tagged OUR READING |
| The naive boxes (load balancer, server, cache, database), the YOU line, SKIPPED / BOXES ONLY / NO TIME pills | our illustration of §1 and §3; no fact claimed |
| The 45:00 clock counting to 00:00 | §1 (45 minutes); the clock only shows true mm:ss of one 45-minute countdown, sped up |
| People who do well do the same five things, in the same order, every time | §1 |
| Clarify 4 min, Estimate 3, Design 10, Scale 6, Failures 4 | §2 table (from M08 §2.2; I checked M08 §2.2 reads 4 / 3 / 10 / 6 / 4) |
| What each phase produces (row and panel text) | §2 table, "What you produce", word for word |
| 27 minutes of structure; the rest of a 45-minute slot goes on intros, follow-ups and your questions | §2, **[ours]**; tagged OUR ARITHMETIC (the reel never shows the remainder as a number) |
| Ring slices sized 4:3:10:6:4 | §2 (proportions of the draft's minutes) |
| Replay countdowns 4:00 → 0:00, 3:00 → 0:00, 10:00, 6:00, 4:00 | §2; each phase's own minutes counting down while its slice fills, so every reading is a true time |
| Clarify questions: one-to-one or groups? media? delivery receipts? online status? how many users? Write each answer down | §4.1 |
| Answers: 1:1 + group text; under 1 s when online; offline: stored until delivered | §4.1 worked example, **[ours, as a candidate would ask]**; tagged OUR EXAMPLE |
| 2014 givens: 19 billion in, 40 billion out a day; 147 million connections | §4.2 (Reed, slide 4), §6 |
| 40B ÷ 86,400 ≈ 460,000 out a second | §4.2, **[ours]**; tagged OUR ARITHMETIC (card and notes) |
| Peak 712,000 out a second (the talk) | §4.2, §6 |
| ↩ S1E05 · the estimation recipe | §4.2 ("Use S1E05's recipe") |
| Phones hold a persistent connection to chat servers; offline messages go to offline storage; supporting services (account, profile, push, group); media through separate mms servers | §4.3 (the talk's "System Overview" slide names chat, Account, Profile, Push, Group, mms, offline storage); tag PARTS THE TALK'S SYSTEM OVERVIEW NAMES |
| "Traffic 10x." | §4.4 (the interviewer's prompt) |
| Add chat servers; partition storage | §4.4, **[ours]** (and the talk's own partitioning, §4.4); under OUR WORKED EXAMPLE |
| About 150 chat servers, about a million phones each (2014) | §4.4, §6 (slide 10); tags ~150 CHAT SERVERS, ~1M PHONES EACH, THE TALK · 2014 |
| A chat server dies: its phones reconnect to others | §4.5 (worked example, ours by §10); under OUR WORKED EXAMPLE |
| Offline storage is slow: a write-back cache "can absorb overloads via sync delay" | §4.5 (quoting the talk); tag THE TALK |
| Four habits: decouple, parallelize, optimize / patch, monitor / measure | §5 (Reed, slide 12); tag AS THE TALK NAMES THEM |
| Habit lines: isolate bottlenecks, prefer asynchrony; spread work over workers and partitions; find the real bottleneck and fix that; "bottlenecks show as backlog" | §5 |
| Habit → phase mapping: Decouple → Design, Failures; Parallelize → Scale; Optimize → Scale; Monitor → Failures | §5 ("They fit the phases") |
| The cost: rough edges; say it out loud: "I'd go deeper here, given time" | §7, **[ours]**; tagged OUR ADVICE |
| The clock moves on (phase bar, hand from Design into Scale) | §8.3 ("Move on when the time for a phase is up") |
| Write the five phases at the top of the board before you start; keep the notes visible (questions, answers, numbers); move on when time's up, come back if there's time | §8 points 1–3 |
| Your turn: which phase do candidates skip most often? | §9 Q1 (answer, estimation, not given); tagged PRACTICE QUESTION |
| Next episode · S7E02 "Design a chat system" | `Series_System_Design_IRL.md` S7E02 row |

Generic labels that are ours and carry no claim: the phone icons and their count, "Chat · server" ×3 (the
illustration of "more chat servers"; the count claim is only the tag ~150), the four partition shards (the draft's
16 partitions are not drawn as a count), the backlog dots, ROUGH tags, the dot speeds.

Left out on purpose: the doctor analogy (§5, ours; no room); 465M monthly users, 230K logins/sec, 342K in/sec, ~550
servers, ~250 mms servers, 11,000 cores, the ~10-person team (§6; one idea per shot); "numbers can be wrong if the
method is right" (§7 second point); "where most of the marks are" (§3 [ours], a claim we couldn't show); the 16
partitions and 2–32 service partitions as numbers (§4.4); §9 Q2 and Q3.

## Checks (23 Dec 2026)

- **Final:** `out/S7E01.mp4`: 1080x1920, 30 fps, h264 + aac, **87.8 s** (2,635 frames), no page errors in the render
  log (`_tools/render_log.txt`). Poster `out/S7E01_poster.jpg` = 0.1 s before the end of "rest" (`EPISODE.poster`): the
  five-phase ring at 27 MINUTES (OUR ARITHMETIC), the five rows with their minutes and what each produces, and the
  45-minute slot bar with the rest named.
- **Voice** (`_tools/voice_and_check.py`, log `_tools/voice_log.txt`): two voicings. The first ran 92.4 s (over the
  90 s cap), and the unprompted pass heard "WhatsApp's own four habits fit" as "What's AppZone for Habits Fit?".
  Trimmed (shorter hook, design, scale and interview lines, "Replay it.", tighter pauses) and reworded the habits line
  ("The WhatsApp talk names four habits that fit"): **87.8 s, 205 caption words, every line heard as written in the
  prompted pass**. No two words share a start time; the only long word span is "460,000" (1.5 s, five spoken words).
  The unprompted line-by-line pass matches apart from spellings: "What's app ran" for "WhatsApp ran", "a right back
  cache" for "a write-back cache" (a homophone; the captions show the text).
- **Stills before video:** every beat once (`_tools/look.py beats`, 30 frames), then 6 + 5 + 1 + 1 stills of the
  changed beats. Fixed: the ring hands ran through the centre numbers ("27", the countdowns; hands now start at the
  inner edge); the partition lines crossed the "Offline storage" label (now four shards under the node); the habits
  scene was empty for about 2 s (the four cards now show dimly from the start of the line); the "…" marks on the
  rough design read as specks (now ROUGH tags); the one-to-three chat-server split overlapped its labels mid-move (the
  three servers now pop in place); "WRONG PRODUCT" sat against the board edge (narrower tags); the break beat had no
  [ours] tag (now OUR READING, as S6E07 tags its break); the replay's end label "27 min" had no arithmetic tag (now
  DONE).
- **First render, then fixes:** the mp4 sheet (every 2.5 s) showed a different picture in every tile, nothing past the
  70 px margins or outside the y 230–1410 band, captions never covered. No counter shows a number before it is
  spoken: 45:00 appears on "45", each phase's minutes on its number word, 27 on "27", 40 billion / 460,000 on theirs.
  The 45:00 clock and the per-phase countdowns only ever show true mm:ss values. The poster's ring label "MIN OF
  STRUCTURE" touched the ring's inner edge: now "MINUTES" (the bar below keeps "Five phases · 27 min"). Re-rendered to
  the same file: 87.83 s, 2,635 frames, 1080x1920, 30 fps, no page errors; the new poster checked, and `out/sheet.png`
  regenerated from the final mp4.
- **Unprompted Whisper on the mp4** (`_tools/mp4_check_log.txt`, faster-whisper small, no prompt, under the kit lock):
  the whole script word for word, plus "Thank you." after the last line, which Whisper invents over the 1.4 s silent
  tail (it is not in the audio). Punctuation aside ("Media receipts" for "Media? Receipts?"), nothing else differs.
  This pass was on the first render; the re-render changed one label and no audio.
- **Loudness:** ebur128 on the mp4: integrated −15.1 LUFS, LRA 1.8 LU.
- Something moves throughout: typing, the counting clock, the jittering and drawing marker, the stroke-drawn boxes,
  the running row highlight, sweeping slices and the hand, the hand's lap, the hatched bar, the per-phase countdowns,
  question bubbles and typed notes, connection dots both ways, the parked message, the violet media dot, the split,
  the backlog and cache, glowing habit pills, crawling dashed links and the moving clock hand, the typed board header
  and its running dot, the hopping "?".

## Unsure / for a person

- The draft is v0; its source checklist (every WhatsApp figure re-read on the slides, timings matching M08 §2.2) is
  not ticked. I re-read M08 §2.2 in this repo: 4 / 3 / 10 / 6 / 4 min, as in the draft. The WhatsApp figures follow
  the draft as written.
- "Phase times are ours" in the footer: the timings are WePrepare's own Canvas round (M08 §2.2), not from the talk.
  The reel never names the Canvas or WePrepare.
- "27 minutes of structure" and "the rest" are the draft's [ours] arithmetic; the reel avoids showing the remainder
  (18) as a number because the draft never writes it. The 45-minute bar shows the phases' share without placing the
  intros before them; it is a proportion, not a running order.
- The naive candidate's 45:00 clock runs out in about nine seconds of reel time; it is a sped-up countdown that only
  ever shows a true mm:ss, as the brief asked.
- "Media gets its own servers" says "mms" only on screen (the talk's name); the voice avoids the acronym.
- The voice abbreviates "delivery receipts" to "Receipts?" (the bubble shows the full question).
- "A chat server dies? Its phones reconnect to others." is the draft's worked answer (§4.5), which §10 counts as ours;
  it sits under the scene's OUR WORKED EXAMPLE tag and has no "the talk" tag.

## Kit ideas (not applied: kit/ is shared)

- A shared ring/phase-clock helper would suit Season 7: every episode there replays an interview on the same clock.
