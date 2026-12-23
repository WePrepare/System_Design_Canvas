# S5E01 reel: "43 seconds that became 24 hours" (GitHub, Oct 2018: single points of failure, failover)

Draft: `plan_in_depth/Episodes/S5E01_GitHub_Failover_43_Seconds_DRAFT.md` (draft v0, 2026-12-17).
Source line: GitHub, "October 21 post-incident analysis", The GitHub Blog, 30 Oct 2018. As of Oct 2018.
All times UTC, as in the post. Voice: Kokoro af_heart, speed 1.05. Second person, senior-to-junior register.

## Shot list (line id -> what is on screen)

| line | voice | screen |
|---|---|---|
| hook1 | Engineers swap some failing network gear. A link drops. | ROUTINE MAINTENANCE; our drawing: Network hub (East Coast) -> link -> Primary data centre (East Coast); a "100G" module tagged OPTICAL EQUIPMENT / FAILING slides out, a new one slides in (SWAPPING); packets on the link; on "drops" the link turns red, an X and LINK DOWN appear, a stopwatch starts |
| hook2 | Back in 43 seconds. Yet the site stays degraded for over a day. | Stopwatch reaches 43 s and turns green (BACK AFTER), link heals; bars: LINK DOWN 43 s (a sliver) vs SITE DEGRADED "over a day" (bar fills the width) |
| ask | The interviewer asks: what if your primary database dies? | INTERVIEWER bubble types "What if your primary database dies?" (amber mood) |
| you | You say: automate failover. Promote a replica elsewhere, at once. Sounds right. | YOU bubble types the answer; SOUNDS RIGHT pill; naive diagram (draft §3): failover robot watching West Coast replica and East Coast primary (crown), replication packets, heartbeat dots; rule "If primary unreachable -> promote replica" |
| turn | Here's where the round slips away. | pill turns red and is struck; robot node red; stamp "TOO EAGER?" (red mood) |
| stat | GitHub, 2018. A 43-second cut, then 24 hours and 11 minutes degraded. | GITHUB · OCTOBER 2018, ALL TIMES UTC; 43 s "of lost connection, East Coast hub <-> primary data centre"; "then" counter 0 h 00 min -> 24 h 11 min; timeline bar 22:52 21 OCT (43 s link cut sliver) -> 23:03 22 OCT STATUS GREEN, fills in step with the counter. Poster frame. |
| vote | Their failover tool, Orchestrator, lost its leader. The rest formed a quorum, and moved the primaries West. | Map (our drawing, "simplified"): West Coast DC (Orchestrator, MySQL replica), East Coast primary DC (MySQL primary + crown, Orchestrator LEADER, Apps), network hub, East Coast public cloud (Orchestrator). Hub link cut (X, LINK DOWN), East DC dashed red; LEADER -> LEADER LOST; West + cloud Orchestrator nodes and their links go amber, QUORUM pill "West + cloud nodes"; crown flies East -> West, West DB becomes NEW PRIMARY, East WAS PRIMARY. Panel: "During the 43 seconds: 1 Leader lost, 2 Quorum, 3 Primaries -> West" lighting on their words (red mood) |
| back | The link returned, and apps wrote to the new West Coast primaries. | Link heals; Apps node lights; write packets run East -> hub -> West; West DB's write slots fill cyan. Panel: "43 seconds later · the link returns / Apps write to the new West Coast primaries" |
| split | But some East Coast writes never made it West. Each side had data the other lacked. | East DB's slots turn red one by one; big "≠" between the databases. Panel: "954 writes on one busy cluster existed only on the East Coast / never replicated West" |
| far | No safe way back. And East Coast apps now crossed the country for most database calls. | Dashed red fail-back arc West -> East with an X. Panel A: "Fail back east? Not safe" + quote "the 30+ minutes of data written to the US West Coast data center prevented us from considering options other than failing-forward". Then round-trip packets both ways (cyan out, amber back), Apps red, "CROSS-COUNTRY ROUND TRIPS"; panel B: "Cross-country round trips, which they 'are currently unable to cope with'" |
| name | Redundancy removes a single point of failure. But a backup is only as good as the switch. | THE CONCEPT + OUR READING pill; one Primary DB (red) tagged SINGLE POINT OF FAILURE; a Replica slides in, tag struck, REDUNDANCY ✓; a switch appears between them and flips green on "switch"; card THE LESSON "A backup is only as good as the switch." (fix mood) |
| cfg | The tool did exactly as configured. The app just couldn't handle that switch. | Quote card, GitHub's post-incident analysis: "Orchestrator's actions behaved as configured, despite our application tier being unable to support this topology change." "behaved as configured" lights green, "unable to support this topology change" red; chips "The tool: as configured ✓", "The app: couldn't cope ✗" |
| how1 | GitHub chose data integrity over speed. It paused webhooks and Pages builds, and restored from backups. | HOW GITHUB RECOVERED / Data integrity over speed; two cards, PAUSED: webhook events queued counts to 5M+, Pages builds queued counts to 80,000, queue bars grow; RESTORED FROM BACKUPS "taken every 4 hours, stored remotely", bar fills, "took hours: mostly moving terabytes of data"; recovery timeline lights 22:52 link cut -> 11:12 all primaries back east -> 16:24 failed back -> 23:03 status green |
| how2 | Its planned fix: no promoting primaries across regions. | WHAT GITHUB SAID IT WOULD CHANGE; card "Orchestrator · configuration: Don't promote primaries across regional boundaries."; West / East with a dashed amber REGION BOUNDARY; a ghost crown heads West, hits the boundary, X, falls back; "Also on their list": per-component status, active/active/active · N+1, fault injection · chaos engineering |
| cost | The cost: a day degraded, on purpose. And about 200,000 webhook payloads dropped. | THE COST: "Degraded, on purpose" 24 h 11 min + quote "We believe that the extended degradation of service was worth ensuring the consistency of our users' data." — GitHub; card ~200,000 webhook payloads "outlived an internal TTL and were dropped" (counter; dots pass a dashed TTL line, turn red, fall away); "Plus: stranded writes reconciled by hand (954 on one cluster)" (amber mood) |
| iyi | In your interview: who fails over, and where to? What about writes not yet copied? What can your app tolerate? | IN YOUR INTERVIEW: 3 rows tick on their words (who detects · who decides · same region? / how you reconcile them / latency · stale reads); recap card from §9 (fix mood) |
| turn1 | Your turn. Say you block failover across regions. | YOUR TURN + PRACTICE QUESTION · OURS; West / East with the region boundary, X on it, "Rule: no promotion across regions" (amber mood) |
| turn2 | Then the whole East Coast goes down for real. Now what? Tell me in the comments. | East box turns red/dashed, primary UNREACHABLE, crown greys, stamp DOWN; "Now what?"; TELL ME IN THE COMMENTS; source card; NEXT EPISODE · S5E02 "Retrying makes it worse" |

