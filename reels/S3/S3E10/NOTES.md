**BACKLOG EPISODE: its source still needs a person's read.** Netflix's RENO post was opened by an automated fetch (17 Dec 2026) and not yet read by a person. Make the reel now; publish it only after a person re-reads the post, records the claims and approves the anchor change (draft checklist, unticked).

# S3E10 · Capstone: design a notification system (Season 3 capstone)

Draft: `plan_in_depth/Episodes/S3E10_Capstone_Notification_System_DRAFT.md` (draft v0, 2026-12-17, "Backlog → proposed").
Anchor: A. Gulati and D. Gevorkyan, "Rapid Event Notification System at Netflix", Netflix Technology Blog, 18 Feb 2022.
As of: 18 Feb 2022 (draft §9). The brief, its numbers, the estimate and the model answers are **[ours]**; every Netflix
fact is from the post, as the draft records it (§6, §7).

**Anchor note.** The planned Swiggy (Kabootar) and Razorpay posts could not be opened (both 404, draft header;
`Series_System_Design_IRL_Sources.md` "Still not opened"). There is no recovered Swiggy or Razorpay material in the
draft, so the reel uses Netflix's RENO only and names no other company.

Voice: Kokoro `af_heart`, speed 1.05. 15 lines, 227 caption words, voice 86.4 s.
Shape (as S1E08 / S2E09): hook -> the brief (practice figures) -> step 1 estimate -> step 2 draw it, box by box, the
Season 3 pieces ticking as they land -> step 3 decide three things (the design strains in red) -> compare with RENO,
one decision at a time -> the cost (best effort) -> in your interview -> your turn. End card: S4E01 "When one
database isn't enough".

## The script as voiced

hook: You add a show to My List on your phone. Later you turn on the TV: it's there. · ask: Your interviewer asks:
design the service that tells every device. · brief: Practice numbers, not Netflix's: 50 million users, three devices
each. A million active in the peak hour. · est: Twenty events each an hour: about 5,600 a second, before fan-out. ·
draw: Draw it. Services publish every change to one event stream. · queues: Queues by priority feed workers that apply
the rules. · deliver: Then deliver: push to phones, a live connection to online devices, and pull when an app opens. ·
decide: Now decide: push or pull? What if a spike hits? Or Apple's push service slows? · reno: Netflix's RENO, as
publicly described: over 220 million active members, about 150,000 events a second at peak. · prio: Each use case gets
a priority, and each priority its own queues and cluster. · both: Both push and pull. Pull alone is chatty on phones.
Push alone misses a TV that's off. · spike: In a spike: drop stale events and duplicates, target only online devices,
scale up faster than down. · bulk: Each platform is walled off, best effort. If FCM fails, Android pushes fail, but iOS
still works, and so does pull. · intv: In your interview: one stream, priority queues, push plus pull, and what you
drop under load. · turn: Your turn: a burst of duplicate progress events. When is dropping one safe? Tell me in the
comments.

