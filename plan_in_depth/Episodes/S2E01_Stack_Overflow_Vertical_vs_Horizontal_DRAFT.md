# S2E01: "A famous site runs on very few servers. How?"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 2, Study link:** P2 Core building blocks.
**Concept:** vertical scaling (bigger machines) vs horizontal scaling (more machines).
**Concept ID:** none in `concepts.json` yet. Proposed: `scaling-vertical-horizontal`. Related: `load-balancing`.
**Anchor:** Nick Craver, "Stack Overflow: The Architecture - 2016 Edition", 17 Feb 2016 (READ, Sources
file row S2E01; re-opened 2026-12-17). Numbers are the post's figures for **9 Feb 2016**. Anything
marked **[ours]** is our own arithmetic or reasoning.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

Almost every programmer has used Stack Overflow. You might picture thousands of servers behind it.
In 2016, its whole public Q&A network ran on a hardware list that fits on one screen. Was that
clever, lucky, or a choice anyone could make?

## 2. The scale (stat callouts)

| | |
|---|---|
| **209 million** | HTTP requests to the load balancers in one day (9 Feb 2016) |
| **505 million** | SQL queries that day (from HTTP requests alone) |
| **11** | IIS web servers: 9 "primary" and 2 for meta/staging |
| **1** | web server the sites actually need, "unintentionally tested ... successfully, a few times" |

*Source: Craver, 2016.*

[The post's line is "I'm saying it works. I'm not saying it's a good idea." Keep both halves if quoted.]

## 3. The naive approach

"Traffic is growing, so add servers. Lots of them. Split everything into many small services."

[Diagram: Client -> Load Balancer -> a wall of twenty Application Service boxes -> twenty Relational DB boxes.]

## 4. Where it breaks

**[ours]** More machines is not free. Each new box is something to deploy, patch, monitor and keep in
step with the others. Splitting one database across many machines means queries that used to be one
lookup now cross the network. A team can spend more effort running the fleet than improving the product.

Do the sum first **[ours]**: 209,420,973 requests / 86,400 seconds = about **2,400 requests per second**
on average. Large, but within reach of a few well-tuned, well-equipped machines.

## 5. The concept, simply: grow up, or grow out

**Analogy:** a restaurant with a long queue. You can **grow up**: a bigger kitchen, faster ovens, a
more skilled chef (vertical scaling). Or you can **grow out**: open more branches with the same menu
(horizontal scaling).

| | Vertical (up) | Horizontal (out) |
|---|---|---|
| How | more CPU, RAM, faster disks in one machine | more machines sharing the load |
| Easy because | the software does not change | no single machine has to be huge |
| Hard because | there is a biggest machine; one box can still fail | requests must be shared out; data must be split or copied |

Most real systems do both: scale up the parts that are hard to split (often the database), and
scale out the parts that are easy to copy (often stateless web servers).

[Visual: one kitchen growing bigger; then the same kitchen copied into a row of identical branches,
with a host at the door sharing customers out.]

## 6. How the company applied it

As the post describes Stack Overflow in Feb 2016:

- **Web tier: scaled out, but only a little.** 9 primary web servers behind **HAProxy** load balancers,
  plus 2 for meta and staging. The main Q&A application is **multi-tenant**: "a single application serves
  the requests for all Q&A sites". The post explains the spare capacity as "rolling builds, headroom,
  and redundancy".
- **Database tier: scaled up.** SQL Server is "our single source of truth". Two clusters, each with one
  primary "taking almost all of the load", one replica in New York and one in a Colorado disaster-recovery
  data centre (all replicas asynchronous). The first cluster's machines have **384 GB of RAM** and
  2 x 12 cores; the second's have **768 GB of RAM**.
- **A cache that takes the pressure off.** Redis as a shared second-level cache: about **5.8 billion
  Redis hits** that day, and the post says Redis does about 160 billion operations a month with every
  instance below 2% CPU.
- **Performance treated as a feature.** Average question-page render: **22.71 ms**. The post credits a
  2015 hardware upgrade *and* "a lot of performance tuning inside the applications".
- **Redundancy everywhere.** "Everything is redundant": two power feeds per server, a partner server
  in a second rack, and a second data centre.

**[ours]** So their answer was: grow *up* where splitting is painful (the database), grow *out* only
as far as redundancy and safe deploys need (the web tier), and make every request cheap.

[Visual: a short row of 9 web boxes, then two very large database boxes, each with a smaller replica
and a far-away Colorado copy.]

## 7. What it cost them

- **Big machines are expensive and finite [ours].** 384–768 GB database servers are not commodity
  boxes, and there is always a biggest one you can buy.
- **A primary that takes almost all the load is a pressure point.** The design depends on the replicas
  and the second data centre for safety.
- **Owning hardware.** The post describes their own racks, routers and ISPs; that means people and time
  spent on infrastructure that a cloud would hide.

## 8. Use it yourself

When an interviewer asks "how would you scale this?":
1. Do the per-second sum first; the answer may be "fewer machines than you think".
2. Scale out what is stateless (web/app servers behind a load balancer).
3. Scale up what is hard to split (the database), and add caching before you shard.
4. Name the limit of each choice: the biggest machine; the cost of coordination.

## 9. Recap card and "did it stick?"

**Recap:** vertical = bigger machine, horizontal = more machines. Scale out stateless tiers, scale up
hard-to-split ones, and make each request cheaper before adding hardware.

1. Stack Overflow had 11 web servers. How many did it say it needed to run? *(Answer: 1, though it
   called running on one "not a good idea".)*
2. Which tier did Stack Overflow scale up rather than out? *(Answer: the SQL Server database tier.)*
3. 209 million requests a day is about how many per second? *(Answer: about 2,400.)*

## 10. Sources and "as of"

- Nick Craver, "Stack Overflow: The Architecture - 2016 Edition", 17 Feb 2016.
  https://nickcraver.com/blog/2016/02/17/stack-overflow-the-architecture-2016-edition/
- **As of:** 9 Feb 2016 (the day of statistics in the post). Stack Overflow's setup has changed since.
- The scaling table and the per-second figure are **[ours]**.
- Simplified, based on public sources, as of Feb 2016.

---

## Checklist

- [ ] Every number re-traced to the post (209,420,973 requests; 504,816,843 SQL queries; 5,831,683,114
      Redis hits; 11 web servers = 9 + 2; "only 1 web server"; 22.71 ms; 384 GB and 768 GB; 160 billion
      Redis ops a month under 2% CPU).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
