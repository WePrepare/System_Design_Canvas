**BACKLOG EPISODE: its source was opened by an automated fetch and still needs a person's read before this reel is published** (draft status "Backlog → proposed for promotion"; the promotion checklist is unticked).

# S3E06 · One front door for a thousand devices (Netflix: API gateway, Zuul)

Draft: `plan_in_depth/Episodes/S3E06_Netflix_Zuul_API_Gateway_DRAFT.md` (draft v0, 2026-12-17).
Source: Netflix Technology Blog, "Announcing Zuul: Edge Service in the Cloud", 12 Jun 2013 (draft §10).
As of: "12 Jun 2013" (draft §10, used exactly). Footer: "Simplified, based on public sources, as of 12 Jun 2013.
Netflix Technology Blog, “Announcing Zuul: Edge Service in the Cloud”."

Voice: Kokoro `af_heart`, speed 1.05. 14 lines, 219 caption words, 83.3 s.
Not a repeat of S2E04 (proxies: forward vs reverse, connection pooling). This one is the gateway as the one programmable
front door: routing, filters in stages, and the cross-cutting work every request needs, changed at run time.

## Order

Hook (§1: TVs, phones, consoles, laptops; over 1,000 device types) -> the stat (§2: over 50,000 requests a second at
peak) -> interview question (§1's closing question, shortened) -> naive answer (§3: each device calls the services it
needs directly) -> where it breaks (§4 [ours]: every service rebuilds auth, logging, limits; slowing one device means
changing many services) -> the concept named (§5: an API gateway, one front door; the post's "robust edge service"
quote, §4) -> how Netflix did it (§6: Zuul, filters in PRE / ROUTING / POST / ERROR; what each does; Groovy filters in
watched directories compiled into the running server) -> the post's two examples (§6: random 0–20 s delay for a
misbehaving device type; SurgicalDebugFilter to an isolated debug cluster) -> the cost (§7: choke point [ours]; live
changes cut both ways [ours]) -> in your interview (§8) -> your turn (practice question, ours).
End card: next episode S3E08 "From refreshing the page to live updates" (S3E07 is backlog).

## The script as voiced

hook: Netflix plays on TVs, phones, game consoles and laptops: over a thousand kinds of device. ·
stat: At peak, that's over 50,000 requests a second. ·
ask: The interviewer asks: one device model floods you. How do you slow just that one, today? ·
you: You say: each device calls the services it needs, directly. ·
break: But every service rebuilds auth, logging and limits. And slowing one device means changing many services. ·
name: This is called an API gateway: one front door, where every request is checked first. ·
zuul: At Netflix, it's called Zuul. Requests run through filters: pre, routing, post and error. ·
flow: Pre filters check who you are and pick a destination. Routing sends it. Post adds headers and metrics. ·
live: Filters are Groovy files, dropped in a watched folder and compiled into the running server. No redeploy. ·
delay: The post's example: delay that device's requests by a random 0 to 20 seconds, to spread the load. ·
debug: Another sends chosen devices to an isolated debug cluster, to watch a problem live. ·
cost: The cost: every request crosses it, so it must stay fast and up. Live changes can break things fast, too. ·
intv: In your interview: put a gateway at the edge, list its jobs, and keep business logic out. ·
turn: Your turn: login checks, slowing one device, working out a bill. Which belong in the gateway? Tell me in the comments.