`say` respellings: numbers in words; "RENO" read as "Reno"; "FCM" as "F C M".

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | "SEASON 3 · CAPSTONE" + tag DESIGN A NOTIFICATION SYSTEM. Our drawing of a phone: a show poster (abstract shapes, no title), "+ My List" tapped (ripple), turns green "✓ My List" on "List". A cyan dot travels to a dashed amber "?" box (WHICH DEVICES TO TELL, AND HOW?). The TV (dim, off) switches on on "turn": MY LIST row with two tiles and an empty dashed slot; the dot drops into the TV on "TV"; "Who told the TV?" (amber) on "TV"; the show tile pops into the slot with a green ✓ on "there" |
| ask | Mood amber. INTERVIEWER bubble types "Design the service that tells every device." Four figure tiles and the estimate card slide in dim below |
| brief | Mood neutral. Tags OUR PRACTICE BRIEF and solid PRACTICE FIGURES · NOT NETFLIX'S (on "Practice"). Tiles light as said: **50M** USERS ("50"), **3** DEVICES EACH + phone/TV/laptop icons ("three"), **1M** ACTIVE IN THE PEAK HOUR ("A million") |
| est | **20** EVENTS PER USER PER ACTIVE HOUR ("Twenty"). STEP 1 · ESTIMATE + OUR ARITHMETIC tag; "1,000,000 × 20 ÷ 3,600 s" appears; the result "≈ 5,600 events / second" pops only on "5,600" (never a rolling sum). On "fan-out": BEFORE FAN-OUT · EACH EVENT MAY GO TO SEVERAL DEVICES, one amber event splitting to a phone, a TV and a laptop |
| draw | Mood fix. "STEP 2 · DRAW IT" + OUR MODEL ANSWER. The board shows dashed empty slots for every box to come. Source services Progress, My List, Profile, Recs pop on "Services", glow on "publish"; the EVENT STREAM fills its slot on "event"; events flow from the sources into it. Tracker chip S3E04 Pub/sub ticks |
| queues | Three lanes fill (QUEUES BY PRIORITY; HIGH / MID / LOW on "priority"); events drop down the right side into the lanes; Workers (APPLY RULES) fill on "workers". S3E03 Queues ticks |
| deliver | The bus draws on "deliver"; Push (APNS · FCM) on "push", Phone on "phones"; Live (OPEN CONNECTION) on "live", Browser and an animated dashed live line on "online"; Device registry (WHICH DEVICES ARE ONLINE) fills on "online", heartbeat dots run into it; Pull (ON APP OPEN) on "pull", TV on "opens": the TV calls home (amber dot up) and gets what waited (cyan dot down). S3E08 Real-time ticks. **Poster frame** (end of the line − 0.1 s): the whole design, three chips ticked |
| decide | Mood amber, then problem on "spike". Kicker becomes "STEP 3 · DECIDE THREE THINGS". "1 · PUSH OR PULL?" with Push and Pull amber; on "spike" the stream and workers turn red, red events flood in and pile up in all three lanes (LOW fastest), "2 · A SPIKE?" on the workers; on "Apple's" the Push node turns red and shakes, pushes pile up on the bus, "3 · APPLE'S PUSH SLOW?" |
| reno | Mood neutral. "COMPARE · WHAT NETFLIX DID"; tag AS PUBLICLY DESCRIBED · THE 2022 POST pops on "publicly". Card RENO / RAPID EVENT NOTIFICATION SYSTEM with events streaming across. Tiles hidden until their word, then counted up: **220M+** ACTIVE MEMBERS ("220"), **≈ 150k** EVENTS / SECOND AT PEAK ("150,000"). The RENO pipeline below waits dim |
| prio | Mood fix. Manhattan (NEAR-REAL-TIME EVENTS FROM MANY SERVICES) lights on "use"; events drop into two lanes: HIGH · A MATURITY-LEVEL CHANGE and LOW · A DIAGNOSTIC SIGNAL ("priority"); PRIORITY QUEUES · AMAZON SQS ("queues"); two clusters ("cluster"): the HIGH one grows from 2 to 5 worker squares while LOW stays at 2; EACH SCALES ON ITS OWN; ✓ YOURS: QUEUES BY PRIORITY |
| both | "1 · PUSH OR PULL?" Green card "Both." ✓ YOUR CALL 1: Server pushes down to a Phone (PUSH · AT ONCE), a TV calls home (PULL · DEVICES CALL HOME). Below, red: "Pull alone": the phone asks again and again, red asks / grey empty answers, CHATTY ON PHONES ("chatty"), HITS OS LIMITS; "Push alone": pushes reach a TV that is OFF and burst into red ✕, MISSES IT WHILE OFF ("misses") |
| spike | "2 · A SPIKE? TAMING HIGH LOAD". Four cards light as said: Drop stale events (OLDER THAN A THRESHOLD · DROPPED EARLY; grey OLD chips fall out at an amber threshold), De-duplicate (iOS AND ANDROID RESTRICT BACKGROUND ACTIVITY; pairs merge into one), Online devices only (A REGISTRY KEPT UP TO DATE BY ZUUL · S3E06; the OFFLINE TV is struck out, events go to the phone and laptop), Scale up faster than down (TO BEAT THE THUNDERING HERD; a line climbs steeply, UP FAST, and falls slowly, DOWN SLOWLY). ✓ YOURS on stale, de-duplicate, scale up (not on online-only) |
| bulk | Mood amber. "3 · APPLE SLOW? THE COST". Workers fan out to APNS (APPLE), FCM (ANDROID), Pull (CALL HOME), down to iOS, Android, Any app. Striped walls rise between the lanes on "walled" (WALLED OFF · PER PLATFORM); BEST EFFORT on "best"; on "fails" FCM turns red, ✕ DOWN, its events stop; Android red, ✕ PUSHES FAIL; iOS lane green ✓ STILL WORKS ("iOS"); Pull lane green ✓ STILL WORKS ("pull"); ONE FAILING PROVIDER CAN'T BLOCK THE OTHERS |
| intv | Mood neutral. "IN YOUR INTERVIEW · Season 3, in one design." Four rows tick as said: One event stream (PUB/SUB · S3E04), Priority queues (QUEUES · S3E03), Push plus pull (REAL-TIME DELIVERY · S3E08), What you drop under load (LOAD SHEDDING · S3E05); a green line runs down the checks; SAY WHY, FOR EACH ONE |
| turn | Mood amber. "YOUR TURN" + STRESS TEST · OUR EXERCISE. Card "A burst of duplicate progress events." / "When is dropping one safe?" (on "When"); identical PROGRESS chips pile into a queue; "?" bobbing; COMMENT YOUR ANSWER on "Tell"; "NEXT · SEASON 4 · S4E01 · When one database isn't enough". No answer given |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Season 3 capstone; design a notification system | title; header ("Season 3 capstone") |
| Add a show to My List on the phone; later the TV has it; which devices to tell, and how | §1 |
| "Design the service that tells every device" (phones, TVs, browsers) | §2 brief |
| Event types Progress, My List, Profile, Recs | §2 ("watch progress, list changes, profile settings, recommendations") |
| 50 million users; 3 devices each; 1 million active in the peak hour; 20 events per user per active hour — PRACTICE FIGURES · NOT NETFLIX'S | §2 ("Practice figures (not Netflix's)") |
| 1,000,000 × 20 ÷ 3,600 ≈ 5,600 events/second — OUR ARITHMETIC | §3 [ours] |
| Before fan-out; each event may go to several devices | §3 ("each possibly fanning out to several devices") |
| Sources publish to one event stream -> queues by priority -> workers that apply rules -> push (APNS/FCM), a live connection for online devices, pull when devices open -> a device registry of online devices | §4 (required pieces) |
| Three decisions: push or pull? a spike? Apple's push service slow? | §5 |
| Tracker / checklist callbacks: S3E04 pub/sub, S3E03 queues, S3E08 real-time delivery, S3E05 load shedding, S3E06 Zuul | header ("Concepts brought together"); §6 (Zuul, S3E06) |
| RENO = Rapid Event Notification System; as publicly described; the 2022 post | §6, §9 |
| More than 220 million active members (220M+); about 150k events per second at peak (≈ 150k) | §6 Scale |
| Manhattan: Netflix's near-real-time event framework, forwarding events from many services; one source | §6 Single source of events |
| Each use case has a priority; priority-specific queues (Amazon SQS) and processing clusters; each scales independently | §6 Priorities |
| A maturity-level change (HIGH) outranks a diagnostic signal (LOW) | §6 Priorities |
| Both push and pull; pull alone makes mobile apps chatty and hits OS limits; push alone: TVs miss notifications while off; devices call home | §6 Hybrid push and pull; §8 Q1 |
| ✓ YOUR CALL 1 (both) | §5 Q1 model [ours] |
| Staleness filter: events older than a threshold dropped early | §6 Taming high load |
| De-duplication; iOS and Android restrict background activity | §6 |
| Online devices only, using a registry kept up to date by Zuul (S3E06) | §6 |
| Scale up faster than down, to beat the thundering herd | §6 |
| ✓ YOURS on stale, de-duplicate, scale up | §5 Q2 model [ours] ("drop stale events, de-duplicate, scale workers up fast") |
| ✓ YOURS: queues by priority | §4 ("queues by priority"); §5 Q2 model ("priority queues") |
| Each platform walled off (bulkheaded), best effort per platform; one failing provider can't block the others | §6 ("Bulkheaded delivery per platform (APNS, FCM), best-effort per platform") |
| If FCM fails: Android pushes fail; iOS and pull still work | §7 Q3 (model, from RENO) |
| APNS = Apple, FCM = Android | §5 Q3 ("Apple's push service"); §7 Q3 (FCM down -> Android pushes fail) |
| In your interview: one stream, priority queues, push plus pull, what you drop under load | §8 recap |
| Your turn: a burst of duplicate progress events — when is dropping one safe? (answer not given) | §7 Q2 |
| As of 18 Feb 2022 | §9 |
| Next: S4E01 "When one database isn't enough" | `Series_System_Design_IRL.md` season 4 table |

