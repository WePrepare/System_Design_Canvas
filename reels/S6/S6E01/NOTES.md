# S6E01 reel: "Who's in charge?" (Raft consensus and leader election)

Draft: `plan_in_depth/Episodes/S6E01_Raft_Consensus_Leader_Election_DRAFT.md` (draft v0, 2026-12-17).
Sources (draft §10): D. Ongaro and J. Ousterhout, "In Search of an Understandable Consensus Algorithm (Extended
Version)", 20 May 2014 (the Raft paper); GitHub, "October 21 post-incident analysis", 30 Oct 2018. As of: 2014 and
2018. Chubby is not used (draft header).
Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 228 caption words, voice 86.7 s.
First reel of Season 6. Next card: S6E02 "Agreeing without a boss" (the S6E02 draft's title).

## Order

Hook: five servers, one boss ordering every change (§1). The boss crashes (§1). The interviewer asks how the other
four pick a new boss (§1's question). The naive answer, "whoever notices first takes over" (§3). Where it breaks: an
unreliable network, two servers both decide the boss is dead and crown themselves, both take writes, the copies
drift apart = split brain (§4, **[ours]**, tagged OUR EXPLANATION). The concept named: consensus; in Raft a leader
needs votes from a majority, so five servers survive two failures (§2, §5). How Raft elects: the leader's heartbeats,
a follower that hears nothing times out, starts a new term and asks for votes; it gets three of five; each server
votes once per term (§5); why two can't both win (§5 analogy, **[ours]**, tagged). Random timeouts, 150 to 300 ms, so
usually one times out first (§2, §5). GitHub: Orchestrator is built on Raft; a 43-second network split; the majority
side formed a quorum, the cut-off side stepped down (§4, §6). The catch: it then promoted databases across the
country, which the apps couldn't handle; consensus decides who leads, not whether it's wise (§6, §7). In your
interview (§8). Your turn: five servers, one down, two candidates with two votes each, who's in charge? (practice
question, **[ours]**, built on §5's "majority of the servers in the full cluster"; answer not given).

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook | FIVE SERVERS · THE SAME DATA. A ring of five servers (S1–S5) pops in, each with a log of numbered entries 1, 2 and a COPY label; the logs glow on "copies". On "boss" a crown drops onto S1, BOSS, its spokes light. A "+ change 3" chip slides into S1, lands in its log, then violet dots carry it to all four copies; "+ change 4" the same in teal. Tag SAME ORDER ON EVERY COPY. |
| crash | On "crashes" S1 turns red, CRASHED, ✕ badge, the crown falls; its links go dashed; amber "?" badges bob on the four others; tag THE BOSS IS GONE · WHO'S IN CHARGE? (red mood). |
| ask | Amber INTERVIEWER bubble types "How do the other four pick a new boss?"; the ring (S1 crashed) pops in below; the followers' election-timer rings start draining. |
| you | YOU bubble types "Whoever notices first takes over."; S2's timer runs out on "first", S2 lights, I NOTICED FIRST, the crown lands on "takes". |
| slip | ✓ SOUNDS RIGHT; on "slips" S5's timer runs out too, it crowns itself (SO DID I), both turn red, the YOU bubble border turns red, tag AND IF TWO NOTICE "FIRST"? (red mood). |
| brk | WHERE IT BREAKS, tag OUR EXPLANATION. Ring with S1 crashed. On "unreliable" the S2–S5 link turns red-dashed; amber messages between S2 and S5 die at a red ✕, MESSAGES LOST. On "decide" both show BOSS IS DEAD; on "crown" crowns pop on S2 and S5, I'M THE BOSS. |
| brk2 | "write A" and "write B" chips drop into S2 and S5; A (green) and B (violet) land in their logs, then pass to S3 and S4. Card WHAT THE COPIES SAY: S2 and S3 = 1 2 3 4 A, S4 and S5 = 1 2 3 4 B; on "apart" A and B turn red, ≠; stamp SPLIT BRAIN on "split". |
| name | THIS IS CALLED, "Consensus" (green mood), RAFT · ONGARO & OUSTERHOUT · 2014 PAPER. Card A LEADER NEEDS VOTES FROM A MAJORITY: five chips, S1–S3 tick green on "majority", bracket MORE THAN HALF · 3 OF 5. Card "5 servers" (the 5 pops on "five") / "survive 2 failures" (the 2 pops on "two"), tag A TYPICAL CLUSTER · THE PAPER; chips S4, S5 go red ✕, S1–S3 stay green, 3 STILL UP · STILL A MAJORITY ✓. |
| hb | HOW RAFT PICKS A LEADER, AS THE PAPER DESCRIBES, TERM 1 chip. S1 (LEADER, crown) sends heartbeat pulses along its spokes; each follower's timer ring refills when a pulse lands. On "A follower" S1 goes SILENT (dim, crown fades), the pulses stop, the timers drain at different speeds; S3's runs out on "times", CANDIDATE, TIMED OUT; on "term" the chip flips TERM 1 → TERM 2; on "asks" amber vote requests go out to all four; card VOTES FOR S3 · TERM 2 with five empty pips. |
| vote | Green votes come back from S2, S4, S5 one at a time (each shows VOTED S3 · TERM 2) and fill three pips; on the third the crown lands on S3, LEADER · TERM 2, A MAJORITY → S3 LEADS TERM 2, and S3's own heartbeats start. **Poster frame** (0.4 s after the win). On "so" the card becomes WHY TWO CAN'T BOTH WIN (tag OUR EXPLANATION): S1–S5 with an amber bracket over S1–S3 (A MAJORITY) and a violet bracket under S3–S5 (ANOTHER MAJORITY), S3 glows, THEY SHARE A SERVER · IT VOTES ONCE. |
| rand | RANDOM ELECTION TIMERS. Chart EACH FOLLOWER'S TIMEOUT · RANDOM: four lanes S2–S5, bars race a sweep line towards each lane's own timeout mark; the first to hit its mark turns amber TIMES OUT FIRST, then green → WINS · LEADER, and the other bars drop to zero (♥ HEARTBEAT · RESET). Three rounds, a different winner each time. On "150" a shaded band and "150 ms" appear, "300 ms" on "300", tag EXAMPLE RANGE · THE PAPER. Card USUALLY: One times out first → It wins the vote → Heartbeats start before others try, lighting with each round. |
| gh | GITHUB · 2018, AS GITHUB'S POST DESCRIBES. Card Orchestrator, MANAGES MYSQL TOPOLOGIES + AUTOMATED FAILOVER, quote "…is built on top of Raft for consensus" ("Raft" lights). Diagram ONE SITE (O1 with crown, O2) and THE OTHER SITES (O3, O4, O5), heartbeats crossing; on "split" a red zigzag cuts the links and messages die in the gap; "43 s · NETWORK SPLIT" pops on "43" with a bar filling once. Label OUR DIAGRAM · FIVE NODES FOR ILLUSTRATION. |
| gh2 | On "majority" the right side turns green, MAJORITY · 3 OF 5; quote card "…were able to establish a quorum" — the majority side; on "took" a crown appears on O3 and decisions pass O3 → O4 → O5. On "cut" the left label reads CUT OFF · 2 OF 5, tag STOPS DECIDING; on "stepped" O1's crown drops, the left nodes dim, quote card "…began a process of leadership deselection, according to Raft consensus" — the cut-off side (green mood). |
| cost | THE CATCH, AS GITHUB'S POST DESCRIBES (amber mood). ONE COAST (Apps, Database PRIMARY with crown) and ANOTHER COAST (Database REPLICA). On "promoted" the crown arcs across, PROMOTED ACROSS THE COUNTRY, the far database becomes PRIMARY; the apps' requests now travel the long way; on "couldn't" they turn red, Apps COULDN'T HANDLE IT ✕, tag THE APPS COULDN'T HANDLE IT. Card "Who leads? ✓ consensus decides" / "Is it wise? ! your own rules" on "who" and "wise"; card GITHUB'S FIX · CONFIGURATION "prevent the promotion of database primaries across regional boundaries". |
| intv | IN YOUR INTERVIEW, "Your design needs one leader:"; rows tick on their words, the latest one pulsing: Consensus, not first to notice (RAFT-BASED, E.G. ETCD, OR ZOOKEEPER) / Three or five servers (SAY HOW MANY FAILURES IT SURVIVES) / Writes during an election (AND ON THE MINORITY SIDE OF A SPLIT). |
| turn | YOUR TURN, PRACTICE QUESTION. Ring: S1 DOWN ✕ on "down"; S2 and S5 CANDIDATE (amber) on "candidates"; votes keep landing S3 → S2 and S4 → S5, each candidate shows 2 VOTES (on "votes"); a gold crown with "?" swings between them on "Who's". FIVE SERVERS · ONE DOWN · TWO VOTES EACH, "Who's in charge?", TELL ME IN THE COMMENTS, NEXT EPISODE · S6E02 "Agreeing without a boss" (amber mood). |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| Five servers keep copies of the same data; one boss decides the order of every change | §1 Hook |
| The boss crashes; how do the other four agree on one new boss? | §1 |
| Naive answer: whoever notices first takes over (screen: "Whoever notices first takes over.") | §3 |
| Unreliable network; two servers each decide the boss is dead and crown themselves; both take writes; the copies diverge = split brain | §4, **[ours]** (draft §10: "split-brain explanation … [ours]"); tagged OUR EXPLANATION |
| "This is called consensus"; Raft, Ongaro & Ousterhout, 2014 paper | header (concept: consensus and leader election), §10 sources |
| A leader needs votes from a majority ("wins an election if it receives votes from a majority of the servers in the full cluster") | §5 |
| More than half · 3 of 5 | §5 analogy ("more than half"); §5 visual ("asks for votes, gets three, takes the crown") |
| 5 servers, a typical cluster size, survive 2 failures | §2 stat, §7 point 1 |
| The leader sends heartbeats | §5 ("starts sending heartbeats") |
| A follower that hears nothing times out, becomes a candidate, asks for votes | §5 |
| Starts a new term; terms numbered (TERM 1 → TERM 2) | §5 ("Time is divided into terms, each starting with an election"); the numbers 1 and 2 are our illustration |
| Leader / follower / candidate roles on the nodes | §5 ("Every server is a leader, follower or candidate") |
| Each server votes once per term | §5 ("at most one candidate in a given term") |
| Two candidates can't both win: any two majorities share a server, and it votes once | §5 analogy (**[ours]**, §10); tagged OUR EXPLANATION |
| Timers are random, 150 to 300 ms (an example range) | §2, §5 ("e.g. 150–300 ms") |
| Usually one times out first, wins, and heartbeats start before others try | §5 ("usually one server times out first, wins, and starts sending heartbeats before others try") |
| GitHub's failover tool, Orchestrator, manages MySQL topologies and automated failover, "is built on top of Raft for consensus" | §6 |
| 2018; a 43-second network split (partition) | §4, §10 |
| The majority side formed a quorum and took over ("…were able to establish a quorum", fail over database clusters) | §4 (quoted), §6 ("it elected leadership where a majority could talk") |
| The cut-off side stepped down / stops deciding ("…began a process of leadership deselection, according to Raft consensus") | §4 (quoted), §6 visual ("the minority side stops making decisions") |
| It then promoted databases across the country, which the apps couldn't handle (another coast) | §6, §4 ("to another coast") |
| Consensus decides who leads, not whether it's wise; the system around it needs rules | §7 point 3 (GitHub's lesson) |
| GitHub's fix was configuration: "prevent the promotion of database primaries across regional boundaries" | §6 (quoted) |
| Interview: a consensus system (Raft-based, e.g. etcd, or ZooKeeper), not first to notice; size 3 or 5 and say the failures it survives; say what writes do during an election and on the minority side | §8 points 1–3 |
| Your turn: five servers, one down, two candidates with two votes each, who's in charge? | **[ours]** practice question built on §5 (majority of the full cluster) and §9; tagged PRACTICE QUESTION; no answer shown |
| Next episode · S6E02 "Agreeing without a boss" | S6E02 draft title |

Generic labels that are ours and carry no claim: server names S1–S5 and O1–O5, the numbered log entries and "change
3/4", "write A/B", the five-node split of GitHub's Orchestrator group (2 vs 3; labelled "our diagram · five nodes for
illustration": the draft gives no node or site counts), the timer speeds and the lane timeout positions (no values
shown), "one coast / another coast", "Apps · talk to the primary", the TERM numbers.

