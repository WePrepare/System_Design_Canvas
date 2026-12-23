# S4E02 reel: Amazon Dynamo, consistent hashing ("Add a server without moving everything")

Draft: `plan_in_depth/Episodes/S4E02_Amazon_Dynamo_Consistent_Hashing_DRAFT.md` (draft v0, 2026-12-17).
Source: G. DeCandia et al., "Dynamo: Amazon's Highly Available Key-value Store", SOSP 2007. As of: 2007 (draft §10).
Voice: Kokoro `af_heart`, speed 1.05. 17 lines, 227 caption words, voice.wav 81.4 s.

## Order and how it connects

Hook (busiest shopping week, carts on ten servers, you need an eleventh; draft §1) → interview question → naive
answer, hash mod N (§3) → "Sounds right. Here's where the round slips away." → the stat (Dynamo paper: tens of
millions of cart requests, well over 3 million checkouts in one holiday-season day; §2) → where it breaks (mod 10
becomes mod 11; a cart stays only if both answers match, about 1 in 11, so about 90% move: §4 [ours], shown with
an OUR ARITHMETIC tag) → the concept named (consistent hashing, green) → the ring: servers and carts on one ring,
like a clock face (the analogy is [ours], tagged), each cart → next server clockwise, add a server at four o'clock,
only the arc just before it moves (§5) + the paper's "only affects its immediate neighbors" (§4) → how Dynamo did
it: virtual nodes (§5, §6), preference list with N = 3 (§5, §6) → the cost (uneven without virtual nodes; primary-key
only interface; §7) → in your interview (§8) → your turn (a server dies: whose carts move, to which server?).

S4E01 (sharding, just before) ends on "Keys are hashed across four shards. You add a fifth. Which rows have to
move?", which this episode answers in its break. Next card: S4E03 "Never lose an item in the cart".

## Shot list (line id → what is on screen)

