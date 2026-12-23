# S5E02 reel: "Retrying makes it worse" (Amazon: timeouts, retries, backoff with jitter)

Draft: `plan_in_depth/Episodes/S5E02_Amazon_Retries_Backoff_Jitter_DRAFT.md` (draft v0, 2026-12-17).
Sources: AWS Architecture Blog, "Exponential Backoff And Jitter" (2015; updated May 2023); Amazon Builders' Library,
"Timeouts, retries, and backoff with jitter" (5 Dec 2019).
As of: "2015, 2019 and the May 2023 update", exactly as the draft has it. The blog's author and exact date are
unconfirmed in the draft; the user decided they stay as the draft has them until their own review.
Footer: "AWS Architecture Blog, “Exponential Backoff And Jitter”; Amazon Builders' Library." The Library article's
title is left out of the footer because with it the footer ran to three lines; the scenes name each source in
their kickers ("Amazon Builders' Library · 2019", "AWS Architecture Blog · 2015").
Voice: Kokoro af_heart, speed 1.05. 18 lines, 236 caption words, voice 89.1 s.

S5E04 (Stripe) already showed a 2ⁿ backoff timeline and a jitter spread. This reel goes deeper instead: the 243x
multiplication through layers, timeouts picked from a latency percentile, retrying at one layer, the *capped*
backoff, the blog's own finding that backoff alone still clusters, the 100-client result and the variant ranking.

## Shot list (line id -> what is on screen)

