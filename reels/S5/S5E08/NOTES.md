# S5E08 reel: "How do you know it's working?" (monitoring and SLOs, Google SRE book)

Draft: `plan_in_depth/Episodes/S5E08_Google_SRE_Monitoring_SLOs_DRAFT.md` (draft v0, 2026-12-17, **backlog**).
The reel is made to the same standard but stays off the page until a person re-reads both chapters and ticks the
draft's promotion checklist.
Source line (footer, two lines): Google, Site Reliability Engineering, ch. 4 "Service Level Objectives" and ch. 6
"Monitoring Distributed Systems". As of: "2016; read 17 Dec 2026" (draft §10: book published 2016, chapters read
17 Dec 2026).
Voice: Kokoro af_heart, speed 1.05. 17 lines, 207 caption words, voice 86.7 s.

## Order

Hook: a dashboard of 400 graphs, all green, while users say the app is slow (§1). The interviewer asks "how would
you monitor this?" (§8's question); the naive answer is graph everything, alert on anything unusual, report the
average (§3). Where it slips, the book's three warnings (§4): too many indicators, averages hide the tail (p99 shows
"a plausible worst-case value"), noisy paging. The fix named: pick a few promises, measure them well (§5 heading).
SLI / SLO / SLA and the "no explicit consequence" test (§5, §9). The four golden signals (§2, §5). Symptoms vs
causes, page on symptoms (§5, an **[ours]** reading, tagged on screen). Google's number: the GCE target 99.95 %
(§2), made physical with OUR ARITHMETIC over 30 days. The twist: global Chubby, kept at its SLO, with a controlled
outage in any quarter that has no real failure below target (§2, §4, §6). The cost (§7). In your interview (§8).
Your turn: the average is fine, p99 doubled, page someone? Next card: S5E09 "Break it on purpose".

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook | YOUR DASHBOARD. A canvas wall of 400 tiny live graphs sweeps in diagonally; tag 400 GRAPHS pops on "400". On "green" every tile turns green in a ripple and a pill ALL GREEN ✓ pops in the middle (it pulses). On "users": WHAT USERS SEE, three USER cards with red spinners and progress bars that crawl and stall ("Loading…"); on "slow" they turn red, tag USERS: "THE APP IS SLOW" (red mood). **Poster** = 0.15 s before the line ends. |
| ask | Amber INTERVIEWER bubble types "How would you monitor this?" (amber mood). |
| you | YOU bubble types "Graph everything. Alert on anything unusual. Report the average."; three cards pop on their words: GRAPH EVERYTHING (a mini wall flickering), ALERT ON ANYTHING UNUSUAL (a ringing bell), REPORT THE AVERAGE ("avg" over a flat dashed line). |
| slip | ✓ SOUNDS THOROUGH; on "slips" the three cards turn red one by one with a jolt and a red "?" each, tag HERE'S WHERE IT SLIPS (red mood). |
| many | SLIP 1 · TOO MANY INDICATORS. The wall again, dimmed; a cyan ring YOUR ATTENTION wanders over it (tiles under it light up). One red tile with a pulsing halo blinks where the ring never goes; tag THE ONE THAT MATTERS ↑. Quote card: "Choosing too many indicators makes it hard to pay the right level of attention to the indicators that matter." GOOGLE SRE BOOK · CH. 4. |
| avg | SLIP 2 · AVERAGES HIDE THE TAIL, tag OUR SKETCH · NO REAL DATA. A right-skewed latency histogram grows in; on "average" a cyan line AVERAGE · LOOKS FINE; on "tail" the tail bars turn red with bobbing red request dots, THE SLOW TAIL →; on "99th" a red line P99 "A PLAUSIBLE WORST-CASE VALUE". Mean and p99 are computed from the drawn bars. Quote card: "A simple average can obscure these tail latencies." + think of metrics "as distributions rather than averages". CH. 4. |
| page | SLIP 3 · NOISY PAGING. A feed of pages drops in, newest on top ("PAGE · graph 212 looks unusual" …), each going NEW → SKIMMED → IGNORED (struck through). The one real page, "PAGE · users: the app is slow", is ignored too and gets a red MISSED stamp on "real". Quote card: "When pages occur too frequently, employees second-guess, skim, or even ignore incoming alerts." CH. 6. |
| name | THE FIX: "Pick a few promises." / "Measure them well." (green). The 400-tile wall flies together into three green cards: Latency, Error rate, Availability ("users feel it"); tag EXAMPLES OF INDICATORS · CH. 4 (green mood). |
| defs | THREE WORDS TO KNOW: rows SLI (indicator, "What you measure", e.g. request latency, error rate, live sparkline), SLO (objective, "The target", the sparkline under a dashed TARGET line), SLA (agreement, "The contract", consequences if the SLO is missed, a contract with a red "!"), each on its word; tag THE TEST: NO EXPLICIT CONSEQUENCE? IT'S AN SLO. |
| gold | THE FOUR GOLDEN SIGNALS: "400 graphs" struck through → "4 signals"; the ch. 6 line "If you can only measure four metrics of your user-facing system, focus on these four."; four live dials pop on their words: Latency (slow errors count too), Traffic (demand · requests / s), Errors (500s · wrong content), Saturation (how "full" it is). |
| sym | SYMPTOMS VS CAUSES, tag OUR READING OF CH. 6. SYMPTOM card "What's broken?" "I'm serving HTTP 500s" (users feel this) → a dot runs to PAGE A HUMAN (ringing bell); CAUSE card "Why?" "Database servers are refusing connections" (users don't see this) → DEBUG WITH IT, on a dashboard. |
| gce | GOOGLE COMPUTE ENGINE · PUBLISHED TARGET. An availability ring fills (no digits) until "99.95" pops as a big number: available · "three and a half nines" · CITED IN THE BOOK (neutral mood). Card OUR ARITHMETIC: 100% − 99.95% = 0.05% down; on "30" a strip of 30 green days; zoom on the last day → 24 hours; zoom on the last hour → a 60-minute bar; on "21.6" 36 % of it fills red, "21.6 min"; 30 × 24 × 60 = 43,200 min; 43,200 × 0.05% = 21.6 min down (shown as said, no rolling counter). |
| chub1 | THE TWIST · GOOGLE'S GLOBAL CHUBBY (amber mood). Chart AVAILABILITY over ONE QUARTER, tag OUR SKETCH: a green line draws along the top, well above a dashed TARGET (SLO) line, the gap shaded; FAR ABOVE TARGET. global Chubby node; Team A–D pop in and link to it with moving dashed lines, turning amber; tag TEAMS: "ASSUMING THAT IT WOULD NEVER GO DOWN". |
| chub2 | Quote card: SRE makes sure global Chubby "meets, but does not significantly exceed, its service level objective" (green mood). The line reaches the quarter's end; NO REAL FAILURE ✓; on "controlled" the line dips to the target with a red marker, tag "A CONTROLLED OUTAGE WILL BE SYNTHESIZED"; Chubby goes dark red; Teams B and D (the ones leaning on it) turn red with a jolt, A and C green; tag DOWN ON PURPOSE · BAD DEPENDENCIES SHOW UP EARLY. |
| cost | WHAT IT COSTS (amber mood). Card Too few signals: two live dials and a dashed pulsing "?" area UNEXAMINED; The book: too few "may leave significant behaviors of your system unexamined". Card Planned outages: global Chubby ↔ a team, blinking red/amber; "Controlled, but still a real disruption."; tag A JUDGEMENT CALL. |
| iyi | IN YOUR INTERVIEW, "How would you monitor this?"; rows tick on their words: A few SLIs users feel (e.g. p99 latency · error rate) / An SLO for each / Page on symptoms (causes are for debugging) / Percentiles, not averages (for latency); tag + THE FOUR GOLDEN SIGNALS, FOR EVERY SERVICE. |
| turn | YOUR TURN, PRACTICE QUESTION. AVERAGE LATENCY card (flat green line, "fine ✓" on "fine"); P99 LATENCY card (red line that steps up to twice its height, "doubled"); "Do you page someone?"; YES? / NO? flicker (no answer chosen); TELL ME IN THE COMMENTS; NEXT EPISODE · S5E09 "Break it on purpose" (amber mood). |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| A dashboard of 400 graphs, all green, while users say the app is slow | §1 Hook (the draft's own illustrative scenario, not a measured figure) |
| "How would you monitor this?" | §8 ("When an interviewer asks 'how would you monitor this?'") |
| Naive answer: graph everything, alert on anything unusual, report the average | §3 ("Graph everything. Alert when anything looks unusual. Report the average response time.") |
| "Choosing too many indicators makes it hard to pay the right level of attention to the indicators that matter." (voice: "too many indicators drown out the ones that matter") | §4 (quoted, ch. 4) |
| "A simple average can obscure these tail latencies"; think of metrics "as distributions rather than averages"; the 99th percentile shows "a plausible worst-case value" | §4 (quoted) |
| Histogram shape, average and p99 positions, red request dots | ours; tagged OUR SKETCH · NO REAL DATA (no values, no axis numbers) |
| "When pages occur too frequently, employees second-guess, skim, or even ignore incoming alerts", sometimes missing a real one (voice: "even the real one") | §4 (quoted) |
| Page texts "graph 212 looks unusual" etc. and "users: the app is slow" | ours, illustrative (graph numbers all within the hook's 400; no claim) |
| "Pick a few promises, and measure them well" | §5 heading ("pick a few promises, measure them well") |
| Latency, error rate, availability as example indicators | §5 (SLI e.g. request latency, error rate, throughput, availability) |
| SLI = what you measure; SLO = the target (a value measured by an SLI); SLA = the contract, consequences if the SLO is missed | §5 definitions, §9 recap |
| The test: no explicit consequence → it's an SLO | §5 |
| Four golden signals: latency, traffic, errors, saturation; "If you can only measure four metrics of your user-facing system, focus on these four" | §2, §5 (quoted) |
| Latency: slow errors count too | §5 ("track the latency of errors separately; 'a slow error is even worse than a fast error'") |
| Traffic: demand, requests per second | §5 |
| Errors: 500s, wrong content | §5 (explicit like HTTP 500s, implicit like a 200 with wrong content) |
| Saturation: how "full" it is | §5 |
| "400 graphs" → "4 signals" | our juxtaposition of §1 and §2 (no new number) |
| Symptom "what's broken?" "I'm serving HTTP 500s"; cause "why?" "database servers are refusing connections" | §5 |
| Page on symptoms users feel; keep causes for debugging | §5 **[ours, reading of the chapter's emphasis]**, tagged OUR READING OF CH. 6; also §8 point 3 |
| Google Compute Engine's published availability target 99.95 %, "three and a half nines", cited in the book (voice: "Google Compute Engine's target: 99.95 percent available") | §2 |
| 100 % − 99.95 % = 0.05 %; 30 × 24 × 60 = 43,200 min; 43,200 × 0.05 % = 21.6 min down (voice: "Over 30 days, that's 21.6 minutes down") | **OUR ARITHMETIC** (tagged). Checked: 43,200 × 0.0005 = 21.6; 21.6 / 60 = 36 % of an hour (the red fill) |
| Global Chubby failed so rarely that teams added dependencies "assuming that it would never go down" (voice: "almost never failed, so teams built on it assuming it never would") | §4 |
| SRE makes sure global Chubby "meets, but does not significantly exceed, its service level objective" | §6 (quoted) |
| If a quarter passes without a real failure pushing availability below target, "a controlled outage will be synthesized" (voice: "SRE stages a controlled outage") | §2 ("every quarter"), §6 (quoted) |
| Bad dependencies show up early | §6 ("to flush out unreasonable dependencies early"), §9 Q3 |
| Availability chart shape, Team A–D, which teams break | ours; tagged OUR SKETCH (the draft gives no Chubby SLO value and no team count, so neither is shown) |
| Too few "may leave significant behaviors of your system unexamined"; a judgement call | §7 (quoted) |
| Planned outages: controlled, but still a real disruption | §7 ("real, if controlled, disruption") |
| Interview: a few SLIs users feel (e.g. p99 latency, error rate), an SLO for each, page on symptoms, percentiles not averages for latency, + the four golden signals for every service | §8 points 1–4 |
| Your turn: the average is fine, but p99 doubled. Page someone? | ours, a practice question built on §4 (percentiles) and §5/§8 (page on symptoms); tagged PRACTICE QUESTION; answer not given. "Doubled" is the question's hypothetical, not a claim |
| Next episode · S5E09 "Break it on purpose" | S5E09 draft title (as in S5E07's card) |

Left out on purpose:
- **100 ms** (§2, §5): the book's example SLO is for *average* search latency; set beside "percentiles, not averages"
  it would muddle the lesson in 86 s.
- **"Error budget" and a release gate** (suggested for the visual): neither term nor mechanism is in the draft (these
  two chapters). The Chubby beat carries the idea the draft does support (meet the SLO, don't exceed it by much,
  spend the room on purpose), and the 21.6-minute figure is our arithmetic of the 99.95 % target, nothing more.
- White-box vs black-box (§5); "dashboards normally include the four golden signals" and "paging rules stay simple"
  (§6); SRE stays out of SLAs (§6); the vital-signs analogy (§5, [ours]); percentiles need more data (§7, [ours]);
  tracing (draft note: not covered by these chapters).
- The 3 a.m. half of the hook (§1): cut for time; noisy paging is shown in slip 3 instead.

## Checks (23 Dec 2026)

- **Final:** `out/S5E08.mp4`: 1080x1920, 30 fps, h264 + aac, **86.7 s** (2,602 frames), no page errors.
  Poster `out/S5E08_poster.jpg` = 0.15 s before the hook ends: the 400-graph wall ALL GREEN ✓ above three red
  "Loading…" users and the tag USERS: "THE APP IS SLOW".
- **Voice:** first pass, 215 words, came to 90.2 s, over the ceiling. Trimmed defs, gce, iyi and turn, shortened the
  tail and three pauses: 207 words, 86.7 s. `voice.py --check`: every line heard as written, both passes (log in
  `_tools/voice_log.txt`).
- **Unprompted read-back** (faster-whisper small on the mp4, no prompt, under the kit lock, `_tools/readback.py`):
  the whole script word for word, except "watch for golden signals" for "four" (homophone), "SL is" for "SLIs",
  and lower-case "chubby". The captions show the text; left as is. The re-render changed only pictures (same
  voice.wav), so this read-back still holds.
- **Loudness:** ebur128 on the mp4: integrated -15.2 LUFS, LRA 1.7 LU.
- **Stills before video:** 15 stills of the first half, then 34 (two per line) of every beat, then 10 and 5 of the
  changed beats. Fixed: the footer ran to three lines (dropped "O'Reilly"); the "one that matters" tile was too faint
  to see (pulsing halo, tag arrow under it); the paging feed clipped a row (taller card); the promise cards sat low
  under an empty band (moved up); the SLA seal read as a dot (now "!"); the cost-scene dials had no colour (index
  bug); the "controlled outage" tag ran past the chart card (smaller, moved left) and the target label sat where the
  dip falls (moved left); the whole Chubby line turned red during the outage (now only a red marker in the dip); four
  dials in "Too few signals" read as "the golden signals are too few" (now two dials and a wide UNEXAMINED area);
  "fine ✓" showed before "fine" was said; the zoom lines in the arithmetic card crossed the "1 day"/"1 hour" labels
  (labels now under their strips); the GCE beat sat empty for ~2 s before the number (an availability ring now
  fills, no digits, then a dot orbits it).
- **After the render:** the mp4 sheet (every 2.5 s) shows a different picture in every tile, nothing past the 70 px
  margins or out of the y 230–1410 band, captions never covered, footer two lines. One fault: after "99.95" the
  lower half sat empty for ~2 s until "available". The arithmetic card (its first line, 100% − 99.95% = 0.05%,
  restates the number just said) now enters on "percent", and the reel was re-rendered to the same file.
- Something moves throughout: the live graph wall, the attention ring, growing bars and bobbing tail dots, the page
  feed, the collapsing wall, sparklines, dials, packets, the ring fill and orbit, the zoom, the availability line and
  dip, blinking outage, ticks, the YES?/NO? flicker.

## Unsure / for a person

- The draft is backlog (v0): its checklist (re-read ch. 4 and ch. 6, record each claim) is not ticked. Keep the reel
  off the page until it is.
- OUR ARITHMETIC (21.6 min in 30 days at 99.95 %) is arithmetic of the target as a share of time. The draft does not
  say over what window GCE measures its target or whether it is time-based; the screen says 30 days and "our
  arithmetic" for that reason. The kit README allows our arithmetic only where the draft marks [ours]; the
  coordinator's brief allowed tagged error-budget arithmetic, so it is kept and tagged. Remove the card if a reviewer
  prefers the README's stricter reading.
- "400 graphs" is the draft's hook scenario (§1), not a sourced figure; shown as a scenario.
- The voice says "SRE stages a controlled outage" for the book's "a controlled outage will be synthesized" (the
  screen shows the exact words), and "drown out the ones that matter" for "hard to pay the right level of attention
  to the indicators that matter" (exact words on screen).
- Calling global Chubby only a "service" (the draft never says what Chubby does, so the reel doesn't either).
