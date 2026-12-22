# S1E03 · Why three ways to ask for the same data? (Facebook GraphQL: REST, GraphQL, gRPC)

Draft: `plan_in_depth/Episodes/S1E03_Facebook_GraphQL_API_Styles_DRAFT.md`.
Source: Lee Byron, "GraphQL: A data query language", Engineering at Meta, 14 Sep 2015.
As of: 14 Sep 2015 (company numbers are 2015 figures).

Voice: Kokoro `af_heart`, speed 1.05. 14 lines, 219 caption words.
Links to S1E02: that episode closes on "resolve the name, connect, then send the request"; this one opens on what the
phone asks for once the request goes out. The end card points to S1E04 "What are we actually building?".

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| feed | Kicker "ONE SCREEN · FIVE THINGS". Our own phone drawing, feed loading in: a post (text + picture), author name, photo, comments, likes. Each lights up cyan as it is said, with a numbered tag (1 POST, 2 AUTHOR, 3 PHOTO, 4 COMMENTS, 5 LIKES); "5 THINGS · 1 SCREEN · HOW MANY ASKS?" |
| ask | Amber INTERVIEWER bubble types "Does the phone ask five times, or once?"; Phone and Server nodes; badges 1–5 bob on a dashed link; chips "5 ASKS?" / "OR 1?" flash in turn (mood: amber) |
| you | Cyan YOU bubble types "One URL per thing, called one by one."; the badges fly into four URL rows (GET /posts/42, GET /users/7 (author + photo), GET /posts/42/comments, GET /posts/42/likes); a request and a reply run on each row one after another; tags "REST · ONE URL PER RESOURCE", "A GOOD DEFAULT" |
| y2012 | "FACEBOOK · 2012" + "AS THE 2015 POST DESCRIBES". Phone: an "App" shell around a dashed "mobile website" view full of HTML. Rows slide in: App shell (A THIN WRAPPER), Mobile website (INSIDE IT, AS HTML), Slow (POOR PERFORMANCE: loading bar crawls, spinner), Crashed often (FREQUENTLY: glitch, shake, red ✕ CRASHED). Quote card: "suffered poor performance and frequently crashed" — THE 2015 POST (mood: problem from "slow") |
| native | "REBUILT NATIVELY · NEWS FEED AS DATA": an HTML box is struck through, an arrow draws to a DATA box `{ post, author, comments, likes }`; "TRIED FIRST: REST RESOURCES · FQL, A SQL-LIKE API"; tag THE POST: "MAY REQUIRE MULTIPLE ROUND-TRIPS". A sequence diagram: Phone and Server lifelines; trips 1–4 (the four URLs) run one after another, request cyan, reply green |
| wait | Same diagram, still running: an amber activation bar + "WAIT" grows beside each trip on the phone's lifeline; tag OUR READING + "EVERY TRIP = ONE WAIT, ON A PHONE NETWORK"; phone node turns red while it waits |
| built | Mood: fix. "THIS IS CALLED" · **GraphQL** · "BUILT AT FACEBOOK · 2012". A query types itself (post → text, author { name, photo }, comments, likes); the answer fills in row by row beside it, each row lined up with its query row (green dots between them); "OUR SKETCH · QUERY AND TRIPS"; one request and one reply between Phone and Server ("ONE QUERY →", "← ONE ANSWER"); "~~4 round trips~~ → 1 trip"; quote "GraphQL queries mirror their response." — THE 2015 POST |
| who | "THREE WAYS TO ASK" · "Who shapes the answer?" types. Card REST: "The **server** shapes it." · A FIXED MENU · EACH DISH COMES AS THE KITCHEN PLATES IT; three fixed plates (/posts, /users, /comments) slide in, grey bars pulse (GREY = EXTRA FIELDS). Card GraphQL: "The **client** shapes it." · A FORM · TICK EXACTLY WHAT YOU WANT ON ONE PLATE; five boxes tick, one plate fills |
| grpc | Card gRPC + OUR READING tag: "Typed calls between services." · THE KITCHEN'S ORDER SLIP BETWEEN STATIONS · NOT IN THE 2015 POST; a GetUser(7) slip and a User{…} reply shuttle between SERVICE A and SERVICE B ("TYPED · SAME SCHEMA BOTH SIDES"). All three cards lit at the end: **poster frame** |
| top | "HOW FACEBOOK RAN IT" + "AS THE 2015 POST DESCRIBES": a GraphQL layer (A PROTOCOL, NOT STORAGE) on top of Feed ranking / Databases / Business logic (ALREADY THERE), dots flowing between; schema card (OUR SKETCH) `type Post { text author comments oldField newField }`: "+ newField" slides in (ADDED), oldField gets DEPRECATED + STILL WORKS; Older / Newer / Newest app chips tick green |
| scale | "BY 2015" + "AS THE POST DESCRIBES · 2015 FIGURES": card "Hundreds of billions" · GraphQL API calls a day (a stream of calls runs under it); card NEARLY 1,000 (counts up from its word) · shipped app versions, one API (a field of tiles fills, a few left empty); card 3 years · of released apps, on one API version (a three-year timeline, releases plug into one bus up to "GraphQL API · ONE VERSION") |
| cost | Mood: amber. "THE COST" + OUR READING; "The 2015 post lists no costs."; rows: One query can ask for a lot (THE SERVER RESOLVES EVERY FIELD) · Caching gets harder (ONE ENDPOINT, MANY QUERY SHAPES) · The schema is a product (TYPES + INTROSPECTION TO KEEP UP); "REST URLs cache neatly. One flexible endpoint does not." |
| intv | "IN YOUR INTERVIEW" · "REST or GraphQL?"; rows tick: Ask who the clients are (MANY SCREENS? SLOW NETWORKS?) · Pick the style that fits (SCREENS → GRAPHQL · PUBLIC → REST / SERVICE TO SERVICE → gRPC) · Name one cost (OUT LOUD) |
| turn | Mood: amber. "YOUR TURN" + "PRACTICE QUESTION · NOT FROM THE SOURCE": "Your service calls another 10,000 times a second, inside one data centre. Which style first?"; two Service nodes inside a dashed ONE DATA CENTRE box, calls zipping both ways; options REST? GraphQL? gRPC? take turns lighting, then all three stay lit together from "Tell" (no answer given); COMMENT YOUR ANSWER; "NEXT EPISODE · S1E04 What are we actually building?" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| A feed screen: a post, its author, their photo, comments, likes; "five things"; five asks or one? | §1 Hook |
| Naive answer: one URL per thing (/posts/42, /users/7, /posts/42/comments; /posts/42/likes is our extra example in the same style); "That's REST, a good default" | §3 |
| Facebook, 2012: the iOS and Android apps were thin wrappers around the mobile website | §4, §2 (2012) |
| "suffered poor performance and frequently crashed" (quoted on screen; "slow and crashed often" in the voice) | §4 |
| Rebuilt natively, News Feed needed as data, not HTML | §4 |
| Tried first: RESTful resources and FQL (Facebook's SQL-like API) | §4 |
| REST "may require multiple round-trips" (voice: "could take several round trips") | §4 |
| On a phone network each trip makes you wait; four trips, four waits (OUR READING tag) | §4 [ours] |
| GraphQL built at Facebook in 2012 | §2 |
| One query goes out; the answer comes back in the same shape; "GraphQL queries mirror their response." | §6 |
| The query and answer shown, "4 round trips → 1 trip" (tag "OUR SKETCH · QUERY AND TRIPS") | §4 visual, §6 visual ("four REST arrows merge into one") |
| Who shapes the answer? REST: the server. GraphQL: the client. | §5 heading, §9 recap |
| Fixed menu (REST) vs a form you tick (GraphQL); answers bigger than you need (GREY = EXTRA FIELDS) | §5 analogy + table |
| gRPC: typed function calls between back-end services, fast and strict; order slip between stations; GetUser(7); both sides share a schema (OUR READING · NOT IN THE 2015 POST) | §5 [ours], §10 |
| GraphQL sat on top of existing feed ranking, databases and business logic; a protocol, not storage | §6 |
| New fields added, old ones deprecated but kept working (schema labelled OUR SKETCH; field names are placeholders) | §6 |
| By 2015: hundreds of billions of GraphQL API calls a day | §2 |
| Nearly 1,000 shipped app versions served by the same API | §2, §6 |
| 3 years of released apps on one version of the API | §2, §6 |
| Cost: one query can ask for a lot (server resolves every field); caching is harder (REST URLs cache neatly, one flexible endpoint does not); the schema is a product (types + introspection) — OUR READING; "the 2015 post lists no costs" | §7 [ours] |
| Interview: "REST or GraphQL?"; ask who the clients are; many screens / slow networks → GraphQL; public → REST; service to service → gRPC; name one cost out loud | §8 |
| Your turn: a service calls another 10,000 times a second inside one data centre: which style first? (PRACTICE QUESTION · NOT FROM THE SOURCE; answer not given) | §9 Q3 |
| Next: S1E04 "What are we actually building?" | S1E04 draft title |

Left out on purpose: "millions of requests per second" (kept one daily figure on screen; "hundreds of billions a
day" says the same thing); introspection / GraphiQL and strong typing as separate beats (no time; "types +
introspection" appears in the cost row); the restaurant line "meant for staff rather than diners" (the gRPC card
already says "between services").

## Checks (23 Dec 2026)

- **Final:** `out/S1E03.mp4`, 1080x1920, 30 fps, h264 + aac, **80.7 s** (2,421 frames), 18.7 MB; poster = the three
  cards (REST / GraphQL / gRPC) all lit, t = end of `grpc` - 0.1 s; `out/sheet.png` from the mp4.
- **Voice:** Kokoro af_heart, speed 1.05; 14 lines, 219 caption words, about 2.7 caption words a second (more spoken:
  "twenty twelve", "U R L", "G R P C"). `voice.py --check` (primed): every line read back as written, both rounds.
- **Unprompted Whisper** (faster-whisper small, no prompt): first render heard "each trip is a *weight* you feel"
  and "*The network* built GraphQL instead". Reworded to "each trip makes you wait" and "So Facebook built
  GraphQL." (and "Who shapes the answer, then?" to avoid two "So" openings), re-voiced, checked voice.wav
  unprompted, re-rendered. Final mp4 read-back: the whole script word for word ("back-end" as "backend",
  "gRPC" as "GRPC", "centre" as "center").
- **Loudness:** ebur128 on the mp4: integrated -15.0 LUFS, LRA 1.9 LU.
- **Stills before video:** 32 stills (every beat), then 16 + 2 + 6 after fixes. Fixed: arrow round-caps showing as
  dots before the arrow drew; empty lower half for 3 s at the start of the trips beat (nodes now arrive with the
  line); OUR READING tag overlapping its sentence; badge 3 touching its URL; "NEWEST APP" wrapping; the cost heading
  on two lines; the call stream dots running through the "calls a day" label (now a band under it); the YOUR TURN
  options ending on gRPC lit (now all three stay lit together from "Tell", so no answer is implied); next-episode
  card on screen for under 1.5 s (now about 2 s).
- **After the render:** mp4 sheet + 21 frames pulled from the two renders at full size: nothing outside the 70 px
  margins or the y 230–1410 band, captions never covered, captions in step with the words, footer two lines, no
  frozen stretch (dots, typing, counters, glows always moving; the only near-empty frames are the 0.3 s cross-fades).

## Unsure / for a person

- gRPC is not in the anchor post. The draft allows it if it stays in the comparison and is labelled; the card says
  OUR READING · NOT IN THE 2015 POST. The voice does not say so (it only calls it "a third style" between
  back-end services), so the label rests on the screen.
- "4 round trips → 1 trip" counts our own four example URLs, not a Facebook measurement; it sits under the
  "OUR SKETCH · QUERY AND TRIPS" tag. A reviewer may prefer it gone.
- The voice says "slow and crashed often" for the post's "suffered poor performance and frequently crashed"; the
  exact words are on screen as a quote.
- The draft is v0: its checklist (re-trace every claim to the post) is not ticked yet.

## Kit ideas (not applied: kit/ is shared)

- A `R.vis(el, t, a, b)` and `R.slideIn` helper would save every episode copying the same 10 lines.
- SVG strokes with round caps show a dot at `stroke-dasharray: 0 1`; a note in the README (hide until drawn) would
  save a still round.
