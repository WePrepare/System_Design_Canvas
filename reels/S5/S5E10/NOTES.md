# S5E10 reel: "One regex took down the internet" (Cloudflare, 2 July 2019: learning from a postmortem)

Draft: `plan_in_depth/Episodes/S5E10_Cloudflare_Regex_Postmortem_DRAFT.md` (draft v0, 2026-12-17).
Source line (draft §10): John Graham-Cumming, "Details of the Cloudflare outage on July 2, 2019", Cloudflare Blog,
July 2019. As of Jul 2019. All times UTC, as in the post. Voice: Kokoro `af_heart`, speed 1.05.

The title is the draft's hook. As the draft's writing note asks, the body never says "the internet": the voice
says "sites behind Cloudflare" and "every Cloudflare domain".

## The script as voiced

hook1: An engineer ships a tiny rule change. Every test passes. ·
hook2: Minutes later, sites behind Cloudflare worldwide show 502 Bad Gateway. ·
ask: The interviewer asks: how would you roll out security rules? ·
you: You say: attacks move fast, so push every change everywhere, at once. Sounds right. ·
stat: Cloudflare did. 99% of changes reached every machine within 2.29 seconds. ·
deploy: July 2, 2019. The new rule's regex backtracks enormously. ·
cpu: CPU runs out on every core serving web traffic, worldwide. ·
bt: Our simplified example: no equals sign, so the engine tries every split. ·
err: Every Cloudflare domain returns 502s. Traffic drops a reported 80%. ·
slow: Even switching it off is slow. 27 minutes, start to finish. ·
name: A blameless postmortem asks why the system let one line do this. Not who. ·
why: Cloudflare's list: a CPU guard removed by mistake, a regex engine with no guarantees, tests blind to CPU. ·
stage: And rules skipped the stages software takes: staff, a small slice, canaries, everyone. ·
fix: So the guard is back, all 3,868 rules were checked by hand, and rules will be staged. ·
cost: The cost: slower rule changes. In their words: We're ashamed it happened. ·
intv: In your interview: stage rollouts, test for cost, and keep a kill switch people can reach. ·
turn: Your turn. There's a live attack, and your fix must ship now. Still stage it? Tell me in the comments.

