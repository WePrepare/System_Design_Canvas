# S4E07: "When one key gets all the traffic"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 4, Study link:** P3 Data.
**Concept:** hot keys and hot partitions, and how to shield a database from them (request coalescing,
key-based routing).
**Concept ID:** `hot-keys`.
**Anchor:** Bo Ingram, "How Discord Stores Trillions of Messages", Discord Blog, **6 Mar 2023** (READ,
Sources file row S4E07; re-opened 2026-12-17, which also captured the date the Sources file was missing).
Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

A server with half a million members posts an announcement and pings @everyone. In the next minute, a
huge crowd opens the same channel and asks the database for the same few messages. Those messages live
together on a handful of machines. The rest of the cluster is calm, and yet everyone's app gets slow.
Why does one busy channel hurt the whole platform?

## 2. The scale (stat callouts)

| | |
|---|---|
| **12 → 177** | Cassandra nodes for messages, from 2017 to the start of 2022 |
| **trillions** | of messages stored |
| **177 → 72** | nodes after moving to ScyllaDB |
| **40–125 ms → 15 ms** | p99 latency for fetching historical messages, before and after |

*Source: Discord, 2023.*

## 3. The naive approach

"Partition messages by channel (and a time bucket). Every read goes straight to the database."

[Diagram: Application Service -> NoSQL DB cluster of many nodes; one partition highlighted.]

## 4. Where it breaks

As the post describes it:
- Messages are partitioned by **channel and a time bucket**, so a channel's recent messages sit together,
  copied to three nodes.
- Servers differ wildly: a small group of friends sends "orders of magnitude fewer messages" than a server
  with hundreds of thousands of people.
- In Cassandra, reads cost more than writes. "Lots of concurrent reads as users interact with servers can
  hotspot a partition", a **hot partition**.
- "When we encountered a hot partition, it frequently affected latency across our entire database
  cluster." Because reads and writes used **quorum** consistency, every query touching the nodes that
  served the hot partition slowed down.
- On top of that: falling behind on compactions, garbage-collection pauses, and an on-call team "frequently
  paged".

[Visual: the cluster as a grid of nodes; one partition turns red; its three nodes turn amber; queries for
other channels that land on those nodes slow down too.]

## 5. The concept, simply: everyone asks the same librarian

**Analogy:** a library with many librarians, each in charge of some shelves. A famous book is announced;
the whole town queues at the one librarian who holds it. Other readers who need *other* books from that
librarian wait in the same queue. Hiring more librarians for other shelves doesn't help.

**Ways out [ours, summary]:**
- **Don't ask twice:** if a thousand people ask for the same thing at once, fetch it once and share the
  answer (request coalescing).
- **Send same-key requests to the same place,** so the sharing actually happens (key-based routing).
- **Cache** hot items (S2E07).
- **Split hot keys** across several partitions when one key is simply too big.

[Visual: the queue at one librarian; then a single runner fetches the book once and hands photocopies to
the whole queue.]

## 6. How the company applied it

As the post describes Discord's fix:

- **Data services in Rust** between the API and the database: "roughly one gRPC endpoint per database
  query", with no business logic.
- **Request coalescing:** "If multiple users are requesting the same row at the same time, we'll only query
  the database once." The first request starts a worker task; later ones subscribe to it; the worker
  returns the row to everyone.
- **Consistent hash-based routing** to the data services, keyed by **channel ID**, "so all requests for the
  same channel go to the same instance", which makes coalescing work.
- **A new database too:** ScyllaDB (Cassandra-compatible, C++, no garbage collector, shard-per-core). The
  post is careful: "Hot partitions can still be a thing in ScyllaDB", which is why they built the data
  services first.
- **The migration:** trillions of messages with no downtime, using a migrator rewritten in Rust (estimate
  cut from three months to nine days; up to **3.2 million messages per second**). Switched in **May 2022**.

**After:** 177 Cassandra nodes became **72 ScyllaDB nodes** (9 TB disk each, up from an average of 4 TB);
p99 for historical reads went from 40–125 ms to **15 ms**, and inserts from 5–70 ms to a steady **5 ms**.

[Visual: API -> data services (several instances, each owning a set of channels by hash) -> database; a
burst of identical requests collapses into one database query.]

## 7. What it cost them

- **Another layer to run.** Data services are new services between the API and the database.
- **Coalescing only helps identical requests [ours].** Many different requests to one partition still pile
  up; it reduces spikes rather than removing hot partitions.
- **A huge migration.** Even with a fast migrator, the last token ranges stalled on old tombstones that had
  never been compacted.

## 8. Use it yourself

When an interviewer's design has a celebrity, a viral post or a giant group:
1. Name the hot key and what it does to the partition and its neighbours.
2. Add request coalescing and key-based routing in front of the database, plus a cache.
3. If one key is too big even then, split it (e.g. add a suffix and fan reads out).

## 9. Recap card and "did it stick?"

**Recap:** a hot key overloads the few machines holding it and everything else on them. Coalesce identical
requests, route same-key requests together, cache, and split keys that stay too hot.

1. Why did one hot partition slow down queries for *other* channels? *(Answer: those queries hit the same
   overloaded nodes, and quorum reads/writes waited on them.)*
2. What is request coalescing? *(Answer: many simultaneous requests for the same row cause one database
   query, shared with all of them.)*
3. Why route by channel ID to the data services? *(Answer: so requests for the same channel reach the same
   instance and can be coalesced.)*

## 10. Sources and "as of"

- Bo Ingram, "How Discord Stores Trillions of Messages", Discord Blog, 6 Mar 2023.
  https://discord.com/blog/how-discord-stores-trillions-of-messages
- **As of:** 6 Mar 2023.
- The librarian analogy and the "ways out" list are **[ours]**.
- Simplified, based on public sources, as of Mar 2023.

---

## Checklist

- [ ] Every claim re-traced to the post (12 nodes in 2017; 177 in early 2022; channel+bucket partitioning;
      three replicas; quorum; hot partitions affecting the cluster; Rust data services; coalescing;
      consistent-hash routing by channel ID; ScyllaDB caveat; 3 months → 9 days; 3.2M/s; May 2022;
      72 nodes; 9 TB vs 4 TB; p99 figures).
- [ ] Sources file row S4E07: add the date 6 Mar 2023.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
