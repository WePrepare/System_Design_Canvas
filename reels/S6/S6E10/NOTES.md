# S6E10 reel: "Design a global system" (Season 6 capstone)

Draft: `plan_in_depth/Episodes/S6E10_Capstone_A_Global_System_DRAFT.md` (draft v0, 2026-12-17, **backlog → proposed for
promotion**; depends on S6E06 being promoted; a person must approve). The reel is made to the series standard but stays
off the page until a person has checked the sources and ticked the draft's checklist.
Anchors (draft header and §8, both marked READ): Meshenberg, Gopalani & Kosewski, "Active-Active for Multi-Regional
Resiliency", Netflix Technology Blog, 2013; Corbett et al., "Spanner: Google's Globally-Distributed Database", OSDI 2012.
As of: 2012–2013 (§8). The exercise, the table and the model answers are **[ours]** (header, §3, §8), so the build,
the stress test and the price are tagged OUR MODEL ANSWER / OUR EXERCISE on screen.
Voice: Kokoro `af_heart`, speed 1.05. 14 lines, 226 caption words, voice 85.5 s.
Next card: S7E01 "Forty-five minutes, five phases" (Series file, S7E01 row).

## The script as voiced

hook: Your users are in India, Europe and the US. They want it fast, and it must survive losing a whole region. ·
ask: The interviewer says: design Global Notes. Shared notes, edited together, paid subscriptions, three regions. ·
you: You say: one database, in the US. Sounds right. · slip: But then India crosses the world on every call. And lose
the US, you lose everyone. · name: The trick: some data can be a little stale. Some never can. · sort: Note edits can
lag by seconds. A revoked share can't. Payments, never. · p1: First piece: geo-DNS sends each user to the nearest
region, each with its own edge, services, cache and store. · p2: Two, like Netflix: calls stay local, and most data
copies across asynchronously. Edit conflicts get resolved. · p3: Three: money and permissions go in one strongly
consistent store, on Paxos or Raft, like Spanner. · p4: Four: activity goes to an event log, processed as a stream. ·
stress: Now Europe goes offline. DNS moves its users to the US. Recent edits may arrive late. Payments are safe. ·
price: But if that store loses its majority, it stops taking changes. That's the price of consistency. · intv: In your
interview: sort data by how stale it can be. Replicate most, keep calls local. Save consensus for what must never
disagree. · turn: Your turn: someone in India revokes sharing while a US collaborator is reading. What do you do? Tell
me in the comments.

`say` respellings: "US" → "U S", "DNS" → "D N S", "geo-DNS" → "geo D N S". Captions keep the text.

## Order

The capstone is an exercise, so the reel plays the interview and builds one global diagram piece by piece, each piece
answering one question: who serves whom (geo-DNS, a full stack per region), how the copies agree (local calls,
asynchronous replication, conflict resolution, cache invalidation), what must never disagree (one strongly consistent
store on Paxos/Raft for money and permissions), where history goes (event log + stream). Then the stress test on the
same diagram (Europe goes offline), the price (the store loses its majority), the whole design with the interview
checklist (poster), and the practice question on the same diagram.
Season 6 callbacks are one tag each, never re-told: ↩ S6E01 (consensus; the price of consistency), ↩ S6E03 (edit
conflicts), ↩ S6E05 · S6E09 (event log, streams), ↩ S6E06 (Netflix: the quote, DNS tools, failover exercises),
↩ S6E07 (Spanner). S6E02 (quorums) appears only as the word "majority"; S6E04 (LSM storage) is left out: the draft
does not bring it into the capstone (see Unsure).

## Shot list (line id → what is on screen)

