# S6E02 reel: "Agreeing without a boss" (Amazon Dynamo: quorums, sloppy quorums + hinted handoff, gossip)

Draft: `plan_in_depth/Episodes/S6E02_Amazon_Dynamo_Quorums_And_Gossip_DRAFT.md` (draft v0, 2026-12-17).
Source line: G. DeCandia et al., "Dynamo: Amazon's Highly Available Key-value Store", SOSP 2007. As of: 2007 (draft §10).
Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 238 caption words, voice 81.7 s.

## Order and how it connects

Hook: last episode machines elected a boss, elections take time, what if nobody is in charge (§1) → interview
question "how many must agree?" (§1) → naive answer "write to every copy, read from any one" (§3) → "Sounds right.
Here's where it slips." → where it breaks: one copy down = no writes at all; write to one = a read can hit a copy
that never got it (§4, **[ours]**, tagged OUR EXAMPLE) → the concept named: a quorum, N / W / R (§5 knobs) →
Dynamo's common (3, 2, 2) and the couple hundred nodes of the live system the paper measured (§2, §6) → why it works:
2 + 2 > 3, so any two you read include one with the latest write (§5 analogy, the overlap reasoning is **[ours]**,
tagged OUR EXPLANATION) → why not wait for all three: latency of the slowest reply, so R and W usually below N (§5)
→ a node is down: a traditional quorum would be unavailable (§4 quote); sloppy quorum, the first N healthy nodes,
the next healthy node takes the write with a hint naming the owner (§5, §6) → hinted handoff when the owner returns
(§5, §6) → gossip: no registry, every second each node contacts a random peer (§2, §5, §6) → the cost:
"quorum-like", not strict; a read can miss the write and see an old version (§7) → in your interview (§8) → your
turn: N = 5, smallest W so reads always overlap writes (§9 Q3, a practice question, **[ours]**; answer not given).

S6E01 (Raft, just before) is the "elect a boss" episode this one opens against. This reel does not repeat S4E03's
beats (the shopping cart, CAP, vector clocks, 99.94%); its cost line only says reads can see an old version.
Next card: S6E03 "Two people edit at once".

## Shot list (line id → what is on screen)

