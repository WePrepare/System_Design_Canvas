# S2E05: "Rows or documents: how Discord chose"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 2, Study link:** P3 Data.
**Concept:** SQL vs NoSQL, and more usefully: choosing a database from your read and write patterns.
**Concept ID:** `sql-vs-nosql`.
**Anchor:** Stanislav Vishnevskiy, "How Discord Stores Billions of Messages", Discord Blog,
**13 Jan 2017** (READ, Sources file row S2E05; re-opened 2026-12-17, which also captured the date the
Sources file was missing). Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.
> **Framing note:** Discord moved from MongoDB (a document database) to Cassandra (a wide-column
> database). Both are "NoSQL". The lesson is *choosing by access pattern*, not "SQL lost". Say so.

---

## 1. Hook

A chat app promises to keep every message forever. In one year, the number of messages sent each day
triples. The database that was perfect for launch starts answering slowly, and nobody can say when the
next slow answer will come. How do you pick the replacement, and what do you even compare?

## 2. The scale (stat callouts)

| | |
|---|---|
| **40 million** | messages a day (July 2016) |
| **100 million** | messages a day (December 2016) |
| **120 million+** | messages a day by the post (January 2017) |
| **under 2 months** | to build the first version of Discord, in early 2015 |

*Source: Discord, 2017.*

## 3. The naive approach

"Keep using the database we launched with. Add more memory when it gets slow."

[Diagram: Client -> Application Service -> one NoSQL DB (document) box labelled "MongoDB replica set".]

## 4. Where it breaks

What the post says happened:

- Everything on Discord lived in **a single MongoDB replica set**, by design, with a plan to migrate later.
- Messages had one compound index on `channel_id` and `created_at`.
- Around **November 2015**, at **100 million stored messages**, "the data and the index could no longer
  fit in RAM and latencies started to become unpredictable."
- They chose not to use MongoDB's sharding, calling it "complicated to use and not known for stability"
  (their view at the time).

**[ours]** "Unpredictable" is the scary word. A database that is slow is a problem; a database that is
sometimes fast and sometimes very slow makes the whole app feel broken.

## 5. The concept, simply: describe the workload before naming a database

**Analogy:** choosing a vehicle. You don't ask "car or truck?" first. You ask: how much do I carry, how
far, how often, on what roads? The answer picks the vehicle.

**The questions [ours, the Study track covers database families in depth]:**
1. **Shape of the data:** tables with relations? self-contained documents? long ordered lists per key?
2. **Read pattern:** by one key? by a range (newest 50)? by any field (search)? random or recent?
3. **Write pattern:** read-to-write ratio; bursts; updates or append-only?
4. **Growth:** can it grow by adding machines without you re-splitting data by hand?
5. **Failure:** what happens when a machine dies?
6. **Consistency:** must every reader see the latest write at once, or is "very soon" fine?

| Family | Example | Typically good at |
|---|---|---|
| Relational (SQL) | PostgreSQL, MySQL | relations, transactions, flexible queries |
| Document | MongoDB | self-contained records, quick iteration |
| Wide-column | Cassandra | huge write volumes, range reads within a key, adding nodes |
| Key-value | Redis, DynamoDB | very fast lookups by key |

[Visual: the six questions as a checklist; as each is answered, database icons that don't fit fade out.]

## 6. How the company applied it

As the post describes Discord's choice:

**Step 1, measure the workload.** Reads were "extremely random" and the read/write ratio was about
**50/50**. Three kinds of servers behaved very differently: voice-heavy servers send almost no messages
(under 1,000 a year), so their few messages are scattered on disk; private text servers send 100,000 to
1 million a year but are read rarely; large public servers send millions a year and read the last hour
constantly. New features (mentions, pinned messages, search) would add more random reads.

**Step 2, write requirements.** Linear scalability (no manual re-sharding), automatic failover, low
maintenance, proven, predictable performance (alerts when API p95 goes above **80 ms**), "not a blob
store", open source.

**Step 3, choose.** "Cassandra was the only database that fulfilled all of our requirements": add nodes
to scale, tolerate losing nodes, and related data stored together on disk.

**Step 4, test without risk.** A "dark launch": the app wrote to and read from **both** MongoDB and
Cassandra before switching. In testing, writes were **sub-millisecond** and reads **under 5 ms**. They
phased out MongoDB within a week of making Cassandra primary.

[The data model (partition key, clustering key, time buckets) is S4E09's story. Name it here, don't
teach it.]

## 7. What it cost them

- **Weaker consistency, chosen on purpose.** The post calls Cassandra "an AP database" that "trades strong
  consistency for availability". During the dark launch, a user editing a message while another deleted
  it left a broken row (every write is an upsert, last write wins per column); they had to detect and
  delete such rows.
- **Deletes are not free.** Cassandra records deletes as "tombstones". About six months in, one channel
  where millions of messages had been deleted took 20 seconds to load and caused constant 10-second
  garbage-collection pauses, until they shortened tombstone life and skipped empty buckets.
- **A new database to learn and run.** Even a well-chosen database comes with its own failure modes.

## 8. Use it yourself

When an interviewer asks "SQL or NoSQL?":
1. Don't answer with a brand. Describe reads, writes, growth and consistency first.
2. Pick the family that matches, and say one thing you lose by choosing it.
3. Say how you would migrate safely (double writes, compare, then switch).

## 9. Recap card and "did it stick?"

**Recap:** measure your reads and writes, write requirements, then choose. Every choice gives something
up; say what.

1. What made MongoDB's latency unpredictable for Discord? *(Answer: at about 100 million stored
   messages, the data and index no longer fit in RAM.)*
2. Name two of Discord's requirements for the new database. *(Answer: any two of: linear scalability,
   automatic failover, low maintenance, proven, predictable performance, not a blob store, open source.)*
3. What is a "dark launch"? *(Answer: running the new system alongside the old one, with real traffic,
   before users depend on it.)*

## 10. Sources and "as of"

- Stanislav Vishnevskiy, "How Discord Stores Billions of Messages", Discord Blog, 13 Jan 2017.
  https://discord.com/blog/how-discord-stores-billions-of-messages
- **As of:** 13 Jan 2017. Discord later moved again (S4E07).
- The question list and the database-family table are **[ours]**.
- Simplified, based on public sources, as of Jan 2017.

---

## Checklist

- [ ] Every claim re-traced to the post (40M/100M/120M+ a day; under two months; single replica set;
      100 million messages in Nov 2015; 50/50; the three server types; requirements incl. 80 ms p95;
      dark launch; sub-ms writes, <5 ms reads; MongoDB phased out within a week; tombstone incident).
- [ ] Sources file row S2E05: add the date 13 Jan 2017.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
