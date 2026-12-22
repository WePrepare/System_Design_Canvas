# S5E04 reel: "Charged twice?" (Stripe, idempotency keys)

Draft: `plan_in_depth/Episodes/S5E04_Stripe_Idempotency_Keys_DRAFT.md` (draft v0, 2026-12-17).
Source line: Stripe, "Designing robust and predictable APIs with idempotency", Stripe Blog.
As of: "the post's date", exactly as the draft has it. The publication date is unconfirmed. The user decided it
stays this way until their own review, so the footer reads "as of the post's date".
Voice: Kokoro af_heart, speed 1.05. 18 lines, 234 caption words, voice 85.6 s.

## Shot list (line id -> what is on screen)

| line | voice | screen |
|---|---|---|
| hook1 | You tap Pay. The spinner turns. Then the network drops. | Our own phone drawing: CHECKOUT, "Order total ₹499", button "Pay ₹499"; a finger taps, the button reads "Paying…", spinner "Processing…"; a request dot heads along a dashed line to a "Payment server" box; on "drops" the wifi bars die, a red lightning bolt cuts the line, the dot vanishes, tag NO REPLY (red mood) |
| hook2 | Did it go through? Tap Pay again, and are you charged twice? | Phone shows "Something went wrong" (shakes); "?" badge on the server; YOUR ACCOUNT card: "Payment −₹499 ?"; the finger taps Pay again, a second (amber) dot also vanishes; a second red "−₹499 ?" row shakes in; tag CHARGED TWICE? |
| hook3 | The app doesn't know either. | Phone status: a dashed "?" ring flipping "Paid?" / "Not paid?" |
| ask | The interviewer asks: the payment call fails. Now what? | Amber INTERVIEWER bubble types "The payment call fails. Now what?"; the draft §3 diagram pops in: Client -> API gateway -> Payment service -> Database (relational); a request dot arcs over the boxes |
| you | You say: just retry it. Sounds right. Here's where the round slips away. | YOU bubble types "Just retry it."; amber retry loop under Client, "↻ IF IT FAILS, SEND IT AGAIN"; a second (retry) dot reaches the database; "✓ sounds right"; on "slips" the bubble is struck through, the database turns red, tag "₹499 × 2?", stamp CHARGED TWICE? |
| three | Stripe's blog lists three ways a call can fail. | Kicker STRIPE · ENGINEERING BLOG, tag "as the post describes"; card "3 / ways a call can fail / between any two machines"; App <-> Server lanes (request out, reply back) with a dot looping; three bolts pop on "ways", "call", "fail" with labels 1 WHILE CONNECTING · 2 MIDWAY, DURING THE WORK · 3 AFTER SUCCESS, BEFORE THE REPLY |
| f1 | One: it never connects. Nothing happened. Safe to retry. | Three stacked lane cards (the draft's §4 visual). Row 1 lights: the dot is cut by a bolt near the App; tag NOTHING HAPPENED · SAFE TO RETRY; a green retry dot then reaches the server, whose bar fills green |
| f2 | Two: it fails midway, leaving the work in limbo. | Row 2: the dot reaches the server, its work bar fills to half, a bolt hits the server, the bar freezes and blinks amber; "?" on the App; tag "LEAVING THE WORK IN LIMBO" (red mood from here) |
| f3 | Three: it succeeds, but the connection drops before the reply. | Row 3: work bar fills, green ✓ on the server; the green reply dot heads back and a bolt cuts it; "?" on the App; tag SUCCEEDED · REPLY LOST |
| dbl | Retry blindly after two or three, and the customer is double-charged. Which, the post says, is very bad. | Chips "2 · in limbo", "3 · reply lost", line "an uncertain situation"; App -> Server: first try (cyan) + blind retry (amber); CHARGES ON THE CARD: "Payment FIRST TRY −₹499", then "Payment RETRY −₹499" in red; stamp DOUBLE-CHARGED; quote card "Accidentally calling it twice would lead to the customer being double-charged, which is very bad." — Stripe's post, "very bad" lit red |
| name | This is called idempotency. Call it any number of times; it happens once. | Green "THIS IS CALLED / Idempotency"; the post's definition "…can be called any number of times while guaranteeing that side effects only occur once." (tag "Stripe's post, on 'idempotent'"); Pay button fires four dots at a server on "call / any / number / times"; CALLS counts 1→4, CHARGES stays 1; tag SIDE EFFECT: ONCE. **Poster frame** (end of this line). |
| token | Like a token at a counter. Show the same token twice: already paid, here's your receipt. | Tag OUR ANALOGY. A counter card (ledger "TOKEN 481 · PAID", cashier bubble); ticket "TOKEN 482" slides to the window, gets a PAID stamp, ledger adds "TOKEN 482 · PAID ✓"; it is pulled back and shown again; cashier: "Token 482? Already paid. Here's your receipt."; a receipt slides out; SHOWN 1× → 2×, PAID 1× |
| key | Stripe uses an idempotency key: one unique ID per payment, and every retry reuses it. | HOW STRIPE DOES IT, "as the post describes"; code card "POST a charge · ₹499 / Idempotency-Key: ___" (tag "our sketch · placeholder key"); on "unique" the key scrambles and lands on "7f3c…"; tag MADE BY YOUR APP · ONE PER PAYMENT; rows First try 7f3c… ✕ NETWORK, Retry 7f3c… ✕ NETWORK, Retry 7f3c… → SENT; tag SAME KEY, EVERY RETRY; text "Keys on every mutating endpoint (anything under POST), sent in an Idempotency-Key header." |
| look | The server sees the key already succeeded and returns the saved result. Charged only once. | "A REPEATED KEY ARRIVES": Retry 7f3c… -> Server (looks up the key); table WHAT THE SERVER DOES WITH A REPEATED KEY: never arrived -> Process it normally; failed midway -> Finish it, or redo it if the database rolled it back; already succeeded -> Send back the saved result (a scan runs down, lands on row 3); "saved result ✓" travels to a card "Payment done · ₹499"; CHARGED 1×; quote "…the customer is charged only once." — Stripe's post |
| backoff | And retry responsibly: back off exponentially, add random jitter, avoid a thundering herd. | RETRY RESPONSIBLY, "as the post describes"; the post's three principles: Consistently (clients retry), Safely (idempotency keys), Responsibly (backoff + jitter, lit); EXPONENTIAL BACKOFF "wait ∝ 2ⁿ after the n-th failure": a cursor runs a timeline, ✕ failures, waits labelled 2¹ 2² 2³ 2⁴ grow; RANDOM JITTER: many client lanes retry at the same instant (red, "all at once: a thundering herd", red spikes in LOAD ON THE SERVER), then spread out (green, "spread out · no herd"), the old spikes kept as red dashed outlines "same retries, no jitter" (neutral mood) |
| cost | The cost: the server stores every key and its result, one key must never cover two payments, and midway failures stay hard. | THE COST, tag "our reading · rows 1 and 2": Remember every key (key → result, for some period, looked up on every write) with a scrolling key store; One key, one payment (never reuse it for a different payment), key 7f3c… -> A ✓, B ✕; Midway failures stay hard (the post: "heavily dependent on implementation") (amber mood) |
| intv | In your interview: say which calls need a key, store key to result, retry with backoff and jitter. | IN YOUR INTERVIEW, "Payments, orders, any 'do this once' action:"; 3 rows tick on their words: Say which calls need a key (naturally idempotent, or not?) · Store key → result (repeat? send back the saved result) · Retry with backoff + jitter (waits grow · random spread) |
| turn | Your turn: PUT users/7, name Asha, sent twice. Does it need a key? Tell me in the comments. | YOUR TURN, tag PRACTICE QUESTION: code `PUT /users/7 { name: "Asha" }`, a second card behind it on "twice", tag SENT TWICE; "Does it need an idempotency key?"; YES? / NO? flicker; TELL ME IN THE COMMENTS; NEXT EPISODE · S5E05 "When 25 million fans tap at once" (amber mood). Answer not given. |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| Tap "Pay ₹499", spinner, network drops, "Something went wrong", did it go through, charged twice if you tap again, the app doesn't know either | §1 Hook (scene-setting written by the draft) |
| Naive answer "retry it"; Client -> API gateway -> Payment service -> Relational DB with a retry arrow | §3 |
| 3 ways a call can fail: connecting, midway, after success but before the reply; "between any two machines" | §2 table, §4 |
| 1: the initial connection fails: nothing happened, safe to retry | §4 point 1 |
| 2: fails midway, "leaving the work in limbo" | §4 point 2 (quote) |
| 3: succeeds, but the connection breaks before the server can say so (voice: "the connection drops before the reply") | §4 point 3 |
| Cases 2 and 3: "an uncertain situation" | §4 |
| Quote "Accidentally calling it twice would lead to the customer being double-charged, which is very bad." | §4 (quote) |
| Idempotent: "can be called any number of times while guaranteeing that side effects only occur once" | §5 definitions (from the post) |
| Calls 1→4 / charges 1 | illustration of the §5 definition; no claimed figure |
| Token at a counter; "Token 482? Already paid; here's your receipt." | §5 analogy, **[ours]** per §10; tagged OUR ANALOGY |
| Idempotency key = a unique ID the client generates per operation; retries reuse it | §5 definitions |
| Keys on all mutating endpoints (anything under POST), in an Idempotency-Key header | §6 point 1 |
| "7f3c…" as the key; the request card "POST a charge · ₹499" | §6 visual note's placeholder; our sketch, tagged "our sketch · placeholder key" (no key from the post is copied, per the draft's note) |
| Repeated key: never arrived -> process normally; failed midway -> finish it, or redo it if an ACID database rolled it back; already succeeded -> reply with the saved (cached) result | §5 "What the server does with a repeated key" |
| "…the customer is charged only once." | §6 point 1 (quote) |
| Exponential backoff, wait ∝ 2ⁿ after the n-th failure, + random jitter, to avoid a thundering herd | §2 table (2ⁿ), §6 point 2 |
| Three principles: consistently (clients retry), safely (idempotency and keys), responsibly (backoff and jitter) | §6 point 4 |
| Server stores each key with its result for some period and looks it up on every mutating request | §7 point 1, **[ours]**; tagged "our reading · rows 1 and 2" |
| A key reused on a different payment would be wrong | §7 point 2, **[ours]**; same tag |
| Midway failures stay hard: "heavily dependent on implementation" | §7 point 3 (the post) |
| Interview checklist: which calls need keys; store key → result, return it on a repeat; retry with backoff and jitter | §8 points 1-4 (2 and 3 merged on the second row) |
| Your turn: `PUT /users/7 {name: "Asha"}` sent twice, does it need a key? | §9 question 3, labelled a practice question there; tagged PRACTICE QUESTION; answer not shown |
| Next episode S5E05 "When 25 million fans tap at once" | S5E05 draft title |

