# Series: System Design IRL — Source Register

> Verification pass run **2026-10-06**. Companion to
> [Series_System_Design_IRL.md](Series_System_Design_IRL.md).
> Rule from the series: *no named company and no public source, no episode.*
> This file records what was actually checked, so no episode is written from memory.

## How this relates to the series file

The series file now contains **only episodes whose primary source was read**
(47 episodes). Every episode marked LISTED, GAP, SECONDARY or MIXED below is in
that file's **Backlog** (18 episodes) and is not part of the series until its
source is read and its claims are recorded here. The same applies to rows
marked "READ (abstract)" or "READ (table of contents only)": reading an
abstract or a contents page is not enough to write an episode, so those two
(S5E08, S5E11) are also in the Backlog.

In rows that mix a READ anchor with a LISTED one, the series keeps only the
READ anchor. For example, S1E01 uses Zomato only, and S4E04 uses Snowflake only.

## How to read the status column

| Status | Meaning |
|---|---|
| **READ** | The primary source's text was opened and read in this pass. The "Confirms" column lists what it supports. |
| **LISTED** | The primary source is confirmed to exist (title, author, date from search results), but its text could **not** be opened from this environment (the site blocks automated access). Claims are from search snippets only. **A person must open and read it before the episode is written.** |
| **SECONDARY** | Only news or third-party coverage was found. Not usable as a citation. |
| **GAP** | No usable primary source found yet. The episode is on hold or needs a new anchor. |

Facts below are paraphrased from the sources. Nothing here is a number from memory.

## Sites that could not be opened from this environment

X/Twitter blog, Netflix Tech Blog (Medium), Pinterest and Instagram engineering
(Medium/Tumblr), Swiggy Bytes (`bytes.swiggy.com`), Razorpay engineering,
Reddit blog, LinkedIn Engineering, NPCI circular PDFs, the Cloudflare learning
centre, and the Internet Archive. Everything marked **LISTED** falls here.

---

## Corrections to the first draft of the series

