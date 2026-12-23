# S7E02 reel: "Design a chat system" (a full interview walkthrough, anchored in WhatsApp)

Draft: `plan_in_depth/Episodes/S7E02_Design_A_Chat_System_WhatsApp_DRAFT.md` (draft v0, 2026-12-17).
Source line: Rick Reed, “That's ‘Billion’ with a ‘B’: Scaling to the next level at WhatsApp”, Erlang Factory SF
(draft §10). As of: 7 Mar 2014 (draft §10). The footer adds "Walkthrough and arithmetic: ours" (draft header + §10).
Voice: Kokoro `af_heart`, speed 1.05. 15 lines, 225 caption words, voice 88.9 s. `say` respelling: "2014" -> "twenty fourteen" (the captions show
the text). Next card: S7E03 "Design video streaming: the delivery side".

## Order and how it is built

Season 7 adds no new concept, so the reel plays one interview, phase by phase, while one whiteboard grows. An
**interview clock** sits at the top from the plan line to the end: S7E01's five phases with their minutes
(CLARIFY 4 · ESTIMATE 3 · DESIGN 10 · SCALE 6 · FAILURES 4, the minutes in the draft's §2–§6 headings). The active
phase glows cyan and fills left to right while its lines play; finished phases turn green with a ✓; the clock hand
sweeps the whole time. The minutes are never added up on screen (no 27).

Hook: the interviewer types "Design a messaging app like WhatsApp." (§1) over a plain, generic chat screen of our
own (no WhatsApp look: navy bubbles, a contact "Sam") where messages keep arriving → the plan: a full 45-minute
answer, phase by phase, on the clock, checked against what WhatsApp showed in 2014 (§1) → **Clarify**: our
assumptions (§2, tagged OUR ASSUMPTIONS), each shown on the chat screen as it is said → **Estimate**: the talk's
2014 figures (§3, slide 4), our per-second arithmetic (tagged OUR ARITHMETIC), the talk's peaks, our reading of
out > in, then 147M connections as the number that sizes the chat tier → **Design** on the whiteboard (§4, tagged
OUR MODEL ANSWER): phones with persistent connections to chat servers, a session map, the send path online and
offline (offline storage + push), then group service, media (mms) + object store, a message ID, Account and
Profile; "the talk's System Overview slide shows the same families" → **Scale** (§5): traffic ×10 → our arithmetic
to ~1,500 chat servers; the bottleneck the talk names (writing to mailboxes) and its write-back cache → **Failures**
(§6): a chat server dies, users reconnect elsewhere, the session map updates, undelivered messages wait in offline
storage, a resend with the same ID is dropped → **the trade-off to say out loud** (§7) with the talk's own 2/22
outage (§6) → in your interview (§9 recap) → your turn (a fan-out question built on §2 and §7; not answered).

Callbacks, silent and short: "↩ S3E08" on the persistent connection row, "↩ S5E04 · idempotency" on the resend
row (the draft header and §4/§6 cite both).

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook | SEASON 7 · INTERVIEW MASTERY, tag A FULL WALKTHROUGH (amber mood). Amber INTERVIEWER bubble: a caret blinks, then types "Design a messaging app like WhatsApp." on "design". Our generic chat screen rises in: "Landed?", "Just now", "Dinner tonight?" pop in. |
| plan | "On my way" arrives (✓ sent), the input bar types "Bring the…", "Bring the photos" arrives. Card THE PLAN: "A full 45-minute answer" (on "full"), "phase by phase, on the clock" (on "phase"), tag CHECKED AGAINST + "what WhatsApp showed in 2014: Rick Reed's talk" (line end). The interview clock pops in, segment by segment, on "phase"; the clock icon pops and its hand starts sweeping on "clock". The season kicker fades. |
| clar | CLARIFY lights and fills. The chat screen slides up. CLARIFY · ASK FIRST, tag OUR ASSUMPTIONS. Rows slide in on their words, the current one glowing: One-to-one + groups (GROUPS UP TO A FEW HUNDRED) — the chat turns into "Trip group"; Offline delivery (STORE, DELIVER LATER) — an amber banner "OFFLINE? STORED, DELIVERED LATER"; Receipts (SENT · DELIVERED · READ) — "✓ sent" → "✓ delivered" → "✓ read" under "On my way"; Media (IMAGES, VOICE · SEPARATE PATH) — an image bubble arrives; Order (IN ORDER, PER CONVERSATION) — amber numbers 1…6 pop beside the bubbles in turn; at the line end, Scale (HUNDREDS OF MILLIONS DAILY). |
| est1 | ESTIMATE lights (CLARIFY ✓). THE TALK'S NUMBERS. Cards MESSAGES IN / MESSAGES OUT, "a day", with dim dashes; tag WHATSAPP · 2014 · SLIDE 4 pops on "2014"; "19B" pops in at its final value on "nineteen", "40B" on "forty" (no counting). |
| est2 | Card OUR ARITHMETIC · ON AVERAGE: "19B ÷ 86,400 s" → "≈ 220K/s in" pops on "two"; "40B ÷ 86,400 s" → "≈ 460K/s out" pops on "four" (results shown as said, no rolling sums). At the line end: THE TALK'S PEAKS: 342K IN · 712K OUT PER SECOND, then OUT > IN: ONE MESSAGE → SEVERAL DEVICES OR MEMBERS · OUR READING. |
| conn | The cards above dim. Card CONNECTIONS OPEN AT ONCE; tag THIS, NOT MESSAGES, SIZES THE CHAT TIER on "size"; "147M" pops in at its final value on "hundred" (no counting); a field of 75 phone dots lights one by one and stays lit, pulsing. |
| dsgn | The estimate cuts straight to the board. DESIGN lights. THE WHITEBOARD, tag OUR MODEL ANSWER. Phone A, Phone B pop; two chat servers (CHAT 1, CHAT 2) pop on "chat"; on "persistent" the phone–server links turn cyan and flow; row 1 A PERSISTENT CONNECTION (WEBSOCKET OR LONG-LIVED TCP · ↩ S3E08). On "session" the Session map pops between them (A → chat 1, B → chat 2), dashed links to both servers; row 2 A SESSION MAP (WHICH CHAT SERVER HOLDS WHICH USER). |
| send | Phone B shows ONLINE. A message dot goes Phone A → chat 1 ("recipient"); a ping asks the map, "B → chat 2" lights ("online"); on "forward" the dot arcs to chat 2 and on to Phone B (✓). Row ONLINE → FORWARD IT. On "Offline?" Phone B goes dashed and dim, OFFLINE, the map says "B → offline"; a second message goes to chat 1; on "store" Offline storage (MAILBOXES) pops and the dot goes down to it (+1); on "push" Push (NOTIFICATIONS) pops, an amber dot runs Offline storage → Push → Phone B, a bell lands on Phone B. Row OFFLINE → STORE + PUSH. |
| rest | On "groups" Group service (FANS OUT) pops, three dots fan out of it; row 3. On "media" Media (mms) → Object store; row 4 (THE MESSAGE CARRIES A REFERENCE). On "message" a chip "msg · conv 7 · #42", ORDER + DE-DUPLICATION; row 5. Account and Profile pop; ✓ THE TALK'S SYSTEM OVERVIEW SLIDE SHOWS THE SAME FAMILIES. |
| scale | SCALE lights. Phone B is back online; traffic dots stream on both persistent connections. "×10" badges on both phones on "ten"; card OUR ARITHMETIC · TRAFFIC ×10: "147M × 10 = 1.47B connections" (on "ten"), "÷ about 1M per server" and the chat servers become stacks (on "million"), THE TALK: ~150 CHAT SERVERS AT ~1M PHONES EACH, "≈ 1,500 chat servers" + a "≈1,500" badge on the stack (on "fifteen"). |
| bott | Red mood on "bottleneck": Offline storage turns red, I/O BOTTLENECK, shaking; a queue of red dots piles up on its link. Card AS THE TALK PUTS IT: “I/O bottleneck writing to mailboxes” (red), Most messages “picked up very quickly” (on "most"); on "write-back" (green mood) a WRITE-BACK CACHE pill drops onto the link, the queue drains into it, storage turns green; "Write-back cache · variable sync delay"; on "absorb" It “can absorb overloads” (the voice says the talk's phrase). A delivery dot runs on to Push and Phone B. |
| fail | FAILURES lights. On "dies" (red mood) chat 1 turns red with ✕, shakes, its link to Phone A goes red and broken; stamp CHAT 1 DIES. On "reconnect" (green mood) chat 1 falls away, CHAT 3 takes its place, the link re-forms, the map row turns green "A → chat 3"; rows 1 Users reconnect to another server, 2 The session map updates, 3 Undelivered: still in offline storage (storage glows). On "resend" a dot with a "#42" chip goes Phone A → chat 3, the message chip says "resent · conv 7 · #42", SAME ID; row 4 Resend, same ID: no double (↩ S5E04 · IDEMPOTENCY); on "doubles" ✓ and tag SAME ID → COPY DROPPED. |
| trade | All five phases ✓ (amber mood). SAY IT OUT LOUD · THE TRADE-OFF: Millions of connections (PER SERVER: THE SERVERS ARE STATEFUL) on "stateful" — the chat servers glow amber; on "reconnection" a storm of amber dots rains on both chat servers, which flicker red; row Failures → reconnection storms (EVERYONE COMES BACK AT ONCE). At the line end: THE TALK'S OWN · THE 2/22 OUTAGE: “Back-end router glitch” → “mass node disconnect/reconnect” → “full stop & restart (first time in years)”. |
| intv | Calm flow again (neutral mood): a message loops Phone A → chat 3 → chat 2 → Phone B. IN YOUR INTERVIEW, rows tick on their words while their nodes light: Connections size the chat tier (147M OPEN AT ONCE, NOT MESSAGES) — the chat servers; A session map routes (WHICH SERVER HOLDS WHICH USER) — the map; Offline storage + push (CATCH ABSENT USERS · DELIVER LATER) — storage and push. **Poster frame** (0.1 s before the line ends). |
| turn | Amber mood. YOUR TURN, tag PRACTICE QUESTION: "One message. A group of a few hundred, most of them offline." Group service turns amber and fans dots out (on "group"); "What gets stored, and where?" (on "What"); TELL ME IN THE COMMENTS (on "Tell"); NEXT EPISODE · S7E03 / Design video streaming: the delivery side (after "comments"). |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| "Design a messaging app like WhatsApp." | §1 Hook |
| A full 45-minute answer, phase by phase, checked against what WhatsApp showed in 2014 | §1 |
| Phases and minutes: Clarify 4, Estimate 3, Design 10, Scale 6, Failures 4 | §2–§6 headings; the phase names match S7E01 (its draft §2) |
| Clarify: 1:1 and groups (groups up to a few hundred), offline delivery (store and deliver later), receipts (sent, delivered, read), media (images and voice notes, via a separate path), ordering (in order per conversation), scale (hundreds of millions of daily users) | §2, **[ours]**; tagged OUR ASSUMPTIONS |
| 19B messages in and 40B out per day; WhatsApp, 2014, slide 4 | §3 (Reed, slide 4) |
| 19B ÷ 86,400 ≈ 220K in per second; 40B ÷ 86,400 ≈ 460K out per second, on average | §3, **[ours]**; tagged OUR ARITHMETIC. Check: 19,000,000,000 / 86,400 = 219,907 ≈ 220K; 40,000,000,000 / 86,400 = 462,963 ≈ 460K (the draft's rounding) |
| The talk's peaks: 342K in, 712K out per second | §3 |
| Out > in: one message can go to several devices or group members | §3, **[ours]** ("say this is your reading"); tagged OUR READING |
| 147M connections open at once; that, not messages, sizes the chat tier | §3 |
| Persistent connection (WebSocket or long-lived TCP) to a chat server; ↩ S3E08 | §4.1 |
| Chat servers each hold many connections; a session map says which chat server holds which user | §4.2 |
| Send path: look up the recipient's chat server; online → forward; offline → offline storage + push notification | §4.3 |
| Group service fans a message out to members | §4.4 |
| Account, Profile, Push services | §4.5 |
| Media (mms) servers + object store; the message carries a reference | §4.6 |
| A message ID per conversation, for order and de-duplication | §4.7 |
| The talk's System Overview slide shows the same families | §4 (closing paragraph) |
| "msg · conv 7 · #42", "A → chat 1", "B → chat 2", "CHAT 1/2/3", "Sam", "Trip group", the chat messages | ours: illustrative labels, no claim |
| Traffic ×10; 147M × 10 = 1.47B connections; at about 1M connections per server → ≈ 1,500 chat servers | §5, **[ours]**; tagged OUR ARITHMETIC. Check: 147M × 10 = 1.47B; 1.47B / 1M = 1,470 ≈ 1,500 |
| The talk: ~150 chat servers at ~1M phones each | §5 |
| The bottleneck the talk names: "I/O bottleneck writing to mailboxes"; most messages "picked up very quickly"; a write-back cache with variable sync delay; it "can absorb overloads" | §5 (quotes kept as the draft gives them) |
| A chat server dies: users reconnect elsewhere; the session map updates; undelivered messages are still in offline storage; clients resend with the same ID, which the server de-duplicates; ↩ S5E04 | §6 first bullet, **[ours]** (and §9 Q3); tagged OUR MODEL ANSWER |
| The 2/22 outage: began with a "back-end router glitch", a "mass node disconnect/reconnect", a "full stop & restart (first time in years)" | §6 (the talk's own example) |
| Trade-off: holding millions of connections per server makes servers stateful; failures cause reconnection storms | §7, **[ours]** |
| In your interview: connections size the chat tier; a session map routes; offline storage and push catch absent users | §9 recap (its "partition everything; watch backlogs" are left out for time) |
| Your turn: one message into a group of a few hundred, most of them offline; what gets stored, and where? | our practice question, built on §2 (groups up to a few hundred, offline delivery) and §7 (group fan-out multiplies writes); the answer is not given |
| Next episode · S7E03 "Design video streaming: the delivery side" | `Series_System_Design_IRL.md` S7E03 row and its draft title |

Left out on purpose (time): partitioning numbers (2–32 partitions, 16 database partitions) and hashing, meta-clustering
and "all messages are single-hop" (§5); monitoring backlogs and the 500k alert threshold (§6); "a novel unstable
state" and "an overly-coupled subsystem" (§6); store-and-forward and group fan-out as spoken trade-offs, and
"~10 on Erlang" (§7). The fan-out trade-off became the practice question instead.

## Checks (23 Dec 2026)

- **Final:** `out/S7E02.mp4`: 1080x1920, 30 fps, h264 + aac, **88.9 s** (2,666 frames), no page errors in the render.
  Poster `out/S7E02_poster.jpg` = 0.1 s before the end of "intv": all five phases ✓, the whole whiteboard, the three
  interview rows ticked.
- **Voice:** `voice.py --check` (prompted): every line heard as written. Unprompted, line by line (`_tools/voice_and_check.py`):
  right apart from Whisper's spellings "what's app" and "right back cash" (homophones of WhatsApp / write-back cache).
- **Stills before video:** 30 page stills (two per line), then 19 of changed beats. Fixed: the "most common question"
  tag sat on the interviewer bubble (moved down); the estimate tag ran into its kicker (kicker shortened to "The talk's
  numbers"); the out > in line wrapped (shortened); the ONLINE/OFFLINE pill sat on the OUR MODEL ANSWER tag (moved under
  Phone B); the estimate opened on an empty stage for ~2 s (cards now enter with the line, dim dashes until each number
  is said, the 2014 tag lights on "2014"); the failures panel was empty until "reconnect" (stamp CHAT 1 DIES on
  "dies"); the interview panel was empty for ~1 s (first row now enters with the line); the outage card now quotes
  the talk's words in two lines, keeping "node"; the chat screen slides up in Clarify to fill the empty top-left; the
  plan card's "checked against" came too late (now before "clock").
- **First render, then fixes:** the mp4 sheet showed a different picture in every tile, nothing past the margins or
  off the y 230–1410 band, captions never covered, but a near-empty frame where the estimate faded out before the
  board came in. The unprompted mp4 Whisper heard "one-to-one in groups", "What size is the chat servers?" and
  "absorbs and overloads". Lines changed to "one-to-one chats, groups", "Connections size the chat servers: … open at
  once." and "can absorb overloads" (the talk's own phrase); pauses 0.3 → 0.25 s to keep under 90 s; the cut into the
  board tightened (stills checked at 28.7–29.4 s). Re-voiced and re-rendered to the same file.
- **Final checks:** the mp4 sheet again shows a different picture in every tile, the design cut clean, nothing off the
  band, captions clear. Unprompted Whisper on the mp4 (faster-whisper small, no prompt, under the kit lock) is the
  script word for word, apart from punctuation, numerals ("19 billion", "220,000", "147 million", "1,500") and the
  spelling "write back".
- **Loudness:** ebur128 on the mp4: integrated -15.1 LUFS, LRA 1.7 LU.
- **Coordinator review (picture only, same voice):** 19B, 40B and 147M now pop in at their final values on their
  words (no counting; 220K/s, 460K/s and ≈1,500 already popped in); the unsourced "most common question" tag is
  removed. Stills of the hook and the three pop-ins checked, then re-rendered to the same file: 88.9 s, 2,666 frames,
  no page errors. Sheet: every tile shows only final values (19B, 40B, 147M, 220K/s, 460K/s, ≈1,500), no in-between
  number anywhere.
- Something moves throughout: typing, arriving chat messages, the clock hand and the phase fill, numbers popping in, the
  lighting field of 147M phones, flowing persistent connections, message dots hopping link by link, the push bell,
  fan-out dots, traffic streams, the red queue draining into the cache, chat 1 falling away, the resend chip, the
  reconnection storm, the looping message in the recap, the group burst.

## Unsure / for a person

- The draft is v0: "a person must re-open the source and tick the checklist". Every WhatsApp fact here comes from the
  draft's §3, §5 and §6, not from a fresh read of the slides.
- The draft's §1 line "the most common system design question there is" has no source, so it is not in the reel
  (removed after the coordinator's review).
- The voice says "WhatsApp's 2014 numbers" and the screen says "slide 4": the draft gives slide 4 for the 19B/40B/147M
  figures (§3); the peaks (342K/712K) are "the talk's peaks" without a slide number.
- No number rolls: 19B, 40B and 147M pop in at their final values on their words (the first render's count-ups let a
  paused frame show "71M"; changed after the coordinator's review), and the 220K/s, 460K/s and ≈1,500 results pop in
  as said.
- The trade-off card puts the talk's 2/22 outage (node disconnect/reconnect, §6) under our reconnection-storm
  trade-off (§7, ours). It is labelled THE TALK'S OWN and quotes the draft's words, but it shows node reconnects in
  the cluster, not users' phones reconnecting.
- S7E01's reel did not exist when this was made, so the phase names and minutes follow the S7E01 draft §2
  (CLARIFY · ESTIMATE · DESIGN · SCALE · FAILURES); check them against S7E01's reel once it lands.
- 88.9 s is close to the 90 s limit.

## Kit ideas (not applied: kit/ is shared)

- A shared `look.py` (stills of every line, tiled) would save each agent copying one; this folder reuses S5E12's.
- A phase-clock strip in the kit would keep Season 7's walkthroughs consistent with each other.
