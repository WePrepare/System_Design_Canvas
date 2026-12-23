# S5E09 reel: "Break it on purpose" (Netflix, Zomato: chaos engineering)

Draft: `plan_in_depth/Episodes/S5E09_Netflix_Zomato_Chaos_Engineering_DRAFT.md` (draft v0, 2026-12-17).
Sources (draft §10): Netflix, Chaos Monkey README (GitHub `Netflix/chaosmonkey`, read 17 Dec 2026); "Principles of
Chaos Engineering", principlesofchaos.org (last updated March 2019); Zomato Engineering, "A Tale of Scale: Behind the
Scenes at Zomato Tech for NYE 2023", 29 Feb 2024. The Simian Army post is not used (the draft says so).
Footer: "Simplified, based on public sources, as of 17 Dec 2026. Netflix, Chaos Monkey README; Principles of Chaos
(Mar 2019); Zomato, “A Tale of Scale”, 29 Feb 2024."
Voice: Kokoro `af_heart`, speed 1.05. 18 lines, 223 caption words, voice 89.1 s.

Not a repeat of S5E06 (graceful degradation), which used Zomato's kill switches flipped in chaos tests as its last
beat. Here the kill-switch experiment is one dim line ("see S5E06"). The reel is about the method: steady state, two
groups, a fault in a small blast radius, a difference is a weakness. The 300+ microservices figure is not reused.
Zomato's numbers here are the benchmarking ones (14,000 minutes, 100+ services, 0 outages), which S5E06 did not use.

## The script as voiced

| line | voice |
|---|---|
| hook | Fire stations run drills. Nobody waits for a real fire to learn the hose is too short. |
| hook2 | Many teams learn how their system fails in a real outage, with customers watching. |
| ask | Your interviewer asks: how do you know your system is resilient? |
| you | You say: we test in staging, we monitor, and we fix outages fast. |
| break1 | But even when every service works, their interactions can cause unpredictable outcomes. |
| break2 | Retry storms. Bad fallbacks. Cascading failures. And systems behave differently under real traffic. |
| name | This is chaos engineering: break things on purpose, before customers find the weakness. |
| s1 | First, define steady state: throughput, error rate, latency. |
| s2 | Predict it holds in a control group and an experiment group. |
| s3 | Then inject a real fault: a server crash, a cut link, a traffic spike. |
| s4 | If the two groups split, you've found a weakness. |
| nflx | Netflix's Chaos Monkey randomly terminates instances and containers in production, so engineers build resilient services. |
| zom1 | Zomato's New Year's Eve prep rested on chaos tests: slow upstreams, injected cache misses. |
| zom2 | Plus 14,000 minutes of benchmarking across 100-plus services, without a single service outage. |
| cost | The cost: some real risk. So keep the blast radius small. |
| iyi | In your interview: name steady-state metrics, pick an experiment, start small with an abort switch, and automate. |
| turn1 | Your turn. You drop a cache, and latency climbs. Did the experiment fail? |
| turn2 | Tell me in the comments. |

