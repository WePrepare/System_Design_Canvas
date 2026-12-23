# S5E03 reel: "Stop calling the thing that's down" (Netflix Hystrix: circuit breakers, bulkheads)

Draft: `plan_in_depth/Episodes/S5E03_Netflix_Hystrix_Circuit_Breakers_DRAFT.md` (draft v0, 2026-12-17).
Source (draft §10): Netflix, Hystrix wiki, "Home" and "How it Works", GitHub, read 17 Dec 2026.
Footer: "Simplified, based on public sources, as of 17 Dec 2026 (the wiki is undated; its history starts in 2011).
Netflix, Hystrix wiki: “Home” and “How it Works”, GitHub."
Voice: Kokoro `af_heart`, speed 1.05. 17 lines, 226 caption words, voice 87.2 s.

S3E06 (Zuul) only said "Hystrix wraps Zuul's calls". This one goes inside: why one slow dependency eats a shared
thread pool, the breaker's three states and the wiki's two trip conditions, bulkheads, fallback triggers, the cost.

## The script as voiced

hook1: You open a streaming app. Its home page calls thirty services. ·
hook2: Ratings slows to a crawl. Seconds later, the whole page is down, for everyone. ·
ask: The interviewer asks: how should that page call its services? ·
you: You say: call each directly, and wait. Sounds right. ·
math: Netflix ran the numbers: thirty services at 99.99% each give you 99.7%, at best. ·
fail: That's 3 million failures per billion requests. Over two hours down a month. ·
slow: And slow is worse than down. Each request stuck on ratings holds a thread. ·
out: Threads run out. Requests that never needed ratings can't run either. ·
name: This is called a circuit breaker. Like a fuse: one room trips, the house stays lit. ·
nflx: Netflix began Hystrix in 2011. Its wiki counts tens of billions of thread-isolated calls a day. ·
open: Enough traffic, too many errors, and it trips open. Calls fail fast. ·
half: After a sleep window, one trial call. Success closes it; failure reopens it. ·
bulk: Plus bulkheads: each service gets its own small pool. Ratings fills only its own. ·
fall: Whatever goes wrong, it serves a fallback. The page loads, minus ratings. ·
cost: The cost: overhead on every call, and a fallback to design for each one. ·
intv: In your interview: time out every call, isolate each dependency, and say what users see. ·
turn: Your turn. Ratings can fall back to nothing. What if payments is down? Tell me in the comments.

