# S1E04 · What are we actually building? (Instagram, 2011: requirements first)

**BACKLOG EPISODE: its source has not yet been read by a person.** The post was opened by an automated fetch
(the Medium copy of Instagram Engineering's post), not checked by a person. Publish this reel only after a person re-reads the post and
ticks the draft's promotion checklist (14M+ users; 3 engineers; 100+ instances; stateless app servers; EBS disk
seeks; Gearman about 200 workers; fan-out in Gearman; S3 and CloudFront; master-replica pairs with snapshots;
the three principles).

Draft: `plan_in_depth/Episodes/S1E04_Instagram_Requirements_First_DRAFT.md` (v0, 2026-12-17).
Source: Instagram Engineering, "What Powers Instagram: Hundreds of Instances, Dozens of Technologies", 2 Dec 2011.
As of: 2 Dec 2011. All company facts are as the post describes them in Dec 2011.

The post never uses the word "requirements". Reading its choices as answers to requirements is ours (the draft
says so), and the reel says it in the voice ("It never says requirements. But read each choice as an answer.")
and on screen (OUR READING tags on the break, the map and the six-question list).

Voice: Kokoro `af_heart`, speed 1.05. 17 lines, 223 caption words, 82.5 s of voice.
Links: S1E03 ends with "Next episode · S1E04 What are we actually building?"; this one's end card points to
S1E05 "How many messages is a lot?".

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| ask | Amber INTERVIEWER bubble types "Design a photo-sharing app."; tag NOTHING MORE pops; a dashed WHITEBOARD frame below reads "EMPTY · ONE LINE OF BRIEF", a pen hovers over it (mood: amber) |
| you | Cyan YOU bubble types "Regions, shards, caches everywhere."; the pen zigzags as a giant diagram draws itself on the board: REGION 1–3 frames, a load balancer and three APP boxes each, then four SHARD cylinders each, then CACHE bars, then extra caches and links between regions; request dots run down every region |
| slip | FOLLOW-UP bubble types "How many users? Who will run it?"; the diagram dims, amber "?" pins pop on each region; on "never" a red stamp YOU NEVER ASKED lands (the board shakes), the YOU bubble's text is struck through and its border turns red (mood: amber, then problem) |
| ig | "INSTAGRAM · 2011" + "AS THE DEC 2011 POST DESCRIBES". Three cards wait as questions: HOW MANY USERS? / HOW MANY MACHINES? / WHO RUNS IT?. On "14": **14M+** pops, 14 blocks fill one by one plus a "+" ("1 BLOCK = 1 MILLION USERS"); "users, in 'a little over a year'" |
| team | **100+** "instances in the cloud": a 10×10 grid of tiles fills and blinks, a "+" ("1 TILE = 1 INSTANCE"); **3** engineers: three person figures pop and bob |
| break | Mood: problem. "WHERE IT BREAKS" + OUR READING. "Is it scalable?" types. Two cards: EVERYTHING, DAY ONE (the giant diagram, small) and JUST BUILD (one "app" box), an amber "?" between them; on "meaningless" both dim, tags TOO BIG? / TOO SMALL?, "NO REQUIREMENTS · NO WAY TO TELL"; rows slide in on their words: What must scale? (UPLOADS? READS? NOTIFICATIONS?) · How much? (HOW MANY USERS · HOW FAST IT GROWS) · Who runs it? (TEAM SIZE · SKILLS) |
| name | Mood: fix. "THIS IS CALLED" · **Requirements first.** · "Ask before you draw."; six numbered empty slots slide in under it, badges pulse in a wave; tag OUR LIST · SIX QUESTIONS |
| qs | Each slot fills as its question is said, lit green, then stays: How many users? · What do they do most? · What must be fast? (… AND WHAT CAN WAIT?) · What must never be lost? · Who runs it? (TEAM SIZE AND SKILLS ARE REQUIREMENTS TOO) · What will you leave out? (OUT OF SCOPE) **Poster frame** (end of this line, all six filled) |
| rule | "HOW INSTAGRAM BUILT IT · 2011" + "THE POST'S STATED PRINCIPLES" · "Three principles"; three quote rows light as said: "Keep it very simple." (five squares merge into one) · "Don't re-invent the wheel." (a turning wheel) · "Go with proven and solid technologies when you can." (a pulsing check); "— INSTAGRAM ENGINEERING, DEC 2011"; a title card for the post at the foot |
| read | "READ EACH CHOICE AS AN ANSWER" + OUR READING; "The post never says 'requirements'." types; a two-column map (THE NEED · OUR READING → THEIR CHOICE · THE POST) appears as three rows of "?" slots; below, the six questions come back; on "answer", three of them (fast, never lost, who runs it) glow amber: "THREE OF THEM, READ AGAINST THE POST'S CHOICES" |
| cloud | Row 1 fills: **3 engineers** ("WE'VE ONLY GOT 3 ENGINEERS") → **Amazon EC2** (NOT SELF-HOSTED). Panel: three engineers, work dots flowing to a cloud AMAZON EC2 full of blinking RENTED INSTANCES; on "not their own" a box OWN SERVERS is struck out in red |
| queue | Row 2: **Instant uploads** (UPLOADS FINISH QUICKLY) → **A task queue** (GEARMAN · ABOUT 200 WORKERS). Panel, on a loop: PHONE → APP SERVER, a green dot back and a ✓ UPLOADED chip; then SHARE, NOTIFY, FAN-OUT jobs drop into TASK QUEUE one behind another and go to a grid of WORKERS · ABOUT 200; "THE UPLOAD FINISHES · HEAVY WORK RUNS IN THE BACKGROUND" |
| safe | Row 3: **Photos never lost** (THE DATABASES TOO) → **Amazon S3** (SERVED THROUGH CLOUDFRONT). Panel: PHOTO → AMAZON S3 → CLOUDFRONT ("SERVES THE PHOTOS") with dots; on "databases" MASTER and REPLICA cylinders with copies running between; on "snapshots" snapshot frames stack up, FREQUENT SNAPSHOTS |
| cost | Mood: amber. "THE COST" + AS THE POST DESCRIBES · "What it cost them". A cloud of SOMEONE ELSE'S MACHINES whose tiles freeze grey (FROZE) every 1.6 s; row Someone else's cloud (EARLIER UBUNTU VERSIONS FROZE UNDER HIGH TRAFFIC); on "disks" row Not enough disk seeks (SO THE WORKING SET HAD TO LIVE IN MEMORY): a disk whose arm jumps track to track, blocks flying into MEMORY · THE WORKING SET, which fills (→ MEMORY-HEAVY INSTANCES); quote "doesn't support enough disk seeks per second" — THE POST, ON AMAZON EBS |
| many | "Dozens of technologies" + "FROM THE TITLE: 'HUNDREDS OF INSTANCES, DOZENS OF TECHNOLOGIES'"; 16 name chips pop in (Nginx, ELB, Route53, Django, Gunicorn, PostgreSQL, Redis, Memcached, Solr, Gearman, S3, CloudFront, Munin, Pingdom, PagerDuty, Sentry), a few glow at a time; quote: Self-hosting: "something we may revisit in the future" — THE POST |
| intv | "IN YOUR INTERVIEW" · "Design a photo-sharing app."; rows tick: Ask first (THE SIX QUESTIONS · WRITE THE ANSWERS DOWN) · Repeat the top two needs (BEFORE YOU DRAW ANYTHING) · Name the need behind each box (SAY WHICH REQUIREMENT IT SERVES); a sketch: NOTES · ASKED FIRST types five lines, two get highlighted, then QUEUE and STORAGE boxes appear, each tied to a note by a dashed line with a dot |
| turn | Mood: amber. "YOUR TURN" + "PRACTICE QUESTION · NOT FROM THE SOURCE": "Team size is a requirement that isn't about users. Name another."; chips Team size (NOT ABOUT USERS, glowing) and Users (ABOUT USERS); a dashed slot "Another one? ▍" pulses (no answer given); COMMENT YOUR ANSWER; "NEXT EPISODE · S1E05 How many messages is a lot?" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Interviewer: "design a photo-sharing app", nothing more; you draw regions, shards, caches everywhere | §1 Hook (the photo-sharing brief), §3 ("design for the biggest possible future on day one"; the giant multi-region diagram) |
| Follow-up: how many users? who will run it? | §1 (the second team's questions), §5 Q1 and Q5 |
| Instagram, 2011 / as the Dec 2011 post describes | header (anchor 2 Dec 2011), §10 as of |
| Over 14 million users, in "a little over a year"; 14M+; 14 blocks = 1M each + "+" (a picture of the number) | §2 |
| More than 100 instances; 100+; "instances in the cloud"; 100 tiles + "+" | §2; "in the cloud" = §6 (they run on Amazon EC2) |
| Just 3 engineers | §2 |
| "Is it scalable?" means nothing until you know what must scale (uploads? reads? notifications?), how much, who runs it — OUR READING | §4 [ours] |
| Day-one-everything vs "just build" (one "app" box); too big? too small? no way to tell — OUR READING | §3 (both naive options + its diagram), §4 [ours] |
| "How fast it grows" under How much? | §5 Q1 ("users, growth rate") |
| Requirements first; ask before you draw | §5 heading; concept line in the header |
| The six questions and their sub-lines (users · growth rate; read vs write · the heaviest operation; what must be fast and what can wait; never lost; team size and skills are requirements too; out of scope) — OUR LIST | §5 [ours] |
| Three stated principles: "Keep it very simple." "Don't re-invent the wheel." "Go with proven and solid technologies when you can." (quoted on screen; the voice says "go with proven technology") | §6, §9 Q1 |
| The post's title, 2 Dec 2011 | §10 |
| The post never says "requirements"; read each choice as an answer — OUR READING | writing note under the header ("say so plainly"), §10 ([ours]) |
| Three of the six questions read against the post's choices | §6 [ours] (each choice and the need behind it) |
| 3 engineers → Amazon EC2, not self-hosted; "We've only got 3 engineers" | §6 (tiny team) |
| Instant uploads → a task queue (Gearman, about 200 workers); sharing and notifications go there so uploads finish quickly; feed fan-out runs there too (FAN-OUT chip) | §6 (uploads must feel instant) |
| "Heavy work runs in the background" | §9 Q2 answer |
| Photos never lost → Amazon S3, served through CloudFront; databases in master-replica pairs with frequent snapshots (voice: "Databases run in pairs, with frequent snapshots") | §6 (photos must not be lost) |
| The cost: someone else's cloud; earlier Ubuntu versions froze under high traffic | §7 |
| Disks couldn't seek fast enough, so data had to sit in memory; "doesn't support enough disk seeks per second" (EBS); working set in memory; memory-heavy instances | §6 (disk too slow), §7 |
| "Simple" still meant dozens of technologies; the title "Hundreds of Instances, Dozens of Technologies"; the 16 names | §7 (Nginx … CloudFront), §6 (Munin, Pingdom, PagerDuty, Sentry) |
| Self-hosting: "something we may revisit in the future" | §7 |
| Interview: ask first (the six questions, write the answers down), repeat the top two needs before drawing, name the requirement each box serves | §8 |
| Your turn: team size is a requirement that isn't about users; name another (PRACTICE QUESTION · NOT FROM THE SOURCE; answer not given) | §9 Q3 |
| Next: S1E05 "How many messages is a lot?" | S1E05 draft title |

Left out on purpose: "over 25 application servers, up from just a few" (one more number with no room for it);
CPU-bound workload on High-CPU Extra-Large instances and the stateless Django app servers (two more map rows
would crowd the shot; each is a fine extra beat for a longer cut); the monitoring row as a need (its tools
appear among the 16 names); the house-architect analogy; the draft's "A year later, the second team has millions
of users" story (a made-up story; the reel opens on the interview instead); "first four minutes" from §8 (not a
source number).

