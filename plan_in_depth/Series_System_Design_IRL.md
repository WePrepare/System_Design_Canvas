# Series: System Design IRL

> **Real companies. Real problems. One concept per episode.**
> The story track of the System Design module: a numbered series that teaches
> system design concepts through how a real company met a real problem,
> ordered from beginner to expert.
>
> Part of [M08 — System Design](M08_System_Design_Canvas.md). The series is the
> *motivation and real-world* layer. The systematic, in-depth course (**Study**)
> is a separate track over the same concepts; each episode links to its Study
> page and to a Canvas task.
>
> **Scope right now: verified episodes only.** The series below contains only
> episodes whose primary source was read and checked (verification pass of
> 2026-10-06; see [Series_System_Design_IRL_Sources.md](Series_System_Design_IRL_Sources.md)).
> Episodes still waiting on a source are in the **Backlog** (section 5) and will
> be added later, one at a time, once their source is read.

> **2026-12-17:** every episode, including the 18 in the Backlog, now has a draft v0 in
> [Episodes/](Episodes/README.md). The Backlog drafts are **proposed for promotion**, not promoted: their sources were
> opened by an automated fetch and need a person's read (§5's rule). Several use a new anchor; see the Episodes README.

> **2026-12-18:** most of the Backlog's missing sources were found (archived originals and NPCI's circulars) and added to
> the drafts. [Episodes/Backlog_Review_Pack.md](Episodes/Backlog_Review_Pack.md) lists every claim to check, with a link
> to its place in the source. What's left for promotion is a person's read.

---

## 1. What the series is, and is not

| Is | Is not |
|---|---|
| A story-led read, 5–7 minutes, with scroll-driven visuals | The full course. Depth and completeness live in **Study** |
| One concept, anchored in one real company's problem | A generic "design a thing" exercise |
| Ordered by difficulty in seasons | A random blog feed |
| Sourced from public material only | A source of internal company detail or guesses |

**The loop each concept follows:** Study (learn it properly) → Story (see it in
the wild) → Canvas (draw it).

**Episode IDs are stable.** An ID like S3E05 never changes, so gaps in the
numbering below are episodes that are in the Backlog, not mistakes.

---

## 2. Episode format (every episode, same shape)

1. **Hook**: a human problem in one or two sentences, no jargon.
2. **The scale**: a few large stat callouts that make the problem real.
3. **The naive approach**: what you'd build first, as a simple diagram.
4. **Where it breaks**: the diagram strains, so the reader feels the need before the concept is named.
5. **The concept, simply**: analogy plus an animated diagram. This is the teaching moment.
6. **How the company applied it**: the real design, built up as the reader scrolls.
7. **What it cost them**: the trade-off they accepted.
8. **Use it yourself**: "When you see X in an interview, think of this."
9. **Recap card and "did it stick?"**: three short questions, no scores.
10. **Sources and "as of" date.**

**Visuals:** scroll-driven animated diagrams, before/after splits, a dot moving
through the system, big-number callouts. Diagrams use the same 16 node kinds as
the Canvas, so the reader learns one visual language.

---

## 3. Rules for every episode

1. **Only verified episodes are in the series.** An episode enters a season only
   when a person has read its primary source and recorded what it confirms.
   Everything else waits in the Backlog.
2. **No named company and no public source, no episode.**
3. **Public sources only**: engineering blogs, conference talks, papers, public
   postmortems. Never internal detail we cannot cite.
4. **Our own words, our own diagrams.** No copied text, images or logos.
5. **Label every episode** "Simplified, based on public sources, as of
   <date>", and list the sources at the end.
6. **Frame as "as publicly described"**, never as fact about internals.
7. **No number without a citation.** Stat callouts must trace to the source.
   Numbers in secondary summaries are not enough.
8. **Say exactly what the source says.** The first draft got four anchors wrong
   (see the Sources file), so framing is checked, not assumed.
9. **Re-check periodically.** Each episode has a review-by date.
10. **Concept ID required** so progress can be recorded against the concept.

---

## 4. The series, by season (verified episodes only)