`say` override (captions unchanged): zom2 "14,000" -> "fourteen thousand", "100-plus" -> "a hundred-plus".

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | FIRE DRILL + OUR ANALOGY. Our own drawing sits mid-band: a hydrant, a building with a dashed practice target, a stopwatch that starts on "drills" ("Practice, on a schedule"). The hose unrolls to its end; the target pulses on "fire" and a faint aim line appears; water sprays from "hose" and lands short of the building; on "short" a dashed gap marker and HOSE TOO SHORT. |
| hook2 | Red. The drill card slides up and dims, FOUND IN A DRILL ✓. Card REAL OUTAGE (OUR SKETCH): six "svc" boxes go DOWN one by one on "fails"; FOUND IN A REAL OUTAGE on "outage"; twelve user icons turn red on "customers" and a "!" pops over each on "watching", CUSTOMERS WATCHING. |
| ask | Amber. INTERVIEWER bubble types "How do you know your system is resilient?" |
| you | YOU bubble types "We test in staging, we monitor, and we fix outages fast." (draft §3). STAGING card: four rows tick green on "staging", ALL GREEN. PRODUCTION card: three faint servers behind drifting fog, a pulsing "?", UNKNOWN (draft §3 diagram). MONITORING strip with a scrolling sparkline on "monitor"; FIX OUTAGES FAST on "fix", "…when they happen" on "fast". |
| break1 | Red. WHERE IT BREAKS + PRINCIPLES OF CHAOS. Quote card: "Even when all of the individual services in a distributed system are functioning properly, the interactions between those services can cause unpredictable outcomes." Five Service nodes in a ring, each OK with a ✓ badge, dots travelling on their links. On "interactions" one link turns red and its dots speed up; EVERY SERVICE ✓ · TOGETHER ✕ on "unpredictable". |
| break2 | Chips on their words: RETRY STORM (more red dots pile onto two links), BAD FALLBACK (one node reads FALLBACK ✕, amber), CASCADING FAILURE (the nodes go DOWN round the ring, ✕ badges). On "systems": quote "Systems behave differently depending on environment and traffic patterns"; a STAGING lane with four slow dots vs a REAL TRAFFIC lane with thirty fast ones. |
| name | Green. THIS IS CALLED / "Chaos engineering"; "Break things on purpose. Find the weakness before customers do." Card A CALM SYSTEM · OUR DRAWING: twelve OK servers with dots moving between them; on "purpose" a bolt drops onto one server, a dashed amber ring closes round it (FAULT · ON PURPOSE, BLAST RADIUS · SMALL); the steady-state line underneath keeps scrolling flat; on "weakness" the server reads WEAKNESS and WEAKNESS FOUND · NO CUSTOMER HIT pops. **Poster frame** (end of the line). |
| s1 | AN EXPERIMENT ON YOUR SYSTEM + PRINCIPLES OF CHAOS; a four-step tracker (Steady state, Hypothesis, Inject a fault, Disprove), step 1 lit. Chart "Steady state · a measurable output": a white line scrolling inside a dashed NORMAL band; chips THROUGHPUT, ERROR RATE, LATENCY PERCENTILES light on their words. A lane YOUR SYSTEM: Traffic -> three servers -> Responses OK, dots flowing. |
| s2 | Step 2 lit. The chart title becomes "Hypothesis · steady state holds in both groups"; the line turns cyan (CONTROL) and the lane is relabelled CONTROL on "control"; on "experiment" a violet EXPERIMENT line is born at the chart's right edge and an EXPERIMENT lane enters below. |
| s3 | Step 3 lit; a dashed amber BLAST RADIUS · THIS GROUP ONLY box surrounds only the experiment lane. Chips and faults on their words: SERVER CRASH (one server goes red "server ✕", its traffic re-routes), CUT LINK (one reply link turns red and dashed with a spark, replies stop there), TRAFFIC SPIKE (three times the dots, amber, servers amber). The experiment line starts to fall away from the control line. |
| s4 | Step 4 lit. The chart title turns red "Hypothesis disproved · the groups split"; the gap between the lines fills red; the experiment lane's Responses reads THROUGHPUT ↓; on "weakness" a WEAKNESS FOUND stamp lands on the experiment lane and DIFFERENCE = WEAKNESS pops on the chart. |
| nflx | NETFLIX · ITS README / "Chaos Monkey". README quote card: "Chaos Monkey randomly terminates virtual machine instances and containers that run inside of your production environment." Card PRODUCTION · OUR DRAWING: twelve INSTANCE/CONTAINER boxes with live activity bars; a red reticle glides to a box and terminates it (flash, TERMINATED, dashed and dark), four times, RANDOM PICK. A dimmed card waits below and lights green on "engineers": "Exposing engineers to failures more frequently incentivizes them to build resilient services." Footnote on "production": "It follows the Principles of Chaos Engineering · integrated with Spinnaker, Netflix's continuous delivery platform". |
| zom1 | Violet. ZOMATO · NYE 2023 · THEIR POST; quote card: "Chaos testing and benchmarking" were "the cornerstone" of their preparation. Card UPSTREAM DOWNTIME: Service -> Service mesh (BUILT WITH KUMA) -> Upstream; on "slow" a dial on the upstream link swings from NORMAL to SLOW, the upstream reads INJECTED DELAY, its dots crawl, and the pill "unrealistically high response times" pops. Card CACHE-MISS INJECTION: Service <-> Cache (HIT) | Database; on "cache" the cache reads MISS · INJECTED, red dots go on to the database, whose load bar climbs to red; "Tests database reliability under stress". A dim line: "Also in their post: kill switches flipped to trigger degraded mode (S5E06)". |
| zom2 | The two cards give way to BENCHMARKING · BEFORE NYE 2023: "14,000 minutes" counts up on its word (hidden before), "of benchmarking"; "100+" services on "100-plus"; "0" service outages + "without a single service outage" pops on "single" (hidden before). THEIR SAFETY RULES: a violet staircase load line climbs (GRADUAL LOAD INCREASE) under a red dashed line AUTOMATIC ABORT IF CRITICAL ALERTS FIRE; chips READ-ONLY OR SAFE WRITES, ISOLATED FROM PRODUCTION. |
| cost | Amber. THE COST; quote card (Principles of Chaos) "…must be an allowance for some short-term negative impact". Card USERS · OUR DRAWING: 220 user dots; a dashed red ring grows to swallow a big share of them on "risk", then on "blast radius small" it shrinks to a few amber dots, BLAST RADIUS label riding the ring; an ABORT button pulses; "One host · one region · a slice of traffic"; "Keeping it small is the chaos engineer's “responsibility and obligation”." |
| iyi | Green. IN YOUR INTERVIEW + "How do you know your system is resilient?"; rows tick on their words: Name steady-state metrics (THROUGHPUT · ERROR RATE · LATENCY) / Pick an experiment (KILL AN INSTANCE · SLOW A DEPENDENCY · DROP A CACHE · SPIKE TRAFFIC) / Start small, with an abort switch (ONE HOST · ONE REGION · A SLICE OF TRAFFIC) / Automate it (AND FIX WHAT IT FINDS); recap card on "automate". |
| turn1-2 | Amber. YOUR TURN; card PRACTICE QUESTION · OURS: "You drop a cache in the experiment group." / "Latency climbs." / "Did the experiment fail?"; a LATENCY chart where the experiment line climbs away from the flat control line; PASS? / FAIL? light in turn (no answer given). TELL ME IN THE COMMENTS; sources card; NEXT EPISODE · S5E10 "One regex took down the internet". |