Left out on purpose: the 43-student user study and "equivalent to (multi-)Paxos" (§2, §6: no room in 90 s without
a second idea per shot); log replication / "an entry counts once it is safely on a majority" (§5, only implied by the
majority side "deciding"); "elections take time, writes wait" (§7 point 2, [ours]; it is asked for in the interview
row instead); open-source implementations used by several companies (§6).

## Checks (23 Dec 2026)

- **Final:** `out/S6E01.mp4`: 1080x1920, 30 fps, h264 + aac, **86.7 s** (2,602 frames), no page errors in the render
  log. Poster `out/S6E01_poster.jpg` = 0.4 s after S3 wins (the crown on S3, TERM 2, three vote pips, "a majority →
  S3 leads term 2", S1 silent, the voters' "voted S3 · term 2" tags).
- **Voice:** first voicing 86.4 s; the primed check heard only "and crown themselves" for `brk`, and voice.py gave
  its first 12 words one timestamp (captions would have jumped); the unprompted pass also heard "the cop is drift
  apart" in `brk2`. Reworded both lines ("The network is unreliable. Two servers can each decide…", "…take writes, so
  the copies drift apart"); second voicing 86.7 s, 228 words, every line heard as written in the primed check and no
  word with a zero or over-long span. The per-line unprompted pass still heard "cop is" in `brk2`; the final mp4
  read-back hears "copies", so it was left.
- **Unprompted read-back** (faster-whisper small on the final mp4, no prompt, under the kit lock): the whole script
  word for word except "rights" for "writes" (twice, a homophone), "RAFT" in capitals and "cutoff" for "cut-off". The
  captions show the text; left as is.
- **Loudness:** ebur128 on the mp4: integrated −15.0 LUFS, LRA 2.2 LU.
- **Stills before video:** 32 page stills (two per line), then 13 of the changed beats. Fixed: the footer ran to three
  lines (dropped "(the Raft paper)"); amber "?" badges sat on the followers' timer rings in the interview ring (removed
  there, the draining timers carry it); the copies panel's log blocks stacked in a column (missing flex); the "write
  A/B" chips crossed the new bosses' crowns (now land above the outer side); GitHub's "cut off · 2 of 5 · stops
  deciding" label ran past its box into the split (now "cut off · 2 of 5" + a STOPS DECIDING tag inside the box); the
  your-turn "?" crown swung onto S5 and its "2 votes" tag (smaller swing, lower); the Next card only had about 1.8 s
  (now from "Tell"); the interview rows sat still between ticks (the latest ticked row now pulses); step 3 of the
  timer card said "reset the rest" (now the draft's "heartbeats start before others try"); the poster was set inside
  the vote card's fade-out (now 0.4 s after the win).
- **After the render:** the mp4 sheet (every 2.5 s) shows a different picture in every tile, nothing past the 70 px
  margins or out of the y 230–1410 band, captions never covered, no blank stretch over 1.5 s (the longest near-empty
  moments are about 0.7 s at "Your turn" before the ring pops on "five", and the hidden "2" between "survive" and
  "two"). Something moves throughout: change dots, bobbing "?" badges, typing, draining timer rings, lost messages,
  write chips, heartbeats, vote requests and votes, timer bars racing, heartbeats over the split, decision dots, the
  crown arcing across the country, request dots, the row pulse, the swinging "?" crown.

## Unsure / for a person

- The voice's interviewer line "how do the other four pick a new boss?" shortens §1's "How do machines that can't
  fully trust the network agree on one new boss?".
- "The cut-off side stepped down" and the quote card label "— the cut-off side" read §4's "Orchestrator began a
  process of leadership deselection … and nodes elsewhere were able to establish a quorum" as the deselection
  happening on the side that was cut off (as the §6 visual note describes). The draft does not name the side outright.
- "The catch: it then promoted databases" — "it" is Orchestrator's new leadership on the majority side (§6: "what
  that leadership then did").
- The vote tally shows three votes coming from the other servers, as the draft's visual says ("gets three"); it does
  not show the candidate's own vote (the draft does not mention it).
- The draft is v0: its checklist (re-trace every Raft and GitHub claim) is not ticked yet.

## Kit ideas (not applied: kit/ is shared)

- `voice.py` silently gives every word of a line the same instant when the primed Whisper pass mishears the line
  (first voicing of `brk` here: 12 words at 15.65 s). A warning when many words share one timestamp would catch it.
- A shared ring-of-nodes helper (five servers, links, dots along links, crowns, timer rings) would suit Season 6.
