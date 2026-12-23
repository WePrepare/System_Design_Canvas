# S5E12 reel: "A payments system that never charges twice" (Season 5 capstone)

Draft: `plan_in_depth/Episodes/S5E12_Capstone_Payments_System_DRAFT.md` (draft v0, 2026-12-17, **backlog, proposed
for promotion without the UPI part**). The reel is made to the series standard, but it stays off the page until a
person re-reads the Airbnb post and ticks the draft's checklist.
Source line: Chew & Khisti, "Avoiding double payments in a distributed payments system", Airbnb Tech Blog,
16 Apr 2019; Stripe Blog. As of: 2019 (draft §8: "2019 (Airbnb); Stripe post date to confirm", so no Stripe date).
**No UPI** anywhere, in the voice or on screen (draft status line and §8).
Voice: Kokoro af_heart, speed 1.05. 16 lines, 225 caption words, voice 84.1 s. `say` respellings: "5xx/4xx" ->
"five X X / four X X", "Airbnb's" -> "Air B N B's" (the captions show the text).

## Order

The capstone is an exercise (draft header: "The exercise and model answers are [ours]"), so the reel plays the
interview and builds the design up piece by piece. Hook: a guest taps Book, the connection drops, they tap again;
behind the button sit four systems, any of which can time out (§1). The interviewer gives the brief (§2); the naive
answer, "call the processor, retry if it fails", slips. Where a charge can fail: the four points of §3, then a blind
retry charges twice. Then the build, tagged OUR MODEL ANSWER: piece 1 the idempotency key (§4 Q1), piece 2 the
table of keys and results (§4 Q2), piece 3 the retry rules with backoff and jitter (§4 Q3, §5). How Airbnb does it:
Orpheus, a library, three phases, no database work during the call, leases against a double click (§5). Stress test,
"one step fails": the processor times out, the lease expires, the retry carries the same key and the processor gets
it too (§6 Q1, model answer). The trap: mislabelled errors (§5, with §6 Q2 as our example). The reel ends on the
whole diagram (+ monitoring, §4), with the interview checklist (§7 recap) and then the practice question on the
same diagram with the database down (§6 Q3). Next card: S6E01 "Who's in charge?".

