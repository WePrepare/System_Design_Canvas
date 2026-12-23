# S2E07 reel: Facebook and Memcache (caching)

Draft: `plan_in_depth/Episodes/S2E07_Facebook_Memcache_Caching_DRAFT.md` (draft v0, 2026-12-17).
Source: R. Nishtala et al., "Scaling Memcache at Facebook", NSDI 2013. As of: 2013.
Voice: Kokoro `af_heart`, speed 1.05. 17 lines, 224 words, voice.wav 82.6 s.

Narration follows the coordinator's addendum: second person, a relatable scene first (the draft's own
§1 hook, the friend who remembers 47 × 23), "Sounds right. Here's where the round slips away.", and a
twist question to close (the stale set, §5; its answer, leases, is in §6).

## Shot list (line id → what is on screen)

| line | on screen |
|---|---|
| hook1 | ASK A FRIEND. Card "FIRST TIME": `47 × 23 = ?` types in, an amber "working it out" bar fills, then `1,081`. |
| hook2 | Card "ASKED AGAIN": `47 × 23 =` and `1,081` pops in green on the word; tag REMEMBERED, NOT RECOMPUTED. |
| ask | THE INTERVIEW. Amber INTERVIEWER bubble types "The same post, requested again and again. How do you serve it?" |
| you | Cyan YOU bubble types "Just read it from the database."; three App boxes → one Database (THE TRUTH), dots flowing. |
| slip | The YOU answer is struck through in red, the Database turns red, tag EVERY READ → DATABASE. Mood red. |
| stat | FACEBOOK · AS OF 2013. Counter 0 → 1,000,000,000+ "requests per second, handled by its memcache system"; card TRILLIONS "of items stored"; the paper's "largest memcached installation" quote; a stream of request dots. |
| break | THE NAIVE WAY + OUR EXPLANATION tag. A scrolling log of reads (`GET post:42` …) where repeats get an AGAIN pill; four App boxes pour dots into one Database, load bar fills amber → red, tag BOTTLENECK, the database shakes. |
| name | THE FIX (green). A notebook (Cache, in memory) appears beside the Database with three rows written in; card "THIS IS CALLED / Look-aside cache / the paper: 'demand-filled look-aside cache'"; tag BESIDE THE DATABASE, NOT IN FRONT OF IT. |
| read | READ PATH. App, Cache, Database; packet GET → cache MISS (red) → GET to database → v1 back → SET v1 → FILLED (green). Pseudo-code lines light up in step. |
| write | WRITE PATH. UPDATE v2 → database row v1 → v2; DELETE → the cache row is crossed out (the draft's "cross out the notebook line"), DELETED; quote card "because deletes are idempotent"; a second DELETE → STILL GONE · HARMLESS. |
| herd | HOT KEY. A crowd of 40 clients, cache row `post:42 HOT` gets struck; the crowd stampedes through the cache (MISS × MANY) and rings the database, which turns red and shakes; stamp THUNDERING HERD. Mood red. Poster frame. |
| lease | FACEBOOK'S FIX: LEASES (green). One client turns gold with a tag LEASE · 64-BIT TOKEN and goes to the database (ONE QUERY). |
| wait | Ring "10s · 1 token / key · default"; the rest form a queue (WAIT BRIEFLY); the gold client fills the cache (`post:42 = v2`); the queue retries into the cache, green, RETRY → HIT. |
| result | PEAK DATABASE QUERIES / SEC, herd-prone keys, measured over a week: WITHOUT LEASES 17,000 (counts up, red bar) then WITH LEASES 1,300 (green bar at 1,300/17,000 of the width); 17,000 struck through. |
| cost | WHAT IT COSTS (amber): "Some requests wait" (spinning ring) and "Slightly stale data: values 'marked as stale', for apps that can work with them". |
| tips | IN YOUR INTERVIEW: three cards tick on the words: Look-aside: fill on miss / Delete on write, say why / Name the herd (and stale sets, leases handle both). |
| twist | YOUR TURN (amber). Server A (new, v2) and Server B (old, v1, slow) race to the cache; v2 lands, then v1 lands last: cache v1 (red) vs database v2, tag STALE SET; "What stops it?"; COMMENT YOUR ANSWER. |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| 47 × 23 = 1,081; a friend who remembers | §1 Hook |
| "the same post, requested again and again" | §1 Hook ("the same profile, the same post, requested again and again") |
| "just read it from the database", "THE TRUTH" | §3 Naive approach ("The database is the truth…") |
| Facebook, as of 2013 | header: "Numbers are the paper's, as of 2013"; §10 |
| over a billion (1,000,000,000+) requests per second, handled by its memcache system | §2 stat table |
| trillions of items stored | §2 |
| "the largest memcached installation in the world", to its authors' knowledge | §2 note under the table |
| most reads repeat a recent read; the database becomes the bottleneck | §4, marked [ours] → on-screen tag OUR EXPLANATION |
| notebook beside the database | §5 analogy ([ours] per §10) |
| "look-aside cache" / "demand-filled look-aside cache" | §5 pattern |
| read: cache, on miss read DB, then fill | §5 Read; §8.1 |
| write: update DB, then delete the key; delete not update; "because deletes are idempotent"; doing it twice is harmless | §5 Write |
| crossed-out notebook line on write | §5 analogy + visual note |
| hot key invalidated, thousands of requests miss at once and hit the database = thundering herd | §5 "Two problems" |
| leases; on a miss one client gets a token (64-bit) to set the key | §6 Leases |
| one token per key every 10 seconds, by default; others wait briefly and retry (usually hit) | §6 "The same leases tame herds" |
| peak DB queries 17,000/s → 1,300/s, herd-prone keys, measured over a week | §2 table + §6 (17K/s → 1.3K/s) |
| some requests wait instead of reading the DB | §7 "Waiting instead of reading" |
| slightly stale data; values "marked as stale" for apps that can work with them | §7 "Briefly stale data is allowed" |
| interview checklist | §8 items 1–3 |
| stale set: two servers race, the slower writes old data after the newer one | §5 "Stale set" |
| leases handle both (stale sets and herds) | §6, §9 recap |
| footer: "Simplified, based on public sources, as of 2013. R. Nishtala et al., …, NSDI 2013." | §10 |

Not used: pools / "wildcard" (§6), the [ours] "system in its own right" line (§7: tried as a third cost
card, removed, it was on screen for under half a second), the 95% hit-rate practice question (§9).
No logos; "Facebook" only in plain type. Our own diagrams. The pseudo-code (`cache.get`, `db.update`…)
is our illustration of the §5 pattern, not the paper's code.

## Checks

- Whisper read-back (`voice.py --check`): all 17 lines heard as written. Whisper splits "1,081",
  "17,000", "1,300" and "look-aside" into two tokens, so those caption words are spread by the aligner
  (the pill on "look-aside," in `tips` stays about 1.2 s); timing still lands on the right word.
- Stills of every beat looked at twice (36 then 24 frames), fixed before video:
  - my `.dot` class collided with the kit's HUD dot (the HUD dot moved onto "SYSTEM"): renamed `.cdot`;
  - YOU bubble wrapped to two lines, so the strike only crossed half: widened to 800 px;
  - notebook rows ran past their card (scene 5): card widened to 520 px, links re-aimed;
  - packet tags sat on top of the App box: tags now ride beside the packet, on the side it travels to;
  - lease holder and its tag covered the "Database" label: routed to the node edges instead;
  - ring label overlapped RETRY → HIT: ring moved left; WAIT tag moved above the queue;
  - result scene: removed an invented-sounding "same keys · same week" tag; scaled the numbers up;
  - cost scene: dropped the third card, centred the two cards;
  - the stat counter sat at "0+" before the word "over": now counts from the card's entry;
  - hot key was struck before the viewer could read it: strike now on the word "key".
- Kit idea (not applied, kit is shared): `.dot` in reel.css is a generic name for the HUD dot; scoping
  it as `.hud .dot` would stop episode pages from breaking it by accident.
- Kit idea: `voice.py`'s aligner could join Whisper's split number tokens ("17 ,000") before matching.
- Render skipped the `--half` pass (CPU shared with two other renders); checked the 2.5 s sheet from
  the page first, then the full render's own sheet and stills.

- First full render's own sheet + 8 stills pulled from the mp4: two more fixes, then re-rendered to the
  same file:
  - the second DELETE's tag sat on top of the DELETED tag: DELETED now hides when the second one starts;
  - the LEASE · 64-BIT TOKEN tag slid across the "Cache" label as the gold client passed through the
    box: the tag now hides while the dot crosses the cache box.
- Loudness: integrated -15.0 LUFS, LRA 2.1 LU (kit loudnorm target -15).

## Final render

`out/S2E07.mp4`: 1080x1920, 30 fps, h264 + AAC, 82.6 s (2,479 frames). Poster `out/S2E07_poster.jpg`
= the THUNDERING HERD stamp over the stampede (t ≈ 48.7 s). Sheet `out/sheet.png` from the mp4.

## Unsure

- 17,000 / 1,300: the draft gives "17K/s to 1.3K/s" (and "17,000 → 1,300" in §2); the reel shows
  17,000 and 1,300, read as "seventeen thousand … thirteen hundred". Same numbers, but a reviewer
  re-opening the paper should confirm the exact figures.
- "Facebook, as of 2013": the year is the paper's; the system was described then, not measured on a
  stated date.
- The 47 × 23 hook and the notebook are the draft's analogies; the intermediate "working it out" bar has
  no number on it on purpose.
- The twist's answer (a lease token is invalid once the key was deleted, so the stale set is refused)
  is in §6 but not said in the reel, so the comments have something to answer.

## Round 2 (ROUND2.md: ChatGPT review, edited by the coordinator)

- All 17 lines replaced with ROUND2.md's wording, same ids; nothing reworded again. 221 words.
- `voice.py --check`: every line heard as written (Whisper prints "No post." for "No post?" and splits
  "follow-up", "1,081", "17,000", "1,300": punctuation/tokenising only).
- Every `W()` anchor remapped to the new word positions (hook1/2, slip, stat, break, name, read, write,
  herd, wait, result, cost, tips, twist); poster now on "thundering" + 0.6 s.
- On-screen text that quoted old lines: interviewer bubble "How do you serve the same post, over and
  over?"; YOU "Read it from the database."; tag "Interviewer: every time?" (was "Every read → database");
  hook tag "Straight from memory"; cost card "Slightly outdated data" (the "marked as stale" quote kept,
  it is the paper's); checklist "Cache on a miss / Delete on an edit, say why / Watch for a herd".
- Kit lesson applied: the 17,000 and 1,300 counters are hidden until their word (they sat at 0).
- Claims check: "Facebook's cache handled over a billion requests a second, held trillions of items"
  (§2); "The database slows everything down" is still §4 [ours] with the OUR EXPLANATION tag; the rest
  maps to the same sections as round 1.
