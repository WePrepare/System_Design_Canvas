# S1E07: "Can one database pair run a stock broker?"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 1, Study link:** P1 Fundamentals.
**Concept:** the simple baseline: one primary database and one failover replica, and how far it goes.
**Concept ID:** `replication`.
**Anchor:** Satya Sarangi, "Working with PostgreSQL", Zerodha Tech Blog, 22 Apr 2021 (READ, Sources
file row S1E07; re-opened 2026-12-17). The post is about the PostgreSQL databases behind **Console**
(Zerodha's reports and history product), not every system Zerodha runs. Anything marked **[ours]** is
our own reasoning.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. **Framing rule from the Sources
> file:** never say "one server". The post describes a primary-replica **pair** of two machines.

---

## 1. Hook

Startups are told to plan for millions of users from day one: many servers, sharded databases,
everything distributed. One of India's largest brokers did not. For years, the database behind its
reports ran on two machines. How?

## 2. The scale (stat callouts)

| | |
|---|---|
| **2 machines** | one primary and one replica, 32 cores and 64 GB RAM each, for "the first several years" |
| **close to 20 TB** | of data today, "hundreds of billions of rows", now across four shards |
| **40,000–50,000** | queries per second at peak on the largest database, even with a cache in front |
| **under 2 hours** | to shard the 20 TB database and come back online, with zero schema changes |

*Source: Zerodha Tech Blog, 2021.*

## 3. The naive approach

Two opposite naive answers, both common:

- "Just one database server. If it dies, we restore from backup." (No plan for failure.)
- "We'll need a distributed database cluster from day one." (Plan for a scale you do not have.)

[Diagram A: Client -> Application Service -> one Relational DB. Diagram B: the same, but the database
is a ring of six nodes with a question mark over it.]

## 4. Where it breaks

**[ours]** Diagram A breaks the first time the machine fails: everything is down until a restore
finishes, and anything written since the last backup may be lost. Diagram B breaks your team instead:
more machines to run, harder queries, and money spent on a scale that may never come.

Zerodha's post points at a third path. Its data has a useful shape:

- **99% of writes happen at night**, when end-of-day processes load the stock exchanges' data dumps.
- After trading hours and on holidays, user activity "drops to practically nil".
- Most rows never change once written.

A workload like that is a gift to a simple design: heavy writing when nobody is reading, heavy
reading when nothing is being written.

## 5. The concept, simply: a primary and a replica

**Analogy:** a shop with one cash register and a trained second cashier standing by. Every sale goes
through the main register. The second cashier copies down every sale as it happens. If the main
register breaks, the second cashier steps in with the full record.

**The baseline [ours, general pattern]:**
1. **One primary** takes every write.
2. **One replica** receives a continuous copy of those writes.
3. If the primary fails, the replica is **promoted** to primary (failover).
4. **Backups** are separate: a replica copies mistakes too (a bad delete is replicated in seconds),
   so you still need snapshots you can roll back to.

Before adding machines, squeeze the pair: good indexes, the right partitions, fewer joins.

[Visual: two boxes, "Primary" and "Replica", with a steady stream of dots copying across; the primary
turns red, the replica slides over and takes its place; a camera icon (snapshot) sits beside both.]

## 6. How the company applied it

As the post describes Console's databases:

- **The pair:** "a single master-replica setup on two 32 core, 64 GB RAM EC2 instances" for the first
  several years. "For high availability and backups, we use simple failover replicas and for backups,
  AWS disk snapshots." The post says the original setup "stored and served billions of rows just fine".
- **Making the pair last, not adding machines:**
  - **Denormalised data** and **materialised views**, so most queries join at most a couple of
    things; foreign keys dropped for faster nightly bulk imports.
  - **Monthly partitions**, because most user reports cover about a month. Daily partitions made
    inserts faster but range queries much slower, so monthly won.
  - **Careful tuning and vacuuming**, with auto-vacuum turned off for bulk-loaded tables and a nightly
    `VACUUM ANALYZE` instead.
  - **A cache made of Postgres:** a separate Postgres instance stores each user's report result as its
    own small table (their open-source tool, sql-jobber), so sorting and filtering never touch the
    big database. It is dropped and recreated every night.
- **When it changed:** as users and data grew fast, they moved to multiple shards "early last year"
  (2020 by the post's date), to be "future proof". The post adds: "I feel we could've pushed this
  setup further".

[Visual: the pair at the centre; around it, four labelled "make it last" tools light up one by one.]

## 7. What it cost them

- **Denormalised data is copied data.** Copying parent columns into child tables avoids joins, but the
  same value now lives in many places.
- **Monthly partitions slow inserts as the month goes on**; they work around it with a temporary
  daily table synced later.
- **The ceiling is real.** The post lists what worried them about staying on one primary: nightly
  imports and vacuuming getting "unbearably slow", recovery after a crash taking too long because of
  data size, and old financial years using the same expensive resources as current data.

## 8. Use it yourself

When an interviewer asks you to design something at early scale:
1. Start with one primary and one replica, plus backups. Say why: simple, and survives a machine failure.
2. Say what you would tune *before* adding machines: indexes, partitions, caching.
3. Name the signal that would make you shard (for Zerodha: slow nightly imports, recovery time, cold
   data on expensive machines).

**Canvas link:** this is the "version 0" you draw in S1E08.

## 9. Recap card and "did it stick?"

**Recap:** a primary takes writes, a replica follows and can take over, backups catch mistakes the
replica would copy. Tune the pair before you add machines, and know the signals for moving on.

1. Why is a replica not a backup? *(Answer: it copies mistakes, like a bad delete, almost at once.)*
2. What about Zerodha's workload made a simple setup last? *(Answer: 99% of writes happen at night
   and reads drop to almost nothing after trading hours.)*
3. Name one reason Zerodha gave for eventually sharding. *(Answer: any of: nightly imports and
   vacuuming slowing down; recovery after a crash; old data using the same resources as new data.)*

## 10. Sources and "as of"

- Satya Sarangi, "Working with PostgreSQL", Zerodha Tech Blog, 22 Apr 2021.
  https://zerodha.tech/blog/working-with-postgresql/
- **As of:** 22 Apr 2021. Covers Console's databases only.
- The failover and backup explanation in section 5 is general background **[ours]**.
- Simplified, based on public sources, as of Apr 2021.

---

## Checklist

- [ ] Every claim re-traced to the post (two 32-core 64 GB instances; failover replicas and disk
      snapshots; close to 20 TB on four shards; 40–50,000 QPS peak; 99% of writes at night; monthly
      partitions; sql-jobber; sharding in under two hours with no schema change).
- [ ] Never phrased as "one server".
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
