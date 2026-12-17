# S4E01: "When one database isn't enough"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 4, Study link:** P3 Data.
**Concept:** sharding: vertical partitioning vs horizontal sharding, logical vs physical shards, and the
shard key.
**Concept ID:** `sharding`.
**Anchor:** Sammy Steele, "How Figma's Databases Team Lived to Tell the Scale", Figma Blog, 14 Mar 2024
(READ, Sources file row S4E01; re-opened 2026-12-17). Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

Your database already runs on the biggest machine the cloud will rent you. You have split it into a
dozen smaller databases by topic. And still, a few tables are so big that routine maintenance shakes the
whole site. There is no bigger box to buy. What now?

## 2. The scale (stat callouts)

| | |
|---|---|
| **almost 100x** | growth of Figma's database stack since 2020 |
| **AWS's largest physical instance** | what Figma's single Postgres database ran on in 2020 |
| **about 9 months** | to horizontally shard the first table |
| **10 seconds** | of partial availability on database primaries during that first switch |

*Source: Figma, 2024.*

## 3. The naive approach

"Keep scaling up. When that runs out, split tables into separate databases by feature."

[Diagram: Application Service -> one huge Relational DB; then the same DB split into a dozen boxes
labelled "Files", "Organizations", ... (vertical partitions).]

## 4. Where it breaks

As the post describes it:
- By the end of 2022 Figma had caching, read replicas and **a dozen vertically partitioned databases**:
  related tables like "Figma files" or "Organizations" moved into their own databases.
- But some single tables held **several terabytes and billions of rows**. At that size, Postgres
  **vacuums** (essential background maintenance) began to hurt reliability.
- The highest-write tables would soon exceed the **maximum IOPS** that Amazon RDS supports.
- "Vertical partitioning couldn't save us here because the smallest unit of partitioning is a single
  table."

[Visual: one of the dozen boxes keeps swelling until it presses against a ceiling labelled "max IOPS".]

## 5. The concept, simply: split the rows, not just the tables

**Analogy:** a library outgrows its building. First you move whole sections to separate buildings:
history here, science there (**vertical partitioning**). Then the science section alone outgrows its
building, so you split *its books* across several buildings by the first letter of the author
(**horizontal sharding**). Now you need a rule (the **shard key**) and a front desk (a **router**) that
knows which building holds which book.

**What sharding takes away [the post lists these]:** some queries become inefficient or impossible;
application code must give enough information to route each query; schema changes must be coordinated
across shards; foreign keys and globally unique indexes can't be enforced by Postgres; and transactions
that span shards can partly succeed ("partial commit failures").

**Choosing a shard key [ours, summary]:** most queries should include it; it should spread data evenly;
related data that is queried together should share it.

[Visual: the science building splits into four; a front desk with a lookup card routes a reader to
building 3.]

## 6. How the company applied it

As the post describes Figma's approach:

- **Build on what they know.** They evaluated CockroachDB, TiDB, Spanner and Vitess, and NoSQL, but
  chose to shard their existing RDS Postgres: switching would need a risky migration, rebuilt expertise,
  and they had "only months of runway remaining".
- **A few shard keys, not one.** Keys like **UserID, FileID or OrgID**; almost every table fits one.
- **"Colos" (colocations):** groups of related tables sharing a shard key and layout. Within a colo,
  joins and full transactions work when restricted to one shard key, which matched how most code already
  worked.
- **Hash the key for even spread.** Many keys were auto-increment or timestamp-prefixed IDs that would pile
  onto one shard, so they **route by a hash of the shard key**.
- **Logical before physical.** Tables are first sharded *logically* (application behaves as if sharded,
  using database views, rolled out by percentage, reversible by config), and only then *physically*
  split across machines.
- **DBProxy:** a new Go service between the application and PGBouncer that parses SQL, plans which shards
  a query needs, and routes it. Queries with the shard key go to one shard; queries without it need
  **scatter-gather** across all shards, which they keep rare.
- **Result:** first horizontally sharded table shipped in **September 2023**, with **10 seconds** of
  partial availability on primaries, no impact on replicas, and no regressions in latency or availability.

[Visual: application -> DBProxy (query parser, logical planner, physical planner) -> PGBouncer -> shards;
a query with FileID goes to one shard; a query without it fans out to all and comes back.]

## 7. What it cost them

- **No atomic cross-shard transactions.** The post says they "chose not to support" them and work around
  failures instead.
- **Range scans on the shard key get slower,** because hashing scatters sequential keys; they accepted it
  because that query pattern is rare for them.
- **A multi-year effort.** Nine months for the first table, and a list of still-unsolved work: sharded
  schema changes, globally unique IDs, cross-shard transactions, global unique indexes, automated
  re-sharding.

## 8. Use it yourself

When an interviewer says "your database is too big":
1. Name the cheaper steps first: indexes, caching, read replicas, vertical partitioning.
2. When you shard, name the shard key and why (queries include it; spreads evenly).
3. Say how you route queries (a proxy or the app) and what happens to queries without the key.
4. Say what you give up: cross-shard transactions, global unique constraints, easy schema changes.

**Canvas link:** add a router (API Gateway or Application Service labelled "DB proxy") in front of
several Relational DB shards.

## 9. Recap card and "did it stick?"

**Recap:** vertical partitioning splits tables; horizontal sharding splits rows. Pick a shard key that
queries use and that spreads evenly; route through a proxy; accept what you lose.

1. Why couldn't vertical partitioning save Figma's biggest tables? *(Answer: the smallest unit of
   vertical partitioning is a whole table.)*
2. Why did Figma hash its shard keys? *(Answer: many keys were sequential or timestamp-prefixed and would
   have piled onto one shard.)*
3. What is a scatter-gather query? *(Answer: a query without the shard key, sent to every shard and the
   results combined.)*

## 10. Sources and "as of"

- Sammy Steele, "How Figma's Databases Team Lived to Tell the Scale", Figma Blog, 14 Mar 2024.
  https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/
- **As of:** 14 Mar 2024.
- The library analogy and the shard-key rules of thumb are **[ours]**.
- Simplified, based on public sources, as of Mar 2024.

---

## Checklist

- [ ] Every claim re-traced to the post (almost 100x since 2020; largest physical instance; a dozen
      vertical partitions; vacuums; RDS IOPS; options evaluated; UserID/FileID/OrgID; colos; hashed
      routing; logical vs physical; DBProxy in Go; scatter-gather; Sept 2023; 10 seconds; ~9 months).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
