# S7E05 reel: "Design a payments flow" (a full interview walkthrough)

Draft: `plan_in_depth/Episodes/S7E05_Design_A_Payments_Flow_DRAFT.md` (draft v0, 2026-12-17, **backlog, proposed for
promotion without UPI; a person must approve**). The reel is made to the series standard but stays off the page until
a person re-reads the sources and ticks the draft's checklist. **No UPI** anywhere, in the voice or on screen (draft
status line, §10).
Source line: "Chew & Khisti, Airbnb Tech Blog, 16 Apr 2019; Stripe Blog; Uber, 29 Sep 2021. Walkthrough and estimates:
ours." (§10; no Stripe date, as in S5E12). As of: "the posts' dates" (§10: "As of: the dates above").
Voice: Kokoro `af_heart`, speed 1.05, 15 lines, 211 caption words, voice.wav 87.3 s (tail 2.4 s so the series end
card can be read). `say` respelling: "ID" -> "I D" (the captions show the text).
End card: the series end card ("That's the series" / "Start again · S1E01" / "You tap Order. What actually
happens?"), not a "Next episode" card, because S7E06 is also a backlog episode and nothing comes after it.

## Order and how it differs from S5E12

S5E12 already built a payments design piece by piece (key, table, retries, Orpheus, lease, stress test). This one is
the spoken interview on the clock: S7E03's **interview clock** (S7E01's five phases, the draft's minutes from its §2–§6
headings: CLARIFY 4 · ESTIMATE 3 · DESIGN 10 · SCALE 6 · FAILURES 4), one whiteboard that grows to the whole flow
(checkout, payments, adapter, ledger, payouts, event stream, reconciliation), and Season 5 is only called back to in
short tags (↩ S5E04 Stripe keys, ↩ S5E12 Airbnb lease/library, ↩ S5E07 Uber sagas) rather than re-told.