Generic labels that are ours and carry no claim: "Payment server / somewhere else", "Your account", "Charges on the
card", "Payment done", the server-side key list in the cost scene (random hex), "many clients retrying", "load on
the server", the client-lane retry picture.

Left out on purpose: the "2 computers = a distributed system" stat (§2; not needed); PUT/DELETE being idempotent
by definition (§5): it would give away the answer to the closing question; Stripe's Ruby library retrying for
you (§6 point 3; no room); UPI rules (the draft marks them SECONDARY and does not use them).

## Checks (22 Dec 2026)

- **Final:** `out/S5E04.mp4`: 1080x1920, 30 fps, h264 + aac, **85.6 s** (2,567 frames), no page errors.
  Poster `out/S5E04_poster.jpg` = t 41.2 s (0.4 s after "once"): "Idempotency" + the post's definition + CALLS 4 /
  CHARGES 1. It reads on its own. The first poster was taken at the end of the line, mid-fade (dim), so the poster
  time moved and the poster was remade from a page still at that moment. The mp4 frames don't change with this.
- **Voice:** Kokoro af_heart, speed 1.05; 18 lines, 234 caption words, 85.6 s (about 2.9 words a second with pauses).
  `voice.py --check` (primed): every line heard as written on the first pass. Whisper prints "double -charged"
  and "users 7", which are its own tokens.