Illustrations, not claims (no number attached): HIGH / MID / LOW lane names in our design (§4 says only "queues by
priority"); two lanes in the RENO picture (the post's number of priorities is not in the draft); worker squares
2 -> 5 in the HIGH cluster (shows "scale independently", no count claimed); which device uses which path in our
design; "Any app" for the pull lane.

## Checks

- **Voice, `voice.py --check` (prompted):** every line heard as written. **Unprompted, line by line:** first round
  heard "a pull when" as "a poll when" (deliver) and "iOS and pull still work" as "iOS and Pulse still work" (bulk);
  reworded to "and pull when an app opens" and "but iOS still works, and so does pull", both then heard right. Left
  as is: "Queues" -> "Cues" and "Netflix's" -> "Netflixes" (same sounds). Voice 86.4 s, 15 lines, 227 caption words.
- **Stills of every beat** (sheets `_tools/sheetA`–`F.png`) before the video. Fixed from them: the source footer ran
  to three lines (shortened to two); the brief's lower half sat empty for ~7 s (the estimate card now waits there
  dim); the draw scene opened on an empty board (dashed empty slots for every box now show from "Draw it" and fill
  as each is named); "✓ yours" in RENO showed for 0.15 s (now on "queues"); the "Both" card's PULL label had dots
  running over it (moved clear); "UP FAST" sat on its own line; the bulkhead walls cut the fan-out lines.
