# S1E05 · How many messages is a lot? (WhatsApp, 2014: back-of-envelope estimation)

Draft: `plan_in_depth/Episodes/S1E05_WhatsApp_Estimation_DRAFT.md` (v0, incl. the 2026-12-09 correction: the
talk's slide 4 DOES give peaks; the reel shows them).
Source: Rick Reed, "That's 'Billion' with a 'B': Scaling to the next level at WhatsApp", Erlang Factory SF,
7 Mar 2014. As of: 7 Mar 2014. All company numbers are 2014 figures.

Rebuild of the pre-kit S1E05 (89 s, mostly static cards, and it said "Busiest second: not in the talk", which
the draft's correction rules out). This one is built on the kit, in S1E01's look.

Voice: Kokoro `af_heart`, speed 1.05. 18 lines, 200 caption words (more spoken: numbers read out).

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hi | "ONE MESSAGE": two phones (our drawing), "hi" typed in yours, send pressed, a dot arcs to your friend's phone, ✓ becomes ✓✓, a ripple; on "phone down" yours tilts away |
| ask | Amber INTERVIEWER bubble types "Hundreds of millions of people. How many servers?"; a field of 2,400 dots fills the screen; chips "1? SERVER · 100? · 10,000?" pop on "how many" |
| you | Cyan YOU bubble types the naive answer; the "1?" chip slides to the middle and becomes Server · JUST ONE; five phones above, Database below; dots go phone -> server and back on a loop; "EVERY PHONE: 'ANY NEW MESSAGES?'" |
| slip | FOLLOW-UP bubble types "How many messages a second?"; an amber "? / SEC" badge pulses next to the server |
| wa | "WHATSAPP · 2014" + "FROM A PUBLIC TALK · 2014 FIGURES"; cards 465M monthly users and 147M phones connected at the same time count up; below, 465 dots (1 dot = 1 million monthly users), 147 of them light up and pulse as the 147 counts |
| msgs | The dot grid gives way to 19B messages in / day (left) and 40B out / day (right), a Servers node with a dot stream in from the left and a busier one out to the right, a 24 H ring sweeping |
| div | "DO THE SUMS" + OUR ARITHMETIC: a 1-DAY bar splits into 24 hours, then 1,440 minutes, then a shimmering 86,400-second hatch; the big number rolls 1 -> 24 -> 1,440 -> 86,400 "seconds in a day"; 24 h × 60 × 60 = 86,400 s builds; one second lights white ("1 S"); on "Divide" the card types 19,000,000,000 ÷ 86,400 and 40,000,000,000 ÷ 86,400 |
| persec | Each result rolls down from the big number: ≈ 220,000 / s (in), ≈ 460,000 / s (out); "ROUNDED HARD · UNITS KEPT: MESSAGES PER SECOND" |
| over | Problem mood, "THE ONE SERVER, EVERY SECOND": dots pour from seven phones into one server drawn as a container, which fills cyan -> amber -> red and overflows over both rims; tags ≈ 220,000 in / s and ≈ 460,000 out / s; stamp "FAR BEYOND ONE SERVER"; "YOU, EARLIER: One server, one database." struck through |
| conn | "AND IT HOLDS EVERY LINE OPEN": 147,000,000 counts up, "phones connected at the same time"; ~500 phone dots ring the one server, each with a line, pulses running along every line; the server turns red; on "even when nobody's typing" the dots dim, a few "…" bubbles fade, tag "IDLE, BUT STILL OPEN" |
| name | Fix mood, "THIS IS CALLED" / "Back-of-envelope estimation."; an envelope (our drawing) gets the sums typed on it: 19B ÷ 86,400 ≈ 220K/s in · 40B ÷ 86,400 ≈ 460K/s out · 147M lines held open · one box? no.; "Do the sums before you draw boxes." |
| recipe | "THE RECIPE · FOUR MOVES": four rows light green as said, each types its worked line: 465M USERS · 19B IN · 40B OUT · 147M ONLINE / ÷ 86,400 → ≈ 220K IN/S · ≈ 460K OUT/S / WORK: 460K MSGS/S · OPEN: 147M LINES / THEN DIVIDE → HOW MANY MACHINES?; tag "HABIT: ROUND HARD · KEEP UNITS · SAY ASSUMPTIONS" |
| check | "HOW WHATSAPP RAN IT · 2014" + "FROM THE TALK": the one server shrinks away and a 15×10 grid of server tiles fills in from the centre while "~150 chat servers" counts up; on "a million phones" each tile fills and a zoom card says "≈ 1M phones ON EACH SERVER" with dots |
| math | Card + OUR ARITHMETIC: 147,000,000 ÷ 150, the result rolls down to ≈ 980,000 phones per server; ✓ "About 1 million, as in the talk"; "460,000 OUT/S ÷ 150 ≈ 3,000 MSGS/S PER SERVER · OUR ARITHMETIC · IF EVENLY SPREAD". **Poster frame** (just before the scene fades) |
| avg | Amber, "ONE CATCH" / "A day's average isn't the busiest second."; average bars grow: ≈ 220K AVG (in), ≈ 460K AVG (out), dashed average markers |
| peak | Peak bars punch past the markers: 342K PEAK (in), 712K PEAK (out, glowing), 230K PEAK logins/s; legend "DAILY AVERAGE · OUR ARITHMETIC / PEAK · FROM THE TALK'S SLIDES"; card "≈ 1.5× peak over the average" + OUR ARITHMETIC |
| intv | "IN YOUR INTERVIEW" + "Design a chat app for 100 million users."; four rows tick: Get the numbers (USERS · MESSAGES PER USER PER DAY) · Divide by 86,400 (ROUND HARD: ABOUT 100,000) · Say it per second (AND STATE THE PEAK YOU ASSUME) · Then draw the boxes (NOT BEFORE) |
| turn | "YOUR TURN" + "PRACTICE · MADE-UP NUMBERS": 2,000,000 phones online. / Each server holds 1,000,000. / How many servers?; a dot field -> a dashed server "1,000,000 EACH" × a pulsing "?"; "COMMENT YOUR ANSWER"; "NEXT EPISODE · S1E06 What does 99.9% really cost you?" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Texting a friend, it lands before you put your phone down (scene, not a claim) | §1 Hook |
| "Hundreds of millions of people. How many servers?" · 1? 100? 10,000? | §1 |
| Naive answer: one server, one database, every phone asks it for new messages | §3 |
| "How many messages a second?" (do the sums first) | §4 |
| WhatsApp, 2014; from a public talk; 2014 figures | header (anchor: Reed, Erlang Factory SF, 7 Mar 2014) |
| 465 million monthly users (screen only) | §2 |
| 147 million phones connected at the same time | §2, §4 step 3 |
| 465 dots = 1 million monthly users each, 147 lit (a picture of the two numbers above) | §2 |
| 19 billion messages in (received) a day, 40 billion out (sent) a day; the gap is not explained | §2 + its note |
| 86,400 seconds in a day (24 × 60 × 60) — OUR ARITHMETIC tag | §4 step 1 [ours] |
| ≈ 220,000 messages in a second, ≈ 460,000 out — OUR ARITHMETIC tag | §4 step 1 [ours] |
| "Rounded hard, units kept" | §5 habit |
| "Far beyond one ordinary server" (no single-server capacity number anywhere) | §4 step 2 |
| Every connected phone keeps a line open, even when nobody's typing | §4 step 3 |
| Back-of-envelope estimation; do the sums before you draw boxes | §5 heading, §8 step 4 |
| Envelope sums (19B ÷ 86,400 ≈ 220K/s, 40B ÷ 86,400 ≈ 460K/s, 147M lines held open, one box? no.) | §4 [ours], §4 step 2 |
| Recipe: write the givens, make them per second, count the work and what's held open, compare to one machine then divide | §5 recipe |
| Habit: round hard, keep units, say assumptions | §5 habit |
| About 150 chat servers, each holding about a million phones | §6 (Reed, 2014) |
| 147,000,000 ÷ 150 ≈ 980,000 phones per server, matches "about 1 million" — OUR ARITHMETIC tag | §6 [ours] |
| 460,000 out/s ÷ 150 ≈ 3,000 msgs/s per server, if evenly spread — labelled | §6 [ours, assumes even spread] |
| A day's average isn't the busiest second | §7 |
| Peaks: 342K msgs in/s, 712K out/s, 230K logins/s ("Their own peak: 712,000 out a second") | §7 (slide 4, the 2026-12-09 correction) |
| Averages ≈ 220K in, ≈ 460K out — OUR ARITHMETIC | §4, §7 [ours] |
| Peak ≈ 1.5× the average — OUR ARITHMETIC tag | §7 |
| "Design a chat app for 100 million users." · get the numbers, divide by 86,400, say it per second, then draw boxes | §8 |
| "Round hard: about 100,000" (86,400 ≈ 100,000) | §5 habit |
| "State the peak you assume" | §7 ("in an interview the peak is an assumption you state") |
| Your turn: 2 million phones online, 1 million per server, how many servers? — tagged PRACTICE · MADE-UP NUMBERS; answer not given | §9 Q3 (practice, not company facts) |
| Next: S1E06 "What does 99.9% really cost you?" | S1E06 draft title |

Left out on purpose: the ~550-server total fleet (it needs the "more than chat servers" caveat and the screen
was full); the cost point "the system must know which server holds each phone" (draft §7 marks it as our
reasoning; no time left in 90 s, and the peak twist is the sourced one); the caterer analogy; Q1 (8.64 billion
a day) and Q2; any latency table; the talk's "decouple, parallelise..." takeaway (reserved for S7E01).

## Checks

- **Final:** `out/S1E05.mp4`, 1080x1920, 30 fps, h264 + aac, **83.6 s** (2,509 frames); poster = the fleet
  card with ≈ 980,000 + "About 1 million, as in the talk" (t = start of `avg` - 0.36 s, before the fade);
  `out/sheet.png` from the mp4.
- **Voice:** Kokoro af_heart, speed 1.05; 18 lines, 200 caption words. `voice.py --check` (primed): every
  line read back as written after two fixes: "You send hi" came back "You send high" (now "You text a
  friend"; the phone still shows "hi"), and "WhatsApp's real design" came back "What's WhatsApp's real
  design?" (now "And the real design?"). First take was 90.8 s; cut to 83.6 s (465M moved to screen only,
  shorter ask/slip/check/math/peak/intv lines).
- **Independent read-back:** faster-whisper small on the final mp4, no prompt: the whole script word for word,
  except "What's app 2014" (Whisper's spelling of the name; the audio is right), "Divide about 220,000" (two
  lines run together) and "compared to one machine" for "Compare to one machine" (the 'e-t' blends together; captions say
  "Compare"). Not re-voiced for that.
- **Loudness:** ebur128 on the mp4: integrated -15.1 LUFS, LRA 1.7 LU (target about -15).
- **Stills before the video:** 34 beat stills, then 16 + 5 + 13 more after fixes, reviewed as tiled sheets.
  Fixed: the "10,000?" chip text touching its edge; the "? / SEC" badge over the moving dots (moved left of
  the server); an empty lower half during `wa` (now the 465-dot grid, 147 lit); the out counter showing "0B"
  before "40" (counts start with the card); an empty screen while the day bar split (now a big 1 -> 24 ->
  1,440 -> 86,400 roll, staged across the spoken number so no stage flashes by); a card with 200 px of dead
  space (shorter, bigger type, units tag); overflow dots covering the in/out tags (tags now above the dots,
  beside the server); the fleet grid touching its tag; zoom-card dots over its text; the 3,000 line wrapping
  one word; the logins label showing before its bar; four "?" slots that could hint at an answer (now one
  server × ?); "seconds in a day" under a mid-roll number (says "seconds" until it lands).
- **After the render:** mp4 sheet + six full-size frames from the mp4 (hook, overflow, open lines, fleet,
  peak, last frame): nothing outside the 70 px margins or the y 230-1410 band, captions never covered and in
  step with the words, no frozen stretch (dots, counters, rings or glows move in every shot; the picture
  changes every 2-4 s).

## Unsure / for a person

- Rolling counters pass through in-between values for a few frames (e.g. "≈ 1,728,257" on the way down to
  980,000). That's the series' counting convention (S1E01 counts up the same way), but a paused frame shows a
  number nobody claimed.
- The 465-dot grid (1 dot = 1 million monthly users, 147 lit) is our picture of two sourced numbers; it
  implies nothing beyond them.
- "Servers · WHATSAPP" in the in/out shot and the 24 H ring are pictures, not the talk's architecture.
- "Their own peak" in the voice means the peak on the talk's slide 4; the screen says "FROM THE TALK'S SLIDES".
- The draft is v0: its checklist (re-trace every number to the Reed slides) is not ticked yet.

## Kit ideas (not applied: kit/ is shared)

- A log-scale `R.roll(el, v0, v1, p)` reads as "the big number dividing down" (19,000,000,000 -> 220,000);
  linear counting can't show that. Defined in this page as `roll()`.
- `render.py stills` could tile its own output (here `_tools/montage.py`, 4-5 stills per image). ffmpeg's
  drawtext fails on this machine (no fontconfig), so labels have to come from the file order.
