# S1E08: Capstone, "Draw version 0"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 1 capstone, Study link:** P1 Fundamentals.
**Concepts brought together:** the request journey (S1E01), DNS (S1E02), API style (S1E03),
estimation (S1E05), availability (S1E06), the primary-replica baseline (S1E07).
**Concept IDs:** `replication`, `capacity-estimation`.
**Anchor:** reuses S1E07: Satya Sarangi, "Working with PostgreSQL", Zerodha Tech Blog, 22 Apr 2021
(READ; re-opened 2026-12-17). Every Zerodha fact here is from that post. The exercise and the model
answer are **[ours]**.
**Review by:** 17 Jun 2027.

> A capstone is an exercise, not a story. The reader draws on the Canvas, then compares with a
> model answer. Writing notes are in `[brackets]`.

---

## 1. Hook

You have seen how one tap travels, how names become machines, how to count load, what "available"
means, and how a broker ran its reports on two database machines for years. Now draw it yourself:
the smallest system that works, and that survives one machine dying.

## 2. The brief (what the reader gets)

> **Build "Console v0" for a stock broker.** Customers log in after trading hours to see their trades
> and profit-and-loss reports. Every night, the exchanges send a big file of the day's trades, which
> must be loaded before the next morning.

Given numbers (practice figures, **not** Zerodha's):

| | |
|---|---|
| **2 million** | customers |
| **10%** | open a report on a typical evening |
| **5** | report requests each, spread over **4 evening hours** |
| **20 million** | new trade rows each night, to load in **2 hours** |

## 3. Step 1: estimate (S1E05)

Have the reader fill these in before drawing. Model answers **[ours]**:

- Report requests per evening: 2,000,000 x 10% x 5 = **1,000,000**.
- Per second, spread evenly over 4 hours: 1,000,000 / 14,400 = about **70 per second**. Peak maybe
  3x: about **200 per second**.
- Nightly load: 20,000,000 rows / 7,200 seconds = about **2,800 rows per second**, while almost nobody
  is reading.

**The point:** reads and writes happen at different times. One primary can take both, as Zerodha's
did for years (its post says 99% of writes happen at night).

## 4. Step 2: draw version 0

Required pieces (Canvas node kinds):

1. **Client (Web/Mobile)**, the customer's browser or app.
2. **DNS**, so the app's name reaches your servers (S1E02).
3. **Load Balancer** in front of **two Application Service** boxes, so one app server can fail.
4. **Relational DB, primary**, which takes every write.
5. **Relational DB, replica**, which follows the primary and can take over (S1E07).
6. **Background Worker** (or Scheduler / Cron) for the nightly import.
7. **Object Store** for backups (snapshots), because a replica copies mistakes too.

[Canvas: provide these seven as a palette; the reader wires them. Do not pre-place them.]

## 5. Step 3: say what each arrow means

For each edge, the reader writes one line, for example:
- Client -> Load Balancer: HTTPS, REST (S1E03: a few simple resources, cacheable reports).
- Application Service -> Primary: reads and writes.
- Primary -> Replica: continuous replication.
- Background Worker -> Primary: nightly bulk insert.
- Primary -> Object Store: nightly snapshot.

## 6. Compare: what Zerodha's real version 0 looked like

As publicly described in the post:

- **"a single master-replica setup on two 32 core, 64 GB RAM EC2 instances"** for the first several
  years.
- **Failover replicas** for high availability, and **AWS disk snapshots** for backups.
- **Monthly partitions**, **denormalised tables** and **materialised views** to keep queries fast on
  one primary.
- Later, a **separate Postgres instance used as a cache** for report results (sql-jobber), to keep
  user load off the main database.

[Visual: the reader's diagram on the left, a model "Zerodha v0" on the right; matching nodes glow.]

## 7. Stress test (S1E06)

Ask the reader three "what if" questions and let them change the diagram:

1. **The primary dies at 9 p.m.** What happens to reports? *(Model: the replica is promoted; a few
   seconds or minutes of errors; writes made just before the crash may be lost if replication lagged.)*
2. **Someone runs a bad delete.** What saves you? *(Model: the snapshot in the object store, not the
   replica, which copied the delete.)*
3. **Reports get 10x more popular.** What do you add first? *(Model: a cache for report results, as
   Zerodha did with sql-jobber, before any sharding. Sharding is Season 2's capstone, S2E09.)*

## 8. Use it yourself

In an interview, version 0 is the diagram you draw in the first ten minutes: small, correct, and
honest about its single points of failure. Then say which one you would fix first and why.

## 9. Recap card and "did it stick?"

**Recap:** estimate first, draw the smallest system that works, make every arrow mean something, and
name what fails.

1. In this brief, why can one primary database take both the reports and the nightly load?
   *(Answer: they happen at different times of day.)*
2. Which piece of your diagram protects against a bad delete? *(Answer: the backups/snapshots.)*
3. What did Zerodha add to take report traffic off its main database, before sharding?
   *(Answer: a separate Postgres instance as a hot cache for report results.)*

## 10. Sources and "as of"

- Satya Sarangi, "Working with PostgreSQL", Zerodha Tech Blog, 22 Apr 2021.
  https://zerodha.tech/blog/working-with-postgresql/
- **As of:** 22 Apr 2021.
- The brief, its numbers and the model answers are **[ours]** and are practice figures.
- Simplified, based on public sources, as of Apr 2021.

---

## Checklist

- [ ] The brief's numbers are visibly marked as practice figures, never as Zerodha's.
- [ ] Every Zerodha fact matches S1E07 and the post.
- [ ] Canvas palette and "compare" view specified for the Canvas Studio team.
- [ ] Time spent writing: ______ h. Canvas setup: ______ h.
