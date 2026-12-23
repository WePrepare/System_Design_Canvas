# S2E01 · "A famous site runs on very few servers. How?" (Season 2 opener)

Draft: `plan_in_depth/Episodes/S2E01_Stack_Overflow_Vertical_vs_Horizontal_DRAFT.md` (draft v0, 2026-12-17).
Anchor: Nick Craver, "Stack Overflow: The Architecture - 2016 Edition", 17 Feb 2016. As of: 9 Feb 2016 (the
post's day of statistics, draft §10). Concept: vertical vs horizontal scaling.

Voice: Kokoro `af_heart`, speed 1.05. 17 lines, 220 caption words, voice.wav 84.0 s.
Order: hook (you've used it; picture thousands of servers) -> the interview + the naive answer -> the real
numbers -> the reveal (11 web servers, once just 1) -> where it breaks ([ours]) -> the per-second sum ([ours]) ->
the concept named (grow up / grow out, the draft's restaurant) -> how Stack Overflow did both -> the cost ->
in your interview -> your turn -> next: S2E02.

## The script as voiced

hook: You've used Stack Overflow. Picture its servers. Thousands? · ask: Your interviewer asks: traffic is
growing. How do you scale? · you: You say: add servers. Lots of them. Split into small services. · stat: Sounds
right. But one day in 2016, Stack Overflow took 209 million requests. · web: Behind them? 11 web servers. · one:
It's even run on one, by accident. It works, the post says, but it's not a good idea. · break: Why not add more?
Each box is work: deploy, patch, monitor, keep in step. · split: Split the database, and one lookup now crosses
the network. · sum: Do the sum: about 2,400 requests a second. Within reach of a few well-tuned machines. · up: A
busy restaurant can grow up: a bigger kitchen. That's vertical scaling. · out: Or grow out: more branches, same
menu. That's horizontal scaling. · web2: Stack Overflow did both. Web servers are easy to copy: it grew out, a
little. · db: The database is hard to split: it grew up, to 384 and 768 gigabytes of RAM. · cheap: And it kept
requests cheap: Redis took about 5.8 billion cache hits that day. · cost: The cost: big machines are expensive,
and there's always a biggest one. · tips: In your interview: do the per-second sum. Scale out what's stateless.
Scale up what's hard to split. · turn: Your database is on the biggest machine you can buy. Traffic keeps
growing. What now? Tell me in the comments.

`say` respellings: "twenty sixteen", "two hundred and nine million", "Eleven", "two thousand four hundred",
"three eighty-four and seven sixty-eight", "Reddiss" (Kokoro reads "Redis" as "Riddies"; `_tools/try_redis.py`
tried six spellings, "Reddiss" and "Red-iss" were heard as "Redis" with no prompt), "five point eight billion".

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | "SEASON 2 · YOUR FIRST SCALE-UP". Card YOU'VE USED IT, "Stack Overflow" types in (plain type, no logo). On "Picture" a wall of 168 small servers pours in (seeded order, LEDs flicker), tag WHAT YOU MIGHT PICTURE; on "Thousands?" an amber "Thousands?" pops over the wall |
| ask | Mood amber. INTERVIEWER bubble types "Traffic is growing. How do you scale?"; a Load balancer and one server appear below, request dots speed up on "growing", tag TRAFFIC ↑, the lone server turns amber |
| you | YOU bubble types "Add servers. Lots of them. Split everything into many small services." (draft §3 wording); servers multiply on "add" and "Lots" (20 service tiles), 20 database tiles drop in under them on "Split"; dots spread over all of them |
| stat | "Sounds right" tag on the YOU bubble; then STACK OVERFLOW · 9 FEB 2016: **209,420,973** counts up from the card's entry to "million", "HTTP requests to its load balancers, in one day"; card **505 million** "SQL queries that day, from HTTP requests alone" on "took"; a stream of request dots thickens below |
| web | BEHIND THE LOAD BALANCERS (+ tag 209M REQUESTS THAT DAY). A faint ghost of the imagined wall collapses: 11 of its boxes fly into a row of tall racks, the rest fall away; **11** "web servers · IIS · 9 primary + 2 meta/staging" on "11"; braces 9 PRIMARY / 2 META · STAGING; Load balancers node with request dots into the 9 primaries |
| one | On "one" ten racks dim, one turns green and takes every request dot; **1** "web server the sites need · tested by accident"; tag "unintentionally tested … successfully, a few times" on "accident"; quote card "I'm saying it works. I'm not saying it's a good idea." — THE POST, first half lights on "works", second half amber on "not". **Poster frame** (end of this line) |
| break | Mood red. WHERE IT BREAKS + OUR REASONING. Struck-to-be quote "Add servers. Lots of them."; a fleet of 20 SVC boxes; chips DEPLOY · PATCH · MONITOR · KEEP IN STEP light on their words and each sweeps across the fleet filling one amber pip per box; after the fourth, every box goes red |
| split | SPLIT THE DATABASE: App -> one Database, one lookup dot goes there and back; on "Split" the database becomes four parts (DB · PART A–D) on red dashed network lines, the lookup dot now hops App -> A -> App -> B …; tag ONE LOOKUP · NOW ACROSS THE NETWORK; the "Add servers" quote is struck through on "network" |
| sum | Mood cyan. DO THE SUM + OUR ARITHMETIC. 209,420,973 requests that day ÷ 86,400 seconds in a day; **≈ 2,400 / second** "on average" pops on "2,400" (no rolling counter); three Server nodes arrive dim with a stream of dots, light green on "Within"; "Large, but within reach of a few well-tuned, well-equipped machines." |
| up | Mood green. GROW UP, centred: a queue of customers walks into a Kitchen; on "grow up" the kitchen grows, more flames on "bigger kitchen", the queue shortens and speeds up; **Vertical scaling** pops on "vertical"; "MORE CPU · MORE RAM · FASTER DISKS · ONE MACHINE" |
| out | The up panel glides to the top half and dims; GROW OUT: a Host at the door, four Branch boxes pop on "more branches", SAME MENU lights on "same", customers walk in to the host and out to the branches in turn; **Horizontal scaling** pops on "horizontal"; "MORE MACHINES SHARING THE LOAD" |
| web2 | STACK OVERFLOW · FEB 2016 + AS THE POST DESCRIBES. Load balancers (HAPROXY), one web server dim, two database boxes dim (the skeleton, from the first word); the server lights on "Web", copies slide out on "copy" (9 primary + 2 dim meta/staging); tag GREW OUT · A LITTLE on "grew"; quote "rolling builds, headroom, and redundancy" — THE POST · THE SPARE CAPACITY |
| db | GREW UP · SQL SERVER / "our single source of truth" on "database"; a centre bus line and violet dots run down to the two primaries, which grow on "grew up"; **384** GB RAM (2 × 12 cores) on "384", **768** GB RAM on "768", both "taking almost all of the load"; replicas New York + Colorado · DR under each on "RAM"; "Replicas: New York + Colorado (disaster recovery) · all asynchronous" |
| cheap | Redis (SHARED CACHE) pops on "cheap", most dots now bounce to Redis and back (teal); **about 5.8 billion** "cache hits that day" on "about"; card **22.71 ms** "average question-page render · 2015 hardware upgrade + 'a lot of performance tuning'" on "billion" |
| cost | Mood amber. WHAT IT COSTS + OUR REASONING. "Big machines"; tags EXPENSIVE · NOT COMMODITY BOXES (on "expensive") and FINITE · THERE'S ALWAYS A BIGGEST ONE (on "always"); a staircase of server sizes rises: commodity box, 384 GB, 768 GB (both THE POST, heights to scale with each other), BIGGER, then BIGGEST rises into a dashed ceiling THE BIGGEST MACHINE YOU CAN BUY, which flashes red as the bar shakes |
| tips | IN YOUR INTERVIEW: three cards tick on "sum", "stateless", "split": Do the per-second sum (209M a day ≈ 2,400 a second · maybe fewer machines than you think) / Scale out what's stateless (web / app servers behind a load balancer) / Scale up what's hard to split (often the database · name its limit); RECAP "Vertical = a bigger machine. Horizontal = more machines." dim, full on the last tick |
| turn | Mood amber. YOUR TURN + PRACTICE QUESTION · OUR WHAT-IF. "Your database is on the biggest machine you can buy." types in; "Traffic keeps growing." on "Traffic"; a Database box pressed under a red dashed ceiling BIGGEST MACHINE YOU CAN BUY, traffic meter fills, dots thicken amber -> red, the box turns red and shakes, a bobbing "?"; **What now?** on "What"; COMMENT YOUR ANSWER on "Tell"; NEXT · S2E02 "Who decides which server gets your request?" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Season 2 · Your first scale-up | `Series_System_Design_IRL.md` Season 2 row |
| You've used Stack Overflow; you might picture thousands of servers | §1 Hook |
| "Traffic is growing. How do you scale?" | §8 ("how would you scale this?") + §3 |
| "Add servers. Lots of them. Split everything into many small services." | §3 (voice shortens to "Split into small services") |
| Load balancer -> 20 service boxes -> 20 database boxes | §3 diagram note (twenty and twenty) |
| 9 Feb 2016; 209,420,973 HTTP requests to the load balancers in one day ("209 million" in the voice) | §2 table, header, checklist |
| 505 million SQL queries that day, from HTTP requests alone | §2 table |
| 11 IIS web servers: 9 primary + 2 meta/staging | §2 table, §6 |
| 1 web server the sites need; "unintentionally tested … successfully, a few times"; "by accident" in the voice | §2 table |
| "I'm saying it works. I'm not saying it's a good idea." (both halves, as the writing note asks) | §2 note |
| Every new box is work: deploy, patch, monitor, keep in step (OUR REASONING tag) | §4 [ours] |
| Split the database and one lookup crosses the network (OUR REASONING tag) | §4 [ours] |
| 209,420,973 ÷ 86,400 ≈ 2,400 requests per second on average (OUR ARITHMETIC tag) | §4 [ours]; §9 Q3; §10 |
| "Large, but within reach of a few well-tuned, well-equipped machines." | §4 [ours] |
| Restaurant: grow up = bigger kitchen = vertical; grow out = more branches, same menu = horizontal; a host at the door sharing customers out | §5 analogy + visual note |
| More CPU, RAM, faster disks in one machine / more machines sharing the load | §5 table "How" row |
| Most real systems do both; "Stack Overflow did both" | §5 last paragraph, §6 [ours] summary |
| Web tier scaled out, only a little; 9 web servers behind HAProxy load balancers, + 2 meta/staging | §6 |
| "rolling builds, headroom, and redundancy" (the post on the spare capacity) | §6 |
| Database tier scaled up; SQL Server, "our single source of truth" | §6 |
| Two clusters, each one primary "taking almost all of the load"; 384 GB RAM and 2 × 12 cores (first), 768 GB RAM (second) | §6 |
| Replicas in New York and a Colorado disaster-recovery data centre, all asynchronous | §6 |
| Redis as a shared cache; about 5.8 billion hits that day ("about" kept in voice and screen) | §6; checklist (5,831,683,114) |
| 22.71 ms average question-page render; 2015 hardware upgrade + "a lot of performance tuning" | §6 |
| "Kept requests cheap" / make every request cheap | §6 [ours] summary |
| Big machines are expensive, not commodity boxes; there is always a biggest one (OUR REASONING tag) | §7 [ours] |
| Staircase: 384 GB and 768 GB to scale with each other; the commodity box, BIGGER, BIGGEST are pictures (footnote "only 384 → 768 GB is to scale") | §6 numbers; §7 |
| Interview: per-second sum first, maybe fewer machines than you think; scale out stateless (web/app behind a load balancer); scale up what's hard to split (often the database); name its limit | §8 items 1–4 |
| Recap: vertical = bigger machine, horizontal = more machines | §9 recap |
| Your turn: the database is on the biggest machine you can buy and traffic keeps growing, what now? (PRACTICE QUESTION · OUR WHAT-IF; no answer given) | §7 ("there is always a biggest one"), §8 items 3–4 |
| Next: S2E02 "Who decides which server gets your request?" | `Series_System_Design_IRL.md` S2E02 row |
| Footer: "Simplified, based on public sources, as of 9 Feb 2016. Nick Craver, 'Stack Overflow: The Architecture - 2016 Edition', 17 Feb 2016." | §10 |

Pictures, not claims: the 168-box imagined wall, the 20 + 20 naive tiles (the draft's own diagram), the four
database parts, the three "few" machines, the queue/kitchen/branches, the request dots, the staircase beyond
768 GB, the traffic meter.

Left out on purpose: the cost "a primary that takes almost all the load is a pressure point" and "owning
hardware" (§7: one cost beat keeps the reel under 90 s; the screen still says "taking almost all of the load");
"multi-tenant" and "everything is redundant" (§6); the 160 billion Redis ops a month under 2% CPU (§6); §8's
"add caching before you shard", because it answers the YOUR TURN question.

## Checks (23 Dec 2026)

- **Final:** `out/S2E01.mp4`, 1080x1920, 30 fps, h264 + aac, **84.0 s** (2,521 frames); poster
  `out/S2E01_poster.jpg` = end of `one` (11 web servers vs 1, the one green rack, both halves of the post's
  quote); `out/sheet.png` from the mp4.
- **Voice** (`_tools/voice_and_check.py`: kit `voice.py --check`, then each line read back with no prompt, one
  heavy lock). Round 1: every line as written except unprompted "Redis" -> "Riddies". `_tools/try_redis.py`
  tried six spellings ("Reddiss" works) and a shorter reading of 384 / 768 (heard correctly, 0.6 s shorter).
  Round 2 also added the draft's hedge "about" to 5.8 billion. Final round: every line as written in both
  passes; only "cache" -> "cash" (same sound).
- **Unprompted Whisper on the mp4** (faster-whisper small): the whole script word for word, except three
  sound-alikes: "picture-it servers" (picture its), "Each box's work" (box is), "cash hits" (cache).
- **Loudness:** integrated -14.9 LUFS, LRA 1.8 LU. **Frozen picture:** freezedetect (0.0005, 1.5 s): none.
- **Stills before video:** about 60 stills over every beat, then re-checks of each changed beat. Fixed before
  rendering: scenes 2–3 blank (a `["stat", 2]` anchor: the kit's `from`/`to` take a word string, not an index);
  the "Sounds right" tag over the 3-line YOU bubble; "IIS · 9 primary + 2 meta/staging" wrapping; shard lines and
  the lookup packet ending between nodes; the whole database label overlapping its parts mid-split; S6 empty for
  2 s (servers now arrive dim with the result, light on "Within"); S7 lower half empty during "grow up" (the up
  panel now sits centred, then glides up on "Or grow out", and the bottom panel waits for the glide); customers
  drawn over the Host label; S8 nearly empty for "did both" (dim skeleton from the first word); S8's bus line and
  dots crossing the quote, the "9 web servers" label and the GREW OUT tag (centre channel, labels moved beside
  the load balancer); replica chip text overflowing; the 22.71 ms card on screen for only 1 s; the S10 recap
  visible for 0.4 s (now dim from the start).
- **After the first render:** the mp4 sheet + 16 frames from the mp4. Two fixes, re-rendered to the same file:
  the lookup packet briefly covered "DB · Part C" (now drawn under the nodes), and customer dots showed through
  the translucent Branch boxes (now opaque). Audio unchanged, so the Whisper pass above stands.
- Nothing outside the 70 px margins or the y 230–1410 band; captions never covered; footer two lines; the
  2,400 result appears as it is said (no rolling counter under the OUR ARITHMETIC tag).

## Unsure / for a person

- The 209,420,973 card counts up from 0 as the line is spoken (as S2E07's stat card does); a paused frame mid-
  count shows a passing value, but it is a stat card, not an equation, and it lands on the real number on
  "million".
- "It's even run on one, by accident" paraphrases "unintentionally tested ... successfully, a few times"; the
  screen shows the post's own words.
- "Stack Overflow did both" and "kept requests cheap" lean on the draft's [ours] summary (§6), with each fact
  under it from §6.
- The staircase in WHAT IT COSTS mixes the post's two real sizes (to scale with each other) with three
  pictures (commodity box, BIGGER, BIGGEST); the footnote says only 384 -> 768 GB is to scale.
- The YOUR TURN question is our what-if built on §7/§8, not a question from the draft's §9 list.
- The draft is v0: its checklist (re-trace every number to the post) is not ticked yet.
- 84.0 s, inside 60–90 s.

## Kit ideas (not applied: kit/ is shared)

- `from`/`to` could accept `[lineId, wordIndex]` (numbers) like `R.w` does; a numeric index silently gives NaN
  and a blank scene.
- `voice.py --check` could add the unprompted read-back (the prompted pass hid "Riddies").
