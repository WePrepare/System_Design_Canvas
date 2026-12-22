# S1E01 · You tap Order. What actually happens? (Zomato, NYE 2023)

Draft: `plan_in_depth/Episodes/S1E01_Zomato_Request_Journey_DRAFT.md`.
Source: Zomato Engineering, "A Tale of Scale: Behind the Scenes at Zomato Tech for NYE 2023", 29 Feb 2024.
As of: 31 Dec 2023 (the night described).

Voice: Kokoro `af_heart`, speed 1.05. 18 lines, about 207 caption words (more spoken, numbers read out).

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| tap | Our own phone drawing: cart "Biryani × 1", a finger taps **Order**, ripple, spinner "Placing order…"; dots leave the phone for ten small boxes ("computers you never see"); "ONE TAP → WHERE DOES IT GO?" |
| ask | Amber INTERVIEWER bubble types "What happens when you tap Order?"; three dashed "?" slots wait below |
| you | Cyan YOU bubble types the naive answer; slots turn into Phone -> Server -> Database; a request dot arcs phone -> server -> database |
| slip | "✓ sounds right" tag, then the YOU bubble is struck through in red, server + database go red, stamp "THE ROUND SLIPS AWAY" (mood: problem) |
| peak | Kicker "ZOMATO · NEW YEAR'S EVE 2023", tag "AS PUBLICLY DESCRIBED"; card 8,400 counts up, "orders per minute, at the peak", a 1-MIN ring sweeps |
| req | Second card 80.92M counts up, "requests per minute, at the peak" |
| ratio | "DO THE DIVISION" + OUR ARITHMETIC tag: 80,920,000 ÷ 8,400 ≈ 9,600 "requests for every order"; a field of 9,600 dots fills in, one amber dot = the one order |
| sec | 80,920,000 ÷ 60 s ≈ 1,350,000 requests every second; a wave runs through the field; tags MENUS / SEARCH / TRACKING SCREEN / SUPPORT CHAT pop up |
| one | Problem mood: 7 phones -> one server -> one database; dots pile up on the server, which turns red and shakes ("EVERY REQUEST, ONE BOX"); on "stops" a red ✕, the pile falls; on "everything" the phones go red, stamp "EVERYTHING STOPS" |
| name | Fix mood: "THE IDEA" · "A request is a journey." · "System design plans the route."; a green dot travels a route past 7 stations |
| stops | Station map (tag "A TYPICAL PATH · OUR SKETCH, NOT ZOMATO'S MAP"): phone, then 1 Find the address (DNS), 2 Get in the door (LOAD BALANCER), 3 Do the work (APP SERVICES), 4 Remember things fast (CACHE), 5 Store the truth (DATABASE), 6 Tell the rest later (EVENT STREAM → RESTAURANT · RIDER · ALERTS); the dot reaches each stop as it is said. Poster frame. |
| z1 | "HOW ZOMATO RAN IT · NYE 2023" + "AS PUBLICLY DESCRIBED": the one server becomes a 300-square grid; 300+ microservices; ~11,000 EC2 instances (running ~40,000 ECS tasks); tag "PRESCALED BEFORE THE NIGHT" |
| cache | Grid shrinks to a band "300+ SERVICES"; Cache node (ElastiCache · 35 TB in memory · ~1B GET/min) in front of DynamoDB, Aurora RDS, MongoDB; most dots stop at the cache, a few amber ones reach the databases; "610k selects/s" on Aurora RDS; bars: cache reads ≈ 16.7M/s vs database selects 610k/s, tag "OUR ARITHMETIC · 1 BILLION ÷ 60 S" |
| kafka | Bars go; a Kafka pipe ("event backbone") fills with flowing messages, events drop in from the sides; 450M+ messages per minute, at the peak |
| cost | Amber "THE PRICE · More moving parts to watch." Rows: War rooms (+ kill-switch reviews), Chaos tests (+ benchmarks across 100+ services), ~11,000 instances (prescaled: paid for before the crowd); "A one-box system needs none of this. A 300-service system can't run without it." |
| later | "WHEN IS IT 'DONE'?" + "OUR SKETCH · A TYPICAL DESIGN": phone shows ✓ Order placed (NOW); a message drops into an event stream and reaches Restaurant (tablet), Rider (matching), Alerts (notifications) a moment later; "A choice, not a bug." |
| intv | "IN YOUR INTERVIEW": the prompt "Walk me through what happens when a user places an order." and 3 rows ticking: Start at the phone (end at the database) · Name every stop · Say why it's there (find · enter · work · remember · store · tell) |
| turn | "YOUR TURN": "Which stops must finish before 'Order placed'? Which can wait?"; the six stops with NOW?/LATER? flickering; "COMMENT YOUR ANSWER"; "NEXT EPISODE · S1E02 How does a name become a machine?" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| New Year's Eve, tapping Order on a biryani (a scene, not a claim) | §1 Hook |
| "What happens when you tap Order?" / "Walk me through what happens when a user places an order." | §1, §8 |
| Naive answer: app -> server -> database | §3 |
| Zomato, NYE 2023, as publicly described | header (anchor), §6 "as publicly described" |
| 8,400 orders per minute at the peak | §2 |
| 80.92 million requests per minute at the peak | §2 |
| ≈ 9,600 requests per order (80,920,000 ÷ 8,400) — OUR ARITHMETIC tag | §4 [ours], §9 Q1 |
| ≈ 1.35 million requests per second (80,920,000 ÷ 60) — OUR ARITHMETIC tag (same scene) | §4 [ours] |
| Most requests are not orders: menus, search, tracking screen, support chat | §4 |
| One server answers everything; if it stops, everything stops | §4 |
| A request is a journey; system design plans the route | §5 heading |
| Six stops: find the address (DNS), get in the door (load balancer), do the work (services), remember things fast (cache), store the truth (database), tell the rest later (event stream -> restaurant, rider, notifications) — labelled "a typical path · our sketch, not Zomato's map" | §5 [ours, a typical path], §10 |
| 300+ microservices | §2, §6 |
| ~11,000 EC2 instances, ~40,000 ECS tasks, prescaled before the night ("machines, scaled up in advance" in the voice) | §6, §7 |
| Cache: ElastiCache, 35 TB in memory, ~1B GET per minute | §6 |
| DynamoDB, Aurora RDS, MongoDB | §6 |
| 610k selects per second (RDS clusters) | §6 |
| Cache reads ≈ 16.7M/s vs 610k/s; "most never reached a database" — OUR ARITHMETIC tag | §6 [ours] |
| Kafka, event backbone, 450+ million messages per minute | §6 |
| War rooms, kill-switch reviews, chaos tests, benchmarking across 100+ services | §7 |
| Machines paid for before the crowd arrives; one box needs none of this, 300 services can't run without it | §7 |
| Restaurant / rider / notifications hear about it a moment after "Order placed"; a choice, not a bug — labelled "our sketch · a typical design" | §7 [ours], §5 step 6 |
| Interview checklist (start at the phone, end at the database; name every stop; say why) | §8 |
| Your turn: which stops must finish before "Order placed", which can wait | §8 point 3, §9 Q3 |
| Next: S1E02 "How does a name become a machine?" | S1E02 draft title |