| Season | Level | Theme | Episodes now |
|---|---|---|---|
| 1 | Beginner | How the internet serves you | 7 |
| 2 | Elementary | Your first scale-up | 7 |
| 3 | Intermediate | Handling real traffic | 6 |
| 4 | Upper-intermediate | Scaling data | 9 |
| 5 | Advanced | When things break | 9 |
| 6 | Expert | Distributed systems internals | 5 |
| 7 | Interview mastery | Using it all under pressure | 4 |
| | | **Total verified** | **47** |

Another **18** episodes are in the Backlog, which makes the full plan 65.

Study references: P1 Fundamentals · P2 Core building blocks · P3 Data · P4 Async
and messaging · P5 Distributed systems theory · P6 Reliability and operations ·
P7 Architecture patterns · P8 Interview toolkit.

Every episode starts at status **Not started**.

---

### Season 1 — Beginner: *How the internet serves you*

**Entry:** nothing assumed. **Exit:** you can explain what happens when you tap
*Order*, and do a first back-of-envelope estimate.

| ID | Episode (hook) | Concept | Anchor and source | Study |
|---|---|---|---|---|
| S1E01 | "You tap *Order*. What actually happens?" | What system design is; the request journey | Zomato, NYE 2023 scale post (29 Feb 2024) | P1 |
| S1E02 | "How does a name become a machine?" | DNS, TCP/UDP, HTTP/HTTPS | Cloudflare, 1.1.1.1 launch post | P1 |
| S1E03 | "Why three ways to ask for the same data?" | API styles: REST, gRPC, GraphQL | Facebook, GraphQL origin (14 Sep 2015) | P1 |
| S1E05 | "How many messages is *a lot*?" | Back-of-envelope estimation, latency numbers | WhatsApp, Rick Reed talk (7 Mar 2014) **(pilot)** | P1 |
| S1E06 | "What does 99.9% really cost you?" | Latency, throughput, availability ("nines") | AWS S3 outage summary (2017) | P1 |
| S1E07 | "Can one database pair run a stock broker?" | The simple baseline: one master and one replica | Zerodha, PostgreSQL post (Apr 2021) | P1 |
| S1E08 | **Capstone:** "Draw version 0" | Redraw one company's v0 on the Canvas | Reuse S1E07 (Zerodha) | P1 |

---

### Season 2 — Elementary: *Your first scale-up*

**Entry:** Season 1 or placement. **Exit:** you can scale a simple service past
one machine.

| ID | Episode (hook) | Concept | Anchor and source | Study |
|---|---|---|---|---|
| S2E01 | "A famous site runs on very few servers. How?" | Vertical vs horizontal scaling | Stack Overflow, 2016 architecture post | P2 |
| S2E02 | "Who decides which server gets your request?" | Load balancing and its algorithms | Facebook Katran (README) and Google Maglev (abstract) | P2 |
| S2E05 | "Rows or documents: how Discord chose" | SQL vs NoSQL | Discord, billions of messages post | P3 |
| S2E06 | "The index that costs you consistency" | Indexing and transaction trade-offs | Uber Schemaless (12 Jan 2016) | P3 |
| S2E07 | "Remembering the answer" | Caching basics: where, what, invalidation | Facebook, "Scaling Memcache" (NSDI 2013) | P2 |
| S2E08 | "Bringing the video closer" | CDN | Netflix Open Connect | P2 |
| S2E09 | **Capstone:** "Scale the v0" | Take the Season 1 design past one machine | Reuse S1E07 (Zerodha later sharded) | P2 |

---

### Season 3 — Intermediate: *Handling real traffic*

**Entry:** Season 2. **Exit:** you can design systems with caching policies,
blob storage, async work and real-time updates.

| ID | Episode (hook) | Concept | Anchor and source | Study |
|---|---|---|---|---|
| S3E01 | "When the cache is full, what goes?" | Eviction policies and invalidation | Twitter Twemcache README, with the Facebook paper | P2 |
| S3E02 | "Where do a billion files live?" | Blob/object storage | Dropbox, Magic Pocket | P2 |
| S3E03 | "Don't make the customer wait for the kitchen" | Message queues, async work | Zomato, Kafka as event-driven backbone (NYE 2023 post) | P4 |
| S3E05 | "How do you say *slow down*?" | Rate limiting (token bucket, concurrency limits) | Stripe, rate limiters post | P6 |
| S3E08 | "From refreshing the page to live updates" | Polling, long-polling, WebSockets | Slack, real-time messaging | P2 |
| S3E09 | "One database is a single point of failure" | Replication (leader and read replicas) | GitHub, MySQL (Oct 2018 post) | P3 |

