# S6E08 reel: "Do you really need microservices?" (Shopify's modular monolith; a sidecar mesh if you split)

Draft: `plan_in_depth/Episodes/S6E08_Shopify_Modular_Monolith_vs_Microservices_DRAFT.md` (draft v0, 2026-12-17).
**Backlog episode**: the draft says Shopify's post and the Envoy docs page were read once on 2026-12-17 and a person
must still re-read both, record the claims and approve (promotion checklist unticked). The reel is made to the same
standard but stays off the page until that is done.
Source line (draft §10): K. Westeinde, "Deconstructing the Monolith", Shopify Engineering, 21 Feb 2019. Envoy docs,
"What is Envoy", read Dec 2026. As of: "Feb 2019" (§10: "Feb 2019 (Shopify); docs as read on 17 Dec 2026"; the
Envoy read date sits in the source line so the footer stays on two lines).
Voice: Kokoro `af_heart`, speed 1.05. 18 lines, 218 caption words, voice 88.04 s.
Next card: S7E01 "Forty-five minutes, five phases" (S6E09 and S6E10 are backlog; title from the S7E01 draft).

## The script as voiced

hook: You change how tax is calculated. Elsewhere, shipping-rate tests break. Nobody knows why. · ask: The interviewer
asks: monolith or microservices? · you: You say: microservices. Every conference talk says so. · slip: Sounds right.
Shopify's answer: not for us, not yet. · stat: Its code: over a decade of work, more than a thousand developers. · brk:
By 2016, it had outgrown the plain monolith: fragile code, slow tests. · brk2: Newcomers had to learn orders, payments
and more to ship a first feature. · root: Root cause: a lack of boundaries between distinct functionality. · ms:
Microservices would address that, but bring a whole new suite of problems. · ms2: Every call crosses the network: more
latency, less reliability. · name: Their pick: a modular monolith. One codebase, with boundaries defined and respected
between components. · how1: They surveyed developers first, then grouped code by concept: orders, shipping, billing. ·
how2: Around six thousand classes were labelled by hand, in a spreadsheet. · mesh: If you do split, the network is
your problem. One answer: a sidecar proxy beside each service. · mesh2: Together they form a mesh. Each app just talks
to localhost. · cost: The catch: it still deploys as one, and walls hold only if tools enforce them. · intv: In your
interview: ask about team size. Start modular. Split only where it pays. · turn: Your turn: you split into services,
but every change ships them all together. What went wrong? Tell me in the comments.

