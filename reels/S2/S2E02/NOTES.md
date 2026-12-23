# S2E02 · Who decides which server gets your request? (Google Maglev and Meta Katran: load balancing)

Draft: `plan_in_depth/Episodes/S2E02_Maglev_Katran_Load_Balancing_DRAFT.md` (draft v0, 2026-12-17).
Sources: D. E. Eisenbud et al., "Maglev: A Fast and Reliable Software Network Load Balancer", NSDI 2016 (Google);
Katran README (Meta, `facebookincubator/katran`), read 17 Dec 2026.
As of: 2016 (Maglev paper) and 17 Dec 2026 (Katran README) (draft §10).

Voice: Kokoro `af_heart`, speed 1.05. 18 lines, 225 caption words, voice.wav 80.8 s.

## Order and how it connects

Hook (one address, many machines) -> interview question -> naive answer (one box, round-robin) -> the stat
(Maglev carries almost all of Google's incoming user traffic; one machine fills a 10 Gbps link) -> where it
breaks (the box has a ceiling; turns per packet split a connection) -> the fix named ("a host at the door who
remembers you": spread, stick, survive, shown on the same LB -> A B C D picture as the break, with server C
dying and only its connections moving) -> how Google did it (Maglev: software on Linux servers, scale out,
5-tuple hash + connection table) -> how Meta did it (Katran: L4 in front of L7) -> the cost -> in your
interview -> your turn (who balances the Maglev machines themselves? answer, ECMP, not given).
S2E01 (just before) ends on "grow out: more branches, same menu"; this one opens on the many machines behind
one address and keeps its restaurant (the host at the door, draft §5).

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | ONE ADDRESS · MANY MACHINES. A search bar types "system design interview"; four users; a ghosted grid of 24 machines behind. On "Behind" a node "One address · THE SEARCH PAGE" pops and request dots stream into it; on "many" the grid lights up from the centre out; on "machines" an amber "?" pops and an amber highlight hops from machine to machine; tag WHICH ONE ANSWERS YOU? |
| ask | THE INTERVIEW. Amber INTERVIEWER bubble types "Who decides which server gets your request?"; servers A B C D pop on "server", links faint, an amber "?" pulses where the decision should be. |
| you | Cyan YOU bubble types "One load balancer box. It takes turns: A, B, C."; on "box" a rack-style appliance "Load balancer · ONE BOX · TAKES TURNS" replaces the "?"; numbered packets 1, 2, 3 land on A, B, C exactly as each letter is said, then 4 on D, 5 on A…; tag "Round-robin: 1 → A, 2 → B, 3 → C…". |
| stat | GOOGLE · MAGLEV, tag THE PAPER · NSDI 2016. Card AS OF 2016, "Almost all" pops on "almost", "of Google's incoming user traffic went through Maglev". Below: users -> a glowing Maglev gate -> Google's servers, every dot passing the gate; MAGLEV label on "Maglev"; tag SERVING GOOGLE'S TRAFFIC SINCE 2008. |
| speed | The flow gives way to a card ONE MAGLEV MACHINE: "10 Gbps" pops on "10-gigabit", "a link it can fill, with small packets"; a pipe fills with racing packets to the word "packets"; tag ABOUT 350 NS PER PACKET, NORMALLY. |
| box | Red mood, WHERE IT BREAKS. Requests rain down and pile up red above one wide "Load balancer · ONE BOX"; its CAPACITY meter fills to red and the box shakes; tag CEILING: THE BOX ITSELF. |
| grow | "TO GROW, USUALLY" and a dashed "New hardware · BUY IT · INSTALL IT PHYSICALLY" crate slides in on "buy". |
| split | ONE CONNECTION, MANY PACKETS + tag OUR EXPLANATION. "Your connection" with packets 1-4 (violet) on "many"; on "Take turns" they go through a "TAKES TURNS" box: 1 to A (green, KNOWS YOU), 2 to B on "hits" (red, the packet drops), 3 to C, 4 to D (red "?"); "Who are you?" bubble on B on "never"; stamp CONNECTION BROKEN on "heard". |
| name | Green mood, THE FIX. Card "A host at the door who remembers you" with chips Spread · Stick · Survive; a door-icon node "Load balancer · THE HOST"; servers A B C D; a REMEMBERS book. |
| spread | "Spread" chip lights; eight coloured connections arrive one by one and are seated A, B, C, D, A, B, C, D; a CONN chip lands under each server; each connection's row appears in the book (colour → letter); tag SPREAD · EVENLY. |
| stick | "Stick" lights; every connection now streams packets along its own coloured path to the same server; servers pulse as packets land; tag STICK · SAME SERVER, EVERY PACKET. |
| survive | "Survive" lights; on "dies" server C turns red and is struck through, its two chips shake and fly to A and D, their paths bend to the new servers, their book rows flip C → A / C → D in amber; the other six connections never move; DOWN under C; tag MOVE AS FEW AS POSSIBLE · THE REST STAY PUT. Poster frame (end of the line). |
| maglev | Neutral mood, GOOGLE MAGLEV · IN THE PAPER. Three "Maglev · LINUX" machines with packets dropping into each; the paper's phrase "a large distributed software system that runs on commodity Linux servers" fades in on "software"; a "Special hardware box · NOT THIS" is struck through on "ordinary"; on "add" the three slide apart and a fourth (ADDED, green) slides in; tag + ADD MACHINES · N+1 REDUNDANCY. |
| hash | EACH PACKET · ITS 5-TUPLE: source IP, source port, dest. IP, dest. port, protocol light in turn on "five-tuple"; lines join into hash(…) with scrambling characters, then hash(5-tuple) → Server B on "pick"; CONNECTION TABLE: two dim rows, then "your connection → B" types in on "records"; tag LATER PACKETS REUSE IT. |
| katran | META KATRAN · IN ITS README + tag L4 / L7: OUR SUMMARY. Users -> Katran (amber, "IN THE LINUX KERNEL") -> three L7 balancers -> six servers, in two dashed bands: LAYER 4 "Addresses and ports only" (on "layer"), the L7 row pops on "addresses", LAYER 7 "Reads the request: host, path, cookies" on "Layer-seven"; packets turn violet after an L7 balancer; quote card "easily scale out Layer7 load balancers" · KATRAN'S JOB · FROM ITS README on "read". |
| cost | Amber, THE COST: card 1 (on "Building") blocks stack up, "Building your own is a big project · A whole distributed system, to replace a box you can buy · OUR READING: SENSE AT GOOGLE'S SCALE, RARELY AT A STARTUP'S"; card 2 (on "And") a fixed column of table slots fills amber, "The connection table has a fixed size · Remembering connections takes memory, and memory is finite · THE PAPER: A FIXED-SIZE TABLE PER MACHINE". |
| intv | IN YOUR INTERVIEW, four cards that tick as said: L4 or L7, and why (addresses + ports, or the request) · How it picks a server (round-robin · least connections · hashing) · When a server dies (health checks · consistent hashing) · Run more than one (no single point of failure). |
| turn | Amber, YOUR TURN: "Your packet" above four Maglev machines, each tagged SAME ADDRESS; the dashed next hop flickers from machine to machine (nobody decides on screen), a bobbing "?"; "Who decides which Maglev?"; COMMENT YOUR ANSWER; NEXT EPISODE · S2E05 "Rows or documents: how Discord chose". |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| One address, many machines behind it; something must pick which machine answers | §1 Hook ("Behind one web address sit thousands of machines" softened to "many") |
| "Who decides which server gets your request?" | title; §8 |
| Naive answer: one (hardware) load balancer box that takes turns, request 1 → A, 2 → B | §3 (both naive answers) |
| As of 2016, almost all of Google's incoming user traffic went through Maglev | §2 ("almost all … as of the paper"); paper NSDI 2016 |
| Serving Google's traffic since 2008 | §2 |
| One Maglev machine can fill (saturate) a 10 Gbps link with small packets | §2 |
| About 350 ns per packet, normally | §2 |
| One box has a ceiling (capacity limited by the box); to grow you usually buy and physically install new hardware | §4 (first bullet, with its "usually") |
| A connection is many packets; turns per packet send packet 2 to a server that has never heard of it — tag OUR EXPLANATION | §4 [ours, consistent with the paper's reasons] |
| A host at the door who remembers you; spread new connections evenly; keep each on the same server; when a server dies move as few as possible, the rest stay put | §5 analogy + "The pieces" [ours, summary] (spread / stick / survive change) |
| Maglev is software on ordinary (commodity) Linux servers; quote "a large distributed software system that runs on commodity Linux servers"; not special hardware | §6 Maglev, first bullet |
| To grow, add machines (scale out); N+1 redundancy | §6 |
| Each Maglev machine hashes the packet's 5-tuple (source and destination IP and port, plus protocol) | §4 (the paper hashes the 5-tuple instead of round-robin); §6 (consistent hashing) |
| Records the pick in a connection (tracking) table; later packets of the connection reuse it | §6 |
| Katran is layer 4; runs in the Linux kernel | §6 Katran (L4; XDP/BPF inside the kernel) |
| L4 reads addresses and ports only; L7 reads the request (host, path, cookies); L4 in front of L7 balancers — tag L4 / L7: OUR SUMMARY | §5 L4 vs L7 [ours] (§10 marks the L4/L7 summary as ours) |
| Katran's job: "easily scale out Layer7 load balancers" | §6 Katran (README quote) |
| Cost: building your own is a big project; a whole distributed system to replace a box you can buy; sense at Google's scale, rarely at a startup's — OUR READING | §7 first bullet [ours] |
| Remembering connections costs memory, and memory is finite; a fixed-size connection tracking table per machine | §7 second bullet |
| Interview: L4 or L7 and why; how it picks (round-robin, least connections, hashing); what happens when a server dies (health checks, consistent hashing); run more than one (no single point of failure) | §8 points 1-4 |
| Your turn: every Maglev machine announces the same address (VIP); who decides which Maglev gets your packet? (answer not given: routers, ECMP) | §6 (ECMP, same VIP at equal cost); §9 Q2 |
| Next: S2E05 "Rows or documents: how Discord chose" (S2E03, S2E04 are backlog) | S2E05 draft title |

Placeholders, not claims: "system design interview" in the search bar; request numbers 1, 2, 3… (the draft's own
"request 1 to server A, request 2 to server B"); servers A–D; eight coloured connections; "→ Server B" as a
hash result; the "a connection → D / → A" rows; field names in place of real addresses and ports.

Left out on purpose: 9.06 million packets per second at 100-byte packets (§6; a third number in a 4 s beat),
ECMP itself (it is the twist's answer), DSR replies bypassing Katran and its weighted Maglev hashing (§6; no
room without crowding the L4/L7 beat), "changes move some connections anyway" (§7 [ours]; one cost beat less
keeps the reel near 80 s), the hardware pair's "single point of strain" (§4).

## The script as voiced (18 lines, 225 caption words)

hook: You open a search page. Behind that one address sit many machines. · ask: Your interviewer asks: who
decides which server gets your request? · you: You say: one load balancer box. It takes turns: A, then B, then
C. · stat: As of 2016, almost all of Google's incoming user traffic went through one system: Maglev. · speed:
One Maglev machine can fill a 10-gigabit link with small packets. · box: But one box has a ceiling. · grow: To
grow, you usually buy new hardware. · split: And a connection is many packets. Take turns, and packet two hits
a server that's never heard of you. · name: You need a host at the door who remembers you. · spread: Spread new
connections evenly. · stick: Keep each one on the same server. · survive: If a server dies, move as few as
possible. · maglev: Maglev does this in software, on ordinary Linux servers. To grow, add machines. · hash:
Each machine hashes the packet's five-tuple, and records the pick in a connection table. · katran: Meta's
Katran works at layer four: addresses and ports only. Layer-seven balancers behind it read the request. ·
cost: The cost? Building your own is a big project. And that connection table has a fixed size. · intv: In
your interview: L4 or L7, how it picks, what happens when a server dies. And run more than one. · turn: Every
Maglev machine announces the same address. So who decides which Maglev gets your packet? Tell me in the
comments.

## Checks (23 Dec 2026)

- **Voice** (`_tools/voice_and_check.py`: kit voice.py + an unprompted line-by-line read-back under one lock):
  1. Round 1: every line read back as written unprompted, but the prompted pass dropped "But one box has a
     ceiling" and stacked those six caption words on one timestamp. Split `box` into `box` + `grow`.
  2. Round 2: unprompted, all 18 lines as written ("Catran" for Katran and "ad machines" are homophones). The
     prompted pass hallucinated "You can find the link in the description." for the short `box` line, so its
     six words were spread over the line by the aligner; `_tools/word_check.py` compared them with Whisper's
     own unprompted word times: within 0.09 s, kept.
- **Stills:** every beat looked at before the video (31 stills), then the changed beats twice more (18).
  Fixed before rendering: footer ran to three lines (shortened source line); empty lower half during the hook's
  first second (ghosted machine grid) and the whole `ask` line (servers + "?" appear with the question); the
  stat scene's flow strip read as random dots and left 6 s of empty band (rebuilt as users → Maglev gate →
  servers, then a big speed card on `speed`; a meaningless "bypass" dot removed); box scene re-centred and the
  lone USUALLY tag folded into "TO GROW, USUALLY"; empty half during `maglev` (struck "Special hardware box");
  "hash(conn)" now "hash(5-tuple)"; Katran's L7 links and servers drew before the L7 row existed; the
  interview cards and the your-turn layout enlarged to fill the band; the strike on the hardware box sat
  under the title like an underline (raised).
- **After the first render** (mp4 sheet + frames pulled from the mp4): scene crossfades showed two top rows
  at once ("THE COST" over "IN YOUR INTERVIEW") and, at the exact cut, both scenes near full opacity (the
  kit fades out with ease-in and in with ease-out). Fixed: every scene's kicker/tag row leaves just before
  its cut and arrives just after (`EPISODE.update`), scene windows moved to [line − 0.1 s, next line] so the
  dissolve sums to about 1 without a double exposure; the cost, name and interview scenes' first element now
  enters at the line start (the cost scene was near-blank for ~0.6 s). Re-rendered to the same file.
- **Final:** `out/S2E02.mp4`, 1080x1920, 30 fps, h264 + AAC, **80.8 s** (2,424 frames); poster
  `out/S2E02_poster.jpg` = end of `survive` (C down, its two connections moved, MOVE AS FEW AS POSSIBLE);
  `out/sheet.png` from the mp4.
- **Unprompted Whisper on the mp4** (faster-whisper small, no prompt): the whole script word for word;
  homophones only ("Catran", "packets 5 tuple" for "packet's five-tuple", "packet 2").
- **Loudness:** ebur128 on the mp4: integrated −15.1 LUFS, LRA 1.9 LU.
- **Frozen picture:** ffmpeg freezedetect (noise 0.0005, 1.5 s): none.
- Nothing outside the 70 px margins or the y 230–1410 band; captions never covered; footer two lines.

## Unsure / for a person

- The draft is v0; its checklist (re-trace every claim to the paper and README) is not ticked.
- "As of 2016, almost all…": the draft's hedge is "as of the paper"; the paper is NSDI 2016, so the reel says
  2016.
- "Since 2008" is on screen only (not voiced), as "Serving Google's traffic since 2008".
- The survive beat shows only the dead server's connections moving (the draft's analogy: "only their tables
  are reseated"); real consistent hashing *minimises* moves (§7 [ours]); the voice says "as few as possible".
- "Meta's Katran works at layer four" + "layer-seven balancers behind it": the README says Katran is L4 and
  exists to scale out L7 balancers; "behind it" is our L4/L7 summary (tagged on screen).
- The twist's answer (ECMP routers) is in the draft §6/§9 but not in the reel, so the comments have something
  to answer.

## Kit ideas (not applied: kit/ is shared)

- voice.py's prompted Whisper pass can hallucinate on a very short line (here "You can find the link in the
  description." for a six-word line); falling back to an unprompted pass when the prompted text shares no words
  with the line would give real word times.
- ffmpeg drawtext has no fontconfig on this machine, so `_tools/tile.py` tiles stills without labels.
