# S3E03 reel: Zomato and Kafka, "Don't make the customer wait for the kitchen" (message queues)

Draft: `plan_in_depth/Episodes/S3E03_Zomato_Kafka_Async_Queues_DRAFT.md` (draft v0, 2026-12-17).
Source: Zomato Engineering, "A Tale of Scale: Behind the Scenes at Zomato Tech for NYE 2023", 29 Feb 2024.
As of: 31 Dec 2023 (the night described).
Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 222 caption words, voice.wav 83.1 s.

Narration: second person; the draft's §1 hook (does "Order placed" wait for the tablet, the rider, the
SMS, the dashboards?), the §3 naive chain as the YOU answer, the §4 break, the §5 kitchen-rail analogy,
the §6 typical flow (labelled ours), the §6 post quotes, two §7 costs, the §8 checklist, and a twist that
tests §7's retry point (asked, not answered).

Different from S1E01 (same post): S1E01 gave Kafka one beat ("450+ million a minute", a pipe). This reel
is the whole queue idea: the chain's summed wait, one slow consumer hanging every order, the rail,
publish-and-reply, per-consumer backlogs absorbing a spike, chaos tests on slow dependencies, and the
two costs (placed isn't done; duplicate delivery). The per-second figure (7.5 million) is new here.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | ONE ORDER · FOUR JOBS. Our phone drawing ("Dinner × 1"); a finger taps **Place order**, the button goes "Placing…", a spinner turns. Four job cards pop as they are said: Restaurant (TABLET BEEPS), Rider (GETS FOUND), SMS (GOES OUT), then Analytics (DASHBOARDS); request dots keep running from the phone to each. "WAIT FOR ALL FOUR?" |
| ask | Amber INTERVIEWER bubble types: Should "Order placed" wait for all of that? Phone, Order service and the four numbered services (1 Restaurant, 2 Rider, 3 SMS, 4 Analytics) build below. |
| you | Cyan YOU bubble types: Yes. Call each service in turn, then reply. A dot goes out and back to 1, 2, 3, 4 in turn (each lights), then the reply reaches the phone (ORDER PLACED). Tag THE REPLY WAITS FOR ALL FOUR. |
| stat | ZOMATO · NEW YEAR'S EVE 2023 + AS PUBLICLY DESCRIBED. Card: 8,400 counts up, "orders per minute, at the peak"; tag 300+ MICROSERVICES. |
| kafka | Card: 450M+ counts up, "Kafka messages per minute", messages streaming through it; tag 5.6 GBps PEAK. Card OUR ARITHMETIC: 450,000,000 ÷ 60 s, ≈ 7.5M messages every second (shown as said, no rolling), a 1 S ring sweeping. |
| chain | Problem mood. WHERE THE CHAIN BREAKS + OUR EXPLANATION. Phone spinner; YOUR WAIT bar fills segment by segment (RESTAURANT, RIDER, SMS, ANALYTICS; no durations); "= every step, added up". |
| hang | Analytics' segment turns red-striped and keeps growing, squeezing the others; phone: "Still placing…"; tag ANALYTICS: SLOW · NOT NEEDED FOR YOUR ORDER; ORDERS BEHIND YOURS pile up, each on its own spinner, turning red; stamp EVERY ORDER HANGS. |
| name | Fix mood. THE FIX: card THIS IS CALLED / A message queue / ASYNCHRONOUS WORK. NOW card (Save the order, ✓ Order placed, THEN REPLY); LATER card (Restaurant, Rider, SMS, Analytics, each QUEUED). |
| kitchen | LIKE A KITCHEN + OUR ANALOGY. "You · at the table"; the waiter walks to the rail, pins your (blue) ticket, walks right back: "Your order is in." Three cooks take tickets off the rail at their own pace; the third (SLOW TODAY) falls behind and its tickets wait: WAITING · NOT LOST. |
| flow | ANSWER NOW, THE REST LATER + OUR SKETCH · A TYPICAL FLOW, NOT ZOMATO'S. Phone, Order service, Database; a dot saves the order (SAVED ✓), one "order placed" event drops into the event stream and stays there, the reply reaches the phone (✓ PLACED); tag ONLY WAITS FOR THE SAVE. |
| subs | Restaurant, Rider, SMS, Analytics join under the stream as named, the event travels down to each; each reads at its own rate. SPIKE: the stream thickens, each one's backlog (stacked chips) grows, then drains at its own pace (analytics last); tag A SPIKE WAITS · THEN DRAINS. Poster frame. |
| zomato | WHAT ZOMATO'S POST SAYS + AS PUBLICLY DESCRIBED · NYE 2023. Quote card "the backbone of our event-driven architecture", ZOMATO ENGINEERING, ON KAFKA; "backbone" glows, a line of messages runs under it; tags 450M+ MSGS / MIN, 5.6 GBps PEAK, 300+ SERVICES. |
| chaos | CHAOS TESTS card: Upstream (a dependency) with a response-time meter filling green → red, labelled "unrealistically high response times"; KILL SWITCH flips → DEGRADED MODE; THE CHECK: Slow services must not take down the core (border lights on "core"). |
| cost | Amber. WHAT IT COSTS + OUR EXPLANATION. Card "Placed" isn't "done": ✓ Order placed, then a spinner types "Waiting for the restaurant to accept…", SHOW PROGRESS HONESTLY. Card Same event, twice: an event goes to a Consumer, the consumer crashes (✕, CRASHED), RETRY, the same event arrives again (SAW IT TWICE); "Handlers must be safe to repeat · IDEMPOTENCY · SEE S5E04". |
| tips | IN YOUR INTERVIEW · "One request, many follow-ups?" Three rows tick on the words: Split now from later (WHAT MUST FINISH BEFORE THE REPLY?) · Queue the rest (A QUEUE OR LOG BETWEEN THE TWO) · Slow or failing consumer? (BACKLOG GROWS, THEN DRAINS · RETRY); a quiet event stream runs below. |
| turn | Amber. YOUR TURN + WHAT IF. Card: The SMS service crashes and gets the same event twice. An event reaches the SMS service, a text lands on the phone ("Order placed ✓"); the service crashes (✕); the same event arrives again, a second identical text appears with an amber "?". "How do you avoid a second text?"; COMMENT YOUR ANSWER; NEXT EPISODE · S3E05 "How do you say *slow down*?" |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| You order; the tablet beeps, a rider is found, an SMS goes out, the dashboards update; should "Order placed" wait? | §1 Hook |
| Naive answer: the order service calls restaurant, rider, notification (SMS), analytics one after another, then replies | §3 (text + diagram note) |
| Zomato, New Year's Eve 2023, as publicly described | header (anchor), §6 "as publicly described" |
| 8,400 orders per minute at the peak | §2 |
| 300+ microservices (tag) | §2, §6 |
| Over 450 million Kafka messages per minute ("450M+") | §2, §6 |
| 5.6 GBps peak (tag) | §2 ("total peak throughput of the Kafka clusters"), §6 |
| ≈ 7.5 million messages a second (450,000,000 ÷ 60) — OUR ARITHMETIC tag | §4 **[ours]** |
| In a chain you wait for the sum of every step | §4 **[ours]** → OUR EXPLANATION tag |
| One slow step, even analytics (nothing to do with the user), and the order hangs | §4 **[ours]** + §4 visual note (analytics turns slow, spinner keeps spinning) |
| Orders behind yours pile up ("every order hangs") | §1 ("one slow tablet would freeze everyone's orders"), §4 |
| Message queue; answer now, do the rest later; asynchronous work | §5 concept line ("answer the user now, do the rest in the background"), header Concept |
| Kitchen: waiter pins a ticket on the rail and comes straight back ("Your order is in."); cooks take tickets at their own pace; a slow cook's tickets wait on the rail, not lost | §5 analogy → OUR ANALOGY tag |
| Order service saves the order, publishes one "order placed" event, replies; "Order placed" only waits for the save | §6 **[ours, a typical flow]** + §5 pattern → OUR SKETCH · NOT ZOMATO'S tag |
| Restaurant, rider, notification (SMS) and analytics each consume it independently, in their own time | §6 [ours] flow, §5 pattern bullet 2 |
| A spike queues, then drains (backlogs grow, consumers catch up) | §5 pattern bullet 3; §6 visual note (a backlog counter per service) |
| The post calls Kafka "the backbone of our event-driven architecture" | §2 note, §6, §9 Q1 |
| Chaos tests injected "unrealistically high response times" from upstream services, triggered kill switches into degraded mode, to check slow dependencies don't take down core functions | §6 bullet 3 |
| "Placed" isn't "done"; show progress honestly ("waiting for the restaurant to accept") | §7 bullet 1 **[ours]** → OUR EXPLANATION tag |
| Retries can deliver an event twice; handlers must be safe to repeat (idempotency, S5E04) | §7 bullet 2 **[ours]**, §5 pattern bullet 4, §9 Q3 |
| Interview checklist: split now from later; put a queue or log between; say what happens when a consumer is slow (backlog grows, then drains) or fails (retry) | §8 items 1–3 |
| Twist: the SMS service crashes and gets the same event twice; how do you avoid a second text? | tests §7 bullet 2 / §9 Q3; asked, not answered |
| Next: S3E05 "How do you say *slow down*?" (S3E04 is a backlog episode, skipped) | S3E05 draft title |
| Footer: "Simplified, based on public sources, as of 31 Dec 2023. Zomato Engineering, …, 29 Feb 2024." | §10 |

Our own pictures, not claims: the phone, the job cards, the wait bar (segment lengths illustrative, no
durations), the pile of waiting orders (count illustrative), the kitchen, the backlog chip stacks (no
numbers), the response-time meter (no axis), the backbone line. The 8,400 and 450M+ cards count up from
the start of their own line (as in S1E01); the arithmetic result (≈ 7.5M) is shown only as said, never
rolling.

Not used: §7 bullet 3 (Kafka itself is one more critical system to run) and §7's "ordering is only
guaranteed within a partition" (both kept out for time; the twist stays on duplicates); §8 item 4 (say how
the user sees progress: covered on screen by the "placed isn't done" card, not in the checklist); the §5
queue-vs-log table (only "a queue or log" in the checklist); "a spike hits every downstream service at the
same instant" (§4, not voiced). No logos; "Zomato" and "Kafka" in plain type only. Swiggy's post not used
(the draft forbids it).

