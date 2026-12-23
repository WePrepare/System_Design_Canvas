# S3E01 reel: Twitter's Twemcache (cache eviction), Season 3 opener

Draft: `plan_in_depth/Episodes/S3E01_Twitter_Twemcache_Eviction_DRAFT.md` (draft v0, 2026-12-17).
Anchors: Twitter, Twemcache README (GitHub, retired; points to Pelikan); for invalidation, Nishtala et al., NSDI 2013
(S2E07). As of: 17 Dec 2026 (the README as read; draft §10). Twitter's blog post was not read and is not cited.
Voice: Kokoro `af_heart`, speed 1.05. 18 lines.

Order (brief §Steps): fridge hook (draft §1) -> interview + naive answer (§3) -> where it breaks (§4) -> the real facts
(§2: Twemcache, five settings, default random) -> the concept named: eviction is not invalidation (§5) -> common rules
(§5) -> how Twemcache does it: slabs, random whole-slab eviction, slab reuse (§6) -> the cost (§7) -> in your
interview (§8) -> your turn (§9 Q3). End card: next episode S3E02 "Where do a billion files live?".

## The script as voiced

hook1: Your fridge is full. A friend brings a cake. Something has to come out. · hook2: The oldest leftovers? Whatever
nobody touched in a week? A random shelf? · ask: Your interviewer asks: your cache is full. What goes? · you: You say:
give it more memory. Or refuse new items. · slip: Sounds safe. But memory always runs out. · break: Refuse new items,
and fresh popular data never gets in. Drop the wrong ones, and every miss lands on the database. · stat: Twitter's
Twemcache, a heavily modified fork of memcached 1.4.4, has five eviction settings. · stat2: One of them is: no eviction
at all. The default? Random. · name: First: eviction is not invalidation. · inval: Invalidation: the data changed, so
the copy is wrong. Sour milk goes out. · evict: Eviction: the data is fine, you just need room. The pickles make way for
the cake. · rules: Common rules: least recently used, least frequently used, or random. · slabs: Twemcache keeps memory
in slabs. Each slab holds items of one size. · random: By default, when it's full, it empties one whole slab, picked at
random. · cost: That frees room for any item size. But a cleared slab throws out popular items too. · guess: Every rule
is a guess about the future, so Twemcache lets you choose. · tips: In your interview: say how items leave, name the
eviction rule and why, and what a miss costs. · turn: Your turn: news articles are hot for a day, then rarely read.
LRU, or LFU? Tell me in the comments.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook1 | A FULL FRIDGE. Twelve labelled jars pop onto three shelves; FULL on "full". A cake card slides in on "cake", bumps the fridge door on "Something" (door flashes red, NO ROOM); "What comes out?" |
| hook2 | Chips OLDEST? / UNTOUCHED? / RANDOM? light as said; the "leftovers" jar gets an amber ring + OLDEST; the "pickles" jar greys + UNTOUCHED · A WEEK; a dashed outline hops shelf to shelf and lands: RANDOM SHELF |
| ask | Mood amber. INTERVIEWER bubble types "Your cache is full. What goes?"; below, a CACHE MEMORY bar at FULL, NEW ITEMS rising and waiting under it |
| you | YOU bubble types "Give it more memory. / Or refuse new items." On "more" the bar grows (+ MORE MEMORY), the waiting items pour in, FULL AGAIN; on "refuse" the next items bounce off, red, REFUSED |
| slip | On "But" both answer lines are struck through (one strike per line), mood red. A small MEMORY YOU CAN BUY box; on "always" a dashed EVERYTHING PEOPLE MIGHT ASK FOR area grows around it and fills with items; on "runs" the box turns red, FULL. OUR EXPLANATION tag |
| break | WHERE IT BREAKS + OUR EXPLANATION. App -> Cache (FULL, 12 cells, one HOT) -> Database. On "Refuse" a green SET NEW · POPULAR packet bounces off, red REFUSED (twice); NEVER GETS IN; its reads miss to the database. On "Drop" the HOT cell is knocked out (DROPPED); on "every miss" a stream of red misses runs to the database, which turns red and shakes; EVERY MISS → DATABASE; a HIT RATE bar falls green -> amber -> red (no number) |
| stat | TWITTER · TWEMCACHE + FROM ITS README. Card: TWITTER'S CACHE / Twemcache; "heavily modified" for "the large scale production environment at Twitter" (on "heavily"); FORK OF memcached 1.4.4 (types on the number). The settings card waits dim below with a cyan sweep running down its empty rows; on "five" its rows light one by one and the number shows how many are lit (1 -> 5): -M 0 No eviction, -M 1 Item LRU, -M 2 Random, -M 4 Slab LRA, -M 8 Slab LRC, each with the README's meaning |
| stat2 | A soft scan runs down the rows; on "no" the -M 0 row turns red (REPLY WITH A SERVER ERROR); on "Random" the -M 2 row turns green and DEFAULT pops |
| name | Mood green. Card "Eviction is not invalidation" pops on "eviction"; two dim panels arrive: INVALIDATION, EVICTION, each with a small fridge |
| inval | Left panel lights red: "The data changed"; the milk jar turns red and its label becomes SOUR on "changed"; "so the copy is wrong"; on "Sour milk goes out" the jar drops out; DRIVEN BY CORRECTNESS; S2E07 · DELETE ON WRITE |
| evict | Right panel lights: "The data is fine" (green dots on every jar); "you just need room"; FULL; the cake waits below; on "pickles" the pickles jar greys, on "make way" it slides out and the cake moves into its place; DRIVEN BY SPACE |
| rules | COMMON EVICTION RULES + OUR EXPLANATION. Three cards, each with six items A-F, light as named: LRU (bars show how recently each was asked for; they age, B is asked again; D, the oldest, goes red and fades), LFU (dots show how often; B, the fewest, goes), RANDOM (an amber box hops and settles on E) |
| slabs | HOW TWEMCACHE DOES IT + FROM ITS README. Twelve slab outlines draw in; one glows on "slabs"; on "Each slab holds items of one size" each row is carved into equal cells (small, medium, large) and labelled SLAB CLASS · …; below: Memory → Fixed-size slabs → Equal-size items; "Same item size = one slab class"; "How memcached avoids fragmenting memory" |
| random | Mood green. Popular items glow amber (legend ■ POPULAR ITEM); MEMORY FULL on "full"; a cyan picker hops slab to slab (the dice spins) and lands on one; on "slab" all its items fall out in red; card -M 2 Random, "evict all items from a randomly chosen slab", DEFAULT pops on "random". **Poster frame** (on "random" + 0.6 s) |
| cost | On "frees" the empty slab glows green and is re-carved into two large-item cells: NOW HOLDS LARGE ITEMS; card "A freed slab takes any item size · FLEXIBLE MEMORY REUSE" + OUR EXPLANATION. From "But" (mood amber): POPULAR ITEMS GO TOO: red requests run App -> Cache (MISS) -> Database, which turns red on "popular" |
| guess | THE TRADE-OFF + OUR EXPLANATION. "Every rule is a guess about the future."; cards LRU "bets: recently used gets used again" (clock hand turning) and RANDOM "makes no guess at all" (dice turning); TWEMCACHE · PICK THE RULE WITH -M: five chips 0 / 1 / 2 / 4 / 8, a cursor cycling through them; "Pluggable: no rule fits every workload"; TWEMCACHE TODAY: "NO LONGER ACTIVELY MAINTAINED" · ITS README POINTS TO PELIKAN |
| tips | IN YOUR INTERVIEW: three cards tick on their words: Say how items leave (TTLS · INVALIDATE ON WRITES · EVICT WHEN FULL) / Name the rule, and why (LRU: RECENT IS POPULAR · LFU: STEADY FAVOURITES) / Say what a miss costs (AND WHAT HAPPENS WHEN THE CACHE IS COLD OR WIPED) |
| turn | YOUR TURN + PRACTICE QUESTION. Card "A news site's articles: hot for a day, then rarely read."; a chart of three articles' reads drawing in, each a spike then a long tail (HOT FOR A DAY, THEN RARELY READ; no numbers); LRU ? LFU chips; COMMENT YOUR ANSWER; "Next · S3E02 / Where do a billion files live?" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Full fridge, a friend brings a cake, something has to come out; oldest leftovers / untouched in a week / a random shelf | §1 Hook |
| "Your cache is full. What goes?" (the episode title, as the interviewer's question) | title; §1 |
| Naive answers: give it more memory; refuse new items when full | §3 ("Give the cache lots of memory…" / "When full, refuse new items.") |
| Memory always runs out: what people might ask for is far bigger than the memory you can buy (OUR EXPLANATION) | §4 [ours] |
| Refuse new items -> fresh popular data never gets in; drop the wrong things -> hit rate falls, every miss lands on the database (OUR EXPLANATION) | §4 [ours] |
| App -> Cache (full) -> Database diagram | §3 diagram note |
| Twemcache is Twitter's; "heavily modified" for "the large scale production environment at Twitter" | §2 table |
| Forked from memcached 1.4.4 | §2 table; checklist "fork of 1.4.4" |
| Five eviction settings, counting "no eviction" | §2 table ("including 'don't evict'"); checklist note |
| -M 0 no eviction (reply with a server error); -M 1 item LRU (same slab class, least recently updated); -M 2 random (all items from a randomly chosen slab); -M 4 slab LRA (least recently accessed slab); -M 8 slab LRC (least recently created slab) | §6 |
| The default is random | §2 table; §6 ("This is the default") |
| Eviction is not invalidation; invalidation = data changed, copy wrong, driven by correctness; eviction = data fine, need the space, driven by space | §5 [ours, summary] |
| S2E07 · DELETE ON WRITE | §5 ("Facebook's delete-on-write in S2E07") |
| Sour milk out (invalidation); pickles make room for the cake (eviction) | §5 analogy + visual note |
| LRU, LFU, random and what each throws out; random "cheap to decide, surprisingly decent" (OUR EXPLANATION) | §5 [ours] |
| Memory in fixed-size slabs, each carved into equal-size items; same item size = a slab class; how memcached avoids fragmenting memory | §6 "Memory in slabs" |
| Eviction starts when the cache is full ("MEMORY FULL") | §4 (README: "reaches full memory capacity", no space for newer items) |
| By default it empties one whole slab, picked at random | §6 random (2) |
| A freed slab can be reused for any item size; the slab re-carved for large items (OUR EXPLANATION) | §6 [ours] + visual note ("reassigns it to another size class") |
| A cleared slab throws out popular items too | §7 [ours] |
| Every rule is a guess about the future; LRU bets recent = used again; random makes no guess; no rule fits every workload, so Twemcache made them pluggable (OUR EXPLANATION) | §7 [ours] |
| Pick the rule with -M; the five values 0 / 1 / 2 / 4 / 8 | §6 |
| Twemcache "no longer actively maintained"; the README points to Pelikan | §7; §10 |
| Interview checklist: how items leave (TTLs, invalidation on writes, eviction when full); name the rule and why (LRU recent is popular, LFU steady favourites); what a miss costs, cold or wiped cache | §8 items 1-3 |
| Your turn: news articles hot for a day then rarely read, LRU or LFU? (answer not given) | §9 Q3 |
| Next: S3E02 "Where do a billion files live?" | S3E02 draft title |
| Footer: as of 17 Dec 2026; Twitter, Twemcache README, GitHub (project retired; points to Pelikan); invalidation: Nishtala et al., NSDI 2013 | §10 |

Pictures, not claims: the twelve fridge jars and their names, the cache cells, the memory bar and its "more memory"
growth (no sizes), the dots in "everything people might ask for", the hit-rate bar (no numbers), the A-F items with
their recency bars and frequency dots, the 12-slab wall (rows of 8, 4 and 2 items: no item sizes or counts are claimed),
which slab the picker lands on, the news chart (three spikes, no units). No traffic figures anywhere: the README gives
none (§2 note), so the draft hook's "millions of times a second" is not used.

Left out on purpose: TTL as a fourth rule card (it is in the interview checklist instead), stacking (`-M 5` = slab LRA,
then item LRU), slab LRC's "if cache is updated on the write path" recommendation, klogger and its "hundreds of MBs of
data per minute", lock-less statistics, and §9 Q1/Q2: all accurate, but each would add a beat past 90 s.

## Checks (23 Dec 2026)

- **Final:** `out/S3E01.mp4`, 1080x1920, 30 fps, h264 + aac, **86.1 s** (2,584 frames), 18.1 MB. Poster
  `out/S3E01_poster.jpg` = the slab wall with the emptied slab, MEMORY FULL and "-M 2 Random · DEFAULT" (on "random"
  + 0.6 s). `out/sheet.png` from the render.
- **Voice:** two rounds with `_tools/voice_and_check.py` (kit `voice.py --check`, then each line read back with no
  prompt; log `_tools/voice_log.txt`). Round 1: prompted all clean; unprompted, "don't evict" came back "Donavict" and
  "a news site's" as "a new site's". Reworded to "no eviction at all" (the README's own name for setting 0) and "news
  articles". Round 2: every line as written, prompted; unprompted the same except brand names (Twemcache -> "Twemcash",
  memcached -> "Memcash D"), cache -> "cash", invalidation -> "in validation", then -> "than".
- **Stills before video:** 20 stills over every beat, then 12 and 3 of the beats I changed. Fixed: an endless
  `do…while` (same seed on every retry) that hung the page; EVERY MISS → DATABASE ran past the right margin (now under
  the database); MISS tags sat on cache cells and on "Popular items go too"; a SOUR tag covered the INVALIDATION kicker
  (the jar's own label now turns to SOUR); a ONE SLAB tag ran past the left margin (removed; the slab glows and the
  flow under the wall says "Fixed-size slabs"); the LRU/LFU "out" cells slid into the line above (they now fade in
  place); the lower half was empty for 5 s during the Twemcache card (the settings card now waits dim); the retired
  note and the "pluggable" line showed for under a second (now from early in the line); the chart's axis label sat
  under HOT FOR A DAY; request dots started on top of the "App" label.
- **After the first render:** sheet checked (35 frames): nothing outside the 70 px margins or the y 230-1410 band,
  captions never covered, footer two lines, the settings counter only ever shows how many rows are lit (no rolling
  numbers anywhere). freezedetect (noise 0.0005, 1.5 s) found 29.2-31.3 s near-still (Twemcache card while "memcached
  1.4.4" is said): added a sweep down the waiting rows, re-rendered to the same file. Final: **freeze none**.
- **Unprompted Whisper on the mp4** (faster-whisper small, no prompt, `_tools/after.py`, log `_tools/after_log.txt`):
  the whole script word for word, except the brand names, "cash" and "in validation" as above. The re-render changed
  pictures only (same voice.wav).
- **Loudness:** integrated -15.1 LUFS, LRA 1.8 LU.

## Unsure / for a person

- 86.1 s is near the 90 s ceiling. The next trim would be "First: eviction is not invalidation." (the card says it).
- The draft hook's "millions of times a second" is left out: §2 says the README gives no traffic figures, so a number
  in the hook would be unsupported.
- "One of them is: no eviction at all" says the README's setting name (§6 "No eviction (0): don't evict"); the draft's
  stat table says "don't evict". Same setting.
- "When it's full" for when eviction starts shortens §4's README condition (full memory, all items unexpired, no space
  for newer items).
- The re-carved slab ("NOW HOLDS LARGE ITEMS") follows the draft's visual note and its [ours] reasoning; the README, as
  summarised in the draft, does not itself say slabs are reassigned.
- The "a week" in UNTOUCHED · A WEEK is the hook's own analogy (§1), not a Twemcache figure.
- The draft is v0; its checklist (re-trace each README claim) is not ticked.

## Kit ideas (not applied: kit/ is shared)

- `voice.py`'s unprompted pass could be a kit flag (`--check-raw`); every episode copies the same helper into `_tools`.
- A tiny `R.sweep(el, t, a, b)` helper for "waiting" placeholders would stop near-freezes like 29-31 s here.