`say` respellings: "twenty sixteen" (brk), "local host" (mesh2). Captions keep the text.

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook | ONE CODEBASE + AS SHOPIFY DESCRIBES IT. Card NO WALLS BETWEEN THE PARTS: six parts (Tax, Orders, Payments, Billing, Inventory, Shipping) pop in while 15 tangled wires draw themselves, every part wired to every other. On "tax" Tax lights cyan with a "✎ change" chip; card CI · THE TEST RUN: tax and orders rows turn green, ✓ PASS. On "Elsewhere" a cyan pulse runs a route nobody planned (Tax → Payments → Inventory → Shipping); on "break" Shipping turns red and jolts, the wires go dark red, the shipping-rate row fills red, ✕ FAIL, red mood. On "Nobody" a bobbing red "?" over the tangle, tag WHY? NOT OBVIOUS. |
| ask | Amber mood. INTERVIEWER bubble types "Monolith or microservices?"; card with a single "One app" box. |
| you | YOU bubble types "Microservices. Every conference talk says so."; on "microservices" the One app box swells and bursts into 12 small "svc" boxes on a grid (THE TREND · MANY SMALL SERVICES); links draw between them and packets hop from service to service. |
| slip | ✓ SOUNDS RIGHT; on "Shopify's answer" the services dim and an amber stamp lands: SHOPIFY'S ANSWER · "Not for us. Not yet." |
| stat | SHOPIFY · AS OF 2019 + AS THE POST DESCRIBES. Card ONE RAILS CODEBASE · WORKED ON FOR "Over a decade" (turns cyan on "decade"), a bar fills to → 2019. Card with 65 dim person icons; on "more" they light in a wave and "more than a thousand developers" appears; "1,000+" counts in on "thousand" (hidden before). |
| brk | Red mood, WHERE IT BROKE + AS SHOPIFY DESCRIBES IT. "2016" pops on "2016"; "Outgrew the plain monolith · SHOPIFY SAYS" on "outgrown". Three dim cards wait below and light on their words: Fragile (quote "extremely fragile with new code having unexpected repercussions"; a small network where one cyan change turns two other nodes red) on "fragile"; Slow tests on CI (quote "difficult to write, and very slow to run on CI"; an amber CI bar crawling, spinner, "running…") on "slow". |
| brk2 | New developers card lights: a person → a dashed path → a grey flag (FIRST FEATURE); LEARN FIRST: chips "orders", "payments", "and much more" pop on their words; on "ship … feature" the path fills green and the flag turns green. |
| root | The cards give way to ROOT CAUSE: the six-part tangle again, its wires pulsing red from "lack", every part red on "boundaries"; quote "a lack of boundaries between distinct functionality" — SHOPIFY'S POST. |
| ms | THEN MICROSERVICES? + AS SHOPIFY WEIGHS THEM. Six separate services (Orders, Shipping, Inventory / Billing, Payments, Tax) around a dashed red band THE NETWORK; card ✓ "would address the problems" on "address", red card "but bring “another whole suite”" on "whole"; on "suite" each service gets "own ci · own infra", and tags pop: A PIPELINE PER SERVICE · INFRASTRUCTURE PER SERVICE · DATA NOT ALWAYS THERE · CROSS-SERVICE REFACTORS. Packets cross the band throughout. |
| ms2 | Quote "communicating between services means crossing the network, which adds latency and decreases reliability with every call" — SHOPIFY'S POST; the band pulses red and packets turn red in it on "crosses"; on "latency" the packets slow to half speed, tag ⏱ + LATENCY; on "reliability" one packet stops mid-band blinking red, tag ✕ CALL FAILED. |
| name | Green mood, THIS IS CALLED. THREE SHAPES · OUR SUMMARY: Plain monolith (1 deploy · no walls) / Modular monolith (1 deploy · walls in code) / Microservices (many · over the network), our own little drawings; "Modular monolith" pops large on "modular" and the middle shape lights green. Card ONE CODEBASE: six components on a grid; green walls draw between them on "boundaries"; a door (interface) appears on the Orders/Shipping wall on "defined"; on "respected" a green call goes through the door (✓ VIA ITS INTERFACE) and a red call from Billing stops at the wall (✕ BLOCKED). Quote "keep all of the code in one codebase, but ensure that boundaries were defined and respected between different components" — SHOPIFY'S POST. **Poster frame** (1.3 s after "respected"). |
| how1 | HOW SHOPIFY DID IT + AS THE POST DESCRIBES. Card Data first: a survey sheet whose boxes tick on "surveyed"; A DEVELOPER SURVEY → THE MAIN PAIN POINTS → THEN A SOLUTION. Card Componentization, tag FROM EARLY 2017: BY RAILS LAYER (models/ views/ controllers/, each holding coloured files) → BY REAL-WORLD CONCEPT (orders/ shipping/ inventory/ billing/); the files fly to their concept folder as each word is said (inventory with shipping); EACH COMPONENT · ITS OWN MINI RAILS APP. |
| how2 | Card "≈6,000" (pops on "six") "Ruby classes, each labelled with a component"; tags ✎ BY HAND on "hand", ▦ IN A SPREADSHEET on "spreadsheet"; a spreadsheet CLASS / COMPONENT scrolls, class names left as blank bars, each row's component chip filled in as it passes. |
| mesh | Neutral mood, IF YOU DO SPLIT + AS ENVOY'S DOCS DESCRIBE. Four App boxes (service A–D); on "network" red dashed direct calls between them and tags TIMEOUTS? RETRIES? TLS?; on "sidecar" a violet Proxy · SIDECAR slides out beside each app (the red calls and questions fade), joined by a short "localhost" link; WHAT THE PROXIES HANDLE: ROUTING · RETRIES · RATE LIMITING · TLS · OBSERVABILITY · ANY LANGUAGE pop on "proxy". |
| mesh2 | On "mesh" six cyan links join every proxy to every other, and packets run proxy to proxy; the localhost links glow on "localhost"; quote "each application sends and receives messages to and from localhost and is unaware of the network topology" — ENVOY'S DOCS · AN OUT-OF-PROCESS PROXY. |
| cost | Amber, THE CATCH + OUR EXPLANATION. Card Still deploys as one: the six-cell box; one amber DEPLOY bar fills under it and the whole box lifts together (ONE DEPLOY · EVERYTHING SHIPS); "No deploying or scaling one component on its own". Card Walls hold only if tools enforce them: Orders | dashed wall | Billing; on "walls" a red call slips straight through (SLIPS THROUGH); on "tools" a shield BOUNDARY CHECK appears and the wall turns solid green; on "enforce" the next red call is stopped (✕ CAUGHT). Footnote MICROSERVICES + A MESH: an extra process beside every service, and a control layer to configure them all. |
| intv | IN YOUR INTERVIEW, "Monolith or microservices?"; rows tick on "ask", "Start", "Split": Ask about team size (how often do teams block each other?) / Start modular (one codebase · enforced boundaries) / Split only where it pays (scaling or deploys · then name the network costs). The three shapes again below, ▲ START HERE under the modular monolith, → SPLIT ONLY WHERE IT PAYS. |
| turn | Amber, YOUR TURN + PRACTICE QUESTION. Four services (Orders, Shipping, Inventory, Billing) pop on "split"; "✎ one change" drops in on "change"; red dashed chains link them on "ships"; on "together" all four DEPLOY bars fill in lockstep, tag ALL DEPLOYED TOGETHER; "What went wrong?" on "What" (answer not given); TELL ME IN THE COMMENTS; NEXT EPISODE · S7E01 "Forty-five minutes, five phases". |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| A change to tax calculation breaks shipping-rate tests, and it isn't obvious why | §4 (the plain monolith, as Shopify describes it) |
| "Monolith or microservices?" as the interview question | §8 |
| Naive answer: microservices; every conference talk says big companies split into small services | §1 Hook, §3 (the trend) |
| Shopify's answer: not for us, not yet | §1 Hook (the draft's framing; the stamp has no quote marks); consistent with §6 ("no one size fits all", depends "on what phase of its growth it is in") |
| Over a decade of work on one Rails codebase, as of 2019 | §2 ("over a decade", as of 2019); "Rails" from §1/§6 |
| More than a thousand developers ("1,000+") | §2 |
| 2016: Shopify says it outgrew the plain monolith | §2 |
| Fragile: "extremely fragile with new code having unexpected repercussions" | §4 (quoted) |
| Tests "difficult to write, and very slow to run on CI" | §4 (quoted) |
| New developers had to understand orders, payments "and much more" to ship their first feature | §4 |
| Root cause: "a lack of boundaries between distinct functionality" | §4 (quoted) |
| Microservices "would address the problems" but bring "another whole suite" | §4 (quoted) |
| A pipeline per service, infrastructure per service, data not always available, cross-service refactors | §4 (multiple test and deploy pipelines; infrastructure per service; data not always available "when we need it"; coordinated changes and deploys across services) |
| "communicating between services means crossing the network, which adds latency and decreases reliability with every call" | §4 (quoted) |
| The latency tag, the slowed packets and the one failed call | our drawing of that quote (no number attached) |
| Modular monolith: "keep all of the code in one codebase, but ensure that boundaries were defined and respected between different components" | §6 (quoted) |
| Three shapes: 1 deploy · no walls / 1 deploy · walls in code / many · over the network; calls through an interface vs. stopped at a wall | §5 table, **[ours]**; tagged OUR SUMMARY |
| Data first: a developer survey identified the main pain points before choosing a solution | §6 |
| Componentization, from early 2017; code reorganised by real-world concept (orders, shipping, inventory, billing) instead of Rails' models/views/controllers; each component its own mini Rails app | §6 |
| Around 6,000 Ruby classes labelled into components, by hand, in a spreadsheet | §2 ("around 6,000 Ruby classes labelled by hand into components"), §6 ("in a spreadsheet") |
| If you split, the network is your problem; one answer: an out-of-process (sidecar) proxy beside every application server | §5 (Envoy: an out-of-process proxy "designed to run alongside every application server") |
| Together they form a mesh; each app talks to localhost, "unaware of the network topology" | §5 (quoted from the Envoy docs) |
| What the proxies handle: routing, retries, rate limiting, TLS, observability, any language | §5 ("sidecar proxies handling routing, retries, rate limiting, TLS and observability for every service, in any language"), §6 (filters: rate limiting, routing; language-independent) |
| "One answer" (not "the answer") | §5 ("Envoy's docs describe one answer") |
| The catch: a modular monolith still deploys (and scales) as one; walls hold only if tools enforce them | §7, **[ours]**; tagged OUR EXPLANATION |
| Microservices + a mesh: an extra process beside every service, and a control layer to configure them all | §7, **[ours]** (same tag) |
| In your interview: ask about team size / how often teams block each other; start with a modular monolith; split only where scaling or deployment clearly pays, then name the network costs | §8 points 1–3 |
| Your turn: you split into services but every change ships them all together; what went wrong? | **[ours]** practice question built on §4 (refactors need coordinated deploys across services) and §9's recap ("the monolith's problem is missing boundaries, not one deploy"); tagged PRACTICE QUESTION; answer not shown |
| Next episode · S7E01 "Forty-five minutes, five phases" | S7E01 draft title; S6E09 and S6E10 are backlog, so skipped (per the brief) |
| Source line: Westeinde, Shopify Engineering, 21 Feb 2019; Envoy docs "What is Envoy"; as of Feb 2019 / docs as read Dec 2026 | §10 |

