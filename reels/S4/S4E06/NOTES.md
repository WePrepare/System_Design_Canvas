**BACKLOG EPISODE: its sources (Yahoo! Research's "Feeding Frenzy" paper, SIGMOD 2010, and Instagram Engineering's 2 Dec 2011 post) were opened by an automated fetch and still need a person's read before this reel is published** (draft status "Backlog → proposed for promotion, with a new anchor"; the promotion checklist is unticked; the paper copy read was an author's copy at jeffterrace.com, draft §10).

# S4E06 · Building a feed for millions of followers (fan-out: push vs pull, and hybrids)

Draft: `plan_in_depth/Episodes/S4E06_Yahoo_Feed_Fanout_Push_vs_Pull_DRAFT.md` (draft v0, 2026-12-17).
Sources: A. Silberstein, J. Terrace, B. F. Cooper, R. Ramakrishnan, "Feeding Frenzy: Selectively Materializing Users'
Event Feeds", SIGMOD 2010; Instagram Engineering, "What Powers Instagram…", 2 Dec 2011. As of: 2010 and 2011 (§10).
Twitter's "Timelines at Scale" talk (video only) was not used, nor any figure from third-party summaries of it.
Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 219 caption words, voice.wav 82.2 s.

## Order and how it connects

Hook (your feed is already merged: was that done when they posted, or as you opened the app?) -> interview ("design
the news feed") -> naive answer: push (copy each post into every follower's feed; reads are instant) -> the paper's
Twitter example (4.6 million followers) -> push breaks (one post = millions of writes) -> pull breaks too (follow many
busy accounts = many reads on every open) -> the paper's diagnosis (wide fanout, high skew) -> the fix named: don't
pick one for everybody, hybrid fan-out, decided per pair by posting rate vs reading rate -> how they did it (Yahoo!'s
experiments on PNUTS: hybrid = lowest system load; Instagram 2011: fan-out in a task queue) -> the cost (a copy per
follower; Digg's tens of GB -> 3 TB) -> in your interview -> your turn (celebrity + quiet friends, but you hardly ever
open the app: push or pull, for each?).

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook1 | YOU OPEN THE APP. EVERYONE YOU FOLLOW: seven lettered avatars (A R M K S J P) linked to a "Merge + sort" box over a YOUR FEED card (NEWEST FIRST). On "Posts" five coloured dots run from avatars through the merge box into the feed; rows land in arrival order, then on "sorted" they slide past each other into newest-first order. |
| hook2 | The merge box turns amber with a "?" badge. On "posted" it slides up toward the avatars, tag AT POST TIME, posts run up into it; on "opened" it slides down onto the feed, tag AT READ TIME, a tap ripple on the feed and dots drop into it. |
| ask | THE INTERVIEW. Amber INTERVIEWER bubble types "Design the news feed." |
| you | YOU bubble types "Copy each post into every follower's feed." then, in green, "Reads are instant."; a "New post" node fans out to 11 FEED boxes (6 + 5, links through the gaps); three waves of amber copies land in every box (chips stack); tag PUSH · FAN-OUT ON WRITE; on "Reads" one box turns green, tag ALREADY THERE. |
| stat | YAHOO! RESEARCH · SIGMOD 2010. Paper card in plain type (our own document icon): "Feeding Frenzy: Selectively Materializing Users' Event Feeds" · Silberstein, Terrace, Cooper, Ramakrishnan. A "One user" node with rings; on "Twitter" it lights and gains the sub TWITTER. On "4.6" the stat card TWITTER · MARCH 2010 · CITED IN THE PAPER / 4.6 million / "followers that one user's updates went to" arrives, and a cloud of follower dots fills outward from the node. |
| push | Red. WHERE IT BREAKS. Panel PUSH · YOUR ANSWER: "One user · 4.6M FOLLOWERS" and a 10×7 wall of feed cells; on "millions" red writes stream from the user into every cell, cells turn red, the node shakes; tag 1 POST → MILLIONS OF WRITES. |
| pull | Second panel PULL · AT READ TIME: "You" (phone) and a column of eight BUSY ACCOUNT stores filling with posts; on "every open" the phone flashes and a read goes out to all eight and back, again and again; the stores go amber, then red; tag EVERY OPEN → MANY READS. |
| skew | Both panels give way to IN THE PAPER'S WORDS: "The wide fanout of popular streams … and high skew … make it difficult to scale such applications." ("wide fanout" glows red, "high skew" amber, on their words). Chart FOLLOWERS PER ACCOUNT (ILLUSTRATIVE): one red bar towers (tag WIDE FANOUT), a long tail of short bars (tag MOST ACCOUNTS). |
| name | Green. THE FIX. Pills PUSH FOR EVERYONE and PULL FOR EVERYONE light in turn while the EVERY PAIR grid flips all-PUSH, then all-PULL; on "everybody" both pills are struck in red and the grid empties. On "called": card THIS IS CALLED / Hybrid fan-out / PUSH OR PULL, CHOSEN PER PAIR. |
| rule | Card ONE PAIR: P (amber) "How often they post" and R (cyan) "How often you read" gauges wobbling against each other; a decision box "? COMPARE". The grid (ILLUSTRATIVE): rows THEY POST rarely / sometimes / often / very often, columns YOU READ: RARELY → OFTEN, cells empty. |
| rules | "Posts rarely, read often": post gauge drops, read gauge rises, decision PUSH · STORE IT AHEAD (green), the push cells fill (posting rate below reading rate). "Posts very often, read rarely": the gauges swap, decision PULL · FETCH ON READ (violet), the pull cells fill: the quiet row is all push, the very-often row all pull. Poster frame (end of the line). |
| yahoo | HOW THEY DID IT. Card YAHOO! RESEARCH · ON PNUTS, THEIR DATABASE: PER-PRODUCER STORES (Producer 1–3) and PER-CONSUMER FEEDS (Consumer 1–3), some links green (push: an event runs to the feed when written), some dashed violet (pull: the consumer reaches back at read time). Pills PUSH ONLY / PULL ONLY / HYBRID; on "hybrid" HYBRID lights green; on "lowest" the others dim, tag LOWEST SYSTEM LOAD. Below, on "experiments", the quote card "…this hybrid strategy results in the lowest system load (and hence improves scalability) under a variety of workloads" · THE PAPER'S EXPERIMENTS, ON PNUTS. |
| insta | The quote card gives way to INSTAGRAM ENGINEERING · 2 DEC 2011: Post → Gearman (A TASK QUEUE) → five feeds; the post drops into the queue, POSTED ✓ shows at once (on "posting"), then copies land in the feeds one by one afterwards. Quote "We also do our feed fan-out in Gearman … so posting is as responsive for a new user as it is for a user with many followers." Tag OUR READING: PUSH, DONE IN THE BACKGROUND. |
| cost | Amber. THE COST. Card "Push stores a copy per follower": Post → a 6×4 grid of feeds, a copy flying into each. Card DIGG · CITED IN THE PAPER / "Stored data, after materialising a feed feature": "tens of GB" with one disk (on "tens"), → "3 TB" with a stack of disks (on "three"), tag SCHEMATIC. |
| tips | IN YOUR INTERVIEW: three cards tick on their words: Name push and pull (FAN-OUT ON WRITE · FAN-OUT ON READ) / Point out the skew (CELEBRITIES VS ORDINARY USERS) / Propose a hybrid (PUSH MOST, PULL THE BIGGEST · MERGE ON READ). A strip of green (push) and violet (pull) feed chips scrolls below. |
| twist | Amber. YOUR TURN + WHAT IF. ONE CELEBRITY (a star avatar) and MANY QUIET FRIENDS (five small avatars) linked to "You"; a "?" rocks on every link; dots go down (green) and back up (violet) on each link, undecided. Tag HARDLY EVER OPENS THE APP (You dims and wakes). "Push or pull, for each?"; COMMENT YOUR ANSWER; NEXT EPISODE · S4E07 "When one key gets all the traffic". |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Your feed shows posts from everyone you follow, already merged and sorted; someone did that merge, when they posted or as you open the app | §1 Hook. The hook's "300 people you follow" was left out (a number no source gives) |
| "Design the news feed" | §8 ("When an interviewer says 'design a news feed'") |
| Naive answer = push: copy each post into every follower's feed | §3 |
| Reads are instant / ALREADY THERE | §5 analogy ("Cheap to read (it's already there)"), §7 ("push is fast to read") |
| PUSH · FAN-OUT ON WRITE, PULL · FAN-OUT ON READ | header Concept; §8 item 1 |
| A 2010 Yahoo! Research paper; title; Silberstein, Terrace, Cooper, Ramakrishnan; SIGMOD 2010 | header Anchors; §10 |
| 4.6 million followers that one Twitter user's updates went to, March 2010, cited in the paper | §2; the writing note ("attribute it to the paper") |
| Push: one post means millions of writes | §4 bullet 2; §9 Q2 |
| Pull: follow many busy accounts, every open means many reads | §4 bullet 3 |
| "The wide fanout of popular streams … and high skew … make it difficult to scale such applications." | §4 quote (cut with ellipses, words unchanged) |
| Followers-per-account chart: one huge bar, a long tail | our illustration of §4's "high skew", tagged ILLUSTRATIVE, no values |
| Don't pick one for everybody | §5 ("don't pick one strategy for everybody") |
| "Hybrid fan-out" as the name | header Concept ("fan-out … and hybrids"); §6 ("this hybrid strategy"); §9 recap. The two-word name is our label for it |
| For each pair, compare how often the producer posts with how often the consumer reads | §5 (update rate vs view rate per producer–consumer pair); §9 Q1 |
| Posts rarely, read often → push (store it ahead); posts very often, read rarely → pull at read time (fetch on read) | §5 bullets |
| The every-pair grid: quiet row all push, very-often row all pull | §5 visual note ("a celebrity row is mostly pull, a quiet friend's row mostly push"); cells coloured by our own made-up rates, tagged ILLUSTRATIVE |
| Per-producer stores, per-consumer feeds; push to the feed when written, pull from the producer's store at read time | §6 Yahoo! bullet 1 |
| On PNUTS, Yahoo!'s database; their experiments: the hybrid gives the lowest system load | §6 Yahoo! bullet 2 |
| "…this hybrid strategy results in the lowest system load (and hence improves scalability) under a variety of workloads" | §6 quote (leading ellipsis only) |
| Instagram, 2011 (2 Dec 2011): feed fan-out in Gearman, a task queue; "so posting is as responsive for a new user as it is for a user with many followers" | §6 Instagram; §10. Voice: "posting stayed responsive, even with many followers"; the screen shows the quote |
| OUR READING: push, done in the background | §6, marked **[ours]** in the draft -> OUR READING tag |
| Push stores a copy per follower | §7 Storage |
| Digg, cited in the paper: stored data after materialising a feed feature, tens of GB -> 3 TB | §2, §4 bullet 4, §7 |
| Checklist: name push and pull; point out the skew (celebrities vs ordinary users); propose a hybrid (push most, pull the biggest, merge on read) | §8 items 1–3 |
| Twist: one celebrity, many quiet friends, you hardly ever open the app; push or pull, for each? | tests §5's per-pair rule (the reader's rate counts too); asked, not answered; no number |
| Next: S4E07 "When one key gets all the traffic" | S4E07 draft title |
| Footer: "Simplified, based on public sources, as of 2010 and 2011. Silberstein et al. (Yahoo! Research), “Feeding Frenzy”, SIGMOD 2010; Instagram Engineering, 2 Dec 2011." | §10 |

Our own pictures, not claims: the avatars and their letters, the merge box moving between post time and read time,
the number of feed boxes, cells, stores, follower dots, producers and consumers (all illustrative), which Yahoo! links
are push or pull, the queue animation, the disk stack (SCHEMATIC), the chart bars (ILLUSTRATIVE), the grid rates
(ILLUSTRATIVE). No counters anywhere: 4.6 million, tens of GB and 3 TB each appear whole when spoken.

Not used: the newspaper analogy (§5, [ours]); Facebook "reportedly" treating bands and politicians differently (§6),
cut for time; the paper's "We can minimize global cost by making local decisions…" (§5), cut for time; §7's
complexity and freshness points ([ours]); §8 item 4 (cache the top of each feed); the "2 strategies / 1 ratio" stat rows
as separate cards (both are shown as the concept itself); the draft's forbidden "150M users / 300K QPS" and "celebrity
threshold" figures. No logos: "Yahoo!", "Twitter", "Instagram", "Digg", "PNUTS", "Gearman" in plain type only.

## Checks

(filled in below)
