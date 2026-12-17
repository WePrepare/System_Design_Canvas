# S2E09: Capstone, "Scale the v0"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 2 capstone, Study link:** P2 Core building blocks.
**Concepts brought together:** vertical vs horizontal scaling (S2E01), load balancing (S2E02), choosing
a database (S2E05), indexes across shards (S2E06), caching (S2E07), CDN (S2E08).
**Concept IDs:** `sharding`, `caching`, `load-balancing`.
**Anchor:** reuses S1E07: Satya Sarangi, "Working with PostgreSQL", Zerodha Tech Blog, 22 Apr 2021
(READ; re-opened 2026-12-17). Every Zerodha fact is from that post. The exercise and model answers are
**[ours]**.
**Review by:** 17 Jun 2027.

> A capstone is an exercise. The reader opens their S1E08 "Console v0" on the Canvas and grows it.

---

## 1. Hook

Your version 0 works. Then the product takes off: ten times the customers, and the nightly data file is
ten times bigger. Which piece breaks first, and what do you change, in what order?

## 2. The brief

> **Console v1.** Same product as S1E08 (customers read trade reports after market hours; a nightly
> import loads the day's trades). Now:

| | v0 (S1E08) | v1 (now) |
|---|---|---|
| Customers | 2 million | 20 million |
| Report requests at peak | about 200/s | about 2,000/s |
| Nightly new rows | 20 million | 200 million |
| Total data | a few TB | heading past 20 TB |

*All practice figures, not Zerodha's.*

## 3. Step 1: find the first bottleneck

Ask the reader to rank these, with a reason, before changing anything. Model answer **[ours]**:

1. **Report reads on the primary database.** Ten times the reads, and each report is a heavy query
   over many rows. First to hurt.
2. **The nightly import window.** 200 million rows must finish before morning; vacuuming and indexing
   grow with the data.
3. **Old data on expensive machines.** Most reports ask for recent months; years of history sit on the
   same costly disks and cores.
4. **Web servers.** Stateless and behind a load balancer: add more (S2E02). Easiest of the four.

## 4. Step 2: change the design, cheapest first

The reader adds, in order, and writes one line per change on why:

1. **More app servers** behind the Load Balancer (scale out the stateless tier, S2E01).
2. **A cache for report results** (S2E07). Each report's result is kept so that sorting and filtering
   don't hit the main database again.
3. **Read replicas** for report queries, if reads still dominate. Say what replication lag means for
   a report pulled seconds after the nightly import.
4. **Split the data** only now: by time (current year vs older years), so recent data gets the big
   machine and history moves to smaller, cheaper ones.

[Canvas: the reader's S1E08 diagram loads; the palette adds Cache, extra Relational DB nodes, and a
"shard" label tool.]

## 5. Compare: what Zerodha actually did

As publicly described in the post:

- **Cache first.** A separate Postgres instance acts as a **hot cache**: every report query's result
  becomes its own table there, so sorting and filtering never touch the big database. Their open-source
  tool sql-jobber also queues heavy queries so the main database is never flooded. The cache database is
  dropped and rebuilt every night.
- **Then shard, by financial year.** About **20 TB** moved onto **four shards**. The primary keeps the
  **current financial year**; older years go to **smaller servers**, linked back with Postgres's
  `postgres_fdw` (foreign tables) so queries need no rewrite.
- **Fast, because the data allowed it.** Sharding took **less than two hours**, with **zero schema
  changes**, during off-market hours: snapshot the primary into new instances, link them, then drop the
  partitions each node no longer owns. Each year, the oldest year moves to a cheaper node.
- **They chose not to use** a sharding extension (Citus) because it would add a column to every sharded
  table and mean rewriting hundreds of queries.

[Visual: the reader's v1 on the left, Zerodha's on the right: one big "current year" node, three
smaller "older years" nodes linked by dashed lines, and a hot-cache box in front.]

## 6. Stress test

1. **A customer asks for a report spanning three years.** What is slower now, and is that acceptable?
   *(Model, from the post: data crosses the network and cross-node parallelism isn't possible, so
   multi-year aggregation is slower. Acceptable because such queries are rare.)*
2. **The cache database dies at 8 p.m.** *(Model [ours]: reports fall back to the main database, slower;
   since the cache is rebuilt nightly anyway, nothing durable is lost. Zerodha's post says it runs the
   cache without fsync or replication because the data can be thrown away.)*
3. **Why not shard by customer ID instead of by year?** *(Model [ours]: either can work. By year fits
   this workload: most queries are about recent months, old years can live on cheaper hardware, and the
   move is a partition drop rather than a row-by-row copy. By customer would spread load more evenly but
   needs a routing layer and a real data migration.)*

## 7. Use it yourself

In an interview, scaling is a sequence, not a leap: stateless tier first, then caching, then replicas,
then sharding, and say what triggered each step.

## 8. Recap card and "did it stick?"

**Recap:** find the first bottleneck, fix the cheapest thing first, and choose a split that matches how
the data is read.

1. What did Zerodha put in front of its big database before sharding? *(Answer: a Postgres hot cache for
   report results, via sql-jobber.)*
2. How did Zerodha split its data across shards? *(Answer: by financial year: current year on the
   primary, older years on smaller servers.)*
3. Name one cost of their split. *(Answer: multi-year queries cross the network and can't be
   parallelised across nodes.)*

## 9. Sources and "as of"

- Satya Sarangi, "Working with PostgreSQL", Zerodha Tech Blog, 22 Apr 2021.
  https://zerodha.tech/blog/working-with-postgresql/
- **As of:** 22 Apr 2021.
- The brief, its numbers, the ranking and the model answers are **[ours]**.
- Simplified, based on public sources, as of Apr 2021.

---

## Checklist

- [ ] Brief numbers visibly marked as practice figures.
- [ ] Zerodha facts match the post (hot cache and sql-jobber; dropped nightly; four shards ~20 TB;
      by financial year; postgres_fdw; under two hours; zero schema changes; Citus rejected; fdw limits).
- [ ] Time spent writing: ______ h. Canvas setup: ______ h.
