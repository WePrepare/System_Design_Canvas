# S6E06 reel: "What if a whole region goes dark?" (Netflix's active-active, multi-region design)

Draft: `plan_in_depth/Episodes/S6E06_Netflix_Active_Active_Multi_Region_DRAFT.md` (draft v0, 2026-12-17, **backlog**).
Source (draft §10): R. Meshenberg, N. Gopalani and L. Kosewski, "Active-Active for Multi-Regional Resiliency", Netflix
Technology Blog, 2013. As of: late 2013 (the draft's "as of"; the month is not settled, see "Unsure").
Voice: Kokoro `af_heart`, speed 1.05. Second person, senior-to-junior.
Backlog episode: the reel is made to the same standard, but it stays off the page until a person has re-read the
source and ticked the draft's promotion checklist.
Callbacks: S5E01 (GitHub's failover) as one on-screen tag, "a failover gone wrong · see S5E01", no re-telling;
Zuul as a "see S3E06" tag. Next card: S6E07 "Consistent across the planet".

## The script as voiced (17 lines, 223 caption words, voice 87.83 s)

hook: A cloud region's data centres rarely all fail at once. · hook2: But rarely isn't never. · ask: The interviewer
asks: what if a whole region goes dark? · you: You say: one region serves everyone, and a backup takes over. · slip:
Sounds right. But a cold backup is often untested, undersized, with empty caches. · stat: Netflix aimed for 99.99%
availability. · why: Yet at scale, moving fast, things will break all the time. · name: This is called active-active:
both regions serve, each about half the users. · rules: Services are stateless, calls stay local, and data copies
across asynchronously. · dark: Say Virginia goes dark. Their tools override DNS and send everyone to Oregon. · zuul: At
the edge, Zuul sheds traffic above a cap, protecting services still scaling up. · data: Data lives in Cassandra. Their
test: a million writes in one region, all read in the other 500 milliseconds later. · cache: On each write, EvCache
tells the other region, through SQS, to drop that cached copy. · kong: They practise it. In Chaos Kong, Oregon carried
most US traffic for over 24 hours. · cost: The cost: each region needs room for almost everyone, so you pay for spare
capacity. And regions can briefly disagree. · intv: In your interview: weigh active-passive against active-active,
name the rules, and say how you'd prove it. · turn: Your turn: a user saves in Virginia. A moment later, it goes dark.
What happened to that write? Tell me in the comments.

`say` respellings: "ninety-nine point nine nine percent"; "active active" / "active passive"; "D N S"; "five hundred
milliseconds"; "Ev Cache", "S Q S"; "U S", "twenty-four". Captions keep the text.

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook | A CLOUD REGION. A dashed region frame, "a group of data centres in one area", three Data centre boxes pop in with blinking green rack lights; ten users below send cyan packets up to them; EVERY USER · ONE REGION; on "rarely" the tag ALL AT ONCE? RARELY. |
| hook2 | On "never" (red mood) the three data centres go red one after another and then dark, the frame turns red, users turn red, packets turn red and fade; stamp REGION DOWN; tag ITS WORST DAY IS YOURS. |
| ask | Amber mood. INTERVIEWER bubble types "What if a whole region goes dark?" |
| you | YOU bubble types "One region serves everyone, and a backup takes over."; Users (EVERYONE) → Region A (green, ACTIVE · SERVES EVERYONE) with packets; on "backup" Region B (dashed, COLD BACKUP · WAITING) and a dashed backup link with a faint dot; tag ACTIVE-PASSIVE. |
| slip | ✓ SOUNDS RIGHT; on "But" (red mood) the YOU text is struck through, Region A goes red with an ✕, DOWN, its link red-dashed and its packets die; users switch to Region B (amber packets), NOW SERVING EVERYONE; stamp UNTESTED on "untested"; CAPACITY bar overflows red, UNDERSIZED on "undersized"; six dashed cache slots turn red, EMPTY on "caches". Tags OUR EXPLANATION and A FAILOVER GONE WRONG · SEE S5E01. |
| stat | NETFLIX · 2013, AS THE POST DESCRIBES. Card INTERNAL AVAILABILITY GOAL with a spinning ring; "99.99%" pops on its word (hidden before) and the ring sweeps full, AVAILABILITY. |
| why | Amber mood. Card: SCALE and SPEED OF CHANGE meters fill on their words; twelve service tiles, deploy chips land on them, some turn red BREAKS (more after "break"); quote "if you're running at scale and still pursuing high velocity — things will break all the time." — THE POST, the last words red on "break". |
| name | Green mood. NETFLIX · TWO US REGIONS. Our dot map of the US sweeps in; on "both" US-West-2 · OREGON (cyan) and US-East-1 · VIRGINIA (violet) pop with pulse rings; on "serve" ~50 user dots light up west to east and send packets to their nearest region; THIS IS CALLED "Active-active", BOTH REGIONS SERVE USERS · ALL THE TIME; split bar → OREGON / VIRGINIA ← fills to half each on "half", tag ≈ 50 / 50 · NEAREST REGION, GEO-DNS SENDS EACH USER TO THE NEAREST REGION. |
| rules | THE RULES · ACTIVE-ACTIVE. Rows tick on their words: Stateless services (STATE LIVES IN THE DATA TIER) / Calls stay in the region (NO CROSS-REGION CALLS ON THE USER'S PATH; on the map a red dashed Oregon→Virginia call with ✕ and NO CROSS-REGION CALLS) / Asynchronous replication (DATA COPIES ACROSS IN THE BACKGROUND; on the map a dashed violet arc with dots both ways, ASYNC REPLICATION). |
| dark | A REGION GOES DARK. Card DNS steering + OUR EXAMPLE: Normally · EACH USER → THE NEAREST REGION; In an outage · TOOLS OVERRIDE DNS → THE HEALTHY REGION; ULTRADNS + ROUTE53 · THEIR OPEN-SOURCE DENOMINATOR DRIVES BOTH. On "dark" (red mood) Virginia shakes, turns red then grey, VIRGINIA · DARK, the replication arc fades, eastern users turn red and their packets die. On "override" (green mood) the switch flips to OVERRIDE, every user turns cyan and sends long arcs to Oregon, OREGON · SERVING EVERYONE; EVERYONE → US-WEST-2 on "Oregon". **Poster frame** (0.9 s after "Oregon"). |
| zuul | FAILOVER · AT THE EDGE. Card Zuul · at the edge (SEE S3E06): a green Zuul gate, a dashed amber CAP line; a stream of packets; from "sheds" those above the cap bounce off red and fall (ABOVE THE CAP · SHED), the rest pass into Oregon services, whose CAPACITY · SCALING UP and CACHES · COLD, WARMING meters climb; PROTECTED WHILE THEY SCALE on "protecting". Map keeps everyone on Oregon. |
| data | NETFLIX · DATA. Two columns US-West-2 · OREGON / US-East-1 · VIRGINIA: App, EvCache (k = v1), a Cassandra ring of six nodes each; on "Cassandra" dashed violet async arcs between the rings with dots both ways, ASYNC. Card THEIR TEST · UNDER PRODUCTION LOAD: write dots pour into Virginia's ring; "1 million writes in one region" pops on "million" (hidden before); green read dots in Oregon and "all read in the other," on "read"; "500 ms later" on "500"; "gave us enough confidence" · THE POST. |
| cache | Green mood, NETFLIX · CACHES. Card "On each write, EvCache sends the other region an invalidation, through SQS" (INSTEAD OF MULTI-MASTER MEMCACHED). On "write" an amber write dot reaches Virginia's EvCache, k = v2 (green); an "invalidate k" chip leaves it on "EvCache", the SQS · QUEUE box appears and lights on "SQS", the chip goes on to Oregon's EvCache; on "drop" Oregon's k = v1 is struck red and fades, DROPPED, ITS CACHED COPY IS DROPPED; then a read in Oregon: MISS at the cache, down to Cassandra, back up green, "k = v2 ✓", THE NEXT READ THERE → FALLS THROUGH TO CASSANDRA. |
| kong | PRACTISE FAILURE. The map again; on "Kong" Virginia turns amber and dim, VIRGINIA · DRAINED ON PURPOSE, every user's packets go to Oregon (green), OREGON · MOST US TRAFFIC. Card Chaos Kong · AN EXERCISE · MOST US TRAFFIC TO ONE REGION with a sweeping clock; "24+ hours" pops on "24" (hidden before), US-WEST-2 ALONE · THEN SHIFTED BACK GRADUALLY. ALSO PRACTISED: CHAOS GORILLA · A WHOLE ZONE, SPLIT-BRAIN · CUT THE LINK. |
| cost | Amber mood, THE COST + OUR EXPLANATION. Card Room for the worst day · EACH REGION MUST TAKE ALMOST EVERYONE: US-West-2 and US-East-1 bars at about half (A NORMAL DAY · ABOUT HALF, wobbling); a WORST DAY marker on "almost" and amber hatched headroom up to it; SPARE · PAID FOR EVERY DAY on "spare". On "And" card Regions can briefly disagree · ASYNC REPLICATION · A SHORT WINDOW: oregon: k = v1 ≠ virginia: k = v2, a violet dot carries the copy and they become equal, repeating; their timeliness test "wasn't exhaustive" · THE POST. ALSO: MORE ENVIRONMENTS · 4 → 6; LEFT FOR LATER: PARTIAL FAILURES · AUTOMATING FAILOVER. |
| intv | IN YOUR INTERVIEW, "What if a region fails?"; rows tick on "weigh", "name", "prove", the latest one pulsing: Active-passive or active-active? (CHEAPER, SLOWER TO RECOVER · COSTLIER, FASTER) / Name the rules (STATELESS · LOCAL CALLS · ASYNC REPLICATION / DNS STEERING · SHED LOAD AT THE EDGE) / Prove it works (CACHES INVALIDATED ON WRITE / REGULAR FAILOVER EXERCISES). |
| turn | Amber mood, YOUR TURN + PRACTICE QUESTION. US-West-2 and US-East-1 nodes, a user under Virginia; on "saves" a write dot goes up, VIRGINIA · SAVED ✓, A USER SAVES; a dashed ASYNC arc appears and a copy dot sets off towards Oregon; on "dark" Virginia goes dark (VIRGINIA · DARK) and the dot stops half-way, blinking amber, a bobbing "?" above it; "What happened to that write?" on "What"; TELL ME IN THE COMMENTS on "Tell"; NEXT EPISODE · S6E07 "Consistent across the planet". |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| A cloud region is a group of data centres in one area; they rarely all fail at once; but rarely isn't never | §1 Hook |
| "its worst day is yours" (every user on one region) | §1 ("If all your users depend on one region, its worst day is your worst day") |
| Interview question: what if a whole region goes dark? | §1 ("How do you run a service so that a whole region can go dark…") |
| Naive answer: one region serves everyone, a backup region takes over (active-passive); Region A active, Region B cold with a dashed backup arrow | §3 (and its diagram note) |
| A cold backup is often untested and undersized, and its caches are empty when you switch | §4 **[ours]**; tagged OUR EXPLANATION |
| Netflix · 2013; 99.99% internal availability goal | §2 stat row; §10 for the year |
| "if you're running at scale and still pursuing high velocity — things will break all the time" (quoted); "things will break all the time" in the voice | §4 (quoted from the post) |
| Scale and speed-of-change meters; deploys landing on services, some breaking | our illustration of §4's two drivers; no figures |
| This is called active-active; both regions serve users | concept; §5 |
| Two US regions: US-West-2 (Oregon) and US-East-1 (Virginia) | §2 stat row |
| Geo-DNS sends each user to the nearest region, roughly 50/50 ("≈ 50 / 50", "each about half the users") | §5 last rule |
| Rules: stateless services, state in the data tier; calls stay local, no cross-region calls on the user's path; asynchronous replication | §5 rules (quoted phrases: "data tier", "no cross-regional calls on user's call path") |
| "Say Virginia goes dark": the region picked is our example (tagged OUR EXAMPLE); their tools override DNS and send everyone to the healthy region | §5 last rule; §6 DNS steering |
| UltraDNS + Route53, their open-source Denominator drives both | §6 DNS steering |
| At the edge, Zuul sheds traffic above a cap, protecting services still scaling up or with cold caches; see S3E06 | §6 Zuul ("shedding anything above a maximum to protect services still scaling up or with cold caches"); S3E06 cross-reference in §6 |
| Data in Cassandra, replicated asynchronously across regions | §6 data bullet |
| Their test: 1 million writes in one region, all read in the other 500 ms later, under production load; "gave us enough confidence" | §2 stat row; §6 (quoted) |
| On each write, EvCache sends an invalidation via SQS to the other region; the next read there falls through to Cassandra; instead of multi-master Memcached | §6 caches bullet |
| Practise failure: Chaos Kong, an exercise shifting most US traffic to one region; US-West-2 alone for over 24 hours; then shifted back gradually | §2 stat row; §6 practise bullet |
| Also practised: Chaos Gorilla (a whole availability zone), Split-brain (cut the link between regions) | §6 practise bullet |
| The cost: each region must take (nearly) all traffic, so you pay for spare capacity most of the time | §7 **[ours]**; tagged OUR EXPLANATION |
| Regions can briefly disagree (asynchronous replication, a short window); their timeliness test "wasn't exhaustive" | §7 eventual consistency (quoted) |
| More environments: 4 → 6 | §7 first bullet |
| Left for later: partial failures, automating failover | §7 unsolved problems (the post's next steps) |
| In your interview: active-passive (cheaper, slower to recover) vs active-active (costlier, faster); the rules (stateless, local calls, async replication, DNS steering, load shedding at the edge); caches invalidated on write; regular failover exercises | §8 points 1–4 |
| Your turn: a user saves in Virginia, a moment later it goes dark; what happened to that write? | **[ours]** practice question built on §5/§7 (asynchronous replication); tagged PRACTICE QUESTION; no answer shown |
| Next episode · S6E07 "Consistent across the planet" | S6E07 draft title |

Our own drawings, carrying no claim: the dot map of the US (drawn from a rough outline, not a copied map), the user
dots and their packets, the three "Data centre" boxes, the "Region A / Region B" boxes, the service tiles, the key
`k = v1 / v2`, the capacity and cache meters, the clock hands, the ring gauge.

Left out on purpose: the bakery analogy (§5, no room); mis-routed request detection and "failover mode" at Zuul (§6,
a second Zuul idea); the real middle-tier failure handled "within a short time" (§6, no detail to show); the date
quarrel (Feb vs Dec 2013) beyond the footer's "late 2013".

## Checks (23 Dec 2026)

- **Voice** (`_tools/voice_and_check.py`, log `_tools/voice_log.txt`): first voicing 232 words, **90.5 s**, over the
  limit. Cut to 223 words (you, slip, rules, zuul, kong, intv, turn shortened; "too small" → "undersized", "calls stay in
  their region" → "calls stay local") and pauses trimmed: **87.83 s**. Prompted check clean on every line. The
  unprompted per-line pass hears every line as written except homophones and spelling: "rights"/"right" for
  "writes"/"write" (data, cache, turn), "Zool", "practice", "data centers", "Active Active". No two words share a start
  time; the only word under 60 ms is "a" in ask. "99.99%" is not matched word for word (Whisper writes "99 .99 %"), so
  its timing is spread between "for" and "availability" (19.15–21.09 s); the number pops at its start.
- **Stills before video** (`_tools/look.py beats`, two per line, then 15 chosen moments, then 4): fixed Zuul's packets
  drawn 590 px too low (in the caption band); Region B's UNTESTED stamp covering its title and sub-line (block
  rearranged, card 400 px); the data kicker running into its AS THE POST DESCRIBES tag (shortened to NETFLIX · DATA /
  NETFLIX · CACHES); the CASSANDRA labels sitting on ring nodes; the "k = v2 ✓" read chip covering the OREGON header;
  the WORST DAY label on its own marker, and the spare-capacity hatch running past the marker; the REGION DOWN stamp
  covering the data-centre titles and showing for only ~0.3 s (now on the frame's lower edge, sooner); the turn's copy
  dot reaching Oregon before it froze (now stops half-way); the YOU bubble still holding the old wording; an empty
  interviewer bubble for ~1.2 s (typing now starts with the line). Added a spinning ring so the 99.99% card moves before
  its number.
- **Render**: the first full render stopped at ~15 s with a Playwright screenshot timeout (30 s) while other agents'
  jobs were running. Timing the page (`_tools/frame_time.py`) gave ~100–150 ms per frame everywhere, so the page was not
  the cause; the retry finished: `out/S6E06.mp4`, 1080x1920, 30 fps, h264 + aac, **87.83 s** (2,635 frames), no page
  errors (`_tools/render_log.txt`).
- **Poster**: the render's poster (at "Oregon" + 0.9 s) landed on the first frame of the Zuul beat. `EPISODE.poster` is
  now "Oregon" + 0.3 s (40.70 s) and `_tools/poster.py` re-made `out/S6E06_poster.jpg` the same way render.py does
  (renderAt, JPEG q88); no frame of the video changes. It shows Virginia dark, every user on Oregon, the DNS switch on
  OVERRIDE and EVERYONE → US-WEST-2.
- **mp4 sheet** (`out/sheet.png`, every 2.5 s): a different picture in every tile; nothing past the 70 px margins or out
  of the y 230–1410 band; captions never covered; 99.99%, 1 million, 500 ms and 24+ are hidden (not zero) before their
  words. Something moves throughout: rack lights and packets, typing, user packets, deploy chips, map packets and pulse
  rings, the replication arc, the Zuul stream, ring nodes and dots, the invalidation chip, the clock, the bar wobble and
  the copy dot, the row pulse, the bobbing "?". Longest still stretch: none over ~1 s.
- **Unprompted Whisper on the mp4** (`_tools/voice_and_check.py --mp4`, log `_tools/after_log.txt`): the script word for
  word except homophones/spelling (as above) and one context slip: the start of the cache line came back as "That's
  right, EvCache…" instead of "On each write, EvCache…". The per-line pass on the same audio hears "On each right,
  EvCache", so the words are spoken; left, and flagged below.
- **Loudness**: ebur128 on the mp4: integrated −14.9 LUFS, LRA 2.1 LU.

## Unsure / for a person

- **The date.** The draft pins the post to December 2013 from its content (the Medium repost says Feb 12, 2013, but the
  text mentions June 2013). The reel says only "2013" and "as of late 2013"; a person still has to confirm (draft
  checklist).
- **Backlog.** The draft is v0 and in the backlog; its checklist (re-trace every claim, approve promotion) is not ticked.
  The reel follows the draft only; it should stay off the page until that is done.
- **"Say Virginia goes dark"** is our example (tagged OUR EXAMPLE); the draft gives the override in general terms and
  Chaos Kong ran from US-West-2. The reel never says Virginia failed for real.
- **"each about half the users"** follows the draft's "roughly 50/50" geo-DNS split; the map's west/east colouring is our
  drawing, not where Netflix's users were.
- **Zuul's cap** is drawn as a fixed line with packets shed above it; the draft gives no numbers.
- **The cache line** in the full-file Whisper pass ("That's right, EvCache") is the series' write/right confusion; if a
  listener hears it the same way, reword to "Every write makes EvCache tell the other region…" and re-voice.
- **The practice question** (a write saved in Virginia just before it goes dark) is ours, built on §5/§7's asynchronous
  replication; the draft's §9 questions are not used, and no answer is shown.

## Kit ideas (not applied: kit/ is shared)

- render.py could retry a frame once on a screenshot timeout instead of losing the whole render when the machine is busy.
- The poster time is easy to put past the end of a scene; a `render.py poster` command (no lock) would save a re-render.