Season callbacks, kept brief: Stripe's Idempotency-Key header (S5E04) as a comment in the key sketch, and
"↩ S5E02" on the backoff-and-jitter strip. Not re-told.

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook1 | SEASON 5 · CAPSTONE, tag WHERE FAILURE COSTS REAL MONEY. Our own phone drawing: CHECKOUT, "Booking #982", a Book button. A finger taps; "Booking…" spinner; a request dot leaves along the link. On "drops" the wifi bars die, a red bolt cuts the link, "Connection lost" shakes (red mood). On "again" a second tap, a second (amber) dot, which also vanishes. |
| hook2 | The phone now asks "Charged?" / "Twice?". On their words four nodes slide in, linked top to bottom: Booking service, Payment service, Card processor (EXTERNAL, dashed), Payout to the host. On "time out" each gets a clock badge in turn, the nodes flicker amber/red, the links go red dashed, tag ANY OF THEM CAN TIME OUT. |
| ask | Amber INTERVIEWER bubble types: Design the "charge the guest" step. At most once per booking. THE BRIEF card (tag OUR EXERCISE): 1 Charge at most once per booking, 2 Retry transient failures, 3 The client can always find out what happened (rows slide in on "most", "booking", line end). |
| you | YOU bubble types "Call the processor. Retry if it fails."; App → Payments → Card processor; a call dot; on "retry" an amber loop ↻ AGAIN sends a second call; ✓ sounds right. On "slips" the bubble is struck through, the processor turns red, stamp CHARGED TWICE? (red mood). |
| fail | WHERE A CHARGE CAN FAIL. App → Payments → Processor, a dashed reply curve back. Four rows light in turn on their words: 1 Before the call (a bolt as the call leaves Payments); 2 During it: a timeout (a clock on the processor, "?", CHARGED OR NOT?); 3 After it, before the reply (processor ✓, the reply dot is cut by a bolt); 4 A double tap (two dots at once, ×2 on the App). |
| blind | THE GUEST'S CARD · RETRIED BLINDLY: "Charge · booking 982" FIRST TRY, then a second "Charge · booking 982" RETRY shakes in red; stamp CHARGED TWICE. |
| key | (voice: "First piece: …") BUILD IT · PIECE BY PIECE, tag OUR MODEL ANSWER (green mood). The diagram builds: Client → API gateway → Payments service → Card processor (EXTERNAL). Panel 1 THE IDEMPOTENCY KEY: code sketch `POST /charges` / `Idempotency-Key: booking-982-charge` (types on "idempotency") / `// the same header idea as Stripe's (S5E04)`; tag CLIENT-MADE · ONE PER BOOKING; an amber key token hops along the request path, twice; rows Try 1 / Retry / Retry, each with the same key chip (✕ TIMEOUT, ✕ TIMEOUT, ✓ DONE); tag SAME KEY, EVERY RETRY. |
| table | Idempotency table (RELATIONAL DB) pops into the diagram with its link from Payments. Panel 2 A TABLE OF KEYS AND RESULTS: booking-981/982/983-charge rows; 982 turns from "in progress" to "done · charged ✓" on "result"; the key token travels to the table, a scan runs down the rows and stops on 982 (green), and a green result dot returns to the Client. Rules slide in: REPEAT, DONE → RETURN THE STORED RESULT / REPEAT, IN PROGRESS → WAIT, OR SAY "IN PROGRESS" / REPEAT, FAILED BUT RETRYABLE → CARRY ON. |
| retry | "↻ RETRY POLICY" pill on the Payments → Card processor link. A call fails (bolt, 503 tag), and after a wait a retry gets through (processor green). Panel 3 RETRY ONLY WHAT'S RETRYABLE: card Retry ✓ (Network errors · 5xx · e.g. 503 · infrastructure trouble) and card Never ✕ (Validation errors · 4xx · "can't refund a refund"), on their words. Strip BACK OFF, WITH JITTER (↩ S5E02): a cursor runs along growing waits, each "± jitter", ✕ = a failed try, the last one green; SAME PAYLOAD ON EVERY RETRY. |
| airbnb | HOW AIRBNB DOES IT, tag AS THE POST DESCRIBES · 2019 (neutral mood). "Orpheus", "a library, not a separate service", KEYS ON A SHARDED MASTER DATABASE, FOR CONSISTENCY. Three phase boxes pop on "splits": PRE-RPC (database icon) Record the request → RPC (bolt icon) The network call → POST-RPC (database icon) Record the result; a request dot moves along the boxes on "record", "make", "result", lighting each. |
| nodb | NO DATABASE WORK (red) under the RPC box, NO NETWORK CALLS under the other two, "why: mixing them exhausted connection pools". |
| lease | Card A DOUBLE CLICK · ROW-LEVEL LOCK: lock + `booking-982-charge` + LEASED; "● click 1 · holds the lease", "● click 2 · waits" (wobbling); the lock pulses on "locked"; bars LEASE (draining) vs CALL TIMEOUT (shorter); on "expires" tag LEASE LONGER THAN THE CALL TIMEOUT · IT EXPIRES. |
| stress | STRESS TEST · ONE STEP FAILS, tag OUR MODEL ANSWER (red mood). Payments service → Card processor; the key token goes out, a clock spins, TIMEOUT, the link goes red dashed, "?" on the processor. Steps light: 1 CALL, 2 TIMEOUT, 3 LEASE EXPIRES, 4 SAME KEY. Idempotency table row: LEASED, the lease bar drains, LEASE EXPIRED, RETRY · SAME KEY, DONE ✓. A second key token reaches the processor (green mood on "same"); on "gets" the key chip docks under the processor: "THE PROCESSOR GETS THE KEY TOO →". The guest's card: "Charge · booking 982 ✓ ONCE", "No second charge". |
| trap | THE TRAP · MISLABELLED ERRORS, tag AS THE POST DESCRIBES (amber mood). Card "Wrongly non-retryable": a request dot stops at a red ✕, NEVER RETRIED, stamp FAILS FOREVER on "forever". Card "Wrongly retryable", tag OUR EXAMPLE: "CARD DECLINED" MARKED RETRYABLE: a stream of retry dots hammers the processor, which shakes; two CHARGE ✓ receipts pop out, the second red; stamp CAN PAY TWICE. Then THE POST'S DEFAULT: NON-RETRYABLE · 5xx → RETRY · 4xx → DON'T. |
| intv | THE WHOLE DESIGN, tag NEVER CHARGES TWICE (neutral mood). The full diagram: Client (booking-982-charge chip), API gateway, Payments service (PRE · RPC · POST), ↻ RETRY 5XX ONLY pill, Idempotency table (LEASE PER KEY), Card processor (GETS THE KEY TOO), and the last piece pops in: Monitoring (ERROR RATES · STUCK REQUESTS, "+ MONITORING", a dot patrolling its dashed link to the table). Requests keep flowing: the key token out, a green result back. IN YOUR INTERVIEW rows tick on their words: Key every money movement (client-made · same key on every retry) / Intent + result, apart from the call (record · call · record) / Retry only retryable errors (5xx yes · 4xx no · backoff + jitter). **Poster frame** (0.1 s before the line ends). |
| turn | The same diagram: on "down" the Idempotency table turns red with ✕ and DOWN, its link goes red dashed, the key token now stops at the table; "?" on Payments service. YOUR TURN, PRACTICE QUESTION: "The idempotency database is down." / "Refuse the charge, or risk it?"; REFUSE? / RISK IT? flicker (no answer chosen); TELL ME IN THE COMMENTS; NEXT EPISODE · S6E01 "Who's in charge?" (amber mood). |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| A guest taps Book, the connection drops, they tap again | §1 Hook |
| Behind the button: a booking service, a payment service, a card processor, a payout to the host; any of them can time out | §1 |
| Season 5 capstone; "where failure costs real money" | §1 ("This capstone is where failure costs real money"), header ("Season 5 capstone") |
| Interviewer: design the "charge the guest" step, at most once per booking | §2 brief (our exercise; tagged OUR EXERCISE) |
| Brief: at most once per booking; transient failures retried; the client can always find out what happened | §2 |
| Naive answer "Call the processor. Retry if it fails." | ours (the series' naive-answer beat; carries no fact) |
| Where a charge can fail: before the processor is called; during the call (timeout: did it charge or not?); after the charge, before the response; a double tap | §3 |
| Retry blindly, and the guest pays twice | §2 (why "at most once" is the requirement), §5 ("wrongly retryable can cause a double payment"), and S5E04 (Stripe, read); see Unsure |
| Card rows "Charge · booking 982" | booking 982 from §4's model key `booking-982-charge`; the rows are our illustration |
| Diagram: Client → API gateway → Payments service → card processor (external); a relational DB holding an idempotency table; a retry policy; monitoring on error rates and stuck requests | §4 required pieces |
| Piece 1: the client makes the key, per booking, e.g. `booking-982-charge`; the same key on every retry | §4 Q1, **[ours]** model; tagged OUR MODEL ANSWER |
| "the same header idea as Stripe's (S5E04)": Stripe sends keys in the `Idempotency-Key` header | §5 (Stripe line) |
| Piece 2: a repeat with the same key: done → return the stored result; in progress → wait or say "in progress"; failed but retryable → carry on | §4 Q2, **[ours]** model |
| Table rows 981 / 983 and their statuses | ours: placeholders around the draft's 982 example, no claim |
| Piece 3: retry network errors / 5xx, never validation / 4xx | §4 Q3 **[ours]** model, matching §5's retry rules |
| e.g. 503 (retryable) | §7 Q3 ("Which is retryable: HTTP 503 or 'refund of a refund'? Answer: 503") |
| "can't refund a refund" (non-retryable validation error) | §5 ("you can't refund a refund") |
| "infrastructure trouble" for 5xx | §5 ("5xx (network/infrastructure)") |
| Back off, with jitter | §4 (retry policy with backoff and jitter), §5 ("use backoff or jitter for auto-retries") |
| Same payload on every retry | §5 ("Never change the payload between retries") |
| Airbnb's Orpheus is a library, not a separate service | §5, §7 Q1 |
| Idempotency tables on a sharded master database, for consistency (screen: "keys on a sharded master database, for consistency") | §5 (quoted in the draft) |
| Three phases: Pre-RPC record the request, RPC the network call, Post-RPC record the result | §5 |
| No database work during the call; no network calls in Pre/Post; mixing them caused connection-pool exhaustion | §5 ("No database interactions in the RPC phases"; "caused connection-pool exhaustion"), §7 Q2 |
| A double click waits: each request takes a row-level lock on its key, a lease that expires | §5 (leases against double clicks) and its visual note ("a second click hits a locked row and waits") |
| Lease longer than the call timeout | §5 ("the post advises a lease longer than the RPC timeout") |
| The processor times out; the key stays leased; after the lease expires, a retry continues with the same key; the processor also receives the idempotency key so it doesn't charge twice (screen: "No second charge", "✓ ONCE") | §6 Q1 model answer (the exercise's answers are ours, per the header); tagged OUR MODEL ANSWER |
| Mislabelling either way: wrongly non-retryable fails a request forever; wrongly retryable can cause a double payment | §5 (voice keeps the hedge: "can pay twice") |
| Our example: "card declined" marked retryable | §6 Q2; tagged OUR EXAMPLE |
| The post's default: non-retryable; 5xx → retry, 4xx → don't | §5 ("default non-retryable") |
| Whole design labels: key chip at the client, PRE · RPC · POST, lease per key, the processor gets the key too, retry 5xx only, monitoring (error rates, stuck requests) | §4, §5, §6 Q1 |
| "never charges twice" | the episode title |
| In your interview: key every money movement; record intent and result apart from the call; retry only retryable errors (+ backoff and jitter) | §7 recap (its fourth point, leases, is on the diagram) |
| Your turn: the idempotency database is down. Refuse the charge, or risk it? | §6 Q3 (the model answer, fail closed, is **[ours]** and is not shown); tagged PRACTICE QUESTION |
| Next episode · S6E01 "Who's in charge?" | `Series_System_Design_IRL.md` S6E01 row and its draft |