## Every number and claim, and where it comes from in the draft

| on screen / in voice | draft section |
|---|---|
| Fire drills, the hose too short, practice on a schedule (tagged OUR ANALOGY) | §1 Hook; §10 says the fire-drill analogy is ours |
| Many teams first learn how their system fails in a real outage, with customers watching | §1 |
| "How do you know your system is resilient?" | §8 |
| Naive answer: test in staging, have monitoring, fix outages fast when they happen; staging all green vs production unknown | §3 (text and diagram note) |
| "Even when all of the individual services … functioning properly, the interactions … can cause unpredictable outcomes." | §4 (Principles quote) |
| Retry storms, bad (improper) fallbacks, cascading failures | §4 (weaknesses the Principles page names) |
| "Systems behave differently depending on environment and traffic patterns" (and so it prefers production traffic) | §4 |
| Chaos engineering = break things on purpose to find weaknesses before customers do | header (concept), §5 |
| An experiment; the four steps: steady state, hypothesis, inject real-world events, disprove | §5 (four steps), §2 ("4 steps") |
| Steady state = a measurable output: throughput, error rate, latency percentiles | §5 step 1 |
| Hypothesis: steady state holds in a control group and an experimental group | §5 step 2 |
| Real-world events: server crash, severed ("cut") network link, traffic spike | §5 step 3 |
| A difference between the groups is a weakness (found before customers find it); the split shown on the chart | §5 step 4 and the line after it; §5 visual note (two lanes, a dip = weakness found) |
| Blast radius: the fault stays in one group / small | §5 advanced principles (minimise blast radius) |
| Chaos Monkey "randomly terminates virtual machine instances and containers that run inside of your production environment" | §6 Netflix, §2 |
| "Exposing engineers to failures more frequently incentivizes them to build resilient services." | §6 Netflix |
| Follows the Principles of Chaos Engineering; integrated with Spinnaker, Netflix's continuous delivery platform | §6 Netflix |
| "Chaos testing and benchmarking" were "the cornerstone" of Zomato's NYE 2023 prep ("rested on chaos tests" in the voice) | §6 Zomato |
| Upstream downtime by injecting "unrealistically high response times" through the service mesh, built with Kuma ("slow upstreams") | §6 Zomato |
| Cache-miss injections to test database reliability under stress | §6 Zomato |
| Kill switches flipped to trigger degraded mode (one dim line, points to S5E06) | §6 Zomato |
| 14,000 minutes of benchmarking across 100+ services before NYE 2023 | §2 |
| 0 service outages, "without a single service outage" | §2 |
| Safety rules: read-only or safe writes, isolated from production, gradual load increase, automatic abort if critical alerts fire | §6 Zomato (benchmarking safety rules) |
| The cost is some real risk: "…must be an allowance for some short-term negative impact" | §7 |
| Minimising the blast radius is the chaos engineer's "responsibility and obligation" | §7 |
| One host, one region, a slice of traffic; abort switch | §8 point 3 |
| Interview checklist: steady-state metrics; experiments (kill an instance, slow a dependency, drop a cache, spike traffic); start small with an abort switch; automate and fix what it finds | §8 points 1-4 |
| Recap card | §9 recap |
| Practice question (drop a cache, latency climbs, did the experiment fail?), labelled OURS, no answer given | ours, built from §5 step 4 and §8's "drop a cache" |
| Next episode S5E10 "One regex took down the internet" | S5E10 draft title |