Generic drawings that are ours and carry no claim: the six parts' colours and the wiring between them, the test-dot
rows, the 12 "svc" boxes, the 65 person icons (not a ratio), the small fragile network, the CI bar, the survey sheet,
the coloured files, the blank class-name bars in the spreadsheet, services A–D, the deploy bars.

Left out on purpose: "one of the largest Ruby on Rails codebases in the world" (§1 hook only; not in the stat table
or the promotion checklist, so not stated); "hundreds of small services" (§1, said of conference talks; no room);
the house analogy (§5, [ours]: the walled box shows the same idea); "Break-Core-Up-Into-Multiple-Pieces" (§6, no
room); HTTP/2 between Envoys, L3/L4/L7 filter chains and upgrading without touching apps (§6, too deep for 90 s);
"Shopify describes a multi-year effort" (§7 is [ours] and the phrase isn't in the checklist of claims to verify);
the Prime Video story (draft: on hold, primary article not found); the company that created Envoy (the docs page
doesn't name it, so neither does the draft or the reel).

## Checks (23 Dec 2026)

- **Final:** `out/S6E08.mp4`: 1080x1920, 30 fps, h264 + aac, **88.04 s** (2,641 frames), no page errors in the render
  log. Poster `out/S6E08_poster.jpg` = 1.3 s after "respected": "Modular monolith", the three shapes, the walled
  codebase with the call through the door (✓ VIA ITS INTERFACE) and the call stopped at the wall (✕ BLOCKED).
- **Voice:** first take was 96.6 s (241 words) and Whisper heard "tests slow" as "tests low": cut to 218 words,
  "slow tests", tighter pauses → 88.04 s. Primed `--check` and the unprompted line-by-line pass: every line heard as
  written, apart from homophones (Its/It's, plain/plane, Their/They're) and "labeled"/"local host" spellings.
- **Unprompted Whisper on the final mp4** (faster-whisper small, no prompt, under the kit lock): the whole script
  word for word, apart from the same homophones, "6,000" as digits and punctuation. (Run on the first render; the
  re-render changed only the picture, the audio is the same voice.wav.)
- **Loudness:** ebur128 on the mp4: integrated -15.1 LUFS, LRA 1.8 LU.
- **Stills before video:** 36 page stills (two per line) across every beat, then 12 + 5 of changed or mid-animation
  moments. Fixed before rendering: the lower half was empty for 1–3 s at the start of the ask, stat, where-it-broke
  and catch beats (cards now come in with the line, dim placeholders light on their words); the dashed red links in
  the mesh and the chains in the turn showed before their words (a dash pattern overrode the draw-in; now revealed by
  opacity); "BY HAND" touched "IN A SPREADSHEET"; the turn's card was empty for 0.7 s; localhost labels and the
  TIMEOUTS?/RETRIES?/TLS? tags re-placed.
- **After the first render:** the mp4 sheet showed the "how" beat with only the survey card for ~1.8 s and two thirds
  of the screen empty; the componentization and spreadsheet cards now wait dim from the line's start, and the
  coloured files were moved off the "controllers/" label. Re-rendered to the same file; the second sheet showed every
  tile different, nothing past the 70 px margins or out of the y 230–1410 band, captions never covered, no frozen
  stretch (the only near-empty tile is the 0.3 s cross-fade from the hook to the interview).
- **Footer:** the source line ran to three lines; `asof` is now "Feb 2019" and the Envoy read date moved into the
  source ("… Envoy docs, “What is Envoy”, read Dec 2026."), which fits on two lines (checked in a full-size still).
  Re-rendered once more to the same file (picture only; the audio is unchanged).

## Unsure / for a person

- **Backlog:** the draft's promotion checklist (re-read both sources and record each claim) is not ticked. Every
  quote on screen is copied from the draft's quotes, not from the post or the docs page.
- "Shopify's answer: not for us, not yet" is the draft's own hook framing (§1), not a quote; the stamp shows it
  without quote marks. §6's stance ("no one size fits all", depends on the phase of growth) supports it.
- "Its code: over a decade of work" follows §2 ("over a decade that Shopify's codebase had been worked on, as of
  2019"); the card says AS OF 2019.
- "Newcomers had to learn orders, payments and more" shortens §4's "new developers needed to understand orders,
  payments 'and much more'"; the card says "New developers" and "and much more".
- Data not always available is shortened to DATA NOT ALWAYS THERE.
- The sidecar's job list (retries, TLS, observability) is the draft's §5 text; the Envoy quote on screen is the
  docs' own wording about localhost.
- Whisper hears "Its/It's", "plain/plane", "Their/They're" as homophones; the captions carry the right spelling.

## Kit ideas (not applied: kit/ is shared)

- `draw()`-style reveals (stroke-dasharray = length) and a dashed look (stroke-dasharray "10 10") fight over the
  same property; dashed links should be revealed by opacity instead (fixed here in the mesh and turn scenes).