- **Counters:** 220M+ and ≈ 150k are hidden until their word, then count up; the 5,600 estimate pops only on
  "5,600" under OUR ARITHMETIC, with no rolling sum.
- **First full render, mp4 checks:** 1080x1920, h264, 30 fps, 2593 frames, 86.43 s; loudness −15.2 LUFS (LRA 2.0);
  freezedetect (1.5 s): none. **Unprompted Whisper on the mp4** matches the script word for word (RENO heard
  as "Reno", as voiced). **Sheet** (`out/sheet.png`): every beat read cleanly except the first ~0.8 s of the draw
  scene (board empty); fixed (slots from the scene's first frame), checked in stills, re-rendered to the same file.
- **Final render** (same file, `out/S3E10.mp4`): 1080x1920, 30 fps, 2593 frames, **86.43 s**; −15.2 LUFS; freezedetect:
  none. The voice track is unchanged from the Whisper-checked render (only the draw scene's first second changed).
  Poster `out/S3E10_poster.jpg` = end of "deliver": the whole design, three Season 3 chips ticked.

## Unsure / for the coordinator

- **Backlog:** the RENO post has not been read by a person; every RENO fact here is as the draft records it.
- The task brief mentioned "recovered Swiggy and Razorpay material"; the draft and the sources file say neither post
  could be opened (404), so the reel uses Netflix only.
- The draft lists replication (S3E09) among the concepts brought together but never places it in the design, so the
  reel has no S3E09 callback; eviction (S3E01) and blob storage (S3E02) are not in the draft's list either.
- S3E06 (Zuul) is called back on screen ("ZUUL · S3E06") but its reel has not landed yet.
- HIGH / MID / LOW lane names and the two-lane RENO picture are our illustration (see above).
- The draft has no explicit "cost" section; the reel frames "best effort per platform" (§6, §7 Q3) as the cost.