| line | voice | screen |
|---|---|---|
| hook1 | A server slows down. Calls fail. Every client tries again. | ONE SERVER · MANY CLIENTS. Our drawing: one Server box with a LOAD meter, eight client boxes, cyan calls travelling up. "slows": meter climbs amber, tag SLOW. "fail": server red, tag CALLS FAIL, arriving calls bounce off red with an ✕. "tries again": an amber ↻ badge pops on every client and each fires an amber retry at the same instant (problem mood) |
| hook2 | Now it gets its normal load plus every retry, all at once. It falls over. | Legend "● NORMAL LOAD ● EVERY RETRY"; a second retry wave leaves every client together (a horizontal line of amber dots), tag ALL AT ONCE; meter overflows past its track in red, the server shakes; "falls over": the server box tips and drops, stamp FALLS OVER, every arriving call now fails |
| ask | The interviewer asks: a call to another service fails. Now what? | Amber INTERVIEWER bubble types "A call to another service fails. Now what?"; below, Your service → Another service with a call travelling; on "fails" the link turns red dashed, ✕, the far box red (amber mood) |
| you | You say: retry at once, and wait as long as it takes. Sounds right. Here's where the round slips away. | YOU bubble types "Retry at once. Wait as long as it takes."; code card "// the naive client / on failure → retry immediately ↻ / on slow → wait as long as it takes ·····" (draft §3), rows light on their words; ✓ SOUNDS RIGHT; "slips": both rows struck through, bubble border red, stamp MAKES IT WORSE (problem mood) |
| stack | Amazon's Builders' Library: five layers, each retrying three times. | AMAZON BUILDERS' LIBRARY · 2019, tag "as the library describes". Stack: Client → Service A → B → C → D → Database, each link with a "↻ retry ×3" badge; column "calls reaching each layer ↓": 1 at Client, 3 at Service A (on "three") with three dots; tag OUR ARITHMETIC |
| mult | The database starts failing: its load goes up 243 times. Unlikely to ever recover. | "failing": Database box red; 9, 27, 81 appear layer by layer with that many dots (strips), amber calls flowing down the links, more lanes lower down; on "243" the red 243 lands and 243 red dots pile up beside the database; "3 × 3 × 3 × 3 × 3 = 243" + OUR ARITHMETIC; quote card "…making it unlikely to ever recover." Amazon Builders' Library. **Poster** (t ≈ 30 s) |
| waves | And when clients all retry at the same moment, the retries come in waves. | EVERY CLIENT, THE SAME MOMENT. Card: ten client lanes; a sweep reveals every client's retry ticks lined up in the same four columns; tag IN WAVES; chart "calls reaching the server": four red spikes past a dashed "what the server can take" line, ✕ over each, silence between; quote "If errors are caused by load, retries can be ineffective if all clients retry at the same time." Amazon Builders' Library |
| name | Amazon's fix: timeouts, retries, and backoff with jitter. | AMAZON'S FIX · THREE TOOLS, "as the sources describe". Three rows slide in on their words: Timeouts (stopwatch hand turning) "the most time a client waits"; Retries (spinning loop) "try again, at one point in the stack"; Backoff + jitter (bars wiggling) "wait longer each time · at a random moment", turns green on "jitter". Tag OUR ANALOGY: "A stuck shop door: knock, wait longer each time, and don't all knock at once." (fix mood) |
| tmo | Give every remote call a timeout, picked from latency: say, 0.1% false timeouts. | 1 · TIMEOUTS, tag "on any remote call". Client — Service (gear turning), "connect + request" timer bar fills; on "timeout" it runs out: link red, ✕, tag "timed out · the client moves on" (before it: "waiting forever holds memory, threads, connections"). Card PICK IT FROM LATENCY, tag "our sketch of a latency curve": a latency histogram grows; a dashed TIMEOUT line slides in from the right to sit in the tail; the tail beyond it turns red; on "0.1%": "0.1% false timeouts" + AN EXAMPLE, arrow to the red tail; "Choose a false-timeout rate, then use that percentile." |
| one | Retry at one layer, not all five. Back off: wait longer after each failure, up to a cap. | 2 · RETRY AT ONE LAYER: Client A B C D DB in a row, "↻ ×3" under each link; on "one" four badges are struck and fade, the Client's turns green; "ONE POINT IN THE STACK, NOT EVERY LAYER". Card 3 · CAPPED EXPONENTIAL BACKOFF "multiply the wait after each failure, up to a maximum": a red ✕ per failed try, then a wait bar, each taller than the last; a dashed CAP line brightens on "up to"; the fifth bar shows its uncapped height as a dashed ghost and stops at the cap, the rest stay flat at the cap; a white marker rides the current bar |
| sim | AWS simulated it. Backoff alone helped a little. Calls still came in clusters. | AWS ARCHITECTURE BLOG · 2015, tag "AWS's simulation", "MANY CLIENTS UPDATING ONE ROW · 10 MS MEAN NETWORK DELAY". Card BACKOFF ONLY, quote "helps a small amount, but doesn't solve the problem": a sweep draws calls over time as red clusters with empty stretches; labels CLUSTER and SILENT GAP. Tag "our sketch, not the blog's data" (neutral mood) |
| jit | Add jitter, a random part of each wait, and spikes spread to a nearly constant rate. | Card A slides up and dims; card BACKOFF + JITTER, quote "spread out the spikes to an approximately constant rate": the sweep draws an even, low green trickle that ends sooner; "“THE GAPS ARE GONE”" (fix mood) |
| res | For 100 clients updating one row, jitter cut calls by more than half. | THE RESULT, "AWS's simulation": a 10 × 10 grid of client dots lights on "100", "100 contending clients"; One row box; calls fly from the grid to the row, amber, then green and half as many streams after "cut"; card "More than half / fewer calls, with jitter": NO JITTER bar full, WITH JITTER bar shrinks and fades out at a dashed ½ mark; card THE BLOG'S COMPARISON "✓ Full jitter ✓ Decorrelated jitter / Equal jitter: slower · No jitter: “the clear loser”" |
| cost1 | The cost: some calls succeed later. And timeouts are a guess. | THE COST (amber mood). Card "Some calls succeed later", tag OUR READING: ✕ wait ✕ longer wait ✕ longer wait → ✓ SUCCESS, LATER; "backoff makes some retries wait longer, by design". Card "Timeouts are a guess": a slider TOO LOW ↔ TOO HIGH ("reduces its usefulness"), the knob wobbles on "guess" |
| cost2 | Too low, and small backend latency can turn into a complete outage. | Knob slides to TOO LOW and turns red; chain: “small backend latency” → TIMEOUTS FIRE · NEEDLESS RETRIES → CAN TURN INTO → a complete outage (red, shakes) |
| iyi | In your interview: time out every call. Retry idempotent calls at one layer. Back off, with jitter. | IN YOUR INTERVIEW, "Your design calls other services:"; three rows tick on their words: Time out every remote call (say how you'd pick it: a latency percentile) · Retry idempotent calls (at one layer · a small number of times) · Capped backoff + jitter (waits grow · clients spread out); then "Retries not enough? Circuit breakers · S5E03" (neutral mood) |
| turn1 | Your turn. Every server runs a cleanup job at midnight. No retries. | YOUR TURN, tag PRACTICE QUESTION · OURS. Six Server boxes "cleanup job", their clock hands spin round to 12; a big clock ticks 23:59:57 → 00:00:00 on "midnight", every server lights amber "00:00 · ON"; "same job · same schedule · every server"; tag "↻ retries (struck): none" (amber mood) |
| turn2 | Does it still need jitter? Tell me in the comments. | The clock fades; "Does it still need jitter?"; YES? / NO? flicker; TELL ME IN THE COMMENTS; NEXT EPISODE · S5E03 "Stop calling the thing that's down". Answer not given |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| A struggling server; some requests fail; every client tries again; it gets its load plus the retries at the same moments; it falls over | §1 Hook |
| Naive answer: retry immediately on failure; wait as long as it takes when slow | §3 (quoted rule) |
| Amazon Builders' Library, 2019 | §10 sources (5 Dec 2019) |
| Five layers, each retrying three times; the database starts failing; its load goes up 243x | §2 table, §4 bullet 3 |
| "…making it unlikely to ever recover" | §4 bullet 3 (quote) |
| 1, 3, 9, 27, 81, 243 per layer and "3 × 3 × 3 × 3 × 3 = 243", tagged OUR ARITHMETIC | §4 [ours, arithmetic] and its visual note (3, 9, 27, 81, 243) |
| Client → Service A → B → C → D → Database with "retry ×3" on every link | §3 diagram, with one more service (D) so that five layers retry, as §4's 3⁵ needs (§3 draws four links) |
| Retries that fire at the same moment arrive in waves; quote "If errors are caused by load, retries can be ineffective if all clients retry at the same time." | §4 bullet 4 |
| Waiting forever holds memory, threads and connections | §4 bullet 1 |
| Three tools Amazon names: timeouts, retries, backoff (plus jitter) | §2 table |
| Timeout = the most time a client waits; on any remote call; connect + request | §5 tools, §6 Builders' Library practices |
| Pick the timeout from latency: accept a false-timeout rate, e.g. 0.1%, and use that percentile; "an example" | §2 table (0.1%), §5 tools |
| Retry at one point in the stack, not every layer | §5 tools, §6 |
| Capped exponential backoff: multiply the wait after each failure, up to a maximum | §5 tools |
| Jitter: randomness in the wait, to "spread out the spikes to an approximately constant rate" | §5 tools (quote) |
| AWS Architecture Blog, 2015; the simulation: many clients updating one row, 10 ms mean simulated network delay | §6 (2015 blog's simulation), §10 |
| Backoff alone "helps a small amount, but doesn't solve the problem"; calls still arrive in clusters | §6 bullet 1 |
| With jitter "the gaps are gone" | §6 bullet 2 |
| For 100 contending clients, jitter cut calls by more than half | §2 table, §6 bullet 2 |
| Full and Decorrelated jitter win; Equal jitter slower; no jitter "the clear loser" | §6 bullet 3 |
| Some calls succeed later (backoff makes a retry wait longer), tagged OUR READING | §7 bullet 1 [ours] |
| Timeouts are a guess; too high "reduces its usefulness"; too low causes needless retries and can turn "small backend latency" into a complete outage | §7 bullet 2 |
| Interview: timeout on every remote call and how you'd pick it; retry idempotent operations at one layer, a small number of times; capped backoff with jitter; circuit breakers (S5E03) when retries aren't enough | §8 points 1-4 |
| Shop door: "knock, wait longer each time, and don't all knock at once", tagged OUR ANALOGY | §5 heading and analogy, [ours] per §10 |
| Your turn: every server runs a cleanup job at midnight, no retries: does it still need jitter? Tagged PRACTICE QUESTION · OURS; answer not given (the draft's answer: §6, jitter even for scheduled work, since periodic jobs cause bursts too) | ours, built on §6 |
| Next episode S5E03 "Stop calling the thing that's down" | S5E03 draft title |

Our own drawings that carry no claim: the server, its LOAD meter and the eight clients in the hook; "Your
service / Another service"; the latency histogram (tagged "our sketch of a latency curve"); the cut line's
position; the backoff bar heights (doubling to show "multiply", no numbers on them); the two simulation charts
(tagged "our sketch, not the blog's data"); the 10 × 10 client grid (the 100 is the draft's); the "with jitter"
bar, which only shows "less than half" (it fades out at a ½ mark, no exact value); the slider; the clocks and
the "same job · same schedule" line in the question; "what the server can take".

Left out on purpose: the SDK note (most AWS SDKs support backoff and jitter in standard or adaptive retry modes,
§6, May 2023 update) and the 20 ms TLS timeout story (§6), both for time; "retries are selfish" (§4); the N²
contention caveat (§7 bullet 3); side effects / idempotency beyond the checklist row (covered in S5E04); jitter
for cron jobs (§6), because it is the answer to the closing question.

## Checks (23 Dec 2026)

- **Final:** `out/S5E02.mp4`: 1080x1920, h264 30 fps + aac, **89.1 s** (2,673 frames), no page errors. Poster
  `out/S5E02_poster.jpg` = t ≈ 30 s (just after "recover"): the stack, 1 → 3 → 9 → 27 → 81 → 243, the 243-dot
  pile, the equation and the quote. It reads on its own.
- **Voice:** Kokoro af_heart, speed 1.05. Round 1 was 245 words / 91.1 s (over 90): trimmed 9 words and five pauses.
  Round 2: 236 caption words, 89.1 s. `voice.py --check` (primed): every line heard as written in both rounds.
- **Stills before video:** 26 page stills across every beat (tiled with `_tools/tile.py`), then 12 more after fixes.
  Fixed: the footer ran to three lines (source shortened); the "clients" label sat under a retry badge; the
  stack's kicker ran into its tag, and "RELATIONAL" ran into the 243; the waves chart's "what the server can
  take" label was covered by a spike; the TIMEOUT label clipped at the card edge and then sat on the 0.1% block;
  the ask beat's lower half was empty (added the failing call between two services); the simulation's lower
  half was empty for ~5 s (card A now starts centred and slides up when the jitter card arrives); the question's
  server boxes cut off their clocks, and the lower half was empty during turn1 (added a clock ticking to
  00:00:00).
- **After the first render:** the mp4 sheet (every 2.5 s) showed a different picture in every tile, with no blank
  stretch. A frame pulled at 56.1 s showed the jitter card covering the bottom of card A for a few frames as it
  slid up. Card A now finishes its slide before card B fades in (checked in stills at 55.75, 56.0 and 56.3 s),
  and the reel was re-rendered to the same file. Nothing else changed.
- **Unprompted read-back** (faster-whisper small on the mp4, no prompt, under the kit lock): the whole script word
  for word except "its load" → "Slowed", "each wait" → "each weight", "Your turn" → "For turn", plus "timeout"
  for "time out" and "Builders" without the apostrophe. The primed check heard all of them right and the captions
  show the text, so I left them (see Unsure).
- **Loudness:** ebur128 on the mp4: integrated -15.0 LUFS, LRA 1.9 LU.

## Unsure / for a person

- As of: the footer says "as of 2015, 2019 and the May 2023 update", exactly as the draft. The blog's author and
  exact date are not confirmed (draft checklist); left as the draft has them, by the user's decision.
- The footer drops the Builders' Library article title to stay at two lines.
- "Service D" is added to the §3 diagram so that five layers retry (3⁵ = 243). The draft's §3 picture shows
  four links; its §4 text says "five-deep stack, each retrying three times".
- Which single layer keeps its retries is not in the draft; the reel shows the client's, without saying it.
- The interviewer's question "A call to another service fails. Now what?" is ours; the draft frames the
  interview in §8 but gives no exact question.
- "AWS simulated it" voices the draft's "AWS's simulation" (§2); the post is on the AWS Architecture Blog.
- The draft is v0; its checklist (re-trace every claim to the sources) is not ticked.
- Unprompted Whisper heard "The database starts failing: its load goes up…" as "…failing. Slowed goes up…".
  The primed check was right, and the captions say "its load". If a listener stumbles there, re-voice mult as
  "…failing, and its load goes up 243 times" (the round-1 wording) and re-render.
- 89.1 s is inside 60-90 s but near the top, and 236 words is over the kit's 150-220 guide (S5E01: 232, S5E04: 234).

## Kit ideas (not applied: kit/ is shared)

- `.src` runs to three lines with two long source titles at 21 px; a kit option for a smaller footer, or a
  `sourceShort` field, would let two-source episodes keep both titles.
- A `tile.py`-style helper (stills -> one contact image) saved a lot of image reads here; worth a kit command
  (`render.py stills ... --tile`).