Generic drawings that are ours and carry no claim: the fire-drill picture, the "svc" boxes and user icons, the five
"Service" ring, the twelve-server calm system, the lanes (Traffic, server, Responses), the twelve INSTANCE/CONTAINER
boxes and the reticle (the README says "randomly", not how many or which), the dial and the load bar, the staircase
(no numbers), the user dot field, the latency chart in the practice question.

Left out on purpose: the culture point (§7 [ours]); "Imagine a seemingly minor service causing major disruptions"
(§4, Zomato; no time); "tooling and discipline" as a cost (§7; Zomato's safety rules are shown in zom2 instead);
"automate experiments to run continuously" is in the checklist and recap only.

## Checks

- Whisper read-back (`voice.py --check`): all 18 lines heard as written on the first pass ("14 ,000", "100 -plus",
  "steady -state" are Whisper's token splits). The first voice was 91.2 s; "only" and "was built on" came out, the
  hook was shortened, and pauses and tail were trimmed to 89.1 s. The second read-back was also clean.
- Stills: 32 stills of every beat before the video, then 9 of the changed beats. Fixed: the source footer ran to three
  lines (shortened); the lower half sat empty during the hook (the drill card now sits mid-band and slides up when the
  outage card comes in), during `s1` (the lane now shows from `s1` as YOUR SYSTEM, then becomes CONTROL) and at the
  start of `nflx` (the "why" card now waits dimmed); moving dots crossed the "Service"/"server" labels (packets now sit
  under the nodes); the WEAKNESS FOUND stamp covered the chart's split (moved onto the experiment lane and shrunk
  inside the right margin).

## Final (2026-12-23)

- `out/S5E09.mp4`: 89.11 s, 1080x1920, h264 30 fps + aac, 2,673 frames, no page errors in the render log. Rendered
  twice to the same name. After the first render, the sheet showed the interviewer bubble alone for ~4.5 s (10.8-15.3 s),
  so the PRODUCTION "?" card now enters on "system" in the question. The second render changed only that, and an
  8-frame strip cut from the new mp4 (9-16 s) confirms it. The voice track is the same in both.
- `out/sheet.png` (from the first mp4) looked at: every 2.5 s tile is a different picture. The sparsest moments are
  the 0.35 s scene fades. No counter shows before its word: 14,000, 100+ and 0 are hidden until spoken, and 14,000
  counts up for 0.45 s with no equation on screen.
- Poster `out/S5E09_poster.jpg` (end of `name`): "Chaos engineering", the subtitle, the calm system with the fault in
  its small ring, steady-state line and WEAKNESS FOUND · NO CUSTOMER HIT. It reads on its own.
- Unprompted Whisper (faster-whisper small, no hint) on the mp4: the whole script word for word except two sound-alikes,
  "test in staging" -> "test and staging" and "you've found" -> "you found". The primed check heard both right, and the
  captions show the script's words.
- Loudness: integrated -15.0 LUFS, LRA 1.9 LU.

## Unsure

- 89.1 s is inside 60-90 s but near the top; 223 words is a little over the 150-220 guide.
- "Rested on chaos tests" is our plain-English for "chaos testing and benchmarking" being "the cornerstone". The exact
  words are on screen in the same beat, and benchmarking follows in the next line.
- "So engineers build resilient services" shortens the README's "incentivizes them to build resilient services". The
  full quote is on screen.
- The fault server in the name beat flickers in opacity, so a moving dot behind it shows through faintly (visible in
  the poster, minor).
- The draft is v0 and its checklist (re-trace every quote) is not ticked yet.

## Kit ideas (not applied to kit/)

- A packet layer added after the nodes paints over their labels. Build packets before nodes, or give `.pkt` a lower
  z-index than `.node`, so dots pass under boxes.