Hook (§1) → Clarify (§2, OUR ASSUMPTIONS) → Estimate (§3, OUR ARITHMETIC) → Design (§4, OUR MODEL ANSWER) → Scale (§5)
→ Failures (§6) → trade-offs said out loud (§7) → in your interview (§8) → your turn (our practice question, not
answered) → series end card.

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook | Amber mood. SEASON 7 · INTERVIEW MASTERY, tag A FULL WALKTHROUGH. Amber INTERVIEWER bubble: a caret blinks, then types "Design checkout for a marketplace. Charge the buyer, pay the seller." On "marketplace" three boxes pop: Buyer, Marketplace, Seller. On "charge" tag CHARGE and cyan ₹ coins run Buyer → Marketplace; on "pay" tag PAY OUT and green coins run Marketplace → Seller. |
| why | On "failure" (red mood) the links turn red dashed, coins red, ✕ on both links; on "expensive" the boxes turn red and shake, tags CHARGED TWICE? / RECORD LOST? / PAID OUT TWICE?. On "Strong" (amber) card WHERE STRONG ANSWERS SPEND THEIR TIME (tag NOT TO SCALE): bar "What can go wrong" grows long (red→amber) on "more"; "Happy path" grows short (cyan) on "happy". |
| clar | The interview clock pops in; CLARIFY lights. CLARIFY · ASK FIRST, tag OUR ASSUMPTIONS. Rows slide in on their words: WHO PAYS WHOM, AND WHEN? / Buyer charged at booking (on "buyer") / SELLER PAID OUT LATER (on "seller"; a coin waits at BOOKING, then moves to LATER); EXTERNAL PROCESSORS? / Card processor for charges / BANK TRANSFERS FOR PAYOUTS (card and bank icons pop); REFUNDS? / Yes: full and partial (FULL, PARTIAL tags, an undo arrow turns). |
| rule | Amber mood. Card THE NON-NEGOTIABLE (red border): "Never charge twice", "Never pay out twice", "Never lose a payment record" slide in on "charge", "pay", "lose", each with a ×2 / LOST box that gets struck through. At the line end the card turns green and tag "= AT-MOST-ONCE MONEY MOVEMENT" pops. |
| est | ESTIMATE lights. ESTIMATE · BACK OF THE ENVELOPE, tag OUR ARITHMETIC. Card BOOKINGS: "1,000,000 a day" on "million", "÷ 86,400 seconds in a day" on "day", "≈ 12 a second" on "twelve" (results shown as said, nothing rolls); a row of 12 dots lights in turn once a second (← ONE SECOND); tag LOW VOLUME, NEXT TO FEEDS OR CHAT. On "hard": card SO THE HARD PART IS… with tiles Throughput (a gauge needle sitting low) and, on "correctness" (green mood), Correctness / UNDER FAILURE glowing; on "throughput" Throughput is struck through and dims; tag SAY THIS OUT LOUD; line MODEST VOLUME · CORRECTNESS UNDER FAILURE IS WHAT MATTERS. |
| d1 | DESIGN lights (neutral). THE WHITEBOARD, tag OUR MODEL ANSWER. Client and API gateway pop, Checkout on "checkout", Payments service on "payments", Idempotency table on "idempotency"; a request dot hops Client → gateway → Checkout → Payments → the table and back; on "relational" the table lights, sub RELATIONAL DB · STRONG. Panel row 1: Checkout → payments (IDEMPOTENCY TABLE · RELATIONAL DB · STRONGLY CONSISTENT). |
| d2 | Processor adapter (PASSES THE KEY ON) pops on "adapter", Card processor (EXTERNAL, dashed) on "card"; on "passing" an amber key token hops Payments → adapter → processor and waits on the link. Row 2: Processor adapter (CALLS THE CARD PROCESSOR · PASSES THE KEY ONWARD). |
| d3 | Ledger (APPEND-ONLY) pops on "money"; a dot runs Payments → Ledger and "+ CHARGE" is appended on "ledger". On "Payouts" Payout worker (SCHEDULED · LATER) and Bank transfers (EXTERNAL) pop; a violet dot runs worker → bank → worker → ledger; on "idempotent" a KEY badge on the worker and "+ PAYOUT" is appended. Rows 3–4: Ledger (APPEND-ONLY RECORDS OF MONEY MOVEMENTS); Payouts, later (A SCHEDULER / WORKER · ALSO IDEMPOTENT). |
| d4 | Event stream pops on "event"; its pills BOOKING, EMAIL, ANALYTICS light on their words; event dots flow Payments → stream, charges keep looping through the board. Row 5: Event stream (AFTER A CHARGE SUCCEEDS → BOOKING · EMAIL · ANALYTICS). |
| scale | SCALE lights. ISOLATION, NOT SIZE. On "split" the charge path glows cyan with flowing links (tag ▲ CHARGE PATH) and the payout path violet (tag ▼ PAYOUT PATH), each with its own dots. On "shard" shard stacks slide out behind the Idempotency table and the Ledger, tags SHARDED. At the line end a CHECK INSIDE badge on Payments. Rows: Split charges from payouts (SEPARATE CHARGE AND PAYOUT PATHS); Shard the key + ledger tables (BY ACCOUNT OR PAYMENT ID); Keep the key check inside (AIRBNB CHOSE A LIBRARY, NOT A SERVICE · LOW LATENCY · ↩ S5E12). |
| fail | FAILURES lights. AS STRIPE AND AIRBNB PUBLISH · ↩ SEASON 5. On "timeout" (red mood) a call goes out, the adapter → processor link turns red dashed, a clock + "?" badge, sub TIMEOUT · CHARGED?. On "Retry" (green) a key token goes out again, tag ↻ SAME KEY, then a green ✓ token comes back, tag ✓ THE STORED RESULT, Payments and the processor green. On "double" (red) ×2 on the Client, two requests race in; on "lease" (green) the table shows LEASED with a pulsing lock and the second request waits beside it (amber, wobbling). Rows: Timeout → retry, same key (THE STORED RESULT COMES BACK · STRIPE · ↩ S5E04); Double click → a lease on the key (THE SECOND WAITS · LEASE LONGER THAN THE RPC TIMEOUT · AIRBNB). |
| saga | On "saga" a green charge reaches the processor, payout worker + bank glow violet; row 3 Charge, then payout: a saga (BOOKING FAILS → REFUND · OR ONE DB TRANSACTION WHERE POSSIBLE). On "fails" (red) the Event stream turns red, its BOOKING pill red, badge ✕ BOOKING. On "refund" (green) a green undo token runs Payments → adapter → processor, tag ↩ REFUND · COMPENSATION, "+ REFUND" is appended to the ledger. On "cost" (amber) the ledger turns amber and a quote card: "an inconsistent state of entities that often required manual intervention" — UBER, 29 SEP 2021 · THE COST OF SAGAS · ↩ S5E07, with a wrench icon. |
| trade | All five phases ✓ (amber mood). SAY IT OUT LOUD · THE TRADE-OFFS. On "strong" STRONG badges on the Idempotency table and Ledger (green); row Strong consistency (THE LEDGER + THE IDEMPOTENCY TABLE). On "eventual" an EVENTUAL badge on the stream, whose pills now light late and out of order; row Eventual consistency (NOTIFICATIONS + ANALYTICS). On "reconciliation" a Reconciliation node (ASYNC REPAIR) pops below the ledger and a green dot keeps walking to it; row Reconciliation as a backstop (ASYNCHRONOUS REPAIR · AIRBNB USES IT TOO · A SECOND LINE OF DEFENCE). |
| intv | Green mood. IN YOUR INTERVIEW: card "Lead with the requirement:" / on "at-most-once": "At-most-once money movement" (large, green); every node turns green in turn and charges flow along the cyan path; at the line end THEN DESIGN AROUND IT: KEYS · LEASES · RETRY RULES. **Poster frame** (0.1 s before the line ends). |
| turn | Amber mood. YOUR TURN, tag PRACTICE QUESTION: "The payout worker crashes after paying, before recording it." A violet dot reaches Bank transfers (✓ PAID), then the worker turns red and shakes (✕ CRASH, CRASHED · RESTARTING with a spinner); the worker → ledger link goes dark red dashed; on "recording" a red dashed ghost entry "PAYOUT ?" blinks in the ledger. "What stops a second payout?" (on "What"); SECOND PAYOUT? flickers under the worker (on "second"); TELL ME IN THE COMMENTS (on "Tell"); after "comments" the green series end card: THAT'S THE SERIES / START AGAIN · S1E01 / You tap Order. What actually happens? |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| "Design checkout for a marketplace. Charge the buyer, pay the seller." | §1 Hook (the question, word for word apart from "the") |
| Every failure is expensive; strong answers spend more time on what can go wrong than on the happy path (the two bars are NOT TO SCALE, no ratio is claimed) | §1 |
| Failure tags CHARGED TWICE? / RECORD LOST? / PAID OUT TWICE? | §2 non-negotiables (never charge twice, never pay out twice, never lose a payment record) |
| Clock phases and minutes: Clarify 4, Estimate 3, Design 10, Scale 6, Failures 4 | §2–§6 headings; phase names as in S7E01/S7E02/S7E03 |
| Buyer charged at booking; seller paid out later | §2, **[ours]**, tagged OUR ASSUMPTIONS |
| Card processor for charges; bank transfers for payouts | §2, **[ours]** |
| Refunds: yes, full and partial | §2, **[ours]** |
| The non-negotiable: never charge twice, never pay out twice, never lose a payment record | §2, **[ours]** |
| "= at-most-once money movement" | §8 ("the requirement is at-most-once money movement") |
| 1,000,000 bookings a day ÷ 86,400 seconds ≈ 12 a second | §3, **[ours]**; tagged OUR ARITHMETIC. Check: 1,000,000 ÷ 86,400 = 11.57, so "about 12" is right. 86,400 = 24 × 60 × 60 |
| Low volume, next to feeds or chat | §3 ("Payments are low-volume compared with feeds or chat") |
| The hard part is correctness, not throughput; say it out loud; "correctness under failure is what matters" | §3, §9 Q1 answer |
| Client → API gateway → Checkout service | §4.1 |
| Payments service with an idempotency table in a relational DB (strongly consistent) | §4.2 |
| Processor adapter calls the external card processor, passing the idempotency key onward | §4.3 |
| Ledger: append-only records of money movements | §4.4 |
| Payouts run later by a scheduler/worker, also idempotent | §4.5 |
| Event stream notifies booking, email and analytics after a charge succeeds | §4.6 |
| Scale is isolation, not size; separate charge and payout paths; shard idempotency and ledger tables by account or payment ID | §5, **[ours]** |
| Keep the idempotency check inside the service: Airbnb chose a library over a separate service, for low latency (↩ S5E12) | §5 |
| Timeout: retry with the same idempotency key; the server returns the stored result if it already succeeded (Stripe, ↩ S5E04) | §6 bullet 1 |
| Double click: a row-level lease on the key makes the second request wait; lease longer than the RPC timeout (Airbnb) | §6 bullet 2 |
| Charge, then payout: a saga with compensations (refund if the booking fails), or one database transaction where possible | §6 bullet 5 |
| Uber, 29 Sep 2021: failures could leave "an inconsistent state of entities that often required manual intervention" (↩ S5E07); voice: "The cost, per Uber: inconsistent states, often fixed by hand." | §6 bullet 5 (quote), §10 (date) |
| Strong consistency for the ledger and idempotency table; eventual consistency for notifications and analytics | §7, **[ours]** |
| Reconciliation jobs: asynchronous repair, which Airbnb also uses; a second line of defence (voice: "a backstop") | §7 |
| In your interview: lead with "the requirement is at-most-once money movement", then design around keys, leases and retry rules | §8 (and §9 recap) |
| Your turn: the payout worker crashes after paying, before recording it; what stops a second payout? | our practice question, built on §2 (never pay out twice), §4.5 (payouts also idempotent) and §6; the answer is not given |
| "That's the series" · Start again · S1E01 "You tap Order. What actually happens?" | the coordinator's brief; S1E01 title from `Series_System_Design_IRL.md` |