---

### Season 4 — Upper-intermediate: *Scaling data*

**Entry:** Season 3. **Exit:** you can partition, replicate and model data for
large systems and defend the consistency choice.

| ID | Episode (hook) | Concept | Anchor and source | Study |
|---|---|---|---|---|
| S4E01 | "When one database isn't enough" | Sharding, logical vs physical, partition key | Figma, databases post (14 Mar 2024) | P3 |
| S4E02 | "Add a server without moving everything" | Consistent hashing | Amazon, Dynamo paper (SOSP 2007) | P3 |
| S4E03 | "Never lose an item in the cart" | Consistency models, CAP/PACELC | Amazon, Dynamo paper | P5 |
| S4E04 | "How do you number a billion tweets?" | Unique ID generation | Twitter Snowflake README | P3 |
| S4E05 | "Find the nearest driver in milliseconds" | Geospatial indexing | Uber H3 (27 Jun 2018) **(pilot)** | P3 |
| S4E07 | "When one key gets all the traffic" | Hot keys and hotspots | Discord, trillions of messages post | P3 |
| S4E08 | "Counting without touching the disk" | Bloom filters | Google Bigtable paper (OSDI 2006) | P3 |
| S4E09 | "Design the data first" | Data modelling around access patterns | Discord (partition and clustering keys) | P3 |
| S4E10 | **Capstone:** "Match riders and drivers" | Geospatial, sharding and consistency combined | Uber (H3 and Schemaless) | P3 |

Notes: S4E02 and S4E03 both use Dynamo, and S4E07 and S4E09 both use Discord.
Consider merging each pair or swapping an anchor.

---

### Season 5 — Advanced: *When things break*

**Entry:** Season 4. **Exit:** you can design for failure and defend how the
system degrades and recovers.

| ID | Episode (hook) | Concept | Anchor and source | Study |
|---|---|---|---|---|
| S5E01 | "43 seconds that became 24 hours" | SPOF, redundancy, failover | GitHub, Oct 2018 incident | P6 |
| S5E02 | "Retrying makes it worse" | Timeouts, retries, backoff with jitter | Amazon, AWS Architecture Blog and Builders' Library | P6 |
| S5E03 | "Stop calling the thing that's down" | Circuit breakers, bulkheads | Netflix, Hystrix | P6 |
| S5E04 | "Charged twice?" | Idempotency | Stripe, idempotency post | P6 |
| S5E05 | "When 25 million fans tap at once" | Traffic spikes, pre-scaling vs autoscaling, load testing | Hotstar, World Cup 2019 (AWS re:Invent) | P6 |
| S5E06 | "Fail gracefully, not completely" | Graceful degradation, kill switches | Hotstar (panic mode) and Zomato (degraded modes) | P6 |
| S5E07 | "The saga that Uber moved away from" | Sagas vs a consistent database | Uber Fulfillment Platform on Spanner (29 Sep 2021) | P5 |
| S5E09 | "Break it on purpose" | Chaos engineering | Netflix Chaos Monkey and Zomato NYE chaos tests | P6 |
| S5E10 | "One regex took down the internet" | Learning from a postmortem | Cloudflare, July 2019 | P6 |

---

### Season 6 — Expert: *Distributed systems internals*

**Entry:** Season 5. **Exit:** you can reason about consensus, storage engines
and global consistency at an intuitive level.

| ID | Episode (hook) | Concept | Anchor and source | Study |
|---|---|---|---|---|
| S6E01 | "Who's in charge?" | Consensus, leader election | Raft paper, with GitHub's Orchestrator built on Raft | P5 |
| S6E02 | "Agreeing without a boss" | Quorums and gossip | Amazon, Dynamo paper | P5 |
| S6E03 | "Two people edit at once" | Conflict resolution; CRDT-inspired design | Figma, multiplayer (inspired by CRDTs, server-ordered) | P5 |
| S6E04 | "Why writes can be fast" | Storage engines: LSM trees, compaction | Facebook, RocksDB (21 Nov 2013) | P7 |
| S6E07 | "Consistent across the planet" | Global strong consistency | Google, Spanner paper (OSDI 2012) | P5 |