## Checks

- `voice.py --check`, round 1: 16 lines, 222 words, 83.1 s; every line heard as written (digits come
  back split, e.g. "8 ,400": Whisper's tokens, the words are right). No rewording needed.
- Stills of all 30 beats looked at before any video. Fixed:
  - "ORDER PLACED" ran past the phone node in the interview diagram: node widened;
  - "SAVE · PUBLISH · REPLY" ran past the Order service node into the Database: sub now FRONT SERVICE;
    the flow phone's "✓ ORDER PLACED" overflowed: now "✓ PLACED";
  - "A SERVICE YOU CALL" overflowed the Upstream node: now A DEPENDENCY;
  - the ANALYTICS: SLOW tag wrapped to two lines: moved to its own full-width line, the pile moved down;
  - WAITING · NOT LOST wrapped: moved left;
  - the consumer crash in "Same event, twice" never showed (its window was zero seconds): re-timed to
    deliver → crash → retry → deliver again;
  - the ✕ marks covered the node titles: now badges on the cards' corners;
  - the event chip slid over the Consumer title: it now stops at the card's edge.
  9 changed beats re-checked in stills.
- Full render (one pass, no `--half`): see "Final render" below.

## Final render

(filled in after the render)

## Unsure

- 222 caption words, two over the brief's 150–220; the voice is 83.1 s, inside 60–90 s, so I kept it.
- "Over 450 million … about 7.5 million a second": the draft's own [ours] figure is 450 million ÷ 60;
  the screen shows 450,000,000 ÷ 60 s under OUR ARITHMETIC, and "450M+" on the stat card.
- Voice says "SMS" where the draft's chain says "notification service"; the hook in §1 names the SMS.
- The chaos-test beat says the tests were "to check the core survived" (the draft: "to check that slow
  dependencies don't take down core functions"); the screen states the check, not a result.