| line | on screen |
|---|---|
| hook | LAST EPISODE · S6E01 / "Machines elected a boss": five server nodes, the top one amber with a crown, amber heartbeat dots running out to the others. On "Elections" the crown drops, the boss node goes dashed, amber ballot dots fly between the other four, an amber timer ring sweeps round the centre, "ELECTING…", tag ELECTIONS TAKE TIME. On "nobody's" the five slide into a ring and three more fade in (eight equal cyan nodes), the dashed ring draws, cyan packets run both ways round it; THIS EPISODE · S6E02 / "Nobody in charge?", "No boss" in the centre, tag EVERY NODE TAKES READS AND WRITES. |
| ask | THE INTERVIEW (amber). INTERVIEWER bubble types "Every copy takes writes. How many must agree?"; copies A, B, C pop in on "copy", the Client on "How". |
| you | YOU bubble types "Write to every copy, / read from any one."; green write dots run from the Client to all three copies, each turns green with a tick (repeats every 2.4 s), tag WRITE → EVERY COPY; a cyan read dot goes to B and back, tag READ → ANY ONE. |
| slip | LOOKS FINE (green) on "Sounds right"; on "slips" both answer lines struck through in red, bubble border red, tag UNTIL A COPY GOES DOWN (red mood). |
| brk | WHERE IT BREAKS, tag OUR EXAMPLE. Card WRITE TO ALL · READ FROM ONE: write dots to A, B, C. On "down" C goes dashed grey, its link turns red-dashed with ✕, the dot to C stops red at the ✕, DOWN; spinner + WAITING FOR C at the Client; on "finish" the stamp NO WRITES AT ALL slams over the card. |
| brk2 | The first card dims; red card WRITE TO ONE · READ FROM ONE: A, B, C all hold v1; a write dot reaches A, which turns green and shows v2; a read dot goes to C; on "never" C turns red, NEVER GOT THE WRITE, the dot comes back red and "got v1 · old" pops at the Client. |
| name | THE CONCEPT (green). Card THIS IS CALLED / A quorum on "quorum". A ring of eight nodes A–H with a Client in the middle; on "N" A, B, C light cyan, links draw, tag KEY k → COPIES ON A, B, C, knob card N "copies of each key". On "write" green dots go to A, B, C, replies come back (C's last), WRITE OK after the second reply; knob card W "replies a write waits for". On "read" cyan dots out, replies from B and C first, READ OK; knob card R "replies a read waits for". |
| nums | AMAZON · DYNAMO · 2007, tag AS THE PAPER DESCRIBES. Card THE COMMON SETTING · (N, R, W) shows "( –, –, – )" placeholders; 3 pops on "three" (N · COPIES), 2 on the first "two" (R · TO READ), 2 on the second "two" (W · TO WRITE). No digit shows before it is spoken. On "couple" card "A couple hundred nodes / IN THE LIVE (3, 2, 2) SYSTEM THE PAPER MEASURED", and a field of small dots lights up in a sweep and twinkles (no count shown). |
| lap | WHY IT WORKS, tag OUR EXPLANATION. "2" + "+ 2" pop on their words, "> 3" on "beats"; on "so" the row "R + W > N “yields a quorum-like system” · THE PAPER". THE KEY'S 3 COPIES: A, B, C with green W pills on two and cyan R pills on two; from "so" the pair choices change every 1.3 s and the shared node glows gold, tag HAS THE LATEST under it; legend W · WROTE IT / R · READ IT; tag ANY 2 READ AND ANY 2 WRITTEN SHARE ONE on "include". **Poster frame** (on "latest"). |
| slow | WHY NOT ALL THREE?, tag OUR EXAMPLE. Card THREE REPLIES · TIME →: three bars grow together; A's reply lands first, B's second (green line, WAIT FOR 2 · DONE), C's much later in amber (SLOWEST, amber line, WAIT FOR ALL 3); the slow bar pulses. Card EVERY REQUEST WAITS FOR ITS SLOWEST REPLY / So R and W are “usually configured to be less than N.” THE PAPER (on "slowest"). |
| down | A NODE IS DOWN (red). Ring A–H, KEY k → A, B, C. On "down" A goes dashed with ✕, its link red-dashed, DOWN. On "strict" red card A traditional quorum: “unavailable during server failures and network partitions.” THE PAPER; a write dot to A stops red, spinner at the Client, WOULD STALL. On "Dynamo" (green mood) HOW DYNAMO COPES, card Sloppy quorum / THE FIRST N HEALTHY NODES · SKIP THE ONES THAT ARE DOWN; write dots go to B, C (green, ticks) and D (amber), D glows amber, NEXT HEALTHY; on "hint" a yellow sticky note HINT · for A pops beside D, tag D KEEPS IT IN A SEPARATE LOCAL STORE. |
| back | On "returns" A comes back (cyan), BACK UP. On "handed" the note arcs from D to A while an amber dot carries the copy along the chord; A turns green, D goes back to normal. On "hinted" the card swaps to Hinted handoff / THE HINTED COPY GOES BACK WHEN THE OWNER RECOVERS. |
| gossip | WHO KNOWS WHO'S UP?. A "Central registry" node, struck through on "registry", tag NONE · NO SINGLE POINT OF FAILURE. Ring A–H, "The news: A is up" in the centre, A green with an "A ✓" badge. From "Every", one round per second of video: four chords flash (each node with one peer); where one side knows, a green dot carries the news and the other node turns green with its badge (E, then C and G, then the rest); clock icon EVERY SECOND · EACH NODE · A RANDOM PEER; when all know, SAME VIEW · EVENTUALLY in the centre. |
| cost | WHAT IT COSTS (amber), tag OUR EXAMPLE. Card “Quorum-like”, not strict / THE PAPER'S WORD · WITH SLOPPY QUORUMS. A B C D in a row, A and B hold v1; green write dots land on C and D (v2), bracket The write · acked by C, D; cyan read dots go to A and B, bracket The read · reached A, B; on "miss" a red dashed divider, NO OVERLAP; on "old" A and B turn red, THE READ SEES V1 · AN OLD VERSION. Footer card ALSO · ALWAYS RUNNING IN THE BACKGROUND: ↻ Hinted handoff · ↻ Merkle-tree repair · ↻ Gossip (pulsing). |
| intv | IN YOUR INTERVIEW: three cards tick on "state", "down", "learn": State N, R and W (AND WHETHER R + W > N) / A copy is down? (SLOPPY QUORUM · HINTED HANDOFF) / Who knows who's up? (GOSSIP · MERKLE-TREE REPAIR). |
| turn | YOUR TURN, tag PRACTICE QUESTION. Card N = 5 COPIES (on "five"), nodes A–E; from "Pick" two sliders W and R hop through values every 0.75 s and the nodes show W / R pills for each pick (gold where both), no pick is marked right; "Reads always overlap writes. / The smallest W?" and "R + W > N ?" on "reads"; TELL ME IN THE COMMENTS on "Tell"; NEXT EPISODE · S6E03 "Two people edit at once" on "comments" (amber mood). |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| last episode machines elected a boss; elections take time; what if no machine was in charge; every copy takes reads and writes | §1 Hook |
| "How many must agree?" | §1 ("How many copies have to agree before you say 'done'?") |
| naive answer: write to every copy, read from any one; Client → three copies | §3 (and its diagram note) |
| write to all, read from one: one copy down means no writes at all (stamp NO WRITES AT ALL) | §4, **[ours]**; tagged OUR EXAMPLE |
| write to one: a read may hit a copy that never got the write | §4, **[ours]**; v1 / v2 labels are our illustration |
| quorum; N = copies of each key (its preference list); W = minimum nodes in a write; R = minimum nodes in a read | §5 knobs |
| Amazon's Dynamo commonly used (N, R, W) = (3, 2, 2): three copies, two to read, two to write | §2, §6 |
| a couple hundred nodes, in the live (3, 2, 2) system the paper measured | §2 |
| R + W > N "yields a quorum-like system" | §2, §5 (quoted) |
| 2 + 2 > 3, so any two you read include one with the latest write | §5 analogy (the sum is the draft's; the reasoning is **[ours]**, tagged OUR EXPLANATION) |
| each request waits for its slowest reply; R and W "usually configured to be less than N" | §5 (quoted), §7 point 2 |
| which copy is slow, bar lengths | our illustration, tagged OUR EXAMPLE; no latency figure is claimed |
| a traditional quorum: "unavailable during server failures and network partitions" (voice: "a strict quorum would stall") | §4 (quoted) |
| sloppy quorum: the first N healthy nodes, skipping those that are down | §6 ("first N healthy nodes… skipping over those that are down or inaccessible") |
| the write goes to the next healthy node with a hint naming the intended owner | §5 |
| D keeps it in a separate local store | §6 ("hinted replicas are kept in a separate local database") |
| when the owner recovers, the hinted copy is handed back: hinted handoff | §5, §6 |
| no central registry; no single point of failure | §4 ("a central registry is a single point of failure", [ours]), §5, §6 ("avoids having a centralized registry") |
| every second each node gossips with a peer chosen at random | §2, §5 (quoted "contacts a peer chosen at random every second") |
| "same view · eventually" | §5 ("an eventually consistent view of membership") |
| the gossip schedule (who contacts whom, E then C and G…) and eight nodes | our illustration; no count is claimed |
| "quorum-like", not strict; with sloppy quorums a read can miss the nodes that took the write and see an old version | §7 point 1 |
| write acked by C, D; read reached A, B | our example, tagged OUR EXAMPLE |
| always running: hinted handoff, Merkle-tree repair, gossip | §7 point 3, §6 (Merkle trees) |
| in your interview: state N, R and W and whether R + W > N; what a down copy does (sloppy quorum, hinted handoff); how nodes learn who's up (gossip, anti-entropy / Merkle-tree repair) | §8 points 1–3 |
| your turn: five copies, pick R and W so reads always overlap writes, with the smallest W | §9 Q3 (practice question, **[ours]**); tagged PRACTICE QUESTION; answer not given |
| Next episode · S6E03 "Two people edit at once" | S6E03 title as given for the series |

Generic labels that are ours and carry no claim: node letters A–H, "key k", "Client", v1 / v2, the slider values
on the turn card (they wander; none is marked right).

No OUR ARITHMETIC tag is needed: the only sum on screen, 2 + 2 > 3, is spelled out in the draft (§5).

Left out on purpose: the SLA reason for (3, 2, 2) (§6 quote, too long for one shot), §8 point 4 (conflicts the app
sees: S4E03 covered it), the notebook analogy (§5, [ours]; the node picture carries the same overlap), and the
draft's answer to the practice question.

## Checks (2026-12-23)

- **Final file:** `out/S6E02.mp4`, 81.73 s, 1080x1920, 30 fps (ffprobe), 2452 frames; poster `out/S6E02_poster.jpg`
  (s6 on "latest": 2 + 2 > 3, B glowing gold, HAS THE LATEST; reads on its own); `out/sheet.png` from the mp4.
- **Voice check** (`_tools/voice_and_check.py`, log `_tools/voice_log.txt`): the prompted pass heard every line as
  written. The unprompted line-by-line pass matches too, apart from homophones (writes/rights, any one/anyone, read/reed)
  and "N copies" heard as "N-cop is". Not reworded: a spoken "N" is just "en", and the caption and the N knob card
  show the letter.
- **Stills of every beat** (`_tools/look.py beats`, 32 frames) before the render. Found and fixed: ring nodes popped
  with `translate(-50%,-50%)` on top of their margin centring, so they sat 52–68 px up-left of their pills and links
  (s2, s6, s10, s12); the s5 kicker ran into the AS THE PAPER DESCRIBES tag (kicker shortened to AMAZON · DYNAMO ·
  2007); the s5 dot field was small (enlarged); the s7 latency race looped and reset mid-line (now one race that holds,
  slow bar pulses); WAIT FOR 2 · DONE and WAIT FOR ALL 3 overlapped (the first moved above the lanes). Re-checked
  only those beats.
- **mp4 sheet:** every 2.5 s frame is a different picture; no overlaps, no text past the margins, captions clear of
  the scenes; no digit of (3, 2, 2) shows before it is spoken (placeholders "–" until then); no rolling counters.
- **Unprompted Whisper on the mp4** (`_tools/mp4_check_log.txt`): matches the script except homophones
  (write/right, any one/anyone), "N copies" → "End copies", and "a read for R" lost its final "R" in the continuous
  pass (the line-level pass heard it).
- **Loudness:** -15.0 LUFS integrated, LRA 2.1 LU.

## Unsure

- "on a couple hundred nodes" in the voice is short for the draft's "a couple hundred nodes in the live (3,2,2)
  system the paper measured"; the screen gives the full wording.
- "A strict quorum would stall" is our plain-English version of the paper's "traditional quorum approach" being
  "unavailable during server failures and network partitions" (the quote is on screen).
- The draft is v0 and its source checklist is not ticked yet; every claim here follows the draft as written.
- The s8 kicker cross-fades in place ("A node is down" → "How Dynamo copes") over 0.4 s; in a paused frame the two
  overlap for a moment. Not re-rendered for it.