Left out on purpose: the hook's "11 p.m." and "two seconds" (scene-setting, not sourced, and "two
seconds" would read as a Zomato latency figure); "dozens of computers" (shown as unlabelled boxes
instead); the 3 million orders mark and the ~2 million first-time orders (not needed; never merged);
~100M SET/min and 16,000 writes/s (kept the screen light).

## Checks (22 Dec 2026)

- **Final:** `out/S1E01.mp4`, 1080x1920, 30 fps, h264 + aac, **77.8 s** (2,335 frames); poster = the station
  map with all six stops lit (t = end of `stops` - 0.1 s); `out/sheet.png` from the mp4.
- **Voice:** Kokoro af_heart, speed 1.05; 18 lines, 207 caption words, about 2.9 spoken words a second.
  `voice.py --check` (Whisper primed with each line): every line read back as written, after one fix:
  "A cache took" came back "A cache ook", so the line now says "A cache answered" (draft: "handling").
  Digits come back split ("8 ,400"): Whisper's tokens, the words are right.
- **Independent read-back:** faster-whisper small on the final mp4, no prompt: the whole script, word
  for word (only "The price" heard as "Price").
- **Loudness:** ebur128 on the mp4: integrated -15.2 LUFS, LRA 1.9 LU (target about -15).
- **Stills:** every beat looked at before the video (25 stills, then 12 more after fixes) and the page
  sheet; fixed: request dot crossing node labels (now arcs above them), strike lines off the text,
  "~0" instances showing early, Kafka and event-stream labels under flowing dots, cramped two-column
  "your turn" chips (now one column), the 8,400 card sitting at 0 for 3 s, a 3-line source footer.
- **After the render:** mp4 sheet + 10 frames pulled from the mp4 (incl. the dense Kafka and
  "everything stops" beats at full size): nothing outside the 70 px margins or the y 230-1410 band,
  captions never covered, captions in step with the words, no frozen stretch (dots, hands, glows move).

## Unsure / for a person

- The six-stop path is our sketch (the post names components, not a path); it is labelled so on
  screen. Same for "the restaurant hears a moment later" (draft §7 [ours]).
- Voice says "about eleven thousand machines"; the screen says "~11,000 EC2 instances". Simplified on
  purpose.
- The draft is v0: its checklist (re-trace every number to the post) is not ticked yet.

## Kit ideas (not applied: kit/ is shared)

- `voice.py --check` primes Whisper with the script (`initial_prompt`), which can hide a mumbled word;
  an unprompted pass over the final mp4 (as above) is a better read-back.
- `reel.js` could offer `R.vis(el, t, a, b)` (fade in at a, out at b) and a seeded "pile / stream of
  dots on a canvas" helper; most episodes will want both.