Generic labels that are ours and carry no claim: the phone UI (CHECKOUT, Booking #982, "Booking…", "Connection
lost", "Charged?"/"Twice?"), `POST /charges`, "Try 1 / Retry" rows and their ✕ TIMEOUT / ✓ DONE results, the
statement rows, CHARGE ✓ receipts, the backoff strip's spacing, the click 1 / click 2 labels, the bar lengths
(the lease bar is only drawn longer than the timeout bar, as the post advises; no times are claimed), the step
numbers in the stress test.

Left out on purpose: UPI (status line, §8: the NPCI circular has not been downloaded); a Stripe date (§8: to
confirm); the "complex distributed transaction" quote and the three requirements (generic, ultra-low latency,
shielding developers) beyond "a library" (§5: no room in 90 s); Java lambdas (§5); entity-level keys such as
`payment-1234-refund` and the maximum retry window (§5); the §6 Q3 model answer (fail closed, degrade the rest of
the page), because it is the practice question's answer; the other Season 5 ideas the draft lists (circuit
breakers, graceful degradation, sagas), to keep callbacks brief.

## Checks (23 Dec 2026)

- **Final:** `out/S5E12.mp4`: 1080x1920, 30 fps, h264 + aac, **84.1 s** (2,522 frames), no page errors in either
  render. Poster `out/S5E12_poster.jpg` = 0.1 s before the end of "intv": the whole design (all six nodes, the key
  chip, PRE · RPC · POST, retry 5xx only, lease per key, gets the key too, + monitoring) with the three interview
  rows ticked.