---

### Season 7 — Interview mastery: *Using it all under pressure*

No new concepts. This season is about *how to use* them. Full worked designs
are anchored in the same real companies.

| ID | Episode (hook) | Focus | Anchor and source | Study |
|---|---|---|---|---|
| S7E01 | "Forty-five minutes, five phases" | The framework and running the clock | WhatsApp (worked example) | P8 |
| S7E02 | "Design a chat system" | Full walkthrough | WhatsApp | P8 |
| S7E03 | "Design video streaming: the delivery side" | Walkthrough, scoped to delivery and CDN | Netflix Open Connect | P8 |
| S7E04 | "Design ride-hailing" | Full walkthrough | Uber (H3, Schemaless, Fulfillment) | P8 |

S7E03 is limited to the delivery side until more Netflix sources are verified.

---

## 5. Backlog: waiting on a source

These 18 episodes are **not in the series yet**. Each is added to its season
only after a person reads its source, records what it confirms and passes the
rules in section 3. IDs are reserved.

| ID | Episode | Anchor in the draft (2026-12-18) | Why it is waiting |
|---|---|---|---|
| S1E04 | Requirements and clarifying questions | Instagram, "What Powers Instagram" (2 Dec 2011) | A person's read |
| S2E03 | Stateless services and sessions | Instagram (2011) + Netflix Eureka wiki | A person's read; approve the anchor |
| S2E04 | Forward and reverse proxies | Cloudflare learning page + Pingora post (14 Sep 2022) | A person's read; approve the anchor |
| S3E04 | Pub/sub, streaming, delivery guarantees | LinkedIn, Kafka paper (2011) + "The Log" (16 Dec 2013) | A person's read |
| S3E06 | API gateway | Netflix Zuul (12 Jun 2013) | A person's read |
| S3E07 | Search and inverted indexes | Twitter Earlybird paper (2012) + blog post (31 May 2011) | A person's read |
| S3E10 | Capstone: notification system | Netflix RENO (2022) + Swiggy Kabootar (2017) + Razorpay (2022) | A person's read |
| S4E06 | Fan-out and feed generation | Yahoo!, "Feeding Frenzy" (SIGMOD 2010) + Instagram | A person's read; approve the anchor. The Twitter talk is video only |
| S5E08 | Monitoring, tracing, SLOs | Google SRE book, chapters 4 and 6 | A person's read; tracing isn't covered |
| S5E11 | Security: zero trust | Google BeyondCorp (;login:, Dec 2014) | A person's read |
| S5E12 | Capstone: payments system | Airbnb (2019), Stripe (2017), NPCI circulars OC 214, 215, 215A (2025) | A person's read |
| S6E05 | Event sourcing | Netflix Downloads, Episodes 1 and 2 (Sept 2017) | A person's read |
| S6E06 | Multi-region and disaster recovery | Netflix Active-Active (2 Dec 2013) | A person's read |
| S6E08 | Microservices, service mesh, monolith | Shopify (2019), Prime Video (22 Mar 2023), Envoy docs | A person's read |
| S6E09 | Batch vs stream processing | Kreps, "Questioning the Lambda Architecture" (2 Jul 2014) | A person's read; approve the anchor |
| S6E10 | Capstone: a global system | Reuses S6E06 and S6E07 | Depends on S6E06 |
| S7E05 | Design a payments flow | Same as S5E12, plus Uber | Follows S5E12 |
| S7E06 | What every company gave up | Compilation of earlier episodes | Compiles the series; wait until more is published |

**Promotion rule:** an episode moves from the Backlog into its season when (1) a
person has read the primary source in a normal browser, (2) the claims it will
use are recorded in the Sources file, and (3) the framing matches what the
source says. UPI claims come only from NPCI's circulars, not from news reports.

---

## 6. Concept coverage

With verified episodes only, some concepts have no episode yet. These are the
gaps the Backlog is meant to close.