- **Unprompted read-back** (faster-whisper small on the final mp4, no prompt, under the kit lock): the whole script
  word for word, except in the last line: "put user seven, name a SHA" for "PUT users/7, name Asha". The name and
  plural are a little soft. The captions show the text, so I left it.
- **Loudness:** ebur128 on the mp4: integrated -15.0 LUFS, LRA 1.7 LU.
- **Stills before video:** 28 page stills across every beat, then 18 more and 5 more after fixes. Fixed: the
  retry label touching the "₹499 × 2?" tag; "an uncertain situation" colliding with the "3 · reply lost" chip;
  the DOUBLE-CHARGED stamp running past the right margin and over the ledger; the two tags in the key scene
  ("our sketch" / "made by your app") on top of each other; the herd label clipped at the right of the jitter
  panel; the cost row titles wrapping; the "sent twice" ghost card running 10 px past the margin and invisible;
  the "saved result" tag on the table border; the key scene's lower half empty for 2 s (the fact line now enters
  with the line).
- **After the render:** mp4 sheet (`out/sheet.png`, every 2.5 s) shows a different picture in every tile, with no
  blank stretch apart from the 0.3 s scene fades. Nine frames pulled from the mp4 at full size (4.2, 16.6,
  29.4, 34.5, 45.6, 57.6, 63.6, 71.6, 83.6 s): nothing outside the 70 px margins or the y 230-1410 band, captions
  never covered, the pill on the spoken word. Something moves throughout: typing, dots, bolts, scans, the jitter
  sweep, the scrolling key store, the YES?/NO? flicker.

## Unsure / for a person

- **As of:** the footer says "as of the post's date", because the draft has no confirmed date. The user decided this
  stays until their review. Once the date is confirmed, set `EPISODE.asof` and re-render.
- The interviewer's line "The payment call fails. Now what?" is ours: the draft frames the interview in §8 but
  gives no exact question.
- "₹499" comes from the draft's hook scene. It also appears on our sketched request ("POST a charge · ₹499") and
  on the "Payment done" card, both labelled or obviously ours. Stripe's real request format isn't shown.
- Voice "the connection drops before the reply" and the row title "It succeeds, the reply is lost" shorten the
  draft's "The call succeeds, but the connection breaks before the server can say so" (§4).
- The voice says "Stripe's blog lists three ways"; the draft says the post lists the failures between any two
  machines, three of them (§2, §4).
- The draft is v0: its checklist (re-trace every claim to the post) is not ticked yet.

## Kit ideas (not applied: kit/ is shared)

- A scene's last 0.3 s is a fade, so a poster at `T(line, "end")` comes out dim. A note in README: put the
  poster at least 0.4 s before the scene's `to`.
- `render.py stills` could also write a tiled sheet of the stills it made. The session scratchpad is shared
  between agents, so a helper script there gets overwritten.
- An unprompted-Whisper helper in the kit (`voice.py --readback out/X.mp4`, under the heavy lock) would save
  every agent writing its own.
