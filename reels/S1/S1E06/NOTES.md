# S1E06 · What does 99.9% really cost you? (the 2017 AWS S3 outage: latency, throughput, availability, the nines)

Draft: `plan_in_depth/Episodes/S1E06_AWS_S3_Outage_Availability_DRAFT.md` (v0).
Source: AWS, "Summary of the Amazon S3 Service Disruption in the Northern Virginia (US-EAST-1) Region", event of
28 Feb 2017. As of: 28 Feb 2017 (and the fixes announced in that summary). All times are PST, from the summary.
The availability table, the outage length and the multiplication rule are the draft's **[ours]**: every one carries an
OUR ARITHMETIC tag on screen.

Voice: Kokoro `af_heart`, speed 1.05. 18 lines, 219 caption words (more spoken: "ninety-nine point nine percent",
"A W S", "S three"). Links to S1E05 (it ends on servers and sums; this one asks what "up" means); the end card
points to S1E07 "Can one database pair run a stock broker?".

## Script

| id | line |
|---|---|
| hook | One morning, apps stop loading pictures and files. Nobody hacked anything. |
| ask | Your interviewer asks: how available should your app be? |
| you | You say: 99.9%. Cloud storage doesn't go down. |
| slip | Then the follow-up: how much downtime is that? |
| cmd | In 2017, someone at AWS runs a command to remove a few S3 servers. |
| typo | One input is wrong. A larger set is removed. |
| index | They held up S3's index, the map of every object. Until it restarts, S3 can't serve requests. |
| down | Everything built on it goes down too. Even the status page can't update: it depends on S3. |
| back | Back to normal at 1:54 PM: about four hours, seventeen minutes. |
| plaza | A toll plaza. Latency: one car's delay. Throughput: cars per hour. Availability: is it open at all? |
| nines | Three nines allows about 43 minutes of downtime a month. |
| six | That one morning would use up roughly six months of it. |
| mult | Dependencies multiply. Three of them at 99.9%? At most about 99.7%. |
| guard | The fix: the tool now works slowly, and stops at a minimum. |
| cells | And they start splitting the index into smaller cells, so a failure hits less. |
| cost | The cost? Routine work slows down, on purpose. |
| intv | In your interview: turn nines into minutes, multiply dependencies, ask what fails with each. |
| turn | Your service needs two others, each 99.9%. What's the most it can promise? Tell me in the comments. |

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | "ONE MORNING": three phones (our drawing) labelled PHOTOS / FILES / CHAT load their pictures and files; from "stop" every tile breaks in a seeded order (broken-image glyph, red border, a shake), FAILED rows, amber spinners; tags ✕ PICTURES, ✕ FILES, ✕ ALL AT ONCE; on "Nobody" a card with a shield: "Nobody hacked anything." · NOT AN ATTACK · SO WHAT BROKE? (mood: problem from "stop") |
| ask | Amber INTERVIEWER bubble types "How available should your app be?"; a readout card rolls amber digits (AVAILABLE · SHARE OF TIME UP) next to an empty ONE YEAR bar; Web app / Phone app / Admin nodes pop in (mood: amber) |
| you | Cyan YOU bubble types "99.9%. Cloud storage doesn't go down."; the readout locks on 99.9% (cyan), the year bar fills green with a thin red sliver; a Cloud storage node (ONE OBJECT STORE) appears under the three apps, dots flow into it; green tag ✓ DOESN'T GO DOWN |
| slip | The bubble becomes INTERVIEWER · FOLLOW-UP, types "How much downtime is that?"; YOU bubble dims; 99.9% blinks amber, "DOWN = ? HOURS" under the year bar, the red sliver pulses; the tag turns to "? DOESN'T GO DOWN" (mood: amber) |
| cmd | "AWS S3 · US-EAST-1 · 28 FEB 2017" + AS AWS'S SUMMARY DESCRIBES, clock 9:37 AM PST; "S3 TEAM · DEBUGGING A SLOW BILLING SYSTEM / FOLLOWING AN ESTABLISHED PLAYBOOK"; a terminal (OUR SKETCH · NOT THE REAL COMMAND) types "# remove a small number of servers / # from a billing subsystem / $ remove-servers [a few]"; a 14×7 grid of server tiles (S3 SERVERS · US-EAST-1) with blinking LEDs; on "remove" four tiles get a cyan dashed outline, tag MEANT: A SMALL NUMBER OF SERVERS |
| typo | On "wrong" the input glitches red and is struck through, tag ONE INPUT · ENTERED WRONG; on "larger" the outline sweeps over 56 tiles which turn red; on "removed" they drop out one by one leaving dashed gaps; tag REMOVED: A LARGER SET THAN INTENDED · OUR SKETCH · NOT TO SCALE (mood: problem) |
| index | "WHAT THOSE SERVERS HELD UP": a card S3 · US-EAST-1 with two boxes, Index (METADATA + LOCATION OF EVERY OBJECT; a map of object dots lights on "every object"; GET · LIST · PUT · DELETE / EVERY ONE NEEDS IT) and Placement (STORAGE FOR NEW OBJECTS · ← NEEDS THE INDEX); below, GET / LIST / PUT / DELETE chips run Apps → S3 and come back green ✓; on "restarts" both boxes go red, the map goes dark, restart bars crawl, tag FULL RESTART · BOTH; chips now bounce off S3 red ✕; tag S3 CAN'T SERVE REQUESTS |
| down | "EVERYTHING BUILT ON IT · US-EAST-1": S3 (RESTARTING, red, pulsing) in the middle; S3 console, EC2 (NEW LAUNCHES), EBS (VOLUMES FROM S3 SNAPSHOTS), Lambda (FUNCTIONS) around it; their links turn red one by one with red dots running out of S3, each box turns red; on "status page" a STATUS PAGE · AWS'S OWN window slides up; on "can't update" a lock: "Can't update · UNTIL 11:37 AM"; on "depends" a red dashed link to S3 and tag ITS CONSOLE DEPENDED ON S3 |
| back | "THE TIMELINE · PST" + FROM AWS'S SUMMARY: a green line fills down through 9:37 AM Command run · 11:37 AM Status page can update · 12:26 PM Index serves again (GET · LIST · DELETE) · 1:18 PM Index fully recovered · 1:54 PM S3 normal again (PLACEMENT (FOR PUT) DONE), reaching 1:54 on the word; a card counts up to ≈ 4 h 17 min + OUR ARITHMETIC · 1:54 PM − 9:37 AM · COMMAND → FULL RECOVERY |
| plaza | Mood: fix. "THREE NUMBERS FOR 'WORKING'" + AN ANALOGY: a top-down toll plaza (our drawing), four lanes, booths with raised arms, cars stop, wait and go; LATENCY card "One car's delay" (a dashed WAIT box on one booth, a ring fills while the car waits, a wait bar) · THROUGHPUT card "Cars per hour" (a violet EXIT · COUNT EVERY CAR line, a tally dot per car through) · AVAILABILITY card "Open at all?" OPEN; on "open" every arm drops (red/white), CLOSED, cars queue, the card flips to CLOSED (red); "Fast and wide is useless if it's closed." |
| nines | "WHAT THE NINES ALLOW" + OUR ARITHMETIC · 365-DAY YEAR · 30-DAY MONTH: table UP / DOWN PER YEAR / DOWN PER MONTH for 99%, 99.9% (THREE NINES), 99.99%, 99.999%; the 99.9% row lights green on "nines", ≈ 43 min pops on "43"; a block MONTH 1 · 43 min, "ONE MONTH'S BUDGET AT 99.9%" |
| six | Mood: amber. The other rows dim; five more month blocks join (MONTH 1–6, 43 min each), "THAT MORNING VS A 99.9% BUDGET"; a red fill burns through all six from "use up"; ≈ 4 H 17 MIN · ONE MORNING; "≈ 6 months' allowance"; IF YOUR TARGET WERE 99.9% · 6 × 43 MIN ≈ 4 H 18 MIN / NOT AN AWS PROMISE OR FIGURE. **Poster frame** (end of `six` + 0.1 s) |
| mult | "DEPENDENCIES MULTIPLY" + OUR ARITHMETIC: Your app (NEEDS ALL THREE) on a spine; Storage, Database, Login slide in, each 99.9%, with 0.999 / × 0.999 / × 0.999 beside them; a rule, ≈ 0.997; card AT MOST ≈ 99.7% · EVERY DEPENDENCY TAKES A BITE. No two-dependency figure is ever shown (it is the YOUR TURN answer) |
| guard | Mood: fix. "HOW AWS CHANGED IT" + AS AWS'S SUMMARY DESCRIBES; card "A slower, safer tool" (REMOVES CAPACITY MORE SLOWLY · NEVER BELOW A MINIMUM): a 30-segment capacity bar loses one segment at a time, slowly, and stops at an amber MINIMUM REQUIRED line; on "minimum" REFUSED · BELOW MINIMUM; OTHER TOOLS AUDITED FOR SIMILAR CHECKS. The two other changes wait below, dimmed |
| cells | Card "Smaller cells" (INDEX: FURTHER PARTITIONING · MOVED UP TO START AT ONCE) lights: one Index box splits into 12 cells with traffic dots; on "failure" one cell turns red with a pulse ring, the rest stay green: ONE CELL FAILS · THE REST KEEP SERVING · SMALLER BLAST RADIUS; on "hits" card "Status page" lights: ITS ADMIN CONSOLE NOW RUNS ACROSS MULTIPLE AWS REGIONS, three linked region dots |
| cost | Mood: amber. "THE COST": rows Routine work slows down (ON PURPOSE · SO A TYPO ISN'T AN OUTAGE) and Cells add design work (MORE PIECES TO ROUTE, DEPLOY, WATCH · OUR READING); quote "took longer than expected" — AWS'S SUMMARY, ON THE FULL RESTART (NOT DONE IN LARGER REGIONS "FOR MANY YEARS") |
| intv | "IN YOUR INTERVIEW" · "How available should this be?"; rows tick: Turn nines into minutes (99.9% ≈ 43 MIN A MONTH · OUR ARITHMETIC) · Multiply dependencies (EVERYTHING ON THE CRITICAL PATH) · Ask what fails with each (IS THE STATUS PAGE ONE OF THEM?) |
| turn | Mood: amber. "YOUR TURN" + PRACTICE QUESTION · NOT FROM THE SOURCE: "Your service needs two others, each 99.9%. What's the most it can promise?"; Your service → Service A 99.9%, Service B 99.9%, dots flowing; a glowing "≈ ??.?%" (no answer given); COMMENT YOUR ANSWER; "NEXT EPISODE · S1E07 Can one database pair run a stock broker?" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| One morning, apps stop loading pictures and files, all at once; nobody hacked anything | §1 Hook (scene-setting; the summary's own words are "everything built on S3 in the region went down", §4.5) |
| "How available should this (your app) be?" | §8 |
| Naive answer: our storage is very reliable, build on it and don't worry ("Cloud storage doesn't go down"); several apps on one object store | §3 (+ its diagram note) |
| "How much downtime is that?" | §8 step 1, §9 Q1 |
| AWS S3, US-EAST-1 (Northern Virginia), 28 Feb 2017; "as AWS's summary describes" | header (anchor), §10 |
| 9:37 AM PST, the command is run | §2 |
| The S3 team was debugging a slow billing system, using an established playbook | §4.1 |
| A command meant to remove a small number of servers from a billing subsystem ("a few S3 servers") | §4.1 |
| One input entered incorrectly; a larger set of servers removed than intended (grid sizes: OUR SKETCH · NOT TO SCALE; command text: OUR SKETCH · NOT THE REAL COMMAND) | §4.2 |
| Those servers supported the index (metadata + location of every object, needed for every GET, LIST, PUT, DELETE) and placement (storage for new objects, needs the index) | §4.3 |
| Both needed a full restart; while they restarted S3 could not serve requests | §4.4 |
| Everything built on S3 in the region went down: S3 console, EC2 new launches, EBS volumes restored from S3 snapshots, Lambda | §4.5, §2 (4 other services) |
| The status page could not update per-service status until 11:37 AM; its console depended on S3 | §4.5, §9 Q2 |
| 11:37 AM status page; 12:26 PM index serves GET, LIST, DELETE; 1:18 PM index fully recovered; 1:54 PM placement (PUT) done, S3 operating normally | §6 recovery timeline, §2, §4.5 |
| ≈ 4 h 17 min, command to full recovery — OUR ARITHMETIC | §2 [ours] |
| Toll plaza: latency = one car's delay (the draft: how long one car waits), throughput = cars per hour, availability = open at all; "fast and wide is useless if it's closed" (labelled AN ANALOGY) | §5 analogy |
| Table: 99% ≈ 3.65 days / ≈ 7.2 h; 99.9% ≈ 8.8 h / ≈ 43 min; 99.99% ≈ 53 min / ≈ 4.3 min; 99.999% ≈ 5.3 min / ≈ 26 s (365-day year, 30-day month) — OUR ARITHMETIC | §5 [ours] |
| "Three nines" = 99.9% | §5 table |
| That morning would use up roughly six months' worth of a 99.9% allowance; 6 × 43 min ≈ 4 h 18 min; "if your target were 99.9% · not an AWS promise or figure" — OUR ARITHMETIC | §5 [ours]; the draft forbids quoting an S3 SLA |
| Three dependencies at 99.9% each → at most ≈ 99.7% (0.999 × 0.999 × 0.999); storage + database + login; "every dependency takes a bite" — OUR ARITHMETIC | §5 [ours] |
| The tool removes capacity more slowly and refuses to take any subsystem below its minimum required capacity; other tools audited for similar checks | §6 |
| Cells: small partitions, smaller blast radius; the index's further partitioning, planned for later that year, moved up to start at once ("they start splitting the index into smaller cells") | §6 |
| The status page's admin console changed to run across multiple AWS regions | §6 |
| Cost: guardrails slow routine work on purpose, the price of a typo not becoming an outage | §7 |
| Cost: cells add design work, more pieces to route, deploy and watch — OUR READING | §7 [ours] |
| "took longer than expected"; not fully restarted in larger regions "for many years" | §7 (quotes from the summary) |
| Interview: turn the target into minutes a month; multiply the dependencies on the critical path; ask what fails with each, incl. the status page | §8 steps 1–3 |
| Your turn: two dependencies at 99.9% each, what's the most you can promise? (PRACTICE QUESTION; answer not given) | §9 Q3 |
| Next: S1E07 "Can one database pair run a stock broker?" | S1E07 draft title |

Left out on purpose: §8 step 4 (cells + guardrails as an interview move: already shown in the fix scene, no time);
"some other services then needed extra time to work through a backlog" (§6, kept the timeline to five stops); the
recap "each nine cuts allowed downtime by ten" as a spoken line (the table shows it); any S3 SLA or durability figure
(the draft forbids it).

## Checks (23 Dec 2026)

- **Final:** `out/S1E06.mp4`, 1080x1920, 30 fps, h264 + aac, **87.5 s** (2,626 frames), 21.2 MB; poster = the nines
  table with all six month blocks burnt and "≈ 6 months' allowance" (t = end of `six` + 0.1 s); `out/sheet.png`
  from the mp4.
- **Voice:** Kokoro af_heart, speed 1.05; 18 lines, 219 caption words, about 2.5 caption words a second (more spoken:
  every "99.9%" is five words). Cut from 92.1 s (first voicing) by shortening five lines and a few pauses.
  `voice.py --check` (primed): every line read back as written, every round.
- **Unprompted Whisper** (faster-whisper small, no prompt) on the first render heard "one car's *weight*" and
  "routine work gets *lower*". Reworded to "one car's delay" and "Routine work slows down, on purpose" (cards
  changed to match), re-voiced, checked voice.wav unprompted (both fixed), re-rendered to the same file. Final mp4
  read-back: the whole script word for word, with only formatting differences ("AWS" printed as "a WS", spoken as
  letters; "1:54" as "1.54"; "stop" once as "stopped", the same audio read "stop" in the first pass).
- **Loudness:** ebur128 on the mp4: integrated -15.1 LUFS, LRA 1.8 LU.
- **Stills before video:** 57 stills (every beat), then 26 + 4 + 2 after fixes. Fixed: empty lower half in the hook
  (phones taller, card lower) and in the interview (apps appear with the question); YOU bubble wrapping onto the
  readout card; ONE INPUT tag wrapping over the terminal; the sketch command implying which input was wrong
  ("--count" removed); request chips crossing in one row (one chip per row); outage links running behind other boxes
  (services now sit either side of S3); the duration card's number over its label; booths that didn't read as a toll
  plaza (booths, raised arms, WAIT box); "Database99.9%" collision; the REFUSED tag over a label; a region canvas
  sitting on its card's text (`canvas.abs` overrides `right:`); "Index · one big piece" (the draft says *further*
  partitioning, so the box just says "Index"); empty lower halves in the fix and cost scenes.
- **After the render:** mp4 sheet + 16 frames pulled from the two renders at full size: nothing outside the 70 px
  margins or the y 230–1410 band, captions never covered, captions in step with the words, footer two lines, no
  frozen stretch (cars, dots, LEDs, typing, counters and glows always moving). The YOUR TURN screen never shows a
  two-dependency figure (99.8% is the answer) and the rolling digits in the interview scene stop before the voice
  gives 99.9%.

## Unsure / for a person

- The hook ("apps stop loading pictures and files") is the draft's own scene-setting (§1), not a line from the
  summary. It is shown as three generic phones, no product names.
- "Cloud storage doesn't go down" is the naive answer (§3 "very reliable ... not worry"), a little sharper than the
  draft's wording so the break lands.
- Voice says "a few S3 servers" and "a larger set"; the grid draws 4 and 56 tiles. Both are labelled OUR SKETCH ·
  NOT TO SCALE; the summary gives no counts.
- The voice says "the tool now works slowly"; the screen says the summary's "removes capacity more slowly".
- "They start splitting the index into smaller cells": the draft says further partitioning was moved up to start at
  once, not that it was finished; the card says "FURTHER PARTITIONING · MOVED UP TO START AT ONCE".
- Duration is 87.5 s, inside 60–90 s but longer than S1E01/S1E03 (78/81 s): the times and the arithmetic take words.
- The draft is v0: its checklist (re-trace every time to the summary, confirm the summary's publication date) is not
  ticked yet.

## Kit ideas (not applied: kit/ is shared)

- `canvas.abs { left: 0; top: 0 }` (common in the pages) silently overrides `right:` on a canvas; place canvases
  with `left`.
- A seeded "cars / queue at a gate" helper would suit any availability or rate-limit episode.