| line | on screen |
|---|---|
| hook | BUSIEST SHOPPING WEEK. Card CART TRAFFIC · THIS WEEK: a bar chart scrolling left, newer bars taller, the tallest amber; PEAK tag on "week". Headline "The busiest week / of the year". On "ten" ten server tiles (0–9) pop in, cart dots drop into them and their load bars climb to amber/red; "10 servers" replaces the headline. On "eleventh" the row makes room and a dashed green tile 10 slides in; amber "+1" pill and YOU NEED ONE MORE. |
| ask | THE INTERVIEW. Amber INTERVIEWER bubble types "Which server gets each cart?"; ten tiles appear on "server" and an amber "?" hops between them. |
| you | YOU bubble types "Hash the cart number, / mod the number of servers."; on "mod" a code box `server = hash(cart) mod 10` with a worked line that cycles (`hash = 23 → 23 mod 10 = 3`, 47 → 7, 90 → 0 …); a dot drops to that tile each time and the tile lights. |
| slip | LOOKS FINE (green) on "Sounds right"; on "slips" both answer lines struck through in red, bubble border red, the 10 in the code turns red, tag UNTIL THE 10 CHANGES. Mood red. |
| stat | AMAZON · DYNAMO PAPER · 2007, tag BUSY HOLIDAY SEASON. Card "Dynamo · Amazon's highly available key-value store · BUILT FOR LOOKUPS BY KEY" with six use-case chips popping in (shopping carts, best-seller lists, session management, customer preferences, sales rank, product catalogue). Card SHOPPING CART SERVICE · ONE DAY: "Tens of millions" pops on "tens", "of requests", a stream of request dashes. Card CHECKOUTS THAT DAY: "Well over" + "3 million" pops on "3", carts on a conveyor turn green as they pass the middle. |
| brk1 | WHERE IT BREAKS (red). Formula card `server = hash mod 10`; ten tiles; twelve cart chips (5, 18, 23, 31, 39, 47, 64, 76, 85, 90, 92, 99, "CARTS, BY THEIR HASH") with cyan lines to their mod-10 tile. On "eleventh" tile 10 slides in; the 10 turns amber on "10"; on "11" the 10 is struck and a red 11 pops, then line after line re-draws itself to its mod-11 tile: eleven turn red, the line from 5 (5 mod 10 = 5 mod 11) turns green. |
| brk2 | Example card: `23 · mod 10 → 3 · mod 11 → 1 · MOVES` (on "cart") and `5 · mod 10 → 5 · mod 11 → 5 · STAYS` (on "both"); chips 23 and 5 outlined in the row above; "≈ 1 in 11 stays" + OUR ARITHMETIC on "one in eleven". |
| brk3 | Red card: "≈ 90%" pops on "90%", "of carts move", OUR ARITHMETIC; red dots stream along every red line to the new tiles; all tiles turn red and shake from "carts"; tag IN YOUR BUSIEST WEEK on "busiest". |
| name | THE FIX (green). An empty ring draws itself round; card THIS IS CALLED / Consistent hashing pops on "consistent". |
| ring1 | STEP 1 "Servers and carts on one ring · HASH(CART) → A SPOT ON THE RING". Servers A–E pop onto the ring on "servers"; a hash(cart) pill at the centre, and 21 carts fly out from it to their spots on "carts"; clock ticks and 12 / 3 / 6 / 9 fade in on "clock" with tag CLOCK FACE · OUR ANALOGY. |
| ring2 | STEP 2 "Each cart → the next server clockwise". Each server's arc sweeps clockwise from its predecessor in its colour and the carts in it take that colour; a rotating arrow round CLOCKWISE in the centre; an example cart's trail runs clockwise to its server, which glows; then another, and another. |
| add | "Add a server · It takes one arc. Nothing else moves." On "four" a green "+" server pops at 4 o'clock with a NEW tag. On "Only" the arc between B (3 o'clock) and the new server turns green and its three carts turn green and hop; centre "ONLY THIS ARC MOVES"; quote card "…departure or arrival of a node only affects its immediate neighbors…" THE DYNAMO PAPER. On "The rest" a white halo ripples round every other cart; centre "THE REST STAY PUT". Poster frame (end of this line). |
| vnodes | HOW DYNAMO DID IT. Card VIRTUAL NODES ("TOKENS") "Each server, many spots on the ring". Four servers A–D at uneven spots with arcs to match; SHARE OF THE RING bars (computed from the arcs on screen) clearly uneven, tag UNEVEN. On "many" each server splits into six tokens that fly round to their spots; arcs and bars re-compute as they move; EVENS OUT on "load". On "bigger" four more D tokens pop in, D's bar grows, tag D · BIGGER MACHINE. |
| pref | Card PREFERENCE LIST · COPIES "Home node, then the next ones clockwise". Ring A–G, key K between A and B. On "keep going clockwise" a green trail runs from K through B, C to D, each node lighting as it is reached; on "Three" copies fly from K to B, C and D; HOME on B ("home"), COPY on C and D ("next"); card PREFERENCE LIST FOR K "B → C → D", N = 3, EVERY NODE CAN WORK OUT THIS LIST FOR ANY KEY; replication dots keep running B → C → D. |
| cost | WHAT IT COST THEM (amber). Card PLAIN CONSISTENT HASHING "Load is uneven · Random spots: some servers get big arcs, some small" with a small three-server ring whose arcs are visibly unequal; FIX: VIRTUAL NODES on "uneven". Card THE INTERFACE "Lookups by key only", quote "simple primary-key only interface" (the paper); on "looks" `key: cart 23 → the cart ✓`; on "key" `any other query ✗ THE APP'S JOB`. |
| tips | IN YOUR INTERVIEW: three cards tick on "draw", "say", "add": Draw the ring (SAY "CONSISTENT HASHING") / What moves when a node joins (ONLY ITS NEIGHBOUR'S ARC) / Virtual nodes + replicas (EVEN SPREAD · A PREFERENCE LIST). |
| twist | YOUR TURN + WHAT IF. The A–E ring with its carts; on "dies" C turns red, shakes, its arc goes dark, tag DOWN, its carts blink amber/grey; an amber "?" hops between the other servers (nobody on screen decides); "Whose carts move? / And to which server?"; COMMENT YOUR ANSWER on "Tell"; NEXT EPISODE · S4E03 "Never lose an item in the cart" on "comments". |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| busiest shopping week of the year; your carts live on ten servers; you need an eleventh | §1 Hook (the scenario is the draft's own hypothetical) |
| naive answer: hash the cart number, mod the number of servers; `server = hash(cart) mod 10` | §3 ("Server = hash(key) mod number_of_servers"), §1 ("cart number mod 10") |
| worked lines `23 mod 10 = 3`, `47 → 7` … and the twelve example hashes (5 … 99) with their mod-10 / mod-11 servers | our illustration of §3 / §4; each line is plain arithmetic, true as shown |
| Amazon, Dynamo paper, 2007; busy holiday season | §2 source line, §10 |
| Dynamo: Amazon's highly available key-value store | paper title, §10 |
| built for lookups by key: shopping carts, best-seller lists, session management, customer preferences, sales rank, product catalogue | §6 first bullet ("built for primary-key access") |
| tens of millions of requests to the shopping cart service in one day | §2 |
| well over 3 million checkouts that day | §2 |
| mod 10 becomes mod 11 when you add the 11th server | §1, §4 |
| a cart stays only if hash mod 10 = hash mod 11; about 1 in 11 stays; about 90% of carts move — OUR ARITHMETIC tag | §4 **[ours, arithmetic]**; §9 Q1 |
| in your busiest week | §1 |
| Dynamo's answer is called consistent hashing | §4 ("Its answer is consistent hashing"), §6 ("Data is partitioned and replicated using consistent hashing") |
| servers and carts hashed onto one ring; like a clock face — CLOCK FACE · OUR ANALOGY tag | §5 analogy (§10: the clock analogy is **[ours]**), §6 (hash output treated as a ring) |
| each cart belongs to the next server clockwise | §5; §6 ("each node owns the region between it and its predecessor") |
| add a server at four o'clock: only the carts just before it move, to the new one; the rest stay put | §5 |
| "…departure or arrival of a node only affects its immediate neighbors…" | §4 (the paper's quote, as the draft gives it) |
| virtual nodes ("tokens"): each server takes many spots; load evens out; bigger machines take more | §5 refinement 1, §6 |
| uneven arcs from random spots (UNEVEN bars; the bars are computed from the arcs drawn, no numbers shown) | §5 ("random positions make some servers own big arcs and others small ones") |
| copies: home node plus the next nodes clockwise; three copies = home + next two; K in (A, B] → B, C, D | §5 refinement 2 (N − 1 next nodes), §6 ("e.g. C and D for N = 3"), §2 (3 copies is the common setting), §9 Q3 |
| every node can work out this list for any key | §5 |
| cost: plain consistent hashing is uneven, virtual nodes fix it | §7 first bullet |
| cost: lookups by key only; "simple primary-key only interface"; anything else is the application's job | §7 second bullet |
| interview: draw the ring and say "consistent hashing"; what moves when a node joins (only its neighbour's arc); virtual nodes and replicas (preference list) | §8 points 1–3 |
| your turn: a server on the ring dies; whose carts move, and to which server? (answer not given) | §4 ("removing a failed server"), §5, §8 point 2 ("joins or leaves") |
| Next: S4E03 "Never lose an item in the cart" | S4E03 draft title |

Placeholders, not claims: the traffic chart (no axis, no numbers), server numbers 0–10 and letters A–G, the
example hash values, the carts' spots on the ring, "key: cart 23 → the cart".

Left out on purpose: "hundreds of services" (§2) and the (3, 2, 2) read/write quorum (§2, it is S6E02's concept);
"completely decentralised / no manual administration" (§6) and the membership protocol (§7 [ours], S6E02) to keep
the reel near 80 s; "every move is network traffic / a moment where the key may be missing" (§4) is only shown
(red dots on the move), not said. Amazon's DynamoDB is never named (§10: a different, later system).
No logos; "Amazon" and "Dynamo" in plain type; all diagrams are ours.

## Checks

- `voice.py --check` (prompted) and an unprompted line-by-line Whisper pass (`_tools/voice_and_check.py`),
  round 1: every one of the 17 lines heard as written. 81.2 s, 227 caption words.
- Stills of every beat (38 frames) looked at before any video. Fixed:
  - hook: the lower half was empty for the first 3 s → headline "The busiest week of the year" until "ten";
  - interview: nothing under the question → the ten tiles appear on "server" with a hopping "?";
  - "CLOCKWISE" text crossed its arrow → arrow radius 70 → 118, round the word;
  - virtual-node jitter made "evens out" visibly uneven → jitter ±3° → ±1.5°;
  - every ring node was drawn 36 px up-left of its spot (CSS margin plus translate(-50%,-50%)) → margins removed;
  - copies floated inside the ring → they sit behind B, C, D as badges;
  - cost card had spare height; twist ring / question / next card spaced out.
- First full render (81.2 s): sheet from the mp4 matched the stills. h264 1080x1920 30 fps, -15.0 LUFS, LRA 1.9,
  freezedetect (1.5 s) none. Unprompted Whisper on the mp4 matched the script except "Your carts sit" → "Your cart
  sit" and "Whose carts move, and to which server?" → "Whose carts move into which server?" (both heard right
  line by line, so run-on words). Reworded to "Your carts live on ten servers" and "Whose carts move? And to which
  server?" (screen question changed to match), re-voiced: every line heard as written, unprompted, 81.4 s.
  Re-rendered to the same file.
- Final render (81.4 s, 2,443 frames): h264 + AAC, 1080x1920, 30 fps; integrated -15.0 LUFS, LRA 1.8 LU;
  freezedetect (1.5 s) none. Unprompted Whisper on the final mp4 matches the script word for word, apart from
  spelling: "carts" → "cart's", "its home node" → "it's home node", numbers as digits.

## Final render

`out/S4E02.mp4`: 1080x1920, 30 fps, 81.4 s. Poster `out/S4E02_poster.jpg` = end of the "add" line (new server
at four o'clock, the one green arc, THE REST STAY PUT, the paper's quote). Sheet `out/sheet.png` from the mp4.
Rendered twice to the same file (one re-voice after the unprompted Whisper pass); no other copies.

## Unsure

- "Tens of millions … in one holiday-season day": the draft gives the day's numbers under "describing Amazon's
  busy holiday season"; the reel says "one holiday-season day" and never names a date.
- The new server is drawn as "+" rather than a letter, so it can't be confused with A–E; the twist reuses the
  A–E ring without it.
- The "≈ 90%" is the draft's [ours] arithmetic (1 − 1/11 ≈ 91%, "about 90%"), tagged OUR ARITHMETIC on screen.
- Kit idea: none new; the two Whisper slips were run-on words ("carts sit", "move, and to") that line-by-line
  checks heard correctly. An unprompted whole-file pass catches what the per-line check can't.