**Covered now:** system design overview, DNS and HTTP, API styles, estimation,
availability, baseline architecture, scaling, load balancing, SQL vs NoSQL,
indexing trade-offs, caching and eviction, CDN, blob storage, queues,
rate limiting, real-time, replication, sharding, consistent hashing, IDs,
geospatial, hot keys, Bloom filters, data modelling, CAP and consistency,
failover, retries, circuit breakers, idempotency, load spikes, graceful
degradation, sagas vs a consistent database, chaos engineering, postmortems,
consensus, quorums and gossip, conflict resolution, LSM storage engines,
global consistency, and the worked interview designs.

**No verified episode yet (Backlog or unplanned):**

| Concept | Backlog episode |
|---|---|
| Requirements and clarifying questions | S1E04 |
| Stateless services and sessions | S2E03 |
| Forward and reverse proxies | S2E04 |
| Pub/sub, streaming, delivery guarantees | S3E04 |
| API gateway | S3E06 |
| Search and inverted indexes | S3E07 |
| Fan-out and feed generation | S4E06 |
| Monitoring, tracing, SLOs | S5E08 |
| Security and zero trust | S5E11 |
| Event sourcing | S6E05 |
| Multi-region and disaster recovery | S6E06 |
| Microservices and service mesh | S6E08 |
| Batch vs stream processing | S6E09 |
| Trade-off language and common mistakes | S7E06 |
| CQRS | none planned yet |

The **Study** track still teaches every concept in full; the series is the
real-world companion and is allowed to be incomplete until the Backlog is
cleared. Do not describe the series as "all concepts" until then.

---

## 7. Scope, effort and schedule

> **Every figure in this section is an estimate, not a measurement.** The
> per-episode time is a planning guess until the pilot episodes are timed.

### 7.1 Counts

| | Episodes |
|---|---|
| In the series now (verified) | **47** |
| In the Backlog | 18 |
| Full plan | 65 |

Capstones in the verified set: S1E08, S2E09, S4E10.

### 7.2 Effort

| Work | Hours per episode | Total |
|---|---|---|
| Verified episodes: source reading is done; write, draw, review | 4–6 | **about 188–282 h** (47 episodes) |
| Backlog promotion: read the source and confirm claims, then write | 5–8 | about 90–144 h (18 episodes) |
| **Everything (65)** | | **about 278–426 h** |

### 7.3 Schedule for a team of 3

**Assumptions (change these and the dates move):** 3 people, **10 hours per
week each**, start **Monday 12 Oct 2026**.

**Roles**

| Person | Role |
|---|---|
| A | Engineering: episode reader, diagram component library (the 16 node kinds), progress and "did it stick?" checks; later the Canvas Studio |
| B | Content: writing and visuals |
| C | Content: writing and visuals |

B and C technically review each other's episodes. A reviews for clarity and
joins content work at about 5 hours per week once the reader is done. Ask one
senior engineer or faculty member to spot-check roughly 1 episode in 5 for
accuracy.

**Phases (verified set, 47 episodes)**

| Phase | Weeks | Dates | Work | Gate |
|---|---|---|---|---|
| 0 | 1–2 | 12–25 Oct | **B and C:** write and time the two pilots, S1E05 (WhatsApp) and S4E05 (Uber H3), about 10 h. **A:** reader scaffold and the node-kind diagram component (about 20 h) | **Gate 1 (25 Oct):** pilots reviewed, real hours per episode measured, this schedule recalibrated |
| 1 | 3–6 | 26 Oct–22 Nov | **B and C:** the other 13 episodes of Seasons 1–2 (about 52–78 h against 80 h of capacity). **A:** finish the reader MVP with progress and checks (40–60 h in total) | **Gate 2 (22 Nov):** Seasons 1–2 (14 episodes) readable end to end; soft launch to a few students |
| 2 | 7–10 | 23 Nov–20 Dec | Season 3 (6) and the rest of Season 4 (8): 14 episodes, about 56–84 h against about 100 h of capacity | **Part 1 complete: Seasons 1–4, 29 episodes** |
| 3 | 11–12 | 21 Dec–3 Jan | Season 5 (9): about 36–54 h | Season 5 complete |
| 4 | 13–14 | 4–17 Jan | Season 6 (5) and Season 7 (4): about 36–54 h | **All 47 verified episodes complete** |
| 5 (optional, ongoing) | 15–19 | 18 Jan–21 Feb | Promote Backlog episodes as their sources are read: about 90–144 h with all three writing | Full 65-episode series |