`say` overrides (captions unchanged): "50,000" -> "fifty thousand"; "0 to 20" -> "zero to twenty".

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | NETFLIX + tag THE POST · 12 JUN 2013. Four device chips pop on their words (TV, Phone, Game console, Laptop) while a field of small device glyphs sweeps in below (no count drawn); on "laptops" the card "different device types · supported by the Netflix API" slides in and "1,000+" pops on "thousand". |
| stat | Card "requests per second · at peak" slides over the field; "50,000+" pops on "50,000"; the whole field starts flashing like traffic. |
| ask | Amber. INTERVIEWER bubble types "One device model floods you. How do you slow just that one, today?". Five devices (TV, Phone, Device X · ONE MODEL, Console, Laptop) and four ghosted Service boxes; on "floods" Device X turns red, shakes, FLOODING, red dots spray out. |
| you | YOU bubble types "Each device calls the services / it needs, directly."; on "calls" every device is wired to every service (links draw in) and traffic flows; Device X's red stream runs into every service. |
| break | Red, WHERE IT BREAKS + tag OUR READING. On "But" both YOU lines are struck. AUTH, LOG and LIMIT badges pop into every service on their words (in slightly different colours per service); tag SAME WORK, REBUILT IN EVERY SERVICE. On "slowing" Device X's links turn amber and it pulses; on "changing" a ✎ CHANGE pill pops on each service in turn and each turns red; tag ONE DEVICE → CHANGES IN MANY SERVICES. |
| name | Green, THIS IS CALLED / "An API gateway" / "one front door · every request checked first". Devices -> a green API gateway -> four services; request dots enter, a ✓ flashes at the door, green dots leave. Chips inside the gateway pop: AUTH, ROUTING, LIMITS, LOGS, METRICS + tag OUR SUMMARY. Card: "What Netflix needed, in the post's words: “a robust edge service that enables rapid development, great flexibility, expansive insights, and resiliency”". |
| zuul | NETFLIX'S GATEWAY + tag AS THE POST DESCRIBES. "Zuul" pops on its word, "Netflix's edge service". A dashed Zuul box with stage blocks PRE, ROUTING (row 1), POST (row 2), ERROR + "+ CUSTOM types, like static responses" (row 3); Device on the left, Origin · a back-end service on the right. On "filters" thin bars (one per filter) appear on the request path; each stage lights on its word; faint requests loop through and the bars glow as they pass. Legend: each bar is a filter · filters run in order, stage by stage. |
| flow | One bright request is told: PRE lights, ✓ WHO YOU ARE on "who", → CHOOSE ORIGIN on "destination" (origin lights); ROUTING lights, BUILD REQUEST / SEND TO ORIGIN, the request goes to the origin; POST lights, the reply comes back, + HEADERS on "headers", + METRICS on "metrics", STREAM BACK at the end. **Poster frame** (0.2 s after the line: every stage, every chip). |
| live | CHANGED AT RUN TIME + tag AS THE POST DESCRIBES. Card "A new filter · written in Groovy" with TYPE / ORDER / CRITERIA / ACTION fields; folder "filters/" with WATCHED (eye) on "watched"; a file flies into the folder on "dropped", then into "Zuul · the running server" on "compiled" (gear spins up, heartbeat line never stops, ● RUNNING). A lane of requests flows the whole time; ones arriving after the compile turn green; tag THE NEXT REQUESTS RUN IT; quote “dynamically compiled into the running server”; "No redeploy" pops on "No". |
| delay | Amber -> green. THE POST'S EXAMPLE + tag AS THE POST DESCRIBES. Code card (tag OUR SKETCH): "criteria requests from device X / action wait a random 0–20 s". Devices -> Zuul -> Origin (LOAD bar). Before "delay", Device X's bursts go straight through and the origin goes red; from "delay" each of its requests is held in a dashed box "HELD BACK · A RANDOM 0–20 S EACH", each with its own timer ring, then released to the origin; the other devices pass untouched. Card "Load on the origin" (OUR SKETCH): a 6-second trace computed from the same simulation, spiky red bursts, then flatter green; tag SPREAD OUT on "spread". |
| debug | ANOTHER EXAMPLE, "SurgicalDebugFilter" + tag AS THE POST DESCRIBES. Five devices -> Zuul -> Production (the normal cluster); on "chosen" Phone and Laptop get violet rings and their requests turn violet; on "isolated" a dashed Debug cluster · ISOLATED pops and the violet requests go there; on "watch" log lines scroll in it, tag WATCHED LIVE. Card "a problem affecting a few users": "Search billions of logged requests in Hadoop" (struck on "live") / "✓ Watch it in real time" (pops on "watch"). |
| cost | Amber, THE COST. Card "One door, one choke point" (OUR READING): every request funnels through one Gateway box, which pulses amber on "fast"; "Every request crosses it, so it must stay fast and up."; "the post: Hystrix wraps Zuul's calls to origins". Card "Live changes cut both ways" (OUR READING), dim until "Live": a lane through a Zuul box; "✓ a fix" drops in (requests leave green), then on "break" "✕ a bad change" drops in (the box turns red, requests turn red and bounce out); "Every change needs review and a way to watch it." |
| intv | IN YOUR INTERVIEW, “Many clients, many services?”; rows tick on their words: Put a gateway at the edge (between the clients and your services) · List its jobs (auth · routing · rate limits · metrics · canary routing) · Keep business logic out (scale it out · timeouts · circuit breakers). Below, a small devices -> Gateway -> services diagram with traffic. |
| turn | Amber, YOUR TURN + PRACTICE QUESTION, "Which belong in the gateway?". Chips pop on their words and keep swinging between two dashed bins, GATEWAY? and SERVICE?, never settling: Login checks, Slowing one device, Working out a bill. TELL ME IN THE COMMENTS; NEXT EPISODE · S3E08 "From refreshing the page to live updates". |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Netflix plays on TVs, phones, game consoles and laptops | §1 Hook (set-top boxes, also in §1, left out of the voice) |
| Over a thousand (1,000+) different device types, supported by the Netflix API | §2 table ("over 1,000 · different device types supported by the Netflix API"); header note (confirmed by the post) |
| At peak, over 50,000 requests a second | §2 table ("over 50,000 · requests per second at peak"); header note |
| The post · 12 Jun 2013; footer "as of 12 Jun 2013" | header (Anchor), §10 |
| "One device model floods you. How do you slow just that one, today?" | §1 (its closing question, shortened: "without shipping new code" is carried by the live beat) |
| Naive answer: each device calls the services it needs, directly | §3 (quote and diagram note) |
| Every service rebuilds auth, logging and limits (each a bit differently); slowing one device means changing many services — tag OUR READING | §4 **[ours]** ("changing routing ... isolate a bad device ... means changing many services or many clients") |
| An API gateway: one front door; every request checked first; jobs auth, routing, limits, logs, metrics — tag OUR SUMMARY | §5 "An API gateway [ours, summary]" |
| “a robust edge service that enables rapid development, great flexibility, expansive insights, and resiliency” as what Netflix needed | §4 (the post's words) |
| Netflix's gateway is Zuul, an edge service | header (concept: "the API gateway / edge service"), §6, post title |
| Requests run through filters, in standard stages PRE, ROUTING, POST, ERROR; custom types like STATIC responses | §2 table ("4 standard filter stages"), §6 |
| PRE: authentication, choosing origins; ROUTING: build and send the origin request; POST: add headers, gather metrics, stream the response back | §6 "Standard stages" |
| Filters run in order (legend "filters run in order, stage by stage"); each filter has type, order, criteria, action | §6 "Filters are the core" |
| Origin = the back-end service the request is routed to | §6 (the post's term "origin") |
| Filters are written in Groovy, dropped into watched directories, "dynamically compiled into the running server", for subsequent requests ("the next requests run it") | §6 "Changed at run time" |
| No redeploy | §9 recap ("changed without redeploying services") and Q2 |
| The post's example: delay a misbehaving device type's requests by a random 0–20 s, to spread the load (on the origin) | §2 table ("0–20 s random delay in the post's example filter for a misbehaving device"), §6 first example |
| "criteria / action" code card — tag OUR SKETCH | §6 (filter = criteria + action); the code itself is ours |
| SurgicalDebugFilter: sends matching customers or devices to an isolated debug cluster, so a problem affecting a few users can be watched in real time, instead of searching billions of logged requests in Hadoop | §6 second example |
| One door, one choke point: every request crosses it, so it must stay fast and up — tag OUR READING | §7 first bullet **[ours]** |
| Hystrix wraps Zuul's calls to origins | §6 "Built from other Netflix tools" (also §7) |
| Live changes cut both ways; changes need review and a way to watch them (observability) — tag OUR READING | §7 second bullet **[ours]** |
| Interview: put a gateway at the edge; list its jobs (auth, routing, rate limits, metrics, canary routing); keep business logic out, scale it out, timeouts and circuit breakers | §8 points 1-3 |
| Your turn: login checks, slowing one device, working out a bill — which belong in the gateway? (answer not given) | ours (tagged PRACTICE QUESTION); tests §8 point 3 "keep business logic out of it" |
| Next: S3E08 "From refreshing the page to live updates" | S3E08 draft title; S3E07 skipped as backlog |

Placeholders that carry no claim: "Device X · one model" (no real device type is named; the post's device is "a malfunctioning
device type"); the device names on the chips (types from §1, not a statement about which one misbehaved); the field of small
device glyphs (no count is drawn); "Service" boxes and their number; "Production · the normal cluster"; which two devices are
"chosen"; the "filters/" folder name and the blank filter fields; the bars per stage (not the real number of filters); the
held-back timers (scaled down: they last 0.3–2.7 s on screen, the label says 0–20 s); the load trace and the bursts it shows
(OUR SKETCH, no numbers); the funnel and lane drawings in the cost beat.

Left out on purpose: set-top boxes in the voice (§1; one more item in a long first line); the uses list (authentication,
insights, stress testing, canary testing, dynamic routing, load shedding, security, static responses, multi-region resiliency,
§6) and the stress-testing example (§6), for time; RequestContext (§6); Apache HttpClient / Ribbon, Turbine, Archaius (§6);
the third cost, "filters were Groovy on the JVM at the time" (§7; dropped after stills showed it on screen for under a second);
"hundreds of services" (§1 hook, not among the source-backed figures); Zuul 2 (§10, not covered).

## Checks

- **Final:** `out/S3E06.mp4`: 1080x1920, 30 fps, h264 + AAC, **83.3 s** (2,500 frames), no page errors in the render log.
  Poster `out/S3E06_poster.jpg` is the end of `flow` (43.4 s): "Zuul · Netflix's edge service", the PRE / ROUTING / POST /
  ERROR / + CUSTOM blocks with every chip lit, Device and Origin. It reads on its own. `out/sheet.png` is from the mp4.
- **Voice:** 14 lines, 219 caption words, voice.wav 83.3 s. `_tools/voice_and_check.py` runs kit voice.py `--check` and then
  an unprompted line-by-line read-back under one lock.
  1. Round 1 (plus four probes): every line correct when primed. Unprompted, "Netflix calls theirs Zuul" came back
     "Netflix calls their Zool" (the "s" ran into the "Z"). Reworded to "At Netflix, it's called Zuul."
  2. Round 2: every line correct when primed. Unprompted, only homophones: "Zool" for Zuul (the right sound),
     "Pre-filters", "Post ads", "Request run".
- **Stills before video:** 42 page stills across every beat, then 16 and 8 after fixes.
  Fixed before rendering:
  - the lower two thirds of the hook were empty for the first 2 s (the glyph field now sweeps in from 0.25 s);
  - the services' AUTH / LOG / LIMIT badges were unreadable (boxes widened, 18 px);
  - the interview diagram waited a second (devices now come in with the line);
  - the gateway arrived 1.5 s after "API gateway" was said;
  - the quote card had an empty lower third;
  - in the delay beat, the load came back to red just as "spread the load" was said. A steady flood delayed at random
    still arrives at the same rate. The sketch now floods in bursts, and each request's wait is jittered across the
    range, so the bursts flatten out;
  - the SPREAD OUT tag covered OUR SKETCH and the load trace;
  - the debug beat's lower half stayed empty until near the end (the "a problem affecting a few users" card now opens
    with the beat);
  - the WATCHED LIVE tag wrapped onto two lines;
  - the cost beat's second card was empty for 3.8 s (it now shows dimmed from the start);
  - request dots crossed the "Zuul" label in the cost lane (they now pass behind the box);
  - the JVM line was on screen for under a second (dropped);
  - the turn beat's question appeared only at "Which" (it now shows from the start);
  - the poster time fell inside a fade-out (moved to just before it).
- **After the render** (mp4 sheet, one frame every 2.5 s): a different picture in every tile. Nothing outside the
  70 px margins or the y 230–1410 band, and captions are never covered. Two short dips, both under the 1.5 s limit:
  about 0.5 s at the start of `name` (the title waits for "API"), and the series' dissolve from `flow` into `live`.
- **Unprompted Whisper on the mp4** (faster-whisper small, no prompt): the whole script word for word, apart from
  homophones ("Zool", "posts example", "devices requests", "log in checks") and "Return" for "Your turn" at the start
  of the last line. The line-by-line unprompted pass heard that same audio as "Your turn", so I did not re-voice it.
- **Loudness:** ebur128 on the mp4: integrated −15.0 LUFS, LRA 2.0 LU. **Freeze:** freezedetect (noise 0.0005, 1.5 s):
  none.
- No rolling counter anywhere: 1,000+ and 50,000+ pop when they are said. The 0–20 s is a label, never a ticking timer.
  The load trace has no numbers.

## Unsure / for a person

- **Backlog:** the post was read by an automated fetch on 17 Dec 2026. A person must re-read it and tick the draft's
  checklist before this reel is published: 1,000+ device types; 50,000+ req/s at peak; the filter model; the four
  stages + STATIC; run-time Groovy filters; the uses list; the device-delay, SurgicalDebugFilter and stress-test
  examples; Hystrix, Ribbon, Turbine, Archaius.
- "1,000+ different device types supported by the Netflix API" and "50,000+ requests per second at peak" are the
  draft's wording. The reel does not say these requests go through Zuul itself.
- The interviewer's "today" carries the draft's "without shipping new code". The live beat ("No redeploy") answers it.
- The code card ("criteria / action") is our sketch of the post's example filter. The draft does not say which stage
  type it was, so none is shown.
- The held-back timers are scaled down (0.3–2.7 s on screen, labelled 0–20 s). The bursty flood and the load trace
  are ours (tagged OUR SKETCH). They show "spread", not a measured effect.
- "Production · the normal cluster" is our label for where unmatched requests go. The draft names only the isolated
  debug cluster.
- The twist question is ours: login checks, slowing one device, working out a bill. Its answer is not shown. One of
  the three (slowing a device) is answered earlier in the reel, on purpose, as an anchor; "a bill" is the business-logic
  test.

## Kit ideas (not applied: kit/ is shared)

- Whisper on the whole mp4 can mishear a line's first words that it hears correctly line by line ("Your turn" ->
  "Return"). Worth a README note, so a full re-voice isn't triggered for a context artifact.
- A sim-driven picture (queues, load) should be checked for the steady state, not just the first second. A random
  delay on a steady flood does not lower the load, so the picture contradicted the line until the input became
  bursty.