`say` overrides (captions unchanged): "99.99%" -> "ninety-nine point nine nine percent", "99.7%" -> "ninety-nine point
seven percent", "3 million" -> "three million", "2011" -> "twenty eleven".

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook1 | A STREAMING APP + tag OUR EXAMPLE. Our own home-page drawing (Home, "Recommended for you" posters with star ratings, "Continue watching" tiles) builds in; 30 service chips (ghosted from 0.3 s) pop in a wave on "calls … services", four named (recs, ratings, artwork, history), wired by a trunk and bus; "30 BACK-END SERVICES" pops on "thirty"; call dots run out to the chips, which flash on arrival; a row of 12 viewer icons. |
| hook2 | On "Ratings" the ratings chip turns red with a turning hourglass, tag RATINGS: SLOW, the stars on the page become spinners, and calls to ratings pile up in its lane and never return (amber, then red). On "Seconds" posters and tiles go to grey skeletons one by one; on "down" the page border turns red and a PAGE DOWN stamp lands; on "everyone" the viewers turn red, tag FOR EVERYONE. |
| ask | Amber. INTERVIEWER bubble types "How should that page call its services?". Naive diagram (draft §3): Client -> API (ONE SHARED THREAD POOL, 10 slots) -> recs, ratings, artwork, history, the rest. |
| you | YOU bubble types "Call each directly, and wait."; requests run Client -> a slot (lights) -> a service -> wait -> back; tag THE NAIVE DESIGN · EVERY CALL WAITS FOR ITS ANSWER; SOUNDS RIGHT pill, struck in red as the next line starts. |
| math | Red. NETFLIX · HYSTRIX WIKI + tag ITS WORKED EXAMPLE. Card "depend on 30 services, each one up": 30 green tiles pop on "thirty services", each shows "99.99%" on its word; "99.99%^30" pops on "give", "= 99.7%" on "99.7%", tag AT BEST on "best". Two cards below wait dimmed, a lane of request dots running. |
| fail | Card lights: "3,000,000" pops on "3", "failures in every 1 billion requests"; lane dots now and then turn red and drop (tag DRAWING · NOT TO SCALE). Card lights: "2+ hours" pops on "two", "of downtime a month,", quote "even if all dependencies have excellent uptime"; a clock hand turns. |
| slow | WHERE IT BREAKS + tag OUR READING. "Slow is worse than down." API · ONE SHARED THREAD POOL with 10 seats; requests arrive in a lane: cyan ones (no ratings) take a seat, go to Other services (FAST · ANSWER AT ONCE) and leave; amber ones go to Ratings (SLOW · NO ANSWER YET) and stay seated, a red timer ring growing round each. Quote card (red): the wiki on a slow dependency, "…backs up queues, threads, and other system resources causing even more cascading failures across the system." |
| out | "Threads run out." Every seat red; the request lane becomes a queue, tag WAITING FOR A THREAD; on "never" the cyan requests in the queue get white rings and the tag becomes NEVER NEEDED RATINGS · STILL STUCK. |
| name | Green. THIS IS CALLED / "A circuit breaker" (pops on "circuit") + tag OUR ANALOGY. A house draws itself: four lit rooms named recs, ratings, artwork, history; a fuse box below with four green switches. The ratings room's heater flickers red, on "trips" its switch flips down to TRIPPED (red) and that room goes dark; on "lit" the rest glow brighter, tag ONE FUSE TRIPS · THE REST STAYS LIT. |
| nflx | NETFLIX · HYSTRIX + tag AS THE WIKI DESCRIBES. "Hystrix" pops on its word, "timeouts · bulkheads · circuit breakers · fallbacks". Timeline: 2011 "began as resilience work by the Netflix API team" (on "2011"), 2012 "adopted by many Netflix teams". Cards: "tens of billions / thread-isolated calls, every day" (lights on "tens"), "hundreds of billions / semaphore-isolated calls, every day" (lights after "calls"); lanes of dots stream in both. |
| open | HYSTRIX'S CIRCUIT BREAKER + tag AS THE WIKI DESCRIBES. API -> a switch -> Ratings (FAILING). State label CLOSED; calls go through and come back red; tag ERRORS PILING UP. Meters: REQUEST VOLUME fills past its dashed threshold on "traffic" (PASSES THE THRESHOLD ✓), AND, ERROR PERCENTAGE past its threshold on "errors" (EXCEEDS THE THRESHOLD ✓). On "trips" the lever swings open (red), label OPEN, state diagram CLOSED -> OPEN arrow lights ("too many errors"). On "fail" calls stop at the open switch and bounce straight back amber; FALLBACK chip at the API; tag FAIL FAST · SKIP RATINGS · SERVE A FALLBACK. **Poster frame** (0.5 s after "fail"). |
| half | A ring fills round the switch, tag SLEEP WINDOW; the OPEN -> HALF-OPEN arrow lights. On "one" the lever drops halfway (amber), label HALF-OPEN, tag ONE TRIAL CALL; on "trial" one white call crosses to Ratings, which turns green (BACK UP), and comes back green. On "closes" the lever shuts, label CLOSED, HALF-OPEN -> CLOSED arrow lights ("success ✓"), tag CLOSED AGAIN ✓, meters drop, calls flow green. On "failure" the HALF-OPEN -> OPEN arrow flashes red ("failure ✕"). |
| bulk | BULKHEADS + tag SHIP ANALOGY · OURS. A ship's hull with four compartments (recs, ratings, artwork, history); the ratings one floods, tag ONE LEAK. Below, API · ONE SMALL POOL PER DEPENDENCY: four pools of three seats; recs, artwork and history keep cycling calls to their services; three calls stick in the ratings pool (red) by "fills", the pool turns red, FULL → FALLBACK, new ratings calls bounce off it amber. Tags EACH DEPENDENCY: ITS OWN SMALL THREAD POOL OR SEMAPHORE (on "own") and RATINGS FILLS ONLY ITS OWN · THE REST KEEP FLOWING ✓ (on "only"), the other three services turn green. |
| fall | FALLBACK + tag AS THE WIKI DESCRIBES. "whatever goes wrong": chips EXCEPTION, TIMEOUT, FULL POOL, OPEN CIRCUIT pop on "Whatever … wrong"; "→ a fallback: cached · empty · simpler" on "fallback". The same home page loads (spinners under the posters vanish on "fallback"); tag RATINGS UNAVAILABLE · FALLBACK on the stars row (glows on "minus"); page border green and viewers green on "loads", tag PAGE LOADS ✓ · MINUS RATINGS. |
| cost | Amber, THE COST. Card "Overhead on every call": calls on a lane pass through a dashed HYSTRIX WRAPPER and turn amber inside it; quote "acceptable for most Netflix use cases", "the wiki, on Hystrix's own measured cost". Card "A fallback to design, for each one" + tag OUR READING (dim until "fallback"): Ratings → hide the stars ✓; Recommendations → ?; Artwork → ?; Watch history → ? (question marks pulse); "each plan B is product work, not just code" on "design". |
| intv | IN YOUR INTERVIEW, "A service calls several others?"; rows tick on their words: Time out every call (never wait forever) · Isolate each dependency (its own pool or concurrency limit) · Say what users see (breaker open → which fallback); then "+ how you'd notice: per-dependency error and latency metrics"; recap card (draft §9). |
| turn | Amber, YOUR TURN + PRACTICE QUESTION · OURS. Card Ratings: breaker OPEN, fallback "show nothing ✓" (pops on "nothing"). Card Payments (lights on "payments"): breaker OPEN, fallback "?" swinging. "What if payments is down?"; TELL ME IN THE COMMENTS; NEXT EPISODE · S5E04 "Charged twice?". |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| A streaming app's home page calls thirty back-end services: recommendations, ratings, artwork, watch history; ratings slows down; seconds later the whole page is down, for everyone (tagged OUR EXAMPLE) | §1 Hook (a scenario, not a reported incident). The hook's "30 seconds instead of 30 milliseconds" is said as "slows to a crawl" with no numbers, because the stat table doesn't back it |
| Naive answer: call each dependency directly from the request thread and wait; Client -> API -> services on one shared thread pool | §3 (quote and diagram note) |
| 99.99%^30 = 99.7%: depend on 30 services each 99.99% up; "at best" | §2 table (the wiki's own worked example, "Source: Hystrix wiki"); "at best" from §9 Q1 |
| 3,000,000 failures in every 1 billion requests | §2 table |
| 2+ hours of downtime a month, "even if all dependencies have excellent uptime" | §2 table (the quote is the draft's) |
| "Slow is worse than down" | §4 ("Slowness is worse than failure", as the wiki describes it) |
| Quote "…backs up queues, threads, and other system resources causing even more cascading failures across the system." | §4 (the draft's quote of the wiki) |
| Each request stuck on ratings holds a thread; threads run out; requests that never needed ratings can't run either; the seats picture (tagged OUR READING) | §4 **[ours]** and its visual note ("the thread pool as a row of seats") |
| Circuit breaker named; fuse analogy (one room trips, the house stays lit) (tagged OUR ANALOGY) | §5 analogy **[ours]** (§10 confirms the fuse and bulkhead analogies are ours) |
| Hystrix began in 2011 as resilience work by the Netflix API team; adopted by many Netflix teams in 2012 | §6 History |
| Tens of billions of thread-isolated calls a day; hundreds of billions of semaphore-isolated calls a day (voice: "Its wiki counts…", not "today", since the wiki is undated) | §6 History; §2 table |
| "timeouts · bulkheads · circuit breakers · fallbacks" | §5 pieces (from the wiki, summarised); §6 design principles |
| Breaker trips when request volume passes a threshold AND the error percentage exceeds a threshold; CLOSED -> OPEN; calls short-circuited, fail fast, fallback used | §6 Circuit breaker logic; §5 states and "fail fast" |
| After a sleep window, one trial call (HALF-OPEN); success closes it, failure re-opens it | §6 ("the next single request is let through"); §5 states |
| Ratings "FAILING" then "BACK UP", the meters' fill levels and threshold positions | illustration only: the draft gives no threshold values, so the bars have no numbers |
| Bulkheads: each dependency gets its own small thread pool or semaphore, so it can only use up its own share; ship's watertight walls (tagged SHIP ANALOGY · OURS) | §5 pieces (bulkheads) + analogy **[ours]**; §6 design principles (bulkhead pattern) |
| Fallback whenever anything goes wrong: exception, timeout, full pool (thread pool or semaphore), open circuit | §6 "Fallback whenever anything goes wrong" |
| A fallback is a default answer: cached, empty or simpler | §5 pieces |
| The page loads, minus ratings ("ratings unavailable") | §6 visual note ("home pages keep loading with 'ratings unavailable'") |
| Overhead on every call; "acceptable for most Netflix use cases" (the wiki on its own measured cost) | §7 first bullet |
| A fallback to design for each one; product work; "hide the stars" for ratings, "?" for the rest (tagged OUR READING) | §7 second bullet **[ours]** |
| Interview: time out every call; isolate each dependency (own pool or concurrency limit); say what users see when the breaker is open; per-dependency error and latency metrics | §8 points 1-4 |
| Recap card text | §9 recap |
| Your turn: ratings can fall back to nothing; what if payments is down? (answer not given; tagged PRACTICE QUESTION · OURS) | ours, testing §7's "fallbacks must be designed [ours]" (some dependencies have no harmless "nothing") |
| Next episode S5E04 "Charged twice?" | S5E04 draft title (S5E04 has a reel) |

Drawings and labels that carry no claim: the home page, posters, stars and tiles (our own shapes, no real app);
which four of the 30 services are named and where they sit; "the rest"; 10 thread slots / seats and 3 seats per pool
(the draft gives no pool size); the request lanes, the arrival pattern and the share of ratings calls; the red dots in
the "3,000,000" lane (tagged DRAWING · NOT TO SCALE); the clock; the house, its rooms and heater, the fuse box; the
ship; the Hystrix-wrapper box; the dot streams in the Netflix cards (no count drawn).

Left out on purpose: the hook's "30 seconds instead of 30 milliseconds" (not among the source-backed figures);
Hystrix's later maintenance mode (the draft's writing note: the repo notice was not checked, so it isn't mentioned);
the semaphore cost note (§6: semaphores for very low-latency calls, without timeouts) and "thresholds are tuning work"
(§7 [ours]), for time; swimlanes, near real-time metrics and live settings (§6 design principles), for time; the
"[ours]" sentence in §4 about requests waiting outside appears as the queue picture only.

## Checks

- **Voice** (`_tools/voice_and_check.py`: kit `voice.py --check`, then an unprompted line-by-line read-back under one
  lock): round 1 clean. Prompted: all 17 lines as written. Unprompted: as written apart from "Rating slows" for
  "Ratings slows" and run-on punctuation. "Hystrix" heard correctly both ways. 226 caption words, 87.2 s.
- **Stills before video:** 39 page stills across every beat (four contact sheets), then 10 after fixes. Fixed before
  rendering:
  - the interview checklist rows rendered with the check circles over mono headings: a class name clash
    (`.s53-rt` was also the home page's absolute row-title style); renamed it;
  - the hook's lower half was bare for the first 2 s and a few call dots appeared before the grid (grid now ghosted
    from 0.3 s; dots start on "calls");
  - the AT BEST tag overlapped "99.7%" (equation 74 -> 62 px);
  - the "excellent uptime" quote appeared only ~0.5 s before the scene ended (now on "two");
  - the bulkhead tags wrapped and collided, and call dots crossed the pool labels (labels moved above the pools,
    dots enter at the pool edge, tags one line each);
  - the fallback tag touched the "Continue watching" label;
  - the interview diagram sat high, leaving the band's bottom bare (moved down 60 px);
  - the PAGE DOWN stamp was off-centre; the house body rect had a default black fill; the Ratings status
    "ANSWERS AGAIN" overflowed its box ("BACK UP").
- **Final render:** `out/S5E03.mp4`, 1080x1920, h264 30 fps (2,617 frames) + AAC, **87.24 s**; no page errors in
  `_tools/render_log.txt`.
- **mp4 sheet** (`out/sheet.png`, one frame every 2.5 s): a different picture in every tile; nothing past the 70 px
  margins or outside the y 230-1410 band; captions never covered. Quietest moments: the first ~1 s of `nflx` (the
  header waits for "Hystrix"; the two cards are already there, dimmed) and of `name` (the house is drawing itself),
  both under the 1.5 s limit.
- **Freeze:** freezedetect (noise 0.0005, 1.5 s): none.
- **Loudness:** integrated -15.1 LUFS, LRA 1.8 LU.
- **Poster** `out/S5E03_poster.jpg` (0.5 s after "fail" in `open`): breaker OPEN, lever up, FAIL FAST · SKIP RATINGS
  · SERVE A FALLBACK, both meters over threshold, CLOSED -> OPEN lit. Reads on its own.
- **Unprompted Whisper on the mp4** (faster-whisper small, no prompt): the whole script word for word, apart from
  "Rating" for "Ratings" (also in the line check) and a trailing "Thanks for watching." that is not in the audio
  (Whisper's usual invention over the 1.4 s silent tail).
- No rolling counters anywhere: every number pops as it is said. The two lower maths cards and the second Netflix
  card wait dimmed with their numbers hidden until spoken.

## Unsure / for a person

- The draft is v0 and its checklist (re-trace every claim to the wiki; check the repo's status notice) is unticked.
- The hook is the draft's scenario (tagged OUR EXAMPLE), not a reported Netflix incident. The math line says "Netflix
  ran the numbers" for the wiki's worked example.
- "Its wiki counts tens of billions…" stands in for the wiki's "Today…", because the wiki is undated and the draft
  notes (unchecked) that Hystrix later went into maintenance mode. Neither the voice nor the screen says it runs today.
- The thread-pool seats, the share of ratings calls, the 10 slots and 3-seat pools are our drawing. The draft gives
  no pool sizes or threshold values, so the meters and seats carry no numbers.
- The trial call succeeds on screen ("BACK UP"); the failure branch is shown only on the state diagram, on its word.
- "Hide the stars" as ratings' plan B and "show nothing" in the twist are ours (tagged); the draft says fallbacks
  can be cached, empty or simpler.
- 226 caption words / 87.2 s: inside 60-90 s, a little over the kit's 150-220-word guide (S5E01 was 232).

## Kit ideas (not applied: kit/ is shared)

- Episode classes collide with *episode* classes too: two meanings of `.s53-rt` (home-page row title vs checklist
  text) broke the checklist layout silently. A one-line README note: grep your own prefix for duplicates.
- A reusable "home page" drawing (posters, ratings row, tiles with skeleton and spinner states) would suit every
  degradation/fallback episode (S5E06 next).