| Scenario | 47 verified episodes complete |
|---|---|
| 10 h/week each, no slippage | 17 Jan 2027 (week 14) |
| 10 h/week each, plus a 25% buffer | about mid-Feb 2027 (week 18) |
| 15 h/week each, no slippage | about mid-Dec 2026 (week 9–10) |
| 15 h/week each, plus a 25% buffer | about early Jan 2027 (week 12) |

**Dependencies and risks**

- **The Study track and the Canvas compete for the same hours.** This schedule
  covers the *series only*. If the same three people also build the Study
  pages (about 60–80), the Canvas Studio and the interview round, every date
  above moves right. Decide the priority order before starting.
- **Exams, vacations and placement season** are not modelled.
- **Gate 1 is the real commitment point.** If pilots take longer than 5 hours,
  recompute before promising anything.
- **The reader is on the critical path.** If A falls behind, Gate 2 slips even
  if the episodes are written; episodes can still be drafted as plain documents.
- **Backlog sources are the long pole for completeness.** Reading them needs a
  normal browser and someone's time; start it early and in parallel.

### 7.4 Showcase release: ship the first half, finish the rest later

The series must be shown before it is finished. Release a self-contained first
part, label it honestly, and keep building.

| Cut | Episodes | Ready (10 h/week each) | Ready (15 h/week each) |
|---|---|---|---|
| Early look: Seasons 1–2 plus the S4E05 pilot | 15 | 22 Nov 2026 | about mid-Nov 2026 |
| **Part 1 (recommended): Seasons 1–4** | **29** | **20 Dec 2026** | **about mid-Dec 2026** |
| All verified episodes | 47 | 17 Jan 2027 | about mid-Dec 2026 to early Jan 2027 |

The middle of the 47-episode series falls inside Season 4, so Seasons 1–4 is the
natural first half. It ends with the Uber matching capstone, the strongest
showpiece.

**What Part 1 covers:** fundamentals, the core building blocks, caching, CDN,
blob storage, queues, rate limiting, real-time, replication, sharding,
consistent hashing, IDs, geospatial, hot keys, Bloom filters, data modelling,
and CAP and consistency.

**What it does not yet cover:** reliability and failure design (Season 5),
consensus and storage-engine internals (Season 6), the interview walkthroughs
(Season 7), and every Backlog concept in section 6.

**In the demo**

- Say "Part 1 of the series: 29 of 47 verified episodes are live, with more in
  production". Do not claim all concepts are taught.
- The map shows live episodes only, plus a visible "coming soon" section for
  later seasons and the Backlog. No placeholder stories, nothing half-written.
- Show at least one Canvas moment, so the platform part of the module is
  also shown. The Study track and the timed interview round are **not** ready
  by these dates unless added to the plan; if mentioned, say "planned".

**Risks**

- **Shipping with unverified facts is worse than shipping late.** Every
  episode, including the pilots, needs its claims checked against the Sources
  file before it goes out.
- **The cut-off is a date, so protect it.** If Gate 2 slips, drop episodes from
  the end of Part 1 rather than rushing accuracy checks.
- **A half-finished series can look like a whole one if labelled badly.** Keep
  the "Part 1" label visible wherever the series is shown.

---

## 8. Per-episode status tracker

Copy this block per episode as work begins.

```
Episode:        S?E??
Status:         not started | researching | drafting | visuals | in review | published
Anchor:
Sources read:   (full citations, with what each confirms)
As-of date:
Review-by date:
Concept ID:
Study page:
Canvas task:
Reviewer:
Notes:
```

---

## 9. Open questions

1. **Who opens the Backlog sources?** They need a normal browser, because several
   sites block automated access. Start this early.
2. **UPI:** settled 2026-12-18: NPCI's circulars were read (S5E12).
3. **Missing anchors:** settled: S6E09 uses Kreps's 2014 essay.
4. **Prime Video monolith story:** settled 2026-12-18: the article was recovered (S6E08).
5. **Reviewer and source-register owner.**
6. **Illustration approach:** hand-built SVG, generated, or a mix.
7. **Cadence:** weekly, fortnightly, or in full-season drops.
8. **Team hours per week**, which fixes the real dates in section 7.