Our illustrative labels, no claim: the Buyer / Marketplace / Seller boxes and ₹ coins (no amount), the bar lengths, the
BOOKING → LATER timeline, the 12 dots (they draw "about 12 a second", one second per sweep), "requests a second", the
node names "Payments service", "Processor adapter", "Payout worker", "Reconciliation" (the draft's pieces, our boxes),
the ledger entries "+ CHARGE / + PAYOUT / + REFUND / PAYOUT ?", CHARGE PATH / PAYOUT PATH, SHARDED, CHECK INSIDE,
TIMEOUT · CHARGED?, ✕ BOOKING, ✓ PAID, ✕ CRASH, CRASHED · RESTARTING, SECOND PAYOUT?.

Left out on purpose: UPI (draft status: the NPCI circular is not downloaded); a Stripe date (none in the draft, as
in S5E12); "keep network calls out of database work" (Airbnb's Pre-RPC / RPC / Post-RPC) and "retry 5xx, never 4xx,
same payload, backoff with jitter" (§6 bullets 3–4) as separate beats: S5E12 tells both, and the interview card
keeps them as "keys · leases · retry rules" (§8); "failing closed beats a double charge" (§7), because it is the
answer to S5E12's practice question; the §9 quiz questions.

## Checks (23 Dec 2026)

- **Final:** `out/S7E05.mp4`: 1080x1920, 30 fps, h264 + aac, **87.31 s** (2,619 frames), no page errors. Poster
  `out/S7E05_poster.jpg` = 0.1 s before the end of "intv": the whole board (twelve nodes, all green; ledger entries
  charge / payout / refund) under "At-most-once money movement" and the five ticked phases. It reads well on its own.
- **Voice** (`voice.py --check` primed, then an unprompted read-back line by line, both under the kit lock): the primed
  check heard every line as written. The unprompted read-back heard "Charge than payout" for "Charge, then payout" and
  split "inconsistent" into "in consistent". Both are homophone or spacing differences, so they were not re-voiced (see
  Unsure).
- **Stills before video:** 30 page stills (two per line), then about 25 of the changed beats. Fixed: the interviewer
  bubble ran to three lines and spilled out (the kit's 820 px max-width; now full width, two lines); the strike line
  on "Throughput" missed the word; the ledger entries sat on top of the "Ledger" label and poked out of the node (now
  a right-hand column that only ever adds); the SHARDED badges covered other labels (moved into the gaps beside the
  shard stacks); the "KEY / SAME KEY / STORED RESULT / REFUND" pills covered the adapter's and processor's labels as
  they travelled (now small round tokens, with the words as fixed tags in the free band under the card processor);
  "✕ BOOKING FAILED" covered "Event stream" (now "✕ BOOKING"); the interview card sat empty for about 1 s (its first
  line now enters with the line); in the turn the worker crashed before it paid (now ✓ PAID, then ✕ CRASH).
- **mp4 sheet** (every 2.5 s): every tile shows a different picture, nothing runs past the 70 px margins or out of
  the y 230-1410 band, the captions are never covered, and the footer stays at two lines.
- **Unprompted Whisper on the mp4** (faster-whisper small, no prompt, under the kit lock): the script word for word,
  apart from "check out" for "checkout", "Charge than payout", "in consistent states", "at most once", and "Design,"
  at the start of d1. The full-file pass dropped "Design,"; the line-by-line unprompted pass heard it.
- **Loudness:** ebur128 on the mp4 gives integrated -15.1 LUFS and LRA 2.0 LU.
- **Movement:** something moves at every moment: the typing bubble, coins on the hook links, growing bars, the
  clock hand and phase fills, the booking→later coin, the turning undo arrow, the 12-dot second sweep, the gauge
  needle, request dots hopping link by link, key tokens, appended ledger entries, the event pills, flowing link
  dashes, the waiting double-click dot, the pulsing lock, the refund token, the reconciliation walk, and the crash
  spinner.
- **Counters:** no number rolls. Each one pops whole on its word: 1,000,000 on "million", ÷ 86,400 on "day", and
  ≈ 12 on "twelve".

## Unsure / for a person

- The draft is a v0 backlog draft ("A person must approve"); every Airbnb, Stripe and Uber line comes from the
  draft's §5–§7, not from a fresh read of the posts. Its checklist ("Facts match S5E04, S5E07 and S5E12") is not
  ticked.
- "The cost, per Uber: inconsistent states, often fixed by hand" paraphrases the quote "an inconsistent state of
  entities that often required manual intervention"; the screen carries the exact quote.
- The voice says "a backstop" for the draft's "a second line of defence" (the screen row says both).
- The voice says "never lose a record"; the screen says "never lose a payment record" (§2).
- The source line names "Uber, 29 Sep 2021" without an author or venue, because the draft gives only the title and
  date.
- Whisper hears "Charge, then payout" as "Charge than payout" when it isn't prompted (it hears it right when
  prompted). If a person hears "than" too, reword the line to "Charge before payout is a saga" and re-voice. The
  page anchors to words, so nothing else changes.
- The hook drops "the" from §1's "Design the checkout for a marketplace".
- The practice question is ours; it tests §4.5 ("payouts … also idempotent") and §7 (reconciliation), and its answer
  is deliberately not given.

## Kit ideas (not applied: kit/ is shared)

- Season 7's interview clock is now in S7E02, S7E03 and S7E05; a shared `clock()` helper in the kit would keep it
  identical.
- A `hop()` helper (a dot moving link by link, hidden inside nodes so it never covers a label) would suit every
  whiteboard reel.