1. **Hotstar 25.3M was the 2019 World Cup match (India v New Zealand), not IPL.**
   The IPL 2019 final peaked at 18.6M. (Source: Hotstar's re:Invent 2019 slides.)
2. **Zerodha did not run on "one server".** The source describes a single
   master-replica *pair* of two EC2 instances for several years, then a
   four-shard setup. The episode must be framed that way.
3. **Uber Cadence does not support the saga episode.** The Cadence article does
   not mention sagas. The saga story is in Uber's *Fulfillment Platform / Cloud
   Spanner* post instead, which describes moving *off* sagas.
4. **Figma is not a pure CRDT.** Figma says its approach is *inspired by* CRDTs
   but a central server defines the order of events. The episode must say so.
5. **Prime Video's monolith article is no longer at its original URL.** Only
   secondary coverage was found, so that anchor is on hold.
6. **Flipkart search is dropped as an anchor.** Only conference slides were
   found. Twitter's Earlybird (inverted index) replaces it.
7. **Swiggy's Kafka/saga order flow** appeared in the first search only on
   third-party Medium posts, which do not qualify. Swiggy's own posts exist
   (see S1E01) but are **LISTED**, not read.
8. **UPI status-check limits** (three checks, 90 seconds apart) appear in several
   news reports of a 26 April 2025 NPCI circular. The NPCI document itself was
   not located, so the claim is **SECONDARY** until someone downloads it.

---

## Register

### Season 1

| ID | Anchor | Primary source | Status | Confirms | Caution |
|---|---|---|---|---|---|
| S1E01 | Zomato (Swiggy as second) | Zomato Engineering, "A Tale of Scale: Behind the Scenes at Zomato Tech for NYE 2023", 29 Feb 2024. https://www.zomato.com/blog/a-tale-of-scale-behind-the-scenes-at-zomato-tech-for-nye-2023 | READ | Kafka is "the backbone of our event-driven architecture", at 450+ million messages/min and 5.6 GBps peak; 300+ microservices; 60% of orders delivered within 30 min | Do not use "3 million orders": the post says about 2 million orders came from *new* restaurants. Swiggy: Bytes posts "#BehindTheBug — Kafka Under The Water" and "Re-Architecting Swiggy's logistics systems" exist (LISTED); a snippet says 50+ services share one Kafka cluster in the order-fulfilment journey |
| S1E02 | Cloudflare | Cloudflare Blog, "Announcing 1.1.1.1", 2018. https://blog.cloudflare.com/announcing-1111/ | READ | DNS primer: authoritative vs resolver; 1.1.1.1 launched as a fast, privacy-first resolver; avg about 14 ms per DNSPerf at the time | Speed figures are time-bound |
| S1E03 | Facebook (GraphQL) | Engineering at Meta, "GraphQL: A data query language", 14 Sep 2015. https://engineering.fb.com/2015/09/14/core-infra/graphql-a-data-query-language/ | READ | Built in 2012 for the native News Feed on mobile when apps had been thin wrappers over HTML; REST and FQL were evaluated first | Stripe REST side not read (docs only) |
| S1E04 | Instagram (early) | Instagram Engineering, "What Powers Instagram: Hundreds of Instances, Dozens of Technologies", 2 Dec 2011. https://instagram-engineering.com/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad | LISTED | Snippet: Django app servers, PostgreSQL, Redis, memcached, Solr, CloudFront, on AWS | Read before writing; confirm every count |
| S1E05 | WhatsApp | Rick Reed, "That's 'Billion' with a 'B': Scaling to the next level at WhatsApp", Erlang Factory SF, 7 Mar 2014. https://www.erlang-factory.com/static/upload/media/1394350183453526efsf2014whatsappscaling.pdf | READ | 465M monthly users; 19B messages in and 40B out per day; 147M concurrent connections; 230K peak logins/sec; 342K peak msgs in/sec and 712K out/sec (slide 4); about 550 servers; about 150 chat servers at about 1M phones each (re-checked against the slides 2026-12-09) | 2014 numbers only |
| S1E06 | AWS S3 outage | AWS, "Summary of the Amazon S3 Service Disruption in the Northern Virginia (US-EAST-1) Region", 2017. https://aws.amazon.com/message/41926/ | READ | A command input was entered incorrectly and removed a larger set of servers than intended; index and placement subsystems needed full restarts | Availability "nines" maths is ours, not AWS's |
| S1E07 | Zerodha | Zerodha Tech Blog, "Working with PostgreSQL", Apr 2021. https://zerodha.tech/blog/working-with-postgresql/ | READ | Single master-replica on two 32-core, 64 GB EC2 instances for several years; later four shards, about 20 TB; sharding migration took under two hours | Frame as a master-replica pair, not one server. Their wider stack page lists many components |

### Season 2

| ID | Anchor | Primary source | Status | Confirms | Caution |
|---|---|---|---|---|---|
| S2E01 | Stack Overflow | Nick Craver, "Stack Overflow: The Architecture — 2016 Edition", 17 Feb 2016. https://nickcraver.com/blog/2016/02/17/stack-overflow-the-architecture-2016-edition/ | READ | 9 primary web servers plus 2 dev/meta; SQL Server as the single source of truth; Redis; HAProxy; one application serves all Q&A sites | 2016 snapshot |
| S2E02 | Google Maglev; Facebook Katran | Maglev, NSDI 2016 (Google Research page). https://research.google/pubs/maglev-a-fast-and-reliable-software-network-load-balancer/ · Katran. https://github.com/facebookincubator/katran | READ (abstract / README) | Maglev: software load balancer on commodity Linux servers, with consistent hashing and connection tracking. Katran: L4 load balancer using XDP, built to scale out L7 balancers | Maglev full paper not read |
| S2E03 | Netflix (stateless) | Netflix Tech Blog (Eureka / caching posts) | LISTED | Snippet: most mid-tier services are stateless and prefer non-sticky load balancing | Exact post to be pinned and read |
| S2E04 | Cloudflare (reverse proxy) | Cloudflare learning centre, "What is a reverse proxy?" | GAP | — | Page blocked here. Backup: Envoy docs (READ) for the sidecar-proxy idea |
| S2E05 | Discord | Discord, "How Discord Stores Billions of Messages". https://discord.com/blog/how-discord-stores-billions-of-messages | READ | Everything started in a single MongoDB replica set by design; moved to Cassandra; partition key and clustering key explained; message volume grew from 40M to over 120M a day | Post date not captured |
| S2E06 | Uber (Schemaless) | Jakob Holdgaard Thomsen, "Designing Schemaless, Uber Engineering's Scalable Datastore Using MySQL", 12 Jan 2016. https://www.uber.com/blog/schemaless-part-one-mysql-datastore/ | READ | Chosen over Cassandra/Riak/MongoDB for operational trust; eventually consistent secondary indexes (typically under 20 ms lag), avoiding two-phase commit | — |
| S2E07 | Facebook | "Scaling Memcache at Facebook", NSDI 2013. https://www.usenix.org/system/files/conference/nsdi13/nsdi13-final170_update.pdf | READ | Describes the largest memcached installation of its time (over a billion requests per second); writes invalidate cache entries; leases fix stale sets and thundering herds | — |
| S2E08 | Netflix Open Connect | Netflix Open Connect programme page. https://openconnect.netflix.com/ | READ | Partners with over a thousand ISPs; embedded appliances; 60+ global data centres; embedded appliances offered free to qualifying ISPs | Programme page figures change |

### Season 3

| ID | Anchor | Primary source | Status | Confirms | Caution |
|---|---|---|---|---|---|
| S3E01 | Twitter (Twemcache) | Twemcache README (archived). https://github.com/twitter/twemcache | READ | Fork of memcached 1.4.4; five eviction strategies including item LRU, random slab, slab LRA, slab LRC | Project archived; Pelikan is the successor. The Twitter blog post was not read |
| S3E02 | Dropbox | Dropbox Tech, "Inside the Magic Pocket". https://dropbox.tech/infrastructure/inside-the-magic-pocket | READ | Blocks up to 4 MB, immutable once written, erasure coded; grew from double-digit petabytes to multi-exabyte | Post date not captured |
| S3E03 | Zomato (Swiggy second) | Same Zomato NYE 2023 post as S1E01 | READ | Kafka as the event-driven backbone | Swiggy Kafka post is LISTED only |
| S3E04 | LinkedIn (Kafka) | Jay Kreps, "The Log: What every software engineer should know about real-time data's unifying abstraction", 2013 (LinkedIn Engineering) | LISTED | Existence, author and year confirmed across several results | Original URL did not load; must be read in full |
| S3E05 | Stripe | Stripe, "Scaling your API with rate limiters". https://stripe.com/blog/rate-limiters | READ | Token bucket; a separate load shedder; concurrent-requests limiter; Redis-backed | — |
| S3E06 | Netflix (Zuul) | Netflix Tech Blog, "Announcing Zuul: Edge Service in the Cloud", 2013 | LISTED | Snippet: API supports over 1,000 device types and handles 50,000+ requests/sec at peak | Read before using the figures |
| S3E07 | Twitter (Earlybird) | Twitter Engineering, "The Engineering Behind Twitter's New Search Experience", 2011; Busch et al., "Earlybird: Real-Time Search at Twitter", ICDE 2012 | LISTED | Real-time in-memory inverted index. The Asadi & Lin arXiv paper (https://arxiv.org/pdf/1305.0699) was READ and describes Earlybird's federated segments with one active segment | The arXiv paper is a third-party description; read the primary Earlybird paper |
| S3E08 | Slack | Slack Engineering, "Real-time Messaging". https://slack.engineering/real-time-messaging/ | READ | Stateful in-memory Channel Servers and Gateway Servers; messages delivered across the world in about 500 ms | — |
| S3E09 | GitHub | GitHub Blog, "October 21 post-incident analysis", 30 Oct 2018. https://github.blog/news-insights/company-news/oct21-post-incident-analysis/ | READ | MySQL clusters from hundreds of GB to about 5 TB, each with up to dozens of read replicas; Orchestrator manages topology and failover | — |
| S3E10 | Swiggy (Kabootar) or Razorpay | Swiggy Bytes, "Kabootar — Swiggy's Communication Platform"; Razorpay Engineering, "How Razorpay's Notification Service Handles Increasing Load" | LISTED | Both exist | Neither could be opened |

### Season 4

| ID | Anchor | Primary source | Status | Confirms | Caution |
|---|---|---|---|---|---|
| S4E01 | Figma | Sammy Steele, "How Figma's Databases Team Lived to Tell the Scale", 14 Mar 2024. https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/ | READ | Database grew almost 100x since 2020; vertical partitioning then horizontal sharding; logical vs physical sharding; DBProxy in Go; single-shard transactions keep ACID, cross-shard transactions not fully supported; first sharded table shipped Sept 2023 | Pinterest ("Sharding Pinterest", Marty Weiner) and Instagram are LISTED |
| S4E02 | Amazon Dynamo | "Dynamo: Amazon's Highly Available Key-value Store", SOSP 2007. https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf | READ | Partitioning and replication by consistent hashing; versioning with vector clocks; sloppy quorum and hinted handoff; gossip-based membership | — |
| S4E03 | Amazon Dynamo | Same Dynamo paper | READ | Shopping cart needs an "always writeable" store; eventually consistent by design | — |
| S4E04 | Twitter Snowflake; Instagram | Snowflake README. https://github.com/twitter-archive/snowflake/tree/snowflake-2010 | READ | 64-bit IDs: 41-bit timestamp, 10-bit machine ID, 12-bit sequence; roughly time-ordered; refuses to issue IDs if the clock moves backwards | Instagram ID layout is LISTED (snippet: 41/13/10 bits, logical shards as Postgres schemas) |
| S4E05 | Uber H3 | Isaac Brodsky, "H3: Uber's Hexagonal Hierarchical Spatial Index", 27 Jun 2018. https://www.uber.com/blog/h3/ | READ | Used for dynamic pricing and dispatch; 16 resolutions; 122 base cells; 12 pentagons; hexagons have one centre-to-neighbour distance | — |
| S4E06 | Twitter (timelines) | Raffi Krikorian, "Timelines at Scale", InfoQ. https://www.infoq.com/presentations/Twitter-Timeline-Scalability | LISTED | The talk exists (38 min, slides available) | The "150M users / 300K QPS" and "celebrity threshold" numbers came from third-party summaries. **Do not use** until read from the talk |
| S4E07 | Discord | Discord, "How Discord Stores Trillions of Messages". https://discord.com/blog/how-discord-stores-trillions-of-messages | READ | Hot partitions hurt latency across the whole cluster; Cassandra cluster of 177 nodes with trillions of messages; moved to ScyllaDB and Rust data services | Post date not captured |
| S4E08 | Google Bigtable; Reddit | Bigtable, OSDI 2006 (Chang et al.). https://static.googleusercontent.com/media/research.google.com/en//archive/bigtable-osdi06.pdf | READ | Bloom filters per SSTable locality group reduce disk seeks; most lookups for non-existent rows never touch disk | Reddit view counting (HyperLogLog, Kafka, Redis, Cassandra) is LISTED |
| S4E09 | Discord | Same Discord "Billions" post | READ | Partition key vs clustering key | Overlaps S4E07; consider merging |
| S4E10 | Uber | H3 and Schemaless posts (above) | READ | See S4E05 and S2E06 | Capstone |

### Season 5

| ID | Anchor | Primary source | Status | Confirms | Caution |
|---|---|---|---|---|---|
| S5E01 | GitHub | GitHub October 21 post-incident analysis (above) | READ | A network partition lasting 43 seconds led to 24 hours 11 minutes of degraded service; Orchestrator, built on Raft, deselected leaders | — |
| S5E02 | Amazon | AWS Architecture Blog, "Exponential Backoff And Jitter". https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/ · Amazon Builders' Library, "Timeouts, retries, and backoff with jitter". https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ | READ | Retries can increase load on an already struggling service; jitter spreads out contending clients | — |
| S5E03 | Netflix (Hystrix) | Hystrix wiki. https://github.com/Netflix/Hystrix/wiki | READ | Started 2011; 30 dependencies at 99.99% uptime gives about 99.7%; circuit breakers; thread-pool bulkheads; timeouts; fallbacks; tens of billions of thread-isolated calls per day | — |
| S5E04 | Stripe; UPI | Stripe, "Designing robust and predictable APIs with idempotency". https://stripe.com/blog/idempotency | READ | Idempotency keys on mutating endpoints solve ambiguous failures on retry | Airbnb "Avoiding double payments" is LISTED. UPI status-check limits are SECONDARY (see corrections) |
| S5E05 | Hotstar | Gaurav Kamboj, "Scaling hotstar.com for 25 million concurrent viewers", AWS re:Invent 2019 (CMY302). https://d1.awsstatic.com/events/reinvent/2019/Scaling_Hotstar.com_for_25_million_concurrent_viewers_CMY302.pdf | READ | 25.3M peak (World Cup, India v New Zealand); IPL 2019 final 18.6M; "Game Day" load testing; a slide titled "Why we don't use auto scaling"; "Panic mode" with graceful degradation | Slide deck, so most explanation was spoken. Details of the autoscaling slide were not extractable |
| S5E06 | Hotstar; Zomato | Hotstar slides (above); Zomato NYE 2023 post | READ | Hotstar: panic mode turns off non-critical services; P0 services always up. Zomato: kill switches and degraded modes so lower-tier dependencies cannot hurt core services | — |
| S5E07 | Uber (Fulfillment, Spanner) | Uber Engineering, "Building Uber's Fulfillment Platform for Planet-Scale using Google Cloud Spanner", 29 Sep 2021. https://www.uber.com/en-US/blog/building-ubers-fulfillment-platform/ | READ | Sagas made developers think about compensating actions and sometimes left inconsistent states needing manual fixes; moved to Cloud Spanner after evaluating CockroachDB, FoundationDB and sharded MySQL | Replaces the earlier Cadence pairing |
| S5E08 | Google SRE | Google SRE book. https://sre.google/sre-book/table-of-contents/ | READ (table of contents only) | Chapters on monitoring, SLOs, handling overload and cascading failures exist | Read the specific chapters before writing |
| S5E09 | Netflix; Zomato | Chaos Monkey repo. https://github.com/Netflix/chaosmonkey · Principles of Chaos Engineering. https://principlesofchaos.org/ · Zomato NYE 2023 post | READ | Chaos Monkey terminates random instances. Principles page gives a four-step method (the page names no author). Zomato injects upstream latency through its service mesh, triggers kill switches and injects cache misses | The "Simian Army" Netflix post is LISTED |
| S5E10 | Cloudflare | Cloudflare Blog, "Details of the Cloudflare outage on July 2, 2019". https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/ | READ | One WAF rule with a regex that backtracked heavily exhausted CPU worldwide; about 27 minutes of outage; PCRE has no protection against runaway expressions | — |
| S5E11 | Google BeyondCorp | "BeyondCorp: A New Approach to Enterprise Security" (;login:). https://research.google/pubs/beyondcorp-a-new-approach-to-enterprise-security/ | READ (abstract) | Perimeter security is problematic because a breach gives an attacker easy access to the intranet | Full paper not read |
| S5E12 | Stripe; Airbnb; UPI | Stripe (READ) · Airbnb (LISTED) · NPCI (SECONDARY) | Mixed | See S5E04 | Razorpay posts are LISTED. Public UPI internals are thin |

### Season 6

| ID | Anchor | Primary source | Status | Confirms | Caution |
|---|---|---|---|---|---|
| S6E01 | Raft; Chubby; GitHub | Raft paper. https://raft.github.io/raft.pdf · Chubby (Google Research page) · GitHub post-incident analysis | READ | Raft separates leader election, log replication and safety; a majority of servers must be up. GitHub's Orchestrator is built on Raft | Chubby: abstract only |
| S6E02 | Dynamo | Dynamo paper | READ | Sloppy quorum, hinted handoff, gossip | — |
| S6E03 | Figma | Figma Blog, "How Figma's multiplayer technology works". https://www.figma.com/blog/how-figmas-multiplayer-technology-works/ | READ | Inspired by CRDTs, not a pure CRDT; the server defines event order; last-writer-wins registers; one process per document over WebSockets | Say "CRDT-inspired" |
| S6E04 | Facebook (RocksDB) | Engineering at Meta, "Under the Hood: Building and open-sourcing RocksDB", 21 Nov 2013. https://engineering.fb.com/2013/11/21/core-infra/under-the-hood-building-and-open-sourcing-rocksdb/ | READ | Builds on LevelDB; log-structured merge tree; background compaction; designed for flash | — |
| S6E05 | Netflix (event sourcing) | Netflix Tech Blog, "Scaling Event Sourcing for Netflix Downloads", Episodes 1 and 2 (2017) | LISTED | Snippet: download licensing moved from stateless to stateful with an event-sourced, Cassandra-backed design | Fills the earlier empty slot. Must be read |
| S6E06 | Netflix (multi-region) | Netflix Tech Blog, "Active-Active for Multi-Regional Resiliency" (original at techblog.netflix.com/2013/12/active-active-for-multi-regional.html) | LISTED | Snippet: traffic shaping with Zuul, multi-region Cassandra, 99.99% availability goal | A search result gave 12 Feb 2013 for the Medium repost while the original URL says December 2013. Pin the real date |
| S6E07 | Google Spanner | "Spanner: Google's Globally-Distributed Database", OSDI 2012. https://www.usenix.org/system/files/conference/osdi12/osdi12-final-16.pdf | READ | TrueTime; externally consistent transactions; shards data across Paxos groups; two-phase commit over Paxos | — |
| S6E08 | Envoy; Shopify | Envoy docs. https://www.envoyproxy.io/docs/envoy/latest/intro/what_is_envoy · Shopify "Deconstructing the Monolith" (InfoQ coverage) | READ (Envoy) / LISTED (Shopify) | Envoy: out-of-process proxy next to each app, the basis of a service mesh | The Envoy page does not name Lyft as creator. Prime Video: primary article gone, SECONDARY only, **on hold** |
| S6E09 | — | — | GAP | — | No LinkedIn/Uber batch-vs-stream source found yet |

### Season 7

| ID | Anchor | Primary source | Status | Confirms |
|---|---|---|---|---|
| S7E01 | WhatsApp | Rick Reed slides (S1E05) | READ | Decouple, parallelise, optimise, monitor |
| S7E02 | WhatsApp | Same | READ | Chat architecture figures |
| S7E03 | Netflix | Open Connect (READ); Zuul (LISTED) | READ / LISTED | CDN side confirmed |
| S7E04 | Uber | H3, Schemaless and Fulfillment posts | READ | Ride-hailing data and geo layers |
| S7E05 | Stripe; Airbnb; NPCI | See S5E04 | Mixed | Idempotency confirmed; UPI SECONDARY |
| S7E06 | Compilation | Earlier episodes | n/a | n/a |

---

## What to do next (people, not code)

1. **Open and read every LISTED source** in a normal browser and record exact
   quotes or figures. Sites that block automated access are the likely culprits.
2. **Download the NPCI circular** of 26 April 2025 from npci.org.in, since UPI is
   a flagship India story and currently SECONDARY.
3. **Find two missing anchors:** S6E09 (batch vs stream) and S2E04 (reverse
   proxy), or reassign them.
4. **Decide on Prime Video**: recover the primary article or drop it.
5. **Read the SRE book chapters** needed for S5E08 and the full Maglev and
   BeyondCorp papers.

---

## Pass of 2026-12-17 (drafting all episodes)

Every episode now has a draft v0 in [Episodes/](Episodes/README.md). While drafting, each verified source was
re-opened and every number used was checked against it. Backlog sources were opened by an **automated fetch**, not
by a person in a normal browser, so promotion rule (1) still needs a person.

### Corrections to this register

1. **S1E01 Zomato:** the post *does* say order volume "peaked at the moment when we hit the **3 million orders** mark".
   The earlier caution ("do not use 3 million") was wrong. The 2 million figure is a different number: orders from
   restaurants customers were trying for the first time. Both may be used, separately.
2. **S3E01 Twemcache:** the "five eviction strategies" are five `-M` settings, one of which is **no eviction**. Default
   is random (2).
3. **S5E05 Hotstar:** the slides were rendered and read as images. The "Why we don't use auto scaling" slide lists:
   insufficient capacity errors; single instance type per ASG; step size of ASG; retries and exponential backoff;
   game of (availability) zones. Also read: "Race against time" (1M+ growth per minute; ~minute boot; 90 s reaction;
   push notifications; fully baked AMIs), the scaling strategy, the load-test regions, chaos ingredients and panic mode.
4. **S2E02 Maglev:** the full paper is now READ (not only the abstract): since 2008; almost all incoming user traffic;
   ECMP; N+1; consistent hashing plus connection tracking; 10 Gbps line rate; ~350 ns per packet.
5. **Dates captured:** Discord "Billions" 13 Jan 2017 (S2E05, S4E09); Dropbox Magic Pocket 6 May 2016 (S3E02);
   Discord "Trillions" 6 Mar 2023 (S4E07); Figma multiplayer 16 Oct 2019 (S6E03); Slack real-time messaging
   11 Apr 2023 (S3E08); Zerodha 22 Apr 2021 (S1E07). Stripe's two posts showed no date in the fetched page: confirm.

### Backlog sources opened on 2026-12-17

| ID | Source opened | Status | Notes |
|---|---|---|---|
| S1E04 | Instagram Engineering, "What Powers Instagram", 2 Dec 2011 (Medium copy) | FETCHED | 14M+ users; 3 engineers; 100+ instances; >25 stateless app servers; Gearman ~200 workers; feed fan-out in Gearman |
| S2E03 | Instagram (above) + Netflix "Eureka at a glance" wiki | FETCHED | New anchor. Stateless app servers; sessions in Redis; Eureka heartbeats every 30 s, removal in ~90 s. The old "non-sticky" snippet was never traced: don't use |
| S2E04 | Cloudflare "What is a reverse proxy?" + "How we built Pingora" (2022) | FETCHED | New anchor. 1 trillion+ req/day; a third as many new connections; 87.1% → 99.92% reuse; 434 years/day; ~70% CPU / ~67% memory saved |
| S3E04 | Kreps, Narkhede, Rao, "Kafka", NetDB 2011 (copy of the paper) | FETCHED | New anchor ("The Log" still 404). Pull model; offsets; ~7-day retention; consumer groups; at-least-once; order per partition |
| S3E06 | Netflix, "Announcing Zuul", 12 Jun 2013 | FETCHED | Snippet figures confirmed: 1,000+ device types; 50,000+ req/s at peak |
| S3E07 | Busch et al., "Earlybird", ICDE 2012 (copy of the paper) | FETCHED | 250M+ tweets/day; 2B+ queries/day; 50 ms; searchable within 10 s; 12 segments of ~8.4M tweets |
| S3E10 | Netflix, "Rapid Event Notification System", 18 Feb 2022 | FETCHED | New anchor (Swiggy/Razorpay: 404). 220M+ members; ~150k events/s |
| S4E06 | Silberstein et al., "Feeding Frenzy", SIGMOD 2010 (author's copy) | FETCHED | New anchor (Twitter talk is video only). Per-pair push/pull by update rate vs view rate |
| S5E08 | SRE book ch. 4 and ch. 6 | FETCHED | SLI/SLO/SLA; four golden signals; Chubby planned outages. Tracing not covered |
| S5E11 | Ward and Beyer, "BeyondCorp", ;login: Dec 2014 (full paper) | FETCHED | Device inventory and certificates; SSO; unprivileged network; access proxy; per-request access engine |
| S5E12, S7E05 | Airbnb, "Avoiding double payments…", 16 Apr 2019 | FETCHED | Orpheus library; Pre-RPC/RPC/Post-RPC; leases; retryable vs non-retryable. **UPI still SECONDARY: not used** |
| S6E05 | Netflix, "Scaling Event Sourcing for Netflix Downloads", Eps 1 (11 Sep 2017) and 2 (18 Sep 2017) | FETCHED | Commands/events/aggregates. **Cassandra is not named in Eps 1–2** (the old snippet said it was) |
| S6E06 | Netflix, "Active-Active for Multi-Regional Resiliency" | FETCHED | Date: the repost shows 12 Feb 2013, but the text mentions Zuul's June 2013 open-sourcing, so it is late 2013 (fits the original URL's 2013/12) |
| S6E08 | Shopify, "Deconstructing the Monolith", 21 Feb 2019 + Envoy docs | FETCHED | Modular monolith; >1,000 developers; ~6,000 classes. Prime Video still on hold |
| S6E09 | Kreps, "Questioning the Lambda Architecture", O'Reilly Radar, 2 Jul 2014 | FETCHED | Was a GAP. Lambda vs "Kappa"; LinkedIn keeps more than a petabyte of Kafka storage online |

**FETCHED** = the full text was opened by an automated fetch on 2026-12-17 and the claims above were checked against
it. A person must still open each in a normal browser and change the status to READ before promotion.

Still not opened: Swiggy Kabootar, Razorpay notifications, "The Log" (LinkedIn URL), Twitter's search blog post and
"Timelines at Scale" talk, the NPCI circular, Prime Video's article.

---

## Pass of 2026-12-18 (clearing the Backlog's sources)

Sources that had not opened before, with what was found. "ARCHIVED" means the full text was read from the Internet
Archive's copy because the original no longer opens. As before, a person must still read each one; the list of claims
is in [Episodes/Backlog_Review_Pack.md](Episodes/Backlog_Review_Pack.md).

| ID | Source | Status | Notes |
|---|---|---|---|
| S3E04 | Jay Kreps, "The Log", LinkedIn Engineering, 16 Dec 2013 | ARCHIVED ([copy](https://web.archive.org/web/20150203061524/http://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying)) | Second source, beside the Kafka paper |
| S3E07 | Twitter, "The Engineering Behind Twitter's New Search Experience", 31 May 2011 | ARCHIVED ([copy](https://web.archive.org/web/20231129130752/https://blog.twitter.com/engineering/en_us/a/2011/the-engineering-behind-twitter-s-new-search-experience)) | 2,200 tweets/s indexed; 18,000 queries/s; Blender in April 2011 |
| S3E10 | Swiggy, "Kabootar", 31 May 2017 | ARCHIVED ([copy](https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a)) | 8 microservices on RabbitMQ; 1M messages in 15 minutes on 4 nodes |
| S3E10 | Razorpay, "How Razorpay's Notification Service Handles Increasing Load", 16 May 2022 | ARCHIVED ([copy](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d)) | Up to 2K TPS; P0/P1/P2 queues; stream before database writes |
| S6E08 | Prime Video Tech, 22 Mar 2023 | ARCHIVED ([copy](https://web.archive.org/web/20230323220106/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90)) | Hard limit near 5% of expected load; over 90% cheaper as one process. No longer on hold |
| S5E12, S7E05 | NPCI OC 215 and OC 214, 26 Apr 2025; OC 215A, 21 May 2025 | ARCHIVED ([215](https://web.archive.org/web/20250914050013/https://www.npci.org.in/PDF/npci/upi/circular/2025/UPI-OC-No-215-FY-2025-26-Streamlining-the-initiation-of-Check-Transaction-in-UPI-and-misuse-of-APIs.pdf), [214](https://web.archive.org/web/20250915195259/https://www.npci.org.in/PDF/npci/upi/circular/2025/UPI-OC-No-214-FY-2025-26-Reduction-in-response-time-of-UPI-Transaction.pdf), [215A](https://web.archive.org/web/20250603030811/https://www.npci.org.in/PDF/npci/upi/circular/2025/UPI-OC-No-215-A-FY-2025-26-Guidelines-on-usage-of-UPI-APIs.pdf)) | Scanned images, read page by page. npci.org.in refuses automated downloads |

### Corrections

1. **UPI status checks are not "90 seconds apart".** The circular says the *first* check comes after 90 seconds (45 to 60
   once the new timers apply), then at most three checks, preferably within two hours. The news summary in finding 8
   above was wrong on this.
2. **S6E06 date:** the original page is headed "Monday, December 2, 2013".
3. **Dates from the pages' own data:** Pingora 14 Sep 2022 (S2E04); Stripe idempotency 22 Feb 2017, by Brandur Leach
   (S5E04, S5E12, S7E05); Stripe rate limiters 30 Mar 2017, by Paul Tarjan (S3E05); Zuul 12 Jun 2013 (S3E06);
   Cloudflare outage 12 Jul 2019 (S5E10); AWS jitter post 4 Mar 2015, by Marc Brooker (S5E02).
4. **Paper copies:** the Kafka and Earlybird PDFs read earlier are byte-identical to Microsoft Research's copy and to the
   copy on co-author Jimmy Lin's page. The drafts now link to those.
5. **Quotes:** quotations of four words or more were compared with the sources word for word. Four were altered and are
   fixed (S1E04, S5E12, S6E05, S6E10).

Still not read: Twitter's "Timelines at Scale" (S4E06). It's a video with no transcript on its page, and the episode
no longer depends on it.