| line | screen |
|---|---|
| hook | SEASON 6 · CAPSTONE, tag DESIGN A GLOBAL SYSTEM. Our dot map of the world (drawn from rough outlines). On "India", "Europe", "US" each region lights up: a glowing marker, user dots, ping rings, a chip INDIA / EUROPE / US. On "fast" white request dots run from users to their nearby marker; card WHAT THEY WANT: "Fast, wherever they are" ✓; on "survive" "Survive losing a region"; on "losing" each region in turn flashes red with an ✕ (ANY ONE). |
| ask | Amber mood. INTERVIEWER bubble types: Design "Global Notes". Three regions; survive losing any one. Card THE BRIEF · GLOBAL NOTES (tag OUR EXERCISE), rows on their words: 1 Users create and share notes, 2 Collaborators edit together, 3 A paid subscription + a storage quota, 4 Three regions · survive losing any one. Card PRACTICE FIGURES, tag NOT FROM ANY SOURCE: 30 million · USERS · THREE REGIONS; 5% · ONLINE AT PEAK (pulsing border). |
| you | YOU bubble types "One database, in the US."; ✓ SOUNDS RIGHT. The map again: a database node on the US, every region's users call it; arcs from Europe and India over to the US with packets going there and back, US users' short local calls. Card EVERY CALL GOES TO THE US: US users NEARBY / Europe users ACROSS AN OCEAN / India users ACROSS THE WORLD. |
| slip | Red mood on "But": the YOU text is struck through. On "crosses" India's arc turns amber and thick, its packet amber, its row lights. On "lose" the database turns red with ✕, every arc goes red-dashed, all users blink red, every row reads ✕ DOWN; stamp EVERYONE DOWN on "everyone". |
| name | Green mood. THE TRICK, tag OUR MODEL ANSWER. "Some data can be a little stale." then "Some never can."; on "stale" the bin CAN LAG A LITTLE, on "never" the bin MUST NEVER DISAGREE. |
| sort | Tray CAN IT BE BRIEFLY STALE?; each kind of data pops in the tray and flies to its bin with the draft's answer: Note contents · YES, SECONDS (on "Note"), Quota usage · SLIGHTLY and Activity history · YES (on "seconds"), Sharing settings · NOT FOR REVOCATIONS (on "revoked"), Subscription + payments · NO (on "Payments"). Footers → COPY ACROSS ASYNCHRONOUSLY / → STRONG CONSISTENCY. |
| p1 | BUILD IT · PIECE BY PIECE + OUR MODEL ANSWER. The diagram starts: users over three columns; on "geo-DNS" a bar GEO-DNS · EACH USER → THE NEAREST REGION opens; on "nearest" three region cards US / Europe / India pop; their rows light on "edge", "services", "cache", "store" (Edge SHEDS LOAD, Services STATELESS, Cache LOCAL, Store LOCAL); request dots flow user → DNS → own region. Panel ① WHO SERVES WHOM?: Geo-DNS card; four tiles Edge (API GATEWAY · SHEDS LOAD), Services (STATELESS), Cache (LOCAL), Store (LOCAL), each lit on its word. |
| p2 | Panel ② HOW DO THE COPIES AGREE?: quote card “no cross-regional calls on user's call path” · NETFLIX · AS THE POST PUTS IT · ↩ S6E06. On "calls" a red dashed call from Europe's services to the US store is cut with ✕, NO CROSS-REGION CALLS; on "local" a dot runs services ↔ store inside each region. On "copies" dashed ASYNC arcs between the regions' stores, dots both ways; row Most data copies across, async · NETFLIX: CASSANDRA. On "conflicts" an amber and a violet edit meet mid-arc, flash, and go back as one green result; row One note, two edits → resolve · ↩ S6E03. On "resolved" invalidation dots between caches; row Caches invalidated across regions · NETFLIX: EVCACHE VIA SQS. |
| p3 | On "money" a violet band opens under the regions, replicas with locks pop in each region on "strongly", dashed links from each region; labels MONEY + PERMISSIONS, PAXOS / RAFT; agreement dots circle the band; money/permission dots go down into it. Panel ③ WHAT MUST NEVER DISAGREE?: Money + permissions · ONE STRONGLY CONSISTENT STORE · PAXOS OR RAFT · CONSENSUS ↩ S6E01; card LIKE GOOGLE'S SPANNER · ↩ S6E07: Paxos groups in datacentres worldwide / TrueTime + commit wait / F1: FIVE REPLICAS ACROSS THE US. |
| p4 | On "event" a pipe EVENT LOG → STREAM opens under the band, amber event dots flow along it. Panel ④ WHERE DOES HISTORY GO?: Activity → Event log → Stream (boxes pop on their words), event dots run along a track under them, HISTORY · ANALYTICS; tag ↩ S6E05 EVENT SOURCING · S6E09 STREAMS. |
| stress | STRESS TEST · A REGION FAILS (red mood). On "offline" Europe's card turns red, ✕, OFFLINE, then dims; its replica goes grey; its users and their requests turn red; the async arcs pause. On "DNS" the bar turns amber, DNS MOVES EUROPE'S USERS → US, a dashed amber reroute appears and Europe's (amber) requests go to the US card (hot). On "Recent" an amber chip RECENT EDITS · MAY ARRIVE LATER on Europe's store. On "Payments" (green mood) the band and the two live replicas turn green: PAYMENTS SAFE ✓ · MAJORITY LEFT. Panel: three rows tick on "DNS", "Recent", "Payments": DNS moves its users to the US (NETFLIX HAD TOOLS FOR THIS · ↩ S6E06) / Recent edits may arrive late (NOT YET COPIED WHEN IT WENT DOWN, amber clock) / Payments are safe (THEY LIVE IN THE CONSISTENT STORE); tag PRACTISE IT · NETFLIX RAN SPLIT-BRAIN + CHAOS KONG. |
| price | THE PRICE (amber mood). Panel THE PRICE OF CONSISTENCY: A majority remains → it keeps working (EUROPE DOWN, THE OTHER TWO AGREE). On "majority" India's replica also goes grey with ✕, the band turns red-dashed, NO MAJORITY, the money dots stop at the band; row No majority → it stops taking changes (NOTES STILL WORK · ONLY THAT DATA WAITS); stamp CHANGES STOP on "changes" (red mood); tag THE PRICE OF CONSISTENCY · ↩ S6E01. Notes' request and local dots keep moving in the live regions. |
| intv | THE WHOLE DESIGN, tag GLOBAL NOTES (neutral mood). Every piece healthy again and moving: users → geo-DNS → three regions, local calls, async arcs, cache invalidations, the violet band with its agreement dots, the event stream. IN YOUR INTERVIEW rows tick on "sort", "Replicate", "Save": Sort data by how stale it can be (NOTES: SECONDS · PAYMENTS: NEVER) / Replicate most, keep calls local (ASYNC COPIES · NO CROSS-REGION CALLS) / Save consensus for what can't disagree (MONEY + PERMISSIONS · PAXOS / RAFT). **Poster frame** (0.1 s before the line ends). |
| turn | Amber mood. The same diagram: India's users turn amber, chip REVOKES SHARING on "revokes"; chip READING over the US users on "reading"; India and US cards hot; a dashed amber arc from India towards the US, a blinking dot sets off along it and stops halfway; a bobbing "?" on "What". YOUR TURN + PRACTICE QUESTION: "Someone in India revokes sharing." / "A collaborator in the US is reading." / "What do you do?"; TELL ME IN THE COMMENTS on "Tell"; NEXT EPISODE · S7E01 / Forty-five minutes, five phases. |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| Users in India, Europe and the US; they want it fast wherever they are; it must survive a whole region going down | §1 Hook |
| Season 6 capstone; "design a global system" | header (title, "Season 6 capstone") |
| Some data can be a little stale (out of date); some never can | §1 ("Some data can be a little out of date; some can never be") |
| Interviewer: design "Global Notes": users create and share notes, collaborators edit together, a paid subscription and a storage quota each; three regions, survive losing any one | §2 brief, **[ours]** (§8); tagged OUR EXERCISE |
| 30 million users over three regions; 5% online at peak | §2 practice figures, "not from any source"; tagged PRACTICE FIGURES · NOT FROM ANY SOURCE, not voiced (draft checklist: "Brief numbers visibly marked as practice figures") |
| Naive answer "one database, in the US" | ours: the series' naive-answer beat, carries no fact |
| India crosses the world on every call; lose the US and you lose everyone; NEARBY / ACROSS AN OCEAN / ACROSS THE WORLD | our consequence of the naive answer against §1's two needs (fast wherever they are; survive a whole region going down) and §5's rule (no cross-regional calls on the user's call path). No distance or latency figure is shown |
| Sorting: note contents can be stale for seconds; sharing settings, not for revocations; subscription and payments, no; quota usage, slightly; activity history, yes | §3 table (**[ours]**), the "Can be briefly stale?" column word for word; tagged OUR MODEL ANSWER |
| Bins "→ copy across asynchronously" / "→ strong consistency" | §3 model choices (replicate asynchronously; stronger / strongly consistent), grouped by us |
| Geo-DNS steering each user to the nearest region; in each region an edge (API gateway with load shedding), stateless services, a local cache and a local data store | §4 required pieces |
| Calls stay local; “no cross-regional calls on user's call path” (Netflix, quoted) | §5 Netflix ("resources accessed locally; 'no cross-regional calls on user's call path'") |
| Most data copies across asynchronously; Netflix: Cassandra | §4 ("cross-region asynchronous replication for most data"), §5 ("asynchronous replication (Cassandra)") |
| Edit conflicts get resolved (↩ S6E03) | §3 note contents ("resolve edit conflicts (S6E03)") |
| Caches invalidated across regions; Netflix: EvCache via SQS | §4 ("cache invalidation across regions"), §5 ("EvCache invalidations via SQS") |
| Money and permissions in one strongly consistent store, Paxos or Raft | §4 ("a strongly consistent store (Paxos/Raft-based) for money and permissions"); consensus ↩ S6E01 per the header's concept list |
| Like Spanner: Paxos groups in datacentres worldwide; TrueTime + commit wait; F1: five replicas across the US | §5 Google (Spanner) ("data sharded across Paxos groups in datacentres worldwide; externally consistent transactions using TrueTime and commit wait; F1 with five replicas across the US") |
| Activity goes to an event log, processed as a stream; history and analytics (↩ S6E05, S6E09) | §3 activity history row, §4 ("an event stream for history and analytics") |
| Europe goes offline; DNS moves its users to the US; recent (unreplicated) edits may arrive late; payments are safe in the consistent store | §6 Q1 model answer; tagged OUR MODEL ANSWER (the voice says "late" for the draft's "later") |
| "Netflix had tools for this" (DNS moving users) | §5 ("geo-DNS splitting traffic ~50/50 with tools to move everyone to a healthy region") |
| Practise it: Netflix ran Split-brain and Chaos Kong | §5 ("regular failover exercises (Split-brain, Chaos Kong)"), §7 recap ("practise region failover") |
| A majority remains → it keeps working; no majority → it stops taking changes; the price of consistency (↩ S6E01) | §6 Q3 model answer ("it keeps working if a majority of replicas remain; if not, writes to that data stop, which is the price of consistency, S6E01"). The voice says "changes" for "writes" (see Unsure) |
| "Notes still work · only that data waits" | §6 Q3 ("writes to *that data* stop"): only the consistent store's data is affected |
| In your interview: sort data by how stale it can be; replicate most, keep calls local; save consensus for what must never disagree | §7 recap, points 1–3 (point 4, practise failover, is the stress-test tag) |
| Your turn: someone in India revokes sharing while a US collaborator is reading; what do you do? | §6 Q2 (the question); its model answer (check permissions in the consistent store at read time, or accept a short window and say how long) is **[ours]** and is NOT shown; tagged PRACTICE QUESTION |
| Next episode · S7E01 "Forty-five minutes, five phases" | `Series_System_Design_IRL.md` S7E01 row |

Our own drawings, carrying no claim: the dot map (rough outlines we drew), user dots and their request dots, the
arcs' shapes, the three replicas one per region (our layout for "a strongly consistent store"; the draft does not
place replicas), the second replica lost in the price beat (the draft's "if not" case, drawn by us), the event
labels and the edit colours, "the other two agree".

No OUR ARITHMETIC tag is needed: no sum or product is shown (5% of 30 million is deliberately not worked out).

Left out on purpose: Netflix's ~50/50 split (it is about two regions, ours has three), Zuul and mis-routed requests,
the "single home region" option for payments, quota counting per region (shown only as "slightly" in the sort),
"most applications replicate across 3 to 5 datacentres in one region" (§5), externally consistent transactions as a
term, §7 Q3's "an untested failover is likely to fail when needed" (no room), microservices (S6E08).

## Checks (23 Dec 2026)

- **Final:** `out/S6E10.mp4`, 1080x1920, 30 fps, h264 + aac, **85.47 s** (2,564 frames), no page errors in the render
  log (`_tools/render_log.txt`). Poster `out/S6E10_poster.jpg` = 0.1 s before the end of "intv": the whole design
  (users, geo-DNS, three regions with their rows, async arcs, the violet consistent-store band, the event stream) with
  the three interview rows ticked. `EPISODE.poster` points at that moment.
- **Voice** (`_tools/voice_and_check.py`, log `_tools/voice_log.txt`): three voicings. First (84.7 s): prompted pass
  clean, but the unprompted pass heard the price line's "its writes stop" as "it's right stop" (the series'
  write/right trap). Second: "changes to it stop" was heard as "changes to its stop", in the line pass and the mp4
  pass. Third (final, **85.5 s**): "it stops taking changes"; prompted pass clean on every line; the unprompted
  line pass is word for word apart from spellings/homophones: "GODNS" for geo-DNS, "cash" for cache, "4." for
  "Four", "U.S.". Only odd word span: "Sounds" (50 ms, overlapping "right"), harmless.
- **Stills before video** (`_tools/look.py beats`, two per line, then 9, then 5 + 5 of the changed beats). Fixed: the
  interviewer's question ran to four lines and over the brief card (shortened to "Design “Global Notes”. Three
  regions; survive losing any one."; the brief card lists the rest); "Subscription + payments" wrapped and pushed
  its "NO" off the chip (30 px, no wrap); the sort bins were half empty (shorter bins, taller chips, tray moved up);
  the band and ASYNC labels sat off-centre because the fade-in overwrote their `translateX(-50%)` (now passed to
  `vis`); Europe's ✕ badge covered OFFLINE and the RECENT EDITS chip covered the Edge row (both moved); the price beat
  turned the band red on "loses" while the panel still said "a majority remains" (now on "majority"); the history
  dots ran along the bottom edge of the boxes (now on their own track); the hook's red region flashes overlapped
  (now one at a time); the hook's goal card was enlarged to fill the band.
- **First render, then fixes:** the mp4 sheet showed a near-blank tile at 13.6 s: each scene faded out fully before
  the next faded in (a ~0.6 s dip to black at every scene change). A full cross-dissolve put two scenes' text on top
  of each other, so the outgoing scene now fades over 0.2 s, ending 0.05 s after the next one starts, which fades in
  over 0.22 s. Re-voiced (price line) and re-rendered to the same file.
- **mp4 sheet** (`out/sheet.png`, every 2.5 s, final render): a different picture in every tile, no blank tile;
  nothing past the 70 px margins or outside the y 230–1410 band; captions never covered; footer two lines. The
  practice figures (30 million, 5%) are static text on a card tagged PRACTICE FIGURES · NOT FROM ANY SOURCE, never
  a counter; no other numbers. Something moves throughout: map pings and request dots, typing, the long-haul packets,
  blinking red users, chips flying into bins, request dots through geo-DNS, local-call dots, async dots both ways,
  the edit merge, invalidation dots, agreement dots round the band, money dots into it, the event stream, the reroute
  dashes, the pulsing chips, the half-way revocation dot and the bobbing "?".
- **Unprompted Whisper on the whole mp4** (first render, same audio except the price line; `_tools/mp4_check_log.txt`):
  the script word for word apart from spellings ("global notes", "GODNS", "cash", "paxos or raft") and three slips:
  "But edits" for "Note edits" (both line-by-line passes hear "Note edits"), "changes to its stop" (since reworded),
  and "Thank you. Bye. Bye…" invented in the 1.4 s silent tail (no sound there). The final mp4's sort and price
  lines were then cut out and read back unprompted (`_tools/lines_check.py`, log `_tools/lines_check_log.txt`):
  "Note edits can lag by seconds, a revoked share can't, payments never." and "But if that store loses its
  majority, it stops taking changes. That's the price of consistency.": both as written.
- **Loudness:** ebur128 on the final audio: integrated −15.1 LUFS, LRA 2.5 LU.
- **Last change:** the Spanner card's "its F1 user: five replicas across the US" became "F1: five replicas across the
  US" (the draft's wording; it does not say F1 uses Spanner). Still checked, re-rendered to the same file; the audio
  did not change, so the read-backs above stand.

## Unsure / for a person

- **Backlog.** The draft is v0, backlog → proposed for promotion, and depends on S6E06 being promoted; its checklist
  (facts match S6E06 and S6E07, practice figures marked, move into Season 6) is not ticked. Every Netflix and Spanner
  line here is from the draft's §5, not from a fresh read of the post or the paper. Keep the reel off the page until
  a person approves.
- **The brief asked for callbacks including LSM storage (S6E04) and quorums (S6E02).** The draft's capstone does not
  bring in S6E04 (its concept list skips it) and has no storage-engine claim, so the reel leaves LSM out. Quorums
  appear only as "majority" (§6 Q3), credited to S6E01 as the draft does; S6E02 is not tagged.
- **"Changes" for "writes".** The voice says "it stops taking changes" and the screen "it stops taking changes" /
  CHANGES STOP for §6 Q3's "writes to that data stop": "writes" was twice heard as "right(s)". Same meaning.
- **The naive answer** ("one database, in the US") and its two failures (every call from India crosses the world;
  lose the US, lose everyone) are ours: the draft has no naive-answer section. They rest on §1's two needs and §5's
  "no cross-regional calls on user's call path". No distance, latency or user split is claimed; ACROSS AN OCEAN /
  ACROSS THE WORLD are geography, not figures.
- **Three replicas, one per region**, and the price beat's second lost replica are our drawing of §4's "strongly
  consistent store" and §6 Q3's "if not" case. The draft does not say how many replicas or where; "Europe down, the
  other two agree" holds only for our three-replica picture.
- **"Netflix had tools for this"** (DNS moving users) condenses §5's "geo-DNS splitting traffic ~50/50 with tools to
  move everyone to a healthy region". Netflix had two US regions, not our three; the ~50/50 split is left out.
- **"F1: five replicas across the US"** is §5's phrase as written; the reel does not say what F1 is (the draft
  doesn't).
- **Practice figures** are shown but not spoken, so a viewer has about 4 s to read them; 5% of 30 million is not worked
  out (no [ours] arithmetic in the draft).
- **Next card S7E01**: S6E08 and S6E09 are backlog, so the next watchable episode is S7E01, as S6E07 also points.
- **Callbacks to backlog episodes** (S6E05, S6E09, S6E06): the draft names them; they are tags only. If those reels
  stay off the page, the tags point at episodes a viewer cannot watch yet.

## Kit ideas (not applied: kit/ is shared)

- `R.scene`'s default fades (out 0.3 s, then in 0.35 s, back to back) leave a ~0.6 s dip at every scene change that a
  2.5 s sheet can land in; an optional `overlap` (end the outgoing fade just after the incoming one starts) would
  help every reel.
- Helpers like `vis()` that set `style.transform` silently drop a CSS `translateX(-50%)` centring; a kit note or an
  `extra` transform convention would save a round of stills.
- Whisper invents "Thank you. Bye." in the 1.4 s silent tail; the mp4 read-back could stop at the last line's end.
