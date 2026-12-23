# S3E05 reel: "How do you say slow down?" (Stripe, rate limiting)

Draft: `plan_in_depth/Episodes/S3E05_Stripe_Rate_Limiting_DRAFT.md` (draft v0, 2026-12-17).
Source line: Stripe, "Scaling your API with rate limiters", Stripe Blog.
As of: "the post's date", exactly as the draft has it (§10). The publication date is unconfirmed. The user decided it
stays this way until their review, so the footer reads "as of the post's date", as S5E04 does.
Voice: Kokoro af_heart, speed 1.05. 15 lines, 233 caption words, voice 87.2 s.
Not a repeat of S5E04 (idempotency): this one is about limiting how fast callers can call.

Order (brief §Steps): hook (§1) -> interview + naive answer (§3) -> where it breaks (§4) -> the real numbers (§2) ->
the concept named: rate limiting with a token bucket (§5, §6) -> one bucket per user (§5) -> Stripe's four limiters
(§6) -> how they built it: Redis, fail open (§6) -> the cost (§7) -> in your interview (§8) -> your turn (§9 Q3).
End card: next episode S3E08 "From refreshing the page to live updates" (S3E06 and S3E07 are backlog).

## The script as voiced

hook1: Your payments API serves thousands of businesses. One customer's script fires requests in a tight loop. ·
hook2: Everyone else's card payments still have to go through. · ask: The interviewer asks: how do you tell one caller
to slow down? · you: You say: accept everything, and add servers as traffic grows. Sounds fair. · break: But one
caller's flood hits everyone. Slow calls get retried, piling load on what's already overloaded. · stat: Stripe's blog
describes four limiters. In one month, one of them rejected millions of requests. · name: This is called rate
limiting, with a token bucket. · bucket: Each user gets a bucket. Every request costs a token. Tokens drip back at a
steady rate. · dry: Hammer the API and your bucket runs dry: you wait. Everyone else's stays full. · four: Stripe's
first: a set number of requests per second, per user. The second: only 20 in progress at once. · shed: The other two
are load shedders, watching the whole system. Test mode goes first, so charges keep flowing. · built: The buckets live
in Redis. If Redis breaks, they fail open: requests still go through. · cost: The cost: some customers had to change
their code. And someone decides whose requests matter less. · intv: In your interview: a token bucket per user, a cap
on expensive work, priority shedding, and what the client sees. · turn: Your turn: a bucket of 10 tokens refills 1 a
second. 15 requests hit at once. How many succeed immediately? Tell me in the comments.

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook1 | ONE PAYMENTS API · THOUSANDS OF BUSINESSES. Six caller chips (Shop, Café, Cinema, Customer script, Grocer, Taxi app) wired to a "Payments API" box with a LOAD meter; steady cyan dots. Card below: ONE API · SHARED BY EVERYONE, a stacked bar of everyone's share. On "script" (red mood) the script chip turns red, its sub becomes ↻ TIGHT LOOP, its link thickens and fires a dense red stream; the load meter and the script's red share of the bar swallow the capacity; FULL blinks; the API turns red, shakes, OVERLOADED |
| hook2 | The ordinary dots turn amber and crawl. Card swaps to EVERYONE ELSE: five chips (Shop, Café, Cinema, Grocer, Taxi app) each "CARD PAYMENT" with a spinner; tag STILL HAS TO GO THROUGH glows on "through" |
| ask | Amber mood. INTERVIEWER bubble types "How do you tell one caller to slow down?"; the draft §3 diagram builds: four Clients -> API gateway -> App service -> Database (relational), one client's arrow far thicker than the rest; dashed links flow |
| you | YOU bubble types "Accept everything." / "Add servers as traffic grows."; on "servers" two more App service copies stack behind (+ SERVERS); ✓ SOUNDS FAIR |
| break | Red mood. Interviewer bubble gives way to WHEN "JUST ADD CAPACITY" STOPS WORKING + "as the post lists". On "But" both YOU lines are struck through. On "flood" the thick arrow fills with red dots; on "hits" the gateway turns red and the other clients amber (their dots crawl); on "everyone" service copies and database turn red, FLOOD HITS EVERYONE. On "retried" an amber retry loop runs from the service back to the clients with dots circling (↻ RETRIES); quote card: "These retries add more demand to the already overloaded resource, slowing things down even more." — Stripe's post; the services shake on "overloaded" |
| stat | STRIPE · ENGINEERING BLOG, "as the post describes". Card "4 kinds of limiters · running in production"; four chips pop on "four": Request rate, Concurrent requests, Fleet usage shedder, Worker utilization shedder, a dot stream running under them. Card REJECTED IN ONE MONTH (the month the post was written): "Millions" slams in on "millions" (by the request rate limiter), then 12,000 (by the concurrency limiter, counting up) and 100 (by the last-line load shedder) |
| name | Green mood. THIS IS CALLED / "Rate limiting" / "with a token bucket"; a bucket (our drawing) full of gold tokens appears under a tap |
| bucket | USER A'S BUCKET. User A -> (past the bucket) -> API: each request dot takes a token as it passes (the dot turns gold, the bucket loses a token); tokens drip from the tap back into empty slots once a second; 1 REQUEST = 1 TOKEN, legend "request / request + its token", REFILL · STEADY RATE. **Poster frame** (on "costs" + 0.5 s) |
| dry | ONE BUCKET PER USER. Three columns: User A (steady), Script (hammering), User C (steady), each with its own bucket over a shared API. The script's dense requests drain its bucket; once empty it turns red and its requests bounce off with "429" labels; tag 429 · TOO MANY REQUESTS. A and C keep passing (gold dots reach the API), their buckets stay near full; tags NEVER NOTICES / SLOWED DOWN / UNAFFECTED |
| four | STRIPE'S FOUR LIMITERS, "as the post describes". A pipe of mixed dots (critical green, POST cyan, GET violet, test mode amber) flows through four gates (1 · RATE, 2 · CONCURRENT, 3 · FLEET, 4 · WORKER); the gate being described glows. Panel 1: Request rate limiter, "N requests / second, per user" with a one-second bar, "by far the most important", "Later, brief bursts above the cap were allowed, for events like flash sales.", rejected in one month: millions; some dots bounce red at gate 1. On "The second": panel 2, Concurrent requests limiter, "only 20 API requests in progress at the same time", a grid of 20 IN PROGRESS slots filling and freeing, "the next one waits for a free slot", "totally solved" contention on CPU-heavy endpoints, 12,000 rejected that month; some dots wait at gate 2 |
| shed | Panel 3: "3 + 4 · Load shedders", THEY WATCH THE WHOLE SYSTEM, NOT ONE USER. Fleet usage load shedder: a bar filling with non-critical traffic up to 80%, 20% reserved (green) for critical, overflow red with "503"; tag "the post's example"; legend non-critical e.g. listing charges / critical e.g. creating charges. Worker utilization load shedder (last line of defence, ranked, sheds from the bottom): Critical methods, POSTs, GETs, Test mode; on "Test mode" the bottom row turns red, SHED FIRST, and amber dots bounce at gate 4; "Brings traffic back slowly, to avoid 'flapping'."; 100 rejected that month |
| built | Green mood. HOW THEY BUILT IT. Three API servers check a "Redis" box (A TOKEN BUCKET PER USER, user A/B/C token rows): dots go up, come back gold, then down to "Requests served". On "breaks" (amber mood) Redis turns red, a bolt and DOWN; the checks die red. On "fail" (green) dots run straight down to "Requests served"; "Fail open" + "If the limiter code or Redis breaks, requests still go through." |
| cost | Amber mood. THE COST. Card "Users must adapt": "Stripe sometimes worked with customers 'to change their code so that the new rate limit would work for them'." + a sketch (tag OUR SKETCH): a client's requests spiking over a dashed RATE LIMIT line, smoothing under it on "change". Card "Choosing who loses" (tag OUR READING): a balance, "Creating charges" weighs down, "Test mode, listing" rises; "A product decision, not just an engineering one." |
| intv | IN YOUR INTERVIEW, "How do you protect your API?"; four rows tick on their words: Token bucket per user (counters in a shared store, like Redis) · Cap expensive work (a concurrency limit on heavy endpoints) · Shed by priority (for emergencies: least important first) · Say what the client sees (429 or 503, with retry advice · and what happens if the limiter fails) |
| turn | Amber mood. YOUR TURN + PRACTICE QUESTION. A bucket with 10 tokens (10 TOKENS), tap with REFILLS 1 / SECOND, 15 request dots (15 AT ONCE), "How many succeed immediately?", a blinking "?", TELL ME IN THE COMMENTS, then NEXT EPISODE · S3E08 "From refreshing the page to live updates". The answer is not shown, and no animation takes tokens here |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| One payments API serving thousands of businesses; one customer's script fires requests in a tight loop; everyone else still needs card payments to go through | §1 Hook |
| "How do you tell one caller to slow down?" | §1 (its closing question, shortened) and the episode title |
| Naive answer: accept every request, add servers as traffic grows; Clients -> API gateway -> application service -> relational DB, one client's arrow much thicker | §3 (quote and diagram note) |
| When "just add capacity" stops working; one caller's spike hurts everyone; floods from a misbehaving script | §4 bullets 1-2 |
| Retries "add more demand to the already overloaded resource, slowing things down even more" | §4 (quote from the post) |
| 4 kinds of limiters in production | §2 table, §6 |
| Millions rejected by the request rate limiter in one month; 12,000 by the concurrency limiter; 100 by the last-line load shedder; "the month the post was written" | §2 table and its note |
| Rate limiting with a token bucket; every user has a bucket; a request costs a token; tokens drip back at a steady rate; run out and you wait; the steady caller never notices, the hammering one is slowed, nobody else is affected | §5 (analogy, [ours] per §10, told as the algorithm itself with no ticket machine) and §6 "Token bucket algorithm; every user has a bucket" |
| 429 Too Many Requests on a bounced request | §5 visual note, §6 "Clear errors" |
| Request rate limiter: N requests per second per user, "by far the most important", brief bursts later allowed for events like flash sales | §6 point 1 |
| Concurrent requests limiter: "only 20 API requests in progress at the same time"; "totally solved" contention on CPU-heavy endpoints | §6 point 2 |
| Load shedders decide from the whole system's state, not per user | §5 "Two different questions" (the post draws this line) |
| Fleet usage load shedder: critical (e.g. creating charges) vs non-critical (e.g. listing charges); with a 20% reservation, non-critical beyond their 80% share get a 503 (tag "the post's example") | §6 point 3 |
| Worker utilization load shedder, last line of defence: critical methods, POSTs, GETs, test mode; sheds test mode first; brings traffic back slowly to avoid "flapping" | §6 point 4 |
| "so charges keep flowing" | §6 points 3-4 (critical requests such as creating charges are reserved capacity; test mode goes first) |
| Buckets on Redis; fail open: if the limiter code or Redis breaks, requests still go through | §6 "How they built them" |
| Stripe sometimes worked with customers "to change their code so that the new rate limit would work for them" (voice: "some customers had to change their code") | §7 point 1 |
| Choosing who loses is a product decision, not just an engineering one (tag OUR READING) | §7 point 2 **[ours]** |
| Interview checklist: token bucket per user with counters in a shared store like Redis; a concurrency limit for expensive endpoints; load shedding by priority for emergencies; what the client sees (429 vs 503, retry advice) and what happens if the limiter fails | §8 points 1-4 |
| Your turn: 10 tokens, refills 1 per second, 15 requests at once, how many succeed immediately | §9 question 3, a practice question there ([ours] per §10); tagged PRACTICE QUESTION; answer not given |
| Next episode S3E08 "From refreshing the page to live updates" | S3E08 draft title; S3E06/S3E07 skipped as backlog |