## Checks (23 Dec 2026)

- **Final:** `out/S1E04.mp4`, 1080x1920, 30 fps, h264 + aac, **82.6 s** (2,478 frames), 20.4 MB; poster = the
  six questions all filled under "Requirements first." (t = end of `qs` - 0.05 s); `out/sheet.png` from the mp4.
- **Voice:** Kokoro af_heart, speed 1.05; 17 lines, 224 caption words, about 2.7 words a second.
  `voice.py --check` (primed) read every line back as written, every round.
- **Unprompted Whisper** (faster-whisper small, no prompt): the first render was word for word except "What's out of
  scope?", heard as "What's our scope?". "What is out of scope?" was still heard as "what is our scope?"
  (unprompted pass on voice.wav), so the line became "What will you leave out?" (screen row: OUT OF SCOPE · SAY WHAT
  YOU WON'T BUILD). Final mp4: the whole script word for word ("2011" and the numbers as digits, "And simple
  still, meant" with an extra comma).
- **Loudness:** ebur128 on the mp4: integrated -15.0 LUFS, LRA 1.7 LU.
- **Stills before video:** 51 beat stills (3 per line), then 51 + 9 + 4 after fixes, reviewed as tiled sheets.
  Fixed: empty lower half during `ask` (now a WHITEBOARD frame + a pen that draws the diagram), during `ig` (the
  three cards now wait as questions), `name` (slots arrive with the line), `read` (the six questions come back
  and three glow) and `cost` (a heading + the cloud from the first word); map cards whose title and mono line ran
  on one line past the card; detail drawings too small to read (redrawn at 20-25 px labels); job chips piling on
  top of each other in the queue (now 0.2 of a cycle apart); a disk arm that missed the platter; empty space
  under the principles (now the post's title card); the YOU NEVER ASKED stamp covering a "?" pin (moved down); two
  caption pills still red at the start of `ig` and `name` (mood changes moved 0.45-0.5 s earlier).
- **After the render:** mp4 sheet + 12 full-size frames from the first mp4 + the final mp4 sheet: nothing outside
  the 70 px margins or the y 230-1410 band, captions never covered and in step with the words, footer two lines,
  no frozen stretch (a pen, dots, blinking tiles, a turning wheel, a seeking arm or a caret move in every shot;
  the picture changes every 2-4 s).

## Unsure / for a person

- **The source is unread by a person** (see top). Every fact above is as the draft records the post. The quotes
  on screen ("Keep it very simple." …, "We've only got 3 engineers", "doesn't support enough disk seeks per
  second", "something we may revisit in the future", "a little over a year") are copied from the draft, which
  copied them from the fetched page: a person should check each one against the post word for word.
- The voice says "Instagram's post gives three principles: … go with proven technology" for "Go with proven and
  solid technologies when you can". The exact words are on screen.
- "Instant uploads" / "Photos never lost" / "3 engineers" as needs are the draft's [ours] reading; the map's left
  column is labelled THE NEED · OUR READING, the right column THEIR CHOICE · THE POST.
- "Instances in the cloud" and "RENTED INSTANCES" explain "instances" (EC2 virtual machines) for students; the
  post's word is instances.
- The "Users / Team size" chips in YOUR TURN show the reel's own example (team size); the answer slot stays empty.
- The draft is v0: its promotion checklist is not ticked.

## Kit ideas (not applied: kit/ is shared)

- A panel that cross-fades between canvas drawings needs every drawer's `globalAlpha` scaled by the panel's fade.
  This page wraps the context's `globalAlpha` for the duration of each drawer (see scene 6); a `R.fadeCanvas(c, a,
  fn)` helper in the kit would make that one line.