`say` overrides (captions unchanged): "502" -> "five oh two", "502s" -> "five oh twos", "99%" -> "ninety-nine percent",
"2.29" -> "two point two nine", "July 2, 2019" -> "July second, twenty nineteen", "80%" -> "eighty percent",
"27" -> "twenty-seven", "3,868" -> "three thousand, eight hundred and sixty-eight".

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook1 | A WEB FIREWALL · ONE RULE + tag OUR DRAWING. A diff card "waf rules / xss detection": grey code bars, one green "+" line types itself on "tiny", ONE LINE CHANGED pops. TESTS card: eight test pills tick green one by one on "Every test passes", tag EVERY TEST PASSES ✓. DEPLOY button lights, turns SHIPPED ✓, "automatic · to every machine →", dots fly off along a dashed line. |
| hook2 | Red. MINUTES LATER, tag 502 BAD GATEWAY. Twelve browser windows (our drawing), pages blinking while they wait, flip one by one to "502 Bad Gateway" from "sites" to "Gateway"; label SITES BEHIND CLOUDFLARE · WORLDWIDE. |
| ask | Amber. INTERVIEWER bubble types "How would you roll out security rules?" |
| you | YOU bubble types "Attacks move fast. Push every change everywhere, at once."; tag THE NAIVE DESIGN; the draft's §3 diagram builds: Engineer -> Build and tests -> Global config store (QUICKSILVER) -> a bus to 16 edge servers; a change runs down the chain and fans out to all servers at once (they flash). EVERY EDGE SERVER · AT ONCE. SOUNDS RIGHT pill, turns red and struck as the line ends. |
| stat | CLOUDFLARE · JULY 2019, tag VIA QUICKSILVER. Quicksilver node over a fleet of 32 servers (EDGE SERVERS · OUR DRAWING, NOT TO SCALE); small cyan flickers = changes flowing; on "reached" a cyan ring leaves Quicksilver and every server flashes as it arrives. "p99 / 2.29 s / for a change to reach every machine worldwide" pops on "2.29"; chip ~350 CHANGES / SECOND. |
| deploy | Red. 2 JULY 2019 · 13:42 UTC. Card "WAF · XSS detection rules / A minor change deploys automatically"; an amber ring leaves Quicksilver and an amber rule mark lands on every server; on "backtracks" a red pill ITS REGEX BACKTRACKS ENORMOUSLY and every server's CPU bar starts climbing (green -> amber). |
| cpu | EXHAUSTING CPU ON + quote card “every CPU core that handles HTTP/HTTPS traffic on the Cloudflare network worldwide” (Cloudflare's postmortem). Bars hit full and turn red, servers red and shaking; CPU EXHAUSTED stamp on "out"; tag EVERY CORE, + WORLDWIDE on its word. **Poster frame** (0.4 s after "worldwide"). |
| bt | BACKTRACKING, STEP BY STEP + amber tag OUR SIMPLIFIED EXAMPLE · NOT THE REAL RULE. Pattern card `.*.*=.*` (118 px mono; first `.*` cyan, second violet, `=` amber) with a legend. TEXT TO CHECK · NO "=" IN IT: eight "x" boxes + an END slot. From "no", each try shows a cyan bar (first `.*`), a violet bar (second `.*`) and an amber cursor where `=` must be; the cursor turns red and "= ?" becomes ✕. The first four tries go slowly, then the rest speed up. Each failed try fills a dot (EVERY DOT = ONE TRY THAT FAILED, 45 dots, no count shown) and a CPU meter fills. "Every split fails, and the engine keeps trying." |
| err | VISITORS TO ANY CLOUDFLARE DOMAIN. A big browser window "502 Bad Gateway" (our drawing). TRAFFIC chart (drawing): the line draws itself and falls off a cliff on "drops"; "−80% / as reported to the author during the incident" pops on "80%". |
| slow | SWITCHING IT OFF · UTC. Timeline rows light down a red spine: 13:42 Rule deploys · CPU exhausted; 13:45 First page · "an attack?"; 14:00 The WAF found as the cause; 14:02 Global WAF kill proposed; 14:07 WAF terminated globally; 14:09 Traffic and CPU back to normal (green). Amber bracket 13:42 -> 14:09 with "27 min" pops on "27". Card WHY THE OFF SWITCH WAS SLOW: Lost access · unused credentials disabled; Internal tools behind the outage; A rarely used bypass. |
| name | Green. THIS IS CALLED / "A blameless postmortem". Card NOT THIS: "Who did it?"; card THIS types "Why did the system let one line do this?"; chain one line -> the system (turns green, "look here ↑") -> every site. On "Not", "Who did it?" is struck; tag FIX THE SYSTEM, NOT THE PERSON. |
| why | CLOUDFLARE'S LIST · CONTRIBUTING FACTORS. "502s on every Cloudflare domain" at the top; a "why?" ladder lights rung by rung on its words: A CPU guard, removed by mistake (in a refactor, weeks earlier); Regex engine: no complexity guarantees (PCRE backtracking); Tests blind to CPU (the suite couldn't detect excessive CPU use); No staged rollout for the rule (a non-emergency change went global). ALSO ON THE LIST chips: Rollback: full WAF build, twice · Global alert fired late · Status page slow · Untrained bypass · Dashboard + API behind the outage. |
| stage | HOW CLOUDFLARE SHIPS SOFTWARE. Left, SOFTWARE RELEASES · "HOURS OR DAYS": DOG (employee traffic) -> PIG (a small slice of non-paying customer traffic) -> CANARY (three canary PoPs) -> GLOBAL (everyone); a cyan release steps down on "staff", "slice", "canaries", "everyone". Right, WAF RULES: A RULE drops straight down a dashed chute to GLOBAL, again and again, tag SKIPPED BY DESIGN on "skipped". Card: "To respond to threats fast: rules went straight to every machine, through Quicksilver." |
| fix | WHAT CLOUDFLARE CHANGED + tag ACTIONS IN THE POST. Rows light on their words: DONE CPU protection, back (re-introduced); DONE 3,868 WAF rules (inspected by hand for excessive backtracking; pops on "3,868"); PLANNED CPU profiling for every rule (added to the test suite); PLANNED re2 or Rust regex engine (both with run-time guarantees); PLANNED Staged rollouts for rules (emergency global deploys kept for active attacks; on "staged"); PLANNED Dashboard and API: a way off (an emergency route off Cloudflare's edge). Footer: done and planned, as the post listed them, July 2019. |
| cost | Amber, THE COST. Card SPEED VS SAFETY: "Staging slows every rule change: the very speed the WAF valued."; lane BEFORE · STRAIGHT TO EVERYONE (a dot zips across), lane AFTER · STAGE BY STAGE (a dot stops at each of three stage ticks). Card IN THEIR WORDS: "We're ashamed it happened." + "a global outage after six years without one". Card AND PUBLIC HONESTY: "They published the regex, the timeline and every mistake." |
| intv | Green. IN YOUR INTERVIEW, "Tell me about a failure" · "How do you deploy safely?"; rows tick on their words: Stage every rollout (internal -> small slice -> canaries -> global, and a fast way to roll back); Test for cost (performance, not just correctness); A kill switch people can reach (per component · still reachable in an outage). Recap card (draft §9). |
| turn | Amber. YOUR TURN + PRACTICE QUESTION · OURS. Card: pulsing ● LIVE ATTACK, "Your fix must ship now."; A · STAGED: staff -> small slice -> canaries -> everyone; B · GLOBAL, AT ONCE: every machine, in seconds. "Still stage it?" (gently rocking); TELL ME IN THE COMMENTS; source card; NEXT EPISODE · S6E01 "Who's in charge?". |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| A small change to a security (WAF, XSS-detection) rule; it passes every test; within minutes sites show "502 Bad Gateway" | §1 hook; §4 step 1 ("a minor change to XSS-detection rules deploys automatically, after tests pass") |
| "Sites behind Cloudflare" / "every Cloudflare domain" (never "the internet") | header writing note ("Keep the body precise"); §4 step 2 |
| Naive answer: push every rule change to every server at once; diagram engineer -> build and tests -> global config store (Quicksilver) -> every edge server | §3 (quote and diagram note) |
| Cloudflare did this for WAF rules: they skipped staged rollouts by design and went through Quicksilver | §6; §9 Q1 answer |
| p99 2.29 s for a change to reach every machine worldwide (voice: "99% of changes reached every machine within 2.29 seconds") | §2 table (~2.29 s p99); §6 ("p99 of 2.29 s to every machine") |
| ~350 changes per second | §6 ("about 350 changes per second") |
| 2 July 2019 | §10 source title ("…outage on July 2, 2019") |
| 13:42 UTC: minor change to XSS-detection rules deploys automatically | §4 step 1; header ("All times UTC") |
| The regex backtracked enormously, exhausting CPU on "every CPU core that handles HTTP/HTTPS traffic on the Cloudflare network worldwide" | §4 step 2 (quote is the draft's) |
| Visitors to any Cloudflare domain see 502 errors | §4 step 2 |
| −80% of traffic "as reported to the author during the incident" (voice: "a reported 80%") | §2 table (hedge kept on screen and as "reported" in the voice) |
| 13:45 first page, early speculation of an attack; 14:00 WAF identified; 14:02 global terminate proposed; 14:07 WAF terminated globally; 14:09 traffic and CPU back to normal | §4 steps 3, 4, 6 |
| Slow to switch off: lost access (unused credentials disabled), internal tools behind the affected network, a rarely used bypass | §4 step 5 |
| 27 minutes of outage (13:42 -> 14:09) | §2 table |
| "A blameless postmortem": ask why the system let one line do this, not who did it; "fix the system, not the person" | §1 hook ("not 'who did it?', but 'why did the system let one line do this?'"); concept line in the header; §5 (no blame on individuals) |
| CPU protection removed by mistake in a refactor weeks earlier | §5 contributing factors |
| Regex engine with no complexity guarantees (PCRE backtracking) | §5 |
| Test suite couldn't detect excessive CPU use | §5; §9 Q3 |
| Non-emergency rule change went global without a staged rollout | §5 |
| Also: rollback needed the full WAF build twice; global alert fired late; status page slow; untrained bypass; dashboard and API behind the edge | §5 |
| DOG (employee traffic), PIG (small subset of non-paying customer traffic), three Canary PoPs, then global; "hours or days" | §6 |
| WAF rules skipped this by design, to respond to threats fast, travelling through Quicksilver | §6 |
| DONE: CPU protection re-introduced. DONE: all 3,868 WAF rules inspected by hand for excessive backtracking | §6 actions ("Done.", "Inspection complete."); §2 table |
| PLANNED: performance profiling for all rules in the test suite; re2 or Rust regex engine with run-time guarantees; staged rollouts for rules, emergency global deploys kept for active attacks; an emergency way to take Dashboard and API off the edge | §6 actions; §10 ("the actions' ETAs were July 2019"), hence "planned" / "will be staged" |
| Cost: staged rollouts slow every rule change, the very speed the WAF valued | §7 first bullet |
| "We're ashamed it happened."; a global outage after six years without one | §7 second bullet |
| Published the regex, the timeline and every mistake | §7 third bullet |
| Interview rows: stage rollouts (internal -> small slice -> canaries -> global) + fast rollback; test performance, not just correctness; kill switch per component, reachable during an outage | §8 points 1-3 |
| Recap sentence (includes blameless postmortems, §8 point 4) | §9 recap |
| Twist: a live attack, the fix must ship now; still stage it? (no answer given; tagged PRACTICE QUESTION · OURS) | ours, built on §6 ("keeping emergency global deploys for active attacks") |
| Next episode S6E01 "Who's in charge?" (S5E11 and S5E12 are backlog) | S6E01 draft title |

Our own and carrying no claim: the regex `.*.*=.*`, its eight-"x" text and the 45-dot try field (labelled OUR
SIMPLIFIED EXAMPLE · NOT THE REAL RULE; the draft doesn't give the real rule, so none is shown and no try count is
shown); the diff bars, test pills and browser windows (OUR DRAWING); the 16- and 32-server fleets and their CPU bars
(OUR DRAWING, NOT TO SCALE, no percentages); the traffic line's shape (DRAWING; only the −80% is a claim); "look
here ↑"; the cost lanes (no times on them).

Left out on purpose: the plane-incident analogy (§5, ours) and the postmortem checklist (§5, ours), for time;
14:52 re-enable (§4 step 7), for space; the "100% transparency" 2010 email (§7), for space.

## Checks

- Voice (`_tools/voice_and_check.py`: kit `voice.py --check`, then an unprompted line-by-line read-back), three
  rounds. Round 1: 242 words, 96.8 s, too long; unprompted Whisper heard "slower" as "lower" and "An attack" as "and
  attack". Lines were cut and reworded ("slower rule changes", "There's a live attack"). Round 2: 220 words, 90.5 s,
  still just over. Round 3, with pauses 0.05 s shorter and two lines tightened: **217 caption words, voice 89.3 s**.
  The prompted check heard all 17 lines as written.
- "regex" probe (`_tools/regex_probe.py`): unprompted Whisper hears Kokoro's "regex" as "rejects". Kokoro says the
  standard /ˈrɛdʒɛks/. Respellings came back worse ("reg-ex" -> "red Jax", "regg-ex" -> "reg X",
  "redge-ex" -> "rejects"), so the word stays as written. The caption shows "regex".
- Stills: every beat looked at before the video (two rounds, 35 stills). Fixed: a scene anchor that the engine read
  as a word (page error), the stat tag running into the kicker, Quicksilver's ring drawn over the panels (moved
  behind them), the EVERY CORE tag sitting on the server grid (moved under the stamp), the backtracking END slot
  past the right margin (boxes narrowed), the ✕ overlapping the bracket bars (it now replaces "= ?" over the
  cursor), ladder titles close to the card edge (37 px).
- Final render: `out/S5E10.mp4`, **89.27 s**, 1080x1920, h264 30 fps (2678 frames), AAC. No page errors.
- `out/sheet.png` looked at: each 2.5 s tile shows a different picture. Captions sit on the spoken word, everything
  stays inside the margins and the y 230-1410 band, and nothing covers the captions. Sparse moments: about 1.5 s at
  the start of "turn" (card up, options arrive on "fix") and the first 0.5 s of the hook. Something moves throughout
  (typing, packets, rings, tries, pulses). One transient: Quicksilver's expanding ring passes over the
  "CLOUDFLARE · JULY 2019" kicker for a few frames.
- freezedetect (1.5 s, n=0.0005): none.
- Poster `out/S5E10_poster.jpg` (0.4 s after "worldwide" in cpu): the quote, the red fleet, the CPU EXHAUSTED stamp,
  EVERY CORE · WORLDWIDE. It reads on its own.
- Loudness: integrated -15.1 LUFS, LRA 2.0 LU.
- Unprompted Whisper on the mp4 (faster-whisper small, no hint): word for word apart from "regex" -> "rejects"
  (twice, see above), "rule's" -> "rules" (homophone), "skipped" -> "skip" and "July 2" -> "July 2nd". The prompted
  check hears "skipped", and the captions show every word correctly.
- Counters: no number counts up. 2.29, −80%, 27 and 3,868 each pop on their spoken word, so none sits at 0 before it
  is said and none shows a false sum. The backtracking tries are dots with no count.

## Unsure

- 89.3 s is inside 60-90 s but near the top (S5E01 was 88.7 s). 217 words is within the kit's 150-220 guide.
- The draft gives no regex, so the one on screen (`.*.*=.*`) is ours. It is labelled OUR SIMPLIFIED EXAMPLE · NOT
  THE REAL RULE on screen, said as "Our simplified example" in the voice, and noted on the end card. It shows what
  backtracking is, not what Cloudflare's rule was.
- "99% of changes reached every machine within 2.29 seconds" is how the voice reads "p99 2.29 s". The screen shows
  "p99". The draft's table writes "~2.29 s", and the voice drops the "~".
- "Traffic drops a reported 80%": the draft's full hedge ("as reported to the author during the incident") is on
  screen. The voice keeps "reported".
- "Even switching it off is slow" sums up §4 step 5 (getting to the global terminate was slow). The three reasons are
  on screen, not in the voice.
- The PLANNED labels: the draft marks only two actions done ("Done.", "Inspection complete.") and says the ETAs
  were July 2019, so the other four are shown as planned, and the voice says "rules will be staged".
- The twist (a live attack: still stage it?) is ours. The post's own answer, keeping emergency global deploys for
  active attacks, is on the fix card (§6), but the closing question doesn't give it away.
- The draft is v0. Its checklist (re-trace every time and claim, confirm the publication date) is not ticked, so the
  source line says "July 2019" without a day.

## Kit ideas (not applied to kit/)

- `at()` in reel.js reads `[id, "start", offset]` as a word lookup ("no word 'start'"). Accepting "start" like "end"
  would save a page error.
- A shared fleet grid (servers with CPU bars and a ripple from a source node) would suit every "one change hits
  everything" episode.