Generic labels that are ours and carry no claim: the six caller names, "card payment" chips, the LOAD meter and the
shared-capacity bar (no numbers), the user names A/B/C and "Script", the token counts drawn inside the illustrative
buckets (no number is shown or said), the dot colours in the gate pipe and which dots bounce, the IN PROGRESS slot
timing, the three API servers and the Redis rows, the rate sketch in the cost scene (tagged OUR SKETCH), the balance.

Left out on purpose: same limits in test and live mode (§6 point 1; no room); kill switches, alerts, dark launch
(§6; no room); "failing open is a risk accepted" (§7 point 3, [ours]; the built beat shows fail open without the
trade-off line); the ticket-machine wording of the analogy (§5; the bucket picture carries it); §9 questions 1-2 (they
are answered on screen).

## Checks (23 Dec 2026)

- **Final:** `out/S3E05.mp4`: 1080x1920, 30 fps, h264 + aac, **87.2 s** (2,616 frames), no page errors. Poster
  `out/S3E05_poster.jpg` = 0.5 s after "costs" in the bucket line (about 37.3 s): "Rate limiting · with a token bucket",
  the bucket with a token dripping in, User A -> API with request dots, "1 request = 1 token". It reads on its own.
- **Voice:** Kokoro af_heart, speed 1.05; 15 lines, 233 caption words (above the brief's 150-220; S5E04 had 234),
  87.2 s. `voice.py --check` (primed): every line heard as written.
- **Unprompted read-back, render 1:** the whole script word for word except "load shutters" (load shedders) and
  "Riddies" (Redis, twice). Probed spellings with Kokoro + unprompted Whisper (`_tools/probe_say.py`): "Reddiss" is
  heard as "Redis", "load-shedders" as "load shedders". Both set as `say` only (captions unchanged), re-voiced
  (still 87.2 s), re-rendered to the same file.
- **Unprompted read-back, final render** (faster-whisper small, no prompt, under the kit lock): word for word,
  including "load shedders" and "Redis", except "15 requests hit it once" for "hit at once". Render 1 heard it right
  and that line's audio did not change, so I left it.
- **Loudness:** ebur128 on the mp4: integrated -15.0 LUFS, LRA 1.7 LU. **Freeze:** freezedetect (1.5 s): none.
- **Stills before video:** 28 page stills across every beat, then 13 and 3 after fixes. Fixed: empty lower half
  during hook1 (added the ONE API · SHARED BY EVERYONE bar); the YOU bubble wrapping, so the strike missed "grows."
  (bubble widened); the stat's lower card arriving late and its 12,000/100 rows showing for under a second; the bucket
  label and tap showing before the bucket; the refill tag wrapping and touching the tap; buckets too small in the
  one-bucket-per-user beat; the per-second bar covering "per user"; the gate stream running out of dots at 55 s
  (52 -> 90 dots); dots in the stat beat running across the limiter chip labels; a transform string that grew every
  frame on the extra service boxes.
- **After the render:** mp4 sheet (`out/sheet.png`, every 2.5 s, render 1) shows a different picture in every tile,
  nothing outside the 70 px margins or the y 230-1410 band, captions never covered. The only near-empty moment is about
  1 s at the start of the interview beat (the bubble waits for "how" before typing), under the 1.5 s limit. The final
  render changed only the voice of two lines (anchors moved by fractions of a second), so the sheet was not re-read.

## Unsure / for a person

- **As of:** the footer says "as of the post's date" because the draft has no confirmed date. The user decided this
  stays until their review. Once the date is confirmed, set `EPISODE.asof` and re-render.
- The interviewer's line is the draft's §1 closing question, shortened ("without hurting the rest" dropped).
- "so charges keep flowing" joins §6 points 3 and 4 (charges are critical, reserved capacity; test mode goes first).
- The voice says "some customers had to change their code"; the post (§7) says Stripe sometimes worked with customers
  to change it. The screen quotes the post.
- The 20%/80% split is shown as "the post's example", as the draft words it.
- Which dots bounce in the gate pipe, and how full the illustrative buckets are, are ours and carry no figure.
- The draft is v0: its checklist (re-trace every claim to the post, confirm the date) is not ticked yet.

## Kit ideas (not applied: kit/ is shared)

- An unprompted-Whisper helper in the kit (`voice.py --readback out/X.mp4`) and a `--probe "text"` mode that says a
  phrase and reads it back with no prompt: the primed `--check` heard "Redis" and "load shedders" as written, but
  the unprompted pass did not.