## Every number and claim, and where it comes from in the draft

| on screen / in voice | draft section |
|---|---|
| Routine work replacing failing 100G optical equipment cuts the East Coast hub off from the primary East Coast data centre | §4 step 1 (hook wording from §1) |
| 43 seconds of lost connectivity, hub <-> primary data centre; restored in 43 s | §2 table; §4 step 1 |
| Degraded for more than a day; 24 h 11 min of degraded service | §1; §2 table |
| GitHub, October 2018; 22:52 21 Oct (cut); 23:03 22 Oct (status green); all times UTC | header ("All times are UTC"); §4 step 1; §6 |
| Naive answer: automate failover, promote a replica elsewhere at once; diagram East primary, West replica, failover robot (Orchestrator) watching both | §3 |
| Orchestrator (failover tool, manages MySQL topology, Raft) loses its leader in the primary DC; nodes on the West Coast and in an East Coast public cloud form a quorum and fail clusters over to the West Coast | §4 step 2 |
| When the link returns, apps send writes to the new West Coast primaries | §4 step 3 |
| East Coast held writes never replicated West; both sides have writes the other lacks; failing back safely impossible | §4 step 4 |
| 954 writes on one busy cluster existed only on the East Coast | §2 table; §7 |
| Quote "the 30+ minutes of data written to the US West Coast data center prevented us from considering options other than failing-forward" | §6 (quote as given in the draft) |
| East Coast apps make cross-country round trips for most database calls, which they "are currently unable to cope with" | §4 step 5 |
| "Redundancy removes a single point of failure; a backup is only as good as the switch" (tagged OUR READING) | §5 title and lessons [ours]; §9 recap |
| Quote "Orchestrator's actions behaved as configured, despite our application tier being unable to support this topology change." | §6 |
| Data integrity over speed; paused webhook delivery and Pages builds | §6 |
| 5 million+ webhook events queued, 80,000 Pages builds | §2 table |
| Restored from backups taken every four hours, stored remotely; took hours, mostly moving terabytes of data | §6 |
| 11:12 22 Oct all primaries back East; 16:24 failed back; 23:03 status green | §6 |
| Planned fix: configure Orchestrator not to promote primaries across regional boundaries | §6 "What GitHub said it would change" |
| Also planned: per-component status, active/active/active (N+1), fault injection / chaos engineering | §6 |
| Quote "We believe that the extended degradation of service was worth ensuring the consistency of our users' data." | §7 |
| About 200,000 webhook payloads outlived an internal TTL and were dropped | §7 |
| Stranded writes reconciled by hand (954 on one cluster) | §7 |
| Interview rows: who detects/decides/where (same region?); writes not yet replicated, reconcile; what the app tolerates (latency, stale reads) | §8 points 1-3 |
| Recap sentence | §9 recap |
| Twist question: block cross-region failover, then the whole East Coast goes down: now what? (no answer given; tagged PRACTICE QUESTION · OURS) | ours, built on §6 (the planned fix) and §5 (active/active/active is the draft's direction) |
| Next episode S5E02 "Retrying makes it worse" | S5E02 draft title |

Generic labels that are ours and carry no claim: "Network hub", "Apps", "failover robot", the crown, the
write squares (not a count), "SWAPPING", "TOO EAGER?" (tease), the map layout (not geography), "WAS PRIMARY" /
"NEW PRIMARY".

Left out on purpose: the draft hook's "Nobody's data is lost" (§7 says ~200,000 payloads were dropped, so the
reel doesn't say it); the generator analogy (§5, ours) for time; status red "within about 20 minutes" (§6) for
space.

## Checks

- Whisper read-back (`voice.py --check`), three rounds. Round 1 (93.4 s) was too long and dropped two first
  sentences ("Orchestrator behaved as configured." in cfg; "Then the whole East Coast really goes down." in
  turn2). Lines were tightened and cfg reworded ("The tool did exactly as configured."). Round 2: turn2's
  first sentence was dropped again; its audio was only ~1.9 s for 9 words, so Kokoro was garbling it. Round 3,
  with that sentence moved to the end of turn1: all 18 lines heard as written ("Its" heard as the homophone
  "It's"). 232 words, voice 88.7 s.
- Stills: every beat looked at before video (four rounds, ~45 stills). Fixed: the interview diagram collapsed
  (nodes inside a container weren't absolutely positioned), the hook's diagram too small and its lower half bare,
  sparse write packets, concept scene bare under its diagram for ~3 s (diagram now starts centred and rises when
  the lesson card arrives; an early scale-up pushed the Replica past the right margin, removed), "also planned"
  chips and the interview recap each on screen under 1 s (both now come in earlier), recovery headline late.
- Final render: `out/S5E01.mp4`, 88.68 s, 1080x1920, h264 30 fps (2660 frames), AAC; no page errors.
- `out/sheet.png` looked at: each 2.5 s tile shows a different picture. Near-empty moments are only the 0.35 s
  scene fades and ~1.5 s build-ups at the start of the recovery and cost scenes (header up, cards arrive on
  "paused" / "about"); something moves throughout (packets, counters, the timeline head).
- Stills from the mp4 itself at 6.6, 16.0, 29.6, 38.5, 44.5, 50.8, 54.8, 61.5, 66.0, 71.5, 78.5, 87.5 s:
  captions on the spoken word, everything inside the 70 px margins and the y 230-1410 band, captions never
  covered. One transient overlap: the ghost crown in the fix scene passes over the "EAST COAST" box title for a
  few frames while it moves.
- Poster `out/S5E01_poster.jpg` (t ≈ 24.7 s): 43 s -> 24 h 11 min + the 22:52 -> 23:03 timeline; reads alone.
- Loudness: integrated -15.1 LUFS, LRA 1.8 LU.
- Unprompted Whisper on the mp4 (faster-whisper small, no hint): matches the script word for word apart from
  "crossed" heard as "cross" and "Its" heard as "It's" (homophone). Both read correctly in the captions.

## Unsure

- 232 words / 88.7 s: inside 60-90 s but near the top, and over the kit's 150-220-word guide (S5E05 was 229).
- "In those seconds" was cut from the vote line for time; the screen's panel says "During the 43 seconds".
- The draft says Orchestrator lost "its leader in the primary data centre" and that West Coast + cloud nodes
  formed a quorum; the map shows a single Orchestrator box per site (the real node counts aren't in the draft)
  and marks it "simplified".
- The 30+ minutes quote is shown on the "no safe way back" beat; in the draft (§6) it explains why GitHub
  failed forward, so it sits there as context, not as a second reason.
- "Its planned fix" voices §6's "what GitHub said it would change"; the reel doesn't claim it was done.
- The twist (block cross-region failover, then the whole East Coast goes down) is ours; the answer (some
  cross-region capability, e.g. the active/active/active direction in §6) is not given.
- The draft is v0 and its checklist (re-trace every time and claim to the post) is not ticked.

## Kit ideas (not applied to kit/)

- `.nx`-style icon nodes (DB, robot, app, hub, rack line icons) and a `.crown` "who is primary" marker would
  suit every replication/failover episode; worth moving into reel.css with the icon strings in reel.js.
- A `win(el, t, a, b)` helper (fade in at a, out at b) for status panels whose text changes per beat.
- Kokoro sometimes garbles a whole first sentence of a line (heard twice here); `voice.py --check` could flag a
  line whose audio is much shorter than its word count predicts.
