# S5E06 reel: "Fail gracefully, not completely" (Hotstar and Zomato: graceful degradation, kill switches)

Draft: `plan_in_depth/Episodes/S5E06_Hotstar_Zomato_Graceful_Degradation_DRAFT.md` (draft v0, 2026-12-17).
Sources: G. Kamboj (Hotstar), "Scaling hotstar.com for 25 million concurrent viewers", AWS re:Invent 2019 (CMY302),
slides; Zomato Engineering, "A Tale of Scale: Behind the Scenes at Zomato Tech for NYE 2023", 29 Feb 2024.
As of: 2019 (Hotstar) and Dec 2023 (Zomato). Voice: Kokoro af_heart, speed 1.05. 16 lines, 225 words.

Not a repeat of S5E05 (pre-scaling) or S1E01 (the request's route): the 25.3M and 300+ figures appear once, as
scale; the reel is about switching extras off on purpose so the core keeps working.

## Script

| line | voice |
|---|---|
| hook | The match is at its peak. Under the video, the "people also watched" row won't load. |
| ask | Your interviewer asks: what happens under extreme load? |
| you | You say: every feature matters. If any part fails, show an error. |
| slip | Then the follow-up: would viewers rather lose the video, or the recommendations? |
| stat1 | Hotstar, 2019: 25.3 million people watching at once. |
| stat2 | Zomato, New Year's Eve 2023: over 300 microservices. |
| break1 | Under load, everything slows together. Extras still eat threads, database reads and network. |
| break2 | A slow extra can hold up the request carrying the video. Viewers lose what they came for. |
| name | This is graceful degradation. Rank your features. P0 must always work: play the video, place the order. |
| kill | The rest get kill switches: off instantly, without a deploy. Or a simpler mode, like cached recommendations. |
| hot | Hotstar called it panic mode: turn off non-critical services. P0 services must be always up. |
| zom | Zomato built kill switches so lower-tier dependencies can't hurt critical services, and flipped them in chaos tests. |
| cost | The cost? At the peak, most users see the cut-down app. And a switch nobody has flipped may not work. |
| iyi | In your interview: name the P0 path. Say what you'd switch off, who flips it, and how it's tested. |
| turn1 | Your turn. A video app under extreme load. What do you switch off first? |
| turn2 | And what does the screen show instead? Tell me in the comments. |

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook | "LIVE MATCH · AT ITS PEAK"; our own generic app drawing ("STREAMING APP", no logo): a live cricket field with a ball being bowled and hit, LIVE pill; rows "People also watched" (skeleton tiles shimmering, spinner), Comments (someone typing), Watching now (scrolling sparkline). Right: Video service (green, packets flowing) and Recommendations service; on "Under" the row lights amber; on "won't" the spinner turns amber, the service goes SLOW, "STRUGGLING" pill + a wait ring filling; "OUR SKETCH" |
| ask | Amber INTERVIEWER bubble types "What happens under extreme load?" (amber mood) |
| you | Cyan YOU bubble types "Every feature matters. If any part fails, show an error."; diagram: client page -> API -> Video (CORE), Recommendations, Comments, Live count ("EXTRAS: OUR EXAMPLE"); packets flow |
| slip | Follow-up bubble types "Would viewers rather lose the video, or the recommendations?"; Recommendations turns red and shakes, its packets crawl; on "lose" the API turns red, the client page becomes "Something went wrong", a red ✕ on the YOU bubble; on "video" the Video node glows "WAS FINE" (problem mood) |
| stat1 | Card HOTSTAR · 2019: 25.3M "people watching at once" pops on its word; a 156-dot crowd lights up; "THEIR SLIDES · AS PUBLISHED" |
| stat2 | Card ZOMATO · NEW YEAR'S EVE 2023: 300+ "microservices running that night"; a 300-dot cloud lights from the centre; "THEIR POST · AS PUBLISHED" |
| break1 | "WHERE IT BREAKS" + "OUR SKETCH": 24 server-thread slots; quick cyan video requests blink, slow amber extras pile up and stay; "VIDEO WAITING" dots grow and turn red; bars Threads / Database reads / Network each appear on its word and fill amber (problem mood) |
| break2 | "ONE PAGE REQUEST · ONE RESPONSE": Video chip READY -> READY · HELD UP -> NEVER SENT; Recommendations chip STILL WAITING with a spinner; "Response held until every part is back" bar fills amber then red; stamp "VIDEO LOST" on "lose" |
| name | Green "THIS IS CALLED / Graceful degradation"; "Rank your features. Know what to drop."; ladder P0 MUST ALWAYS WORK (Play the video, Place the order, Pay: ticks on their words) / P1 NICE TO HAVE (Search) / P2 FIRST TO GO (Recommendations, Comments, Live count); "RANKING: OUR EXAMPLE" (fix mood) |
| kill | "KILL SWITCHES · DEGRADED MODES" + "OUR EXAMPLE": the hook's app again, "P0 · STILL PLAYING" on the video; flag panel (Video ALWAYS ON · LOCKED; three ON/LITE/OFF switches) flips Recommendations, Comments, Live count to OFF one by one, each row folds into "Temporarily unavailable"; a flag log types `recs = off` ...; "INSTANTLY · NO DEPLOY" pops on "deploy"; on "simpler" Recommendations slides to LITE and on "cached" the row comes back greyed with a CACHED tag; "Degraded mode: cached picks instead of nothing". **Poster frame** (end of the line). |
| hot | "HOTSTAR · THEIR SLIDE" / "Panic mode": the slide's cycle as three nodes on a ring, 1 Turn off non-critical services -> 2 P0 services must be always up -> 3 Graceful degradation; each lights as it is said, a green dot draws the loop; "THEIR CLOSING SLIDE · KEY TAKEAWAYS": Okay to degrade gracefully / Understand your user journey |
| zom | "ZOMATO · NYE 2023 · THEIR POST": the quote card; our diagram: critical services ("core business functions") above three lower-tier dependencies, a kill switch on each link; the middle dependency is red and sends red packets that slow the critical box until its switch opens on "kill"; on "chaos" a CHAOS TEST pill and the other two switches flip, packets stop at them; the critical box reads "DEGRADED MODE ON"; quote card "activation of kill switches to trigger degraded mode, testing system sanity" |
| cost | "THE COST": traffic curve over the night ("OUR READING"), users as dots; on "cut-down" the peak band turns amber, "CUT-DOWN APP"; card "A switch nobody has flipped": a toggle that tries to move and jams, stamp "MAY NOT WORK"; "Switches must be built, reviewed and tested." + "Zomato's post: kill switch reviews, and chaos tests that trigger them" (amber mood) |
| iyi | "IN YOUR INTERVIEW" + the prompt; rows tick on their words: Name the P0 path (the one thing users came for) / What you'd switch off (kill switch · cached fallback) / Who flips it, how it's tested (automated threshold or a person); recap card (fix mood) |
| turn1-2 | "YOUR TURN · PRACTICE QUESTION": "A video app under extreme load." / "What do you switch off first?" / "And what does the screen show instead?"; a small app whose rows flicker between on and "? ? ?"; TELL ME IN THE COMMENTS; sources card; NEXT EPISODE · S5E07 "The saga that Uber moved away from" (amber mood) |

## Every number and claim, and where it comes from in the draft

| on screen / in voice | draft section |
|---|---|
| Match at its peak; the "people also watched" row; recommendations service struggling; lose the video or the recommendations? | §1 Hook |
| "What happens under extreme load?" | §8 |
| Naive answer: every feature equally important, if any part fails show an error; client -> API -> core + three extras; one red box turns the whole page red | §3 (text and diagram note) |
| 25.3 million concurrent Hotstar viewers, 2019 | §2 |
| 300+ Zomato microservices on New Year's Eve 2023 | §2 |
| Everything slows together; extras still use threads, database reads, network; a slow optional service can block the request that carries the essential part; users lose what they came for (tagged OUR SKETCH; the slot grid and bars carry no numbers) | §4 [ours] |
| Graceful degradation; rank your features and know what to drop | header (concept), §5 heading |
| P0 = play video, place order, pay | §5 [ours, summary] |
| Kill switch = a flag that turns a feature off instantly, without a deploy | §5 [ours, summary] |
| Degraded mode = a simpler version, e.g. cached recommendations, no live counts | §5 |
| Rows folding into "Temporarily unavailable" while the core stays | §6 visual note |
| Which features are ranked P1/P2 and switched off (Search; Recommendations, Comments, Live count) | ours, labelled OUR EXAMPLE on screen; the draft says neither source names them (header, §6 [ours], §10). Search: §7; comments: §9 Q3; recommendations and live counts: §5 |
| Panic mode cycle: turn off non-critical services -> P0 services must be always up -> graceful degradation | §6 (Hotstar), §2 |
| Closing slide: "Okay to degrade gracefully", "Understand your user journey" | §6 |
| Kill switches "to prevent lower-tier dependencies from impacting critical services"; "core business functions" | §6 (Zomato quote), §4 |
| Chaos tests included "activation of kill switches to trigger degraded mode, testing system sanity" ("flipped them in chaos tests" in the voice) | §6 |
| Kill switch reviews; switches must be built, reviewed and tested; a switch nobody has flipped may not work | §7 |
| At the peak, most users see the degraded product (tagged OUR READING) | §7 [ours] |
| Interview checklist: P0 path; what can be switched off and how (kill switch, cached fallback); who flips it (automated threshold or a person) and how it is tested | §8 points 1-3 |
| Recap card | §9 recap |
| Practice question: a video app under extreme load, what do you turn off first (no answer shown); "what does the screen show instead?" is our follow-on, from degraded modes and fallbacks | §9 Q3; §5 |
| Next episode S5E07 "The saga that Uber moved away from" | S5E07 draft title |

Generic labels that are ours and carry no claim: "STREAMING APP", the cricket drawing, "Dependency" boxes,
"SERVER THREADS", the flag log (`recs = off`), the traffic curve, the dot crowds.

Left out on purpose: the ship analogy (§5, ours; no time); 8,400 orders a minute (§2; S1E01 already used it,
and the reel needed the time for the concept); "Ranking is a product decision" (§7, ours; kept the cost to two
points); the food-app example of hiding "trending near you" or reviews (§6 [ours]; the video app carries it).

## Checks

- Whisper read-back (`voice.py --check`): all 16 lines heard as written on the first pass ("follow -up",
  "non -critical", "25 .3" are Whisper's token splits, not mishearings). First voice was 89.6 s; two lines were
  shortened and a few pauses cut to 87.6 s.
- Stills: 24 stills of every beat before video, then the changed beats twice. Fixed: the source footer ran to three
  lines (shortened), stamps not positioned (they sat on the chips and the toggle), P2 chips wrapping out of
  their tier, the panic-mode dot on node 3's text (now under the nodes), the panic-mode arc drawn grey (the kit's
  `svg.links path` rule beat the stroke attribute; inline style now), Zomato's side links missing their switches,
  "CUT-DOWN APP" touching the peak, "MAY NOT WORK" past the card edge, the ✕ badge on the interviewer bubble,
  "WAS FINE" colliding with "CORE", the service cloud too faint before it lit.
- A claim caught before the final render: after the chaos test the critical box read "DEGRADED MODE · STILL UP";
  the post says the tests trigger degraded mode to test system sanity, not the result, so it now reads
  "DEGRADED MODE ON", and the lower tier is labelled "our diagram".

## Final (2026-12-23)

- `out/S5E06.mp4`: 87.64 s, 1080x1920, h264 30 fps + aac, 2,629 frames, no page errors. Rendered twice to the same
  name: the second render only pulled "INSTANTLY · NO DEPLOY" inside the right margin (it ran ~12 px past x 1010
  on the first; now ends at x 971). The voice track is the same in both.
- `out/sheet.png` (from the mp4) looked at: every 2.5 s tile is a different picture; the sparsest moments are the
  interviewer bubble typing alone (~3 s, as in S5E05) and the Zomato card for ~1 s before "300" is said (the number
  is hidden until its word, never at 0).
- Poster `out/S5E06_poster.jpg` (end of `kill`): the app with two rows "temporarily unavailable", cached
  recommendations, the flag panel and log, "P0 · STILL PLAYING"; it reads on its own.
- Unprompted Whisper (faster-whisper small, no hint) on the mp4: the whole script word for word except
  sound-alikes: "row" -> "Roe", "cached" -> "cash", "Zomato" -> "Somato", "flipped them" -> "flip them". The primed
  check heard all four right and the captions show the script's words.
- Loudness: integrated -15.1 LUFS, LRA 2.4 LU.

## Unsure

- 87.6 s is inside 60-90 s but near the top; 225 words is a little over the 150-220 guide.
- 25.3M is the same stat S5E05 leads with; here it is one line of scale, not the story.
- "Hotstar called it panic mode" reads the slide title "Panic mode" as their name for it; the cycle is shown as
  their slide's three steps, nothing added.
- "Flipped them in chaos tests" is our plain-English for "activation of kill switches to trigger degraded mode";
  the exact quote is on screen in the same beat.
- The ranking (P1 Search; P2 Recommendations, Comments, Live count) and every switched-off feature are ours and
  labelled so; the draft is v0 and its checklist (re-read the slides and the post) is not ticked yet.

## Kit ideas (not applied to kit/)

- `svg.links path` sets stroke in CSS, so a path's own `stroke` attribute is ignored inside `svg.links`; a
  `svg.links path:not([stroke])` selector would let episodes colour a single link.
- `.stampx`/`.pill` are rebuilt in every episode (here `.g6-stamp`, `.g6-pill`); worth moving into reel.css,
  with `position: absolute` so a stamp nested in a card still lands where it is placed.