- **Voice:** `voice.py --check` (primed): every line heard as written, both passes.
- **Stills before video:** 32 page stills (two per line), then 9 of the changed beats. Fixed: the footer ran to three
  lines (source shortened, "as of 2019"); a "charged ×2?" tag sat on top of "✓ sounds right" (removed: the red
  processor and the stamp carry it); the interviewer bubble sat empty for 0.7 s (typing now starts with the line);
  the reply label in the failure diagram was under a bolt (the reply is now cut nearer the processor); the table's
  rules arrived as the line ended (now with the repeat); the Orpheus phase boxes came 2 s late (now on "splits")
  and the request dot covered "POST-RPC" (it now runs along the boxes' bottom edge); the stamp "Pays twice" dropped
  the post's hedge (now "Can pay twice", receipts moved right); the interview and turn blocks crowded the diagram's
  labels (moved down 16-20 px).
- **First render, then fixes:** the mp4 sheet (every 2.5 s) showed a different picture in every tile, nothing past
  the 70 px margins or out of the y 230-1410 band, captions never covered, but "The guest's card" sat empty for
  about 5 s in the stress test (it now enters with its row). The unprompted Whisper read-back heard "This one" for
  "Piece one", "Airbom's" for "Airbnb's" and "As the lease" for "Once the lease": the lines became "First piece:",
  `say` "Air B N B's", and "When the lease expires"; an unprompted Whisper on just those three lines then heard all
  three correctly. Re-voiced and re-rendered to the same file.
- **Final checks:** the mp4 sheet again shows a different picture in every tile, nothing off the band, captions
  clear. Unprompted read-back (faster-whisper small, no prompt, under the kit lock) is the script word for word,
  apart from Whisper's spellings "retrieable", "keys row" and "time out".
- **Loudness:** ebur128 on the mp4: integrated -15.2 LUFS, LRA 1.6 LU.
- Something moves throughout: the tap and the dying request, timeout clocks, typing, call dots and the retry loop,
  the four failure marks, the key token hopping link by link, the table scan, the backoff cursor, the phase dot, the
  draining lease bars, the hammering retries, the flowing whole diagram with the monitor's patrol dot, the
  REFUSE?/RISK IT? flicker.

## Unsure / for a person

- The draft is a v0 backlog draft: "A person must re-read the Airbnb post, record its claims and approve." Every
  Airbnb line here comes from the draft's §5, not from a fresh read of the post.
- The brief said "ledger"; the draft never uses that word, so the reel says "a table of keys and results" /
  "idempotency table" (§4) and "record intent and result" (§7).
- "Retry blindly, and the guest pays twice" is a synthesis: §3 lists the failure points and §5 says a wrongly
  retried request can cause a double payment; S5E04 (Stripe) says it outright.
- The stress-test answer (lease expires, same key, the processor gets the key) is the draft's §6 model answer,
  which the header counts as ours; it is tagged OUR MODEL ANSWER rather than credited to Airbnb.
- "Airbnb's Orpheus library splits each request in three" condenses §5's three phases; the screen shows the
  post's names (Pre-RPC, RPC, Post-RPC).
- The voice says "payments" for "a payment service" in the hook (the screen says Payment service).

## Kit ideas (not applied: kit/ is shared)

- A shared `look.py` (stills of every line, tiled) would save each agent copying one; this folder reuses S5E07's.
- A small `diagram()` helper in the kit (nodes + links + hop-along-links dots) would suit capstones that rebuild
  one diagram across scenes.
