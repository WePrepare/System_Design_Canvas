# S7E06 reel: "What every company gave up" (the series' last episode)

Draft: `plan_in_depth/Episodes/S7E06_What_Every_Company_Gave_Up_DRAFT.md` (draft v0, 2026-12-17, **backlog → proposed for
promotion**). A compilation: it has no source of its own and restates the "what it cost them" lines of earlier episodes.
Its checklist (every line re-checked against the current text of the episode it cites; only published episodes quoted;
move into Season 7) is not ticked, so the reel is made to the series standard but **stays off the page** until a person
has done that.
Source line: "A compilation of earlier episodes; each lists its own sources. Grouping and template: ours." As of: "each
episode's own date" (draft §10: every fact is from the episode named beside it; the grouping and the three-sentence
template are **[ours]**).
Voice: Kokoro `af_heart`, speed 1.05. 18 lines, 214 caption words, voice 83.8 s (lead-in 0.4 s, tail 1.6 s).
End card: "That's the series." + START AGAIN · S1E01 · "You tap Order. What actually happens?" (S1E01's title in the
series plan). No "Next episode" card: this is the last episode.

## The script as voiced

hook: Your design is on the board. The interviewer asks: what are the trade-offs? · you: You say: none. It's fast,
consistent and cheap. · slip: Interviewers rarely fail you for a wrong box. They fail you for a design with no costs, as
if every choice were free. · name: Every company in this series paid for its design somewhere. Here's what they gave up.
· cons: Consistency. Amazon's Dynamo always accepted updates to shopping carts. The price: deleted items can come back.
· cons2: GitHub chose consistent data, and took 24 hours of degraded service. · simple: Simplicity. Stack Overflow
scaled up one big database. The price: expensive machines, and a limit. · safety: Safety. Cloudflare pushed rules
worldwide in seconds. One bad rule took everything down. · safety2: Stripe's limiters fail open. If Redis dies, the
protection is off too. · money: Money. Hotstar starts servers before a match, and pays for them before viewers arrive.
· fresh: Freshness. Facebook's cache uses leases. Some requests wait. Some get stale values. · pattern: Every choice
costs something. A good answer says what, out loud. · intv: In your interview, say three sentences. · s1: I'm choosing
X, because the requirement is Y. · s2: The cost is Z, and here's why it's acceptable. · s3: If Y changes, I'd switch to
W. · turn: Your turn: you add a cache. Say its trade-off in those three sentences. Tell me in the comments. · end:
That's the series.

`say` respellings: "24" → "twenty-four", "Redis" → "Reddiss" (the series' spelling, S2E01/S3E05). Captions keep the text.

## Order and story

The brief: a run of company cards, each showing what it got and what it paid, building to the lesson that every design
is a trade-off and a good answer says out loud what it gives up. The series' order is kept: the interview hook (a design
with every box ticked, "what are the trade-offs?", "none") → where it breaks (draft §1: interviewers rarely fail you for a
wrong box; they fail you for a design with no costs) → the wall of every company in the series, each stamped PAID (§1)
→ the five trade-offs of §3-§7, one scene each, on our own see-saw: the company drops onto the side it chose (✓ GOT),
the other end rises (✕ PAID), its card says both, and the others from that section line up under ALSO IN THE SERIES →
the pattern: five see-saws, none level (§9 recap) → in your interview: the three sentences (§8, **[ours]**, tagged OUR
TEMPLATE) → your turn: the cache triple (§9 Q3; its answer not given) → "That's the series" + start again at S1E01.

