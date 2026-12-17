# S5E07: "The saga that Uber moved away from"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 5, Study link:** P5 Distributed systems theory.
**Concept:** sagas (many local steps with compensating actions) vs transactions in a strongly consistent
database.
**Concept ID:** `saga-transactions`. Related: `cap-theorem` (S4E03), `consensus` (S6E01).
**Anchor:** "Building Uber's Fulfillment Platform for Planet-Scale using Google Cloud Spanner", Uber
Engineering, 29 Sep 2021 (READ, Sources file row S5E07; re-opened 2026-12-17). The Sources file's
correction applies: Uber's Cadence article does **not** support this story; this post does. Anything marked
**[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. The post describes *why* Uber moved
> off sagas and *what* it moved to; it doesn't show a saga diagram. Our saga example is [ours].

---

## 1. Hook

A driver accepts a trip. Several things must change together: the driver is now busy, the trip has a
driver, the rider's screen updates, the offer to other drivers is withdrawn. If one of those writes fails
halfway, you could end up with a driver on two trips, or a trip with no driver. How do you keep many
records in step when they live in different places?

## 2. The scale (stat callouts)

| | |
|---|---|
| **billions** | of database transactions a day on the Fulfillment Platform |
| **millions** | of concurrent users |
| **over 10,000** | cities |
| **20 per core** | online drivers/couriers the old architecture could handle |

*Source: Uber Engineering, 2021.*

## 3. The naive approach (for a sharded NoSQL world)

"Each entity (driver, trip, offer) lives on its own shard. To change several, write them one by one. If a
later write fails, run 'undo' steps for the earlier ones." This is the **Saga pattern**.

[Diagram: Application Service -> three NoSQL DB shards (Driver, Trip, Offer), each written in turn, with
dashed "compensate" arrows going back.]

## 4. Where it breaks

As the post describes the old architecture:
- Storage was **NoSQL**, with application-level sharding (Ringpop) and an in-memory serial queue. The
  system was **AP** in CAP terms: it "traded consistency to achieve high availability", which "made it really
  difficult to debug issues in production and reason about them".
- **Sagas:** "when working with the Saga pattern to coordinate writes across multiple entities, developers
  often had to think about compensating actions especially when the writes fail due to system failures."
- "In some cases, the failure of a Saga might also result in an inconsistent state of entities that often
  required **manual intervention**."
- Other pain: hotspots from busy jobs and supplies, only **20 online drivers/couriers per core**, gossip
  coordination slowing the cluster as it grew, and long deployment cycles.

[Visual: step 1 (driver busy) succeeds, step 2 (trip assigned) fails, the compensation for step 1 also
fails: the driver is stuck "busy" with no trip. A person icon appears: "manual fix".]

## 5. The concept, simply: one booking, or many phone calls

**Analogy:** booking a holiday. A **saga** is phoning the airline, then the hotel, then the taxi; if the
hotel is full, you call the airline back to cancel. If that cancellation call fails, you're stuck holding a
flight you can't use. A **transaction** is a travel agent who books all three at once or none at all.

**The trade [ours, summary]:**

| | Saga | Distributed transaction (strongly consistent DB) |
|---|---|---|
| How | local writes in order, each with a compensating "undo" | all writes commit atomically, or none do |
| Good | each store can be simple and highly available | correctness is the database's job |
| Hard | every step needs a correct undo; partial states are visible | needs a database that can do it at scale; may add latency |

## 6. How the company applied it

As the post describes Uber's move:
- With consistency now a primary requirement, Uber benchmarked NewSQL options: **CockroachDB,
  FoundationDB, sharded MySQL and Cloud Spanner**. Spanner "provided all the functional requirements, scaled
  horizontally with our benchmarks", and was managed.
- **Spanner's model (as the post summarises it):** globally distributed and strongly consistent;
  **multi-row, multi-table transactions** with **external consistency** ("as if all transactions were
  executed sequentially"); read-write transactions use pessimistic locking or two-phase commit when needed;
  **Paxos-based replication** where voting replicas vote on every commit.
- **Work Uber did on top:** a custom Spanner client (sessions, per-RPC observability); **foreground vs
  background transaction categories**, prioritising customer-facing work by tuning timeouts and retries;
  and a **transaction coalescer** to batch operations into one RPC, because requests came from Uber's own
  data centres and each round trip added latency.

[Visual: the three shards collapse into one "Spanner" box drawn as several regions voting; one atomic
transaction updates Driver, Trip and Offer together.]

## 7. What it cost them

- **Network latency per operation.** Requests started in Uber's on-prem data centres, so every Spanner call
  inside a transaction added distance; hence the transaction coalescer.
- **Building around a new database.** Missing client features (asynchronous IO, mature DML at the time)
  and missing priority controls had to be built in-house.
- **Rethinking code written for NoSQL.** The post names "How do we design our application workload that
  assumes NoSQL paradigms to work with a NewSQL-based architecture?" as one of three main challenges.

## 8. Use it yourself

When an interviewer's design updates several entities that must agree:
1. If they can live in one database that supports transactions, use a transaction.
2. If they can't (different services own them), use a saga: list each step and its compensation, and say
   what users see in between.
3. Say what happens when a compensation fails (retries, alerts, manual repair).

## 9. Recap card and "did it stick?"

**Recap:** sagas trade atomicity for availability and make every step need an undo; a strongly consistent
database moves that burden into the database, at a latency and engineering cost.

1. What problem did Uber's sagas sometimes leave behind? *(Answer: inconsistent entity states that needed
   manual intervention.)*
2. What does "external consistency" mean, in the post's words? *(Answer: the system behaves as if all
   transactions ran one after another.)*
3. Why did Uber build a transaction coalescer? *(Answer: each Spanner operation from its own data centres
   added network latency; batching cut round trips.)*

## 10. Sources and "as of"

- "Building Uber's Fulfillment Platform for Planet-Scale using Google Cloud Spanner", Uber Engineering,
  29 Sep 2021. https://www.uber.com/en-US/blog/building-ubers-fulfillment-platform/
- **As of:** 29 Sep 2021.
- The holiday-booking analogy and the comparison table are **[ours]**.
- Simplified, based on public sources, as of Sep 2021.

---

## Checklist

- [ ] Every claim re-traced to the post (billions of transactions/day; millions of users; 10,000+ cities;
      Ringpop; AP; saga compensating actions and manual intervention; 20 per core; options benchmarked;
      external consistency; Paxos voting; custom client; foreground/background; transaction coalescer).
- [ ] Author names confirmed on the page.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