**Only published episodes are used** (the draft's checklist: "Only published episodes are quoted at release time"). The
draft's lines for backlog episodes are left out: Instagram (S1E04), LinkedIn Kafka (S3E04), Netflix Zuul (S3E06), Yahoo!
feeds (S4E06), Netflix active-active (S6E06), Shopify (S6E08), Kreps on Lambda (S6E09). Every section keeps at least
one company. Each callback was checked against that episode's own `script.json` (see the table) so nothing here
contradicts an earlier reel.

## Shot list (line id → what is on screen)

| line | screen |
|---|---|
| hook | SYSTEM DESIGN ROUND (amber), tag YOUR DESIGN. A board slides in with our diagram (Users → Load balancer → three App → Cache, Database); request dots flow down the links; on "board" every box gets a green ✓. INTERVIEWER bubble types "What are the trade-offs?". |
| you | YOU bubble types "None. It's fast, consistent and cheap."; green pills ✓ Fast, ✓ Consistent, ✓ Cheap pop on their words. |
| slip | On "wrong" the Cache box turns amber, dashed, with the tag A WRONG BOX · RARELY FAILS YOU. Red mood from "They". On "costs" the YOU answer is struck through (both lines), the pills turn red ✕ with COST? under each. On "every" the stamp AS IF EVERY CHOICE WERE FREE slams in; on "free" a swinging red FREE? tag hangs from every box. |
| name | Green mood. EVERY COMPANY IN THIS SERIES: 15 tiles pop in, company in plain type + system · episode (Amazon DYNAMO · S4E03, GitHub S5E01, Discord S2E05, Uber SCHEMALESS · S2E06, Uber FULFILLMENT · S5E07, Google SPANNER · S6E07, Stack Overflow S2E01, Zerodha S1E07, Cloudflare WAF · S5E10, Stripe LIMITERS · S3E05, AWS S3 · S1E06, Hotstar S5E05, Zomato S1E01 · S5E06, Netflix OPEN CONNECT · S2E08, Facebook MEMCACHE · S2E07). On "paid" a red PAID stamp lands on each tile in turn. On "Here's" the heading "What each one gave up", on "gave" each tile's edge takes its section colour and the legend CONSISTENCY · SIMPLICITY · SAFETY · MONEY · FRESHNESS pops. Below, a grey see-saw WHAT THEY GOT / WHAT THEY PAID that never settles level. |
| cons | CONSISTENCY (cyan) · "Consistency vs availability", pips 1 of 5. See-saw CONSISTENCY / AVAILABILITY. On "Amazon's" the chip Amazon Dynamo drops onto AVAILABILITY, the beam swings down on that side; AVAILABILITY ✓ GOT, CONSISTENCY ✕ PAID. Card Amazon Dynamo ↩ S4E03: ✓ GOT Carts that stay "always writeable" (on "always"), ✕ PAID Deleted items can come back (on "price"). Its picture, a CART list (Book, Lamp, Shoes): Lamp is struck out on "deleted", comes back red with ↺ BACK on "come". |
| cons2 | On "GitHub" its chip drops on CONSISTENCY and the beam swings the other way (Dynamo's chip dims); labels flip: CONSISTENCY GOT, AVAILABILITY PAID. Card GitHub ↩ S5E01: ✓ GOT Data kept consistent (on "consistent"), ✕ PAID 24 hours of degraded service (on "24"); a red ring fills round "24 h" (shown on "24") with DEGRADED. Then ALSO IN THE SERIES: Discord · S2E05, Uber Schemaless · S2E06, Uber Fulfillment · S5E07, Google Spanner · S6E07 (texts in the table). |
| simple | SIMPLICITY (violet) · "Simple vs scalable", pips 2 of 5. Stack Overflow drops on SIMPLE; SCALABLE PAID. Card ↩ S2E01: ✓ GOT Scaled up one big database, ✕ PAID Expensive machines, and a limit. Panel OUR PICTURE: a server stack grows taller from "scaled" to "database", turns amber with EXPENSIVE on "expensive", hits a red dashed LIMIT line on "limit". ALSO: Zerodha · S1E07. |
| safety | SAFETY (coral) · "Speed vs safety", pips 3 of 5. Cloudflare drops on SPEED; SAFETY PAID. Card ↩ S5E10: ✓ GOT Rules pushed worldwide in seconds, ✕ PAID One bad rule took everything down. Picture: a grid of sites; on "pushed" a green ring spreads across them all at once; on "One" the centre goes red, on "everything" every site turns red, DOWN. |
| safety2 | Stripe's chip stacks on Cloudflare's (same side). Card Stripe ↩ S3E05: ✓ GOT Rate limiters that fail open, ✕ PAID If Redis dies, protection is off too. Picture: request dots pass a green shield; on "dies" the Redis box under it goes red ✕; on "off" the shield greys out, OFF, and the dots keep going through (fail open). ALSO: AWS S3 · S1E06. |
| money | MONEY (amber) · "Cost vs readiness", pips 4 of 5. Hotstar drops on READINESS; COST PAID. Card ↩ S5E05: ✓ GOT Servers started before the match, ✕ PAID Paying for capacity before viewers arrive. Panel: four racks light up from "starts"; on "pays" the tag PAID · IDLE; on "viewers" a crowd of dots arrives into them. ALSO: Zomato · S1E01 · S5E06, Netflix Open Connect · S2E08. |
| fresh | FRESHNESS (teal) · "Freshness vs work", pips 5 of 5. Facebook drops on LESS WORK; FRESHNESS PAID. Card ↩ S2E07: ✓ GOT A cache with leases, ✕ PAID Some requests wait; some get stale values. Panel (A CACHE WITH LEASES · OUR PICTURE): five requests queue at the Cache; on "leases" the first gets a LEASE and goes to the Database and back; on "wait" the rest bob in place, WAIT; on "stale" one of them gets an amber value, STALE. |
| pattern | Green mood. THE PATTERN, tag FIVE TRADE-OFFS · OUR GROUPING. "Every choice costs something." Five small see-saws drop in on "choice" … "something", each tipped, its raised end red with PAID: Consistency/Availability, Simple/Scalable, Speed/Safety, Cost/Readiness, Freshness/Less work. On "A good answer" a YOU · OUT LOUD bubble types "Here's what this design gives up…". **Poster frame** (0.1 s before the line ends). |
| intv | IN YOUR INTERVIEW, tag OUR TEMPLATE; "Three sentences that earn marks" on "three"; the three sentence cards appear ghosted. |
| s1 | Card 1 lights: "I'm choosing [X] because the requirement is [Y]." The X slot (YOUR CHOICE) and Y slot (THE NEED) pop on their words; ✓ at the line's end. |
| s2 | Card 2: "The cost is [Z], and here's why it's acceptable." Z (WHAT YOU GIVE UP) pops on "Z"; ✓. |
| s3 | Card 3: "If [Y] changes, I'd switch to [W]." Y and W (THE OTHER OPTION) pop on their words; ✓. PRACTICE: TAKE A DESIGN YOU'VE DRAWN. WRITE ONE SUCH TRIPLE FOR EACH COMPONENT. |
| turn | Amber mood. YOUR TURN, tag PRACTICE QUESTION. App → Database with dots; on "cache" a Cache box (NEW) drops between them and most dots now stop at it. "You add a cache." / "Say its trade-off in three sentences:" and three lines with blanks (I'm choosing a cache, because ___. / The cost is ___, and here's why it's acceptable. / If ___ changes, I'd switch to ___.), an amber caret hopping from blank to blank; TELL ME IN THE COMMENTS on "Tell". |
| end | Green mood. SYSTEM DESIGN IRL / "That's the series." / card ↺ START AGAIN · S1E01 · "You tap Order. What actually happens?" (the loop icon turns); the series' company names drift past underneath. Held through the 1.6 s tail. |

## Every number and claim, with its draft section (and the episode it was checked against)

| on screen / in the voice | draft | checked against |
|---|---|---|
| Interviewers rarely fail you for a wrong box; they fail you for a design with no costs, as if every choice were free | §1 | n/a |
| Every company in this series paid for its design somewhere | §1 ("Across this series, every company paid for its design somewhere") | n/a |
| The interview (a design with every box ticked, "What are the trade-offs?", "None. It's fast, consistent and cheap.") | ours: the series' naive-answer beat, carries no fact | n/a |
| The 15 companies and their episodes on the wall | §3-§7 (published episodes only) | series plan §5 Backlog list |
| Five trade-offs: consistency, simplicity, safety, money, freshness | §9 recap; section titles §3 "Consistency vs availability", §4 "Simple vs scalable", §5 "Speed vs safety", §6 "Cost vs readiness", §7 "Freshness vs work". The grouping is **[ours]** (§10), tagged FIVE TRADE-OFFS · OUR GROUPING | n/a |
| Amazon Dynamo: carts "always writeable" / always accepted updates to shopping carts → deleted items can come back | §3 ("'always writeable' carts → … 'deleted items can resurface'"), §9 Q1 answer ("deleted items can come back") | S4E03 ("a cart store that never rejects an update"; "deleted items can resurface") |
| GitHub: kept data consistent → 24 hours of degraded service | §3 | S5E01 ("24 hours and 11 minutes degraded"; "GitHub chose data integrity") |
| Discord: an AP database → edit and delete races left broken rows to clean up | §3 | S2E05 (Cassandra; "weaker consistency, by choice") |
| Uber Schemaless: fast writes, no two-phase commit → indexes may briefly show stale data | §3 | S2E06 ("users may see stale data in the indexes") |
| Uber Fulfillment: strongly consistent transactions → new latency; they built a coalescer | §3 ("new latency, so they built a transaction coalescer") | S5E07 ("added latency, so Uber batched them into one round trip") |
| Google Spanner: global external consistency → commits wait out clock uncertainty | §3 | S6E07 ("every commit waits out the uncertainty") |
| Stack Overflow: scaled up one big database → expensive machines, and a limit | §4 ("scaled the database up → expensive, finite machines") | S2E01 ("big machines are expensive, and there's always a biggest one") |
| Zerodha: a primary-replica pair for years → slow nightly imports and recovery worries; sharding in the end | §4 | S1E07 |
| Cloudflare: rules pushed worldwide in seconds → one bad rule took everything down | §5 | S5E10 ("every Cloudflare domain returns 502s") |
| Stripe: rate limiters that fail open → if Redis dies, protection is off too | §5 | S3E05 ("If Redis breaks, they fail open") |
| AWS S3: a fast capacity tool → one typo removed too much; now it removes capacity slowly | §5 | S1E06 ("One input is wrong"; "the tool now works slowly") |
| Hotstar: servers started before the match → paying for capacity before viewers arrive; PAID · IDLE | §6 ("pre-warm before matches → pay for capacity before viewers arrive") | S5E05 ("Hotstar did that before the match"; "Idle servers cost money") |
| Zomato: kill switches → war rooms, reviews and chaos tests every year | §6 (the "300+ services" figure is left out: it is never spoken, so it is not shown) | S1E01 ("War rooms, chaos tests"), S5E06 (kill switches, chaos tests) |
| Netflix Open Connect: hardware inside ISPs → provide, monitor and support it, for free | §6 | S2E08 ("at no charge") |
| Facebook: a cache with leases → some requests wait; some get stale values | §7 | S2E07 ("Some requests wait. Some apps accept slightly outdated data.") |
| Every choice costs something; a good answer says what, out loud | §9 recap ("every choice costs something … Name the cost"), §1 ("Learn to name the price") | n/a |
| The three sentences (X because Y; the cost is Z and why it's acceptable; if Y changes, switch to W) | §8, **[ours]** (§10), tagged OUR TEMPLATE | n/a |
| Practice: one such triple for each component of a design you've drawn | §8 Practice | n/a |
| Your turn: you add a cache; say its trade-off in those three sentences | §9 Q3 (its model answer is NOT shown); tagged PRACTICE QUESTION | n/a |
| Start again · S1E01 · "You tap Order. What actually happens?" | the brief; title from `Series_System_Design_IRL.md` S1E01 row | |

Our own drawings, carrying no claim: the interview diagram, the see-saws (which end goes down is our reading of each
"chose → cost" line), the illustrations (cart items, the 24 h ring, the server stack, the grid of sites, the shield and
Redis box, the racks and crowd, the lease queue), the request dots, the drifting names on the end card.

No OUR ARITHMETIC tag is needed: the reel does no sums. The only number is "24 hours" (GitHub), shown on its word.

## Checks (23 Dec 2026)

- **Final:** `out/S7E06.mp4`, 1080x1920, 30 fps, h264 + aac, **83.77 s** (2,513 frames), no page errors in the render log
  (`_tools/render_log.txt`). Poster `out/S7E06_poster.jpg` = 0.1 s before the end of "pattern": "Every choice costs
  something.", five tipped see-saws with their PAID ends, the YOU · OUT LOUD bubble. `EPISODE.poster` points at it.
- **Voice** (`_tools/voice_and_check.py`, log `_tools/voice_log.txt`): four voicings. The first unprompted pass heard
  "always writeable" as "always rideable" (the series' write/right trap), "its database" as "darebase" and "Redis" as
  "Riddies"; then "cart updates" as "card updates". Fixes: "always accepted updates to shopping carts" (the screen keeps
  the draft's quote "always writeable"), "scaled up one big database", `say` "Reddiss" (as S2E01/S3E05). Final:
  prompted pass word for word; unprompted pass word for word apart from homophones/spellings ("cash" for cache, "it's"
  for its, "Stripes", added commas) and "the series" for "this series".
- **Stills before video** (`_tools/look.py beats`, two per line, then the changed beats). Fixed: the footer ran to three
  lines (source shortened); "Stack Overflow" ran under the tile's PAID stamp (smaller name and stamp); the scene B
  see-saw coloured its labels by tilt (now GOT green / PAID red, fixed); two-company cards let the PAID row fall below
  the card (taller cards, 28 px rows); three-line ALSO rows spilled out of their cells (22 px, shorter texts: Uber
  Fulfillment, Zomato); the cart showed every item struck through (only the deleted one now); one-company scenes left
  the lower half empty (their picture moved to a panel of its own, 1.65x); the sentence cards started on an empty
  frame (now ghosted from "intv"); "The cost is ___ ," had a space before the comma; the end card's marquee ran behind
  the heading (now only below the card); scene end anchors `[line,"start",…]` are read as a word by the kit (now
  numeric).
- **mp4 sheet** (`out/sheet.png`, every 2.5 s): a different picture in every tile, no blank or frozen stretch; nothing
  outside the y 230–1410 band; captions never covered; footer two lines. It showed Cloudflare's green "rule spreads"
  ring growing past the card and briefly past the right margin: radius capped (118 px), checked in stills,
  re-rendered to the same file (picture only; the audio did not change).
- **Numbers:** the only number is "24 hours" (GitHub): the PAID row and the ring's "24 h" appear on the word "24", the
  ring is empty before it (sheet tile at "data, and took 24" confirms). No counters. Episode codes (S4E03 …) are labels.
- **Unprompted Whisper on the whole mp4** (`_tools/mp4_check_log.txt`, first render, same audio as the final): the
  script word for word apart from "the series" (this), "Hotstar start" (starts), "cash" (cache), "it's" (its),
  "Stripes", "Github". Nothing invented in the tail.
- **Loudness:** ebur128 integrated −15.0 LUFS, LRA 2.0 LU.

## Unsure / for a person

- **Backlog.** Draft v0, a compilation; its checklist is not ticked. Every company line is the draft's §3-§7 wording,
  checked only against our own earlier reels' scripts (table above), not against the sources again. Keep it off the
  page until a person re-checks each line against the current episodes.
- **Backlog companies left out**: Instagram (S1E04), LinkedIn Kafka (S3E04), Netflix Zuul (S3E06), Yahoo! feeds
  (S4E06), Netflix active-active (S6E06), Shopify (S6E08), Kreps (S6E09). If those episodes are promoted, they could be
  added to the ALSO rows; §7 (freshness) then gains Yahoo!, LinkedIn and Kreps.
- **Discord's "edit/delete races left broken rows to clean up"** (draft §3) is not in our S2E05 reel (it says "weaker
  consistency, by choice" and tombstones); it does not contradict it, but a person should confirm it against S2E05's
  source.
- **Cloudflare "now staged"**: our S5E10 reel says rules "will be staged" (the postmortem's plan). The reel avoids the
  tense on screen ("One bad rule took everything down" only); §9's "moved to staged rollouts" is not shown.
- **"Typo"** for S3 (draft §5) where S1E06 says "one input is wrong": same meaning; kept the draft's word.
- **Which end goes down** on each see-saw is our reading of the "chose → cost" line (e.g. Stripe's fail-open on SPEED,
  Facebook's leases on LESS WORK; "Less work" rewords §7's "work"). The section titles are shown as the draft writes them.
- **The voice says "Money"** for §6 "Cost vs readiness" (the §9 recap's word); the see-saw end says COST.
- **"this series" is heard as "the series"** by Whisper (both passes); a listener hears the same meaning. Not re-voiced.
- **Tail**: 1.6 s (the series uses 1.4) so the end card holds about 2.9 s.

## Kit ideas (not applied: kit/ is shared)

- `R.scene`'s `to: [line, "start", offset]` is read as a word lookup ("no word start"); `at()` could accept "start".
- `EPISODE.moods` with `[line, wordIndex]` would help; today a numeric word index becomes `R.t(line, n)` (NaN). Passing
  seconds (`R.w(...)`) works.
