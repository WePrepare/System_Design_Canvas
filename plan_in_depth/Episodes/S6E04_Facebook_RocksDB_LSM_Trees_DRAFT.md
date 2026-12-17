# S6E04: "Why writes can be fast"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 6, Study link:** P7 Architecture patterns.
**Concept:** storage engines: log-structured merge (LSM) trees, compaction, and write amplification, vs
update-in-place B-trees.
**Concept ID:** `lsm-storage`.
**Anchor:** Dhruba Borthakur, "Under the Hood: Building and open-sourcing RocksDB", Engineering at Meta,
21 Nov 2013 (READ, Sources file row S6E04; re-opened 2026-12-17). Anything marked **[ours]** is our own
explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. Bloom filters were S4E08; link back.

---

## 1. Hook

Every like, view and message is a tiny write. Billions of them. A database that finds the right spot on disk
and rewrites it for each one spends most of its time seeking and rewriting. What if writes never went back to
an old spot at all?

## 2. The scale (stat callouts)

| | |
|---|---|
| **1.2 billion** | people using Facebook (as of the post) |
| **hundreds of petabytes** | of data stored and accessed |
| **~50 µs** | for a network hop in a data centre, about the same as a fast-flash read |
| **10x / 30%** | RocksDB faster than LevelDB for random writes and bulk loads / random reads (Meta's tests) |

*Source: Engineering at Meta, 2013.*

## 3. The naive approach

"Keep data sorted on disk in a tree (a B-tree). To update a key, find its page and rewrite it in place."

[Diagram: Application Service -> a B-tree drawn on a disk; each write arrow lands on a different page deep in
the tree.]

## 4. Where it breaks

**[ours]** Updating in place means a small change rewrites a whole page, at a scattered location, every time.
On flash storage, extra writes also wear the device out.

The post makes two related points:
- Compared with an "update-in-place B-tree", a write-optimised database like RocksDB can get **better
  compression and less write amplification**; "with less write-amplification, flash devices will last longer".
- With fast flash, the network itself becomes the slow part: a data-centre hop "can take about 50
  microseconds, as can fast-flash access latency", so going over the network "could potentially be twice as
  slow" as reading locally. Hence an **embedded** database, inside the application.

## 5. The concept, simply: write it down now, tidy up later

**Analogy:** a busy shop keeps a daily notebook. Every sale is jotted at the end of the current page, never by
going back to edit old pages. At night, someone merges the day's pages into the neatly sorted ledger,
dropping crossed-out entries. Writing is always fast; tidying happens in the background.

**An LSM tree [ours, summary]:**
1. A write goes to an in-memory sorted table (and a log on disk for safety).
2. When memory fills, it is flushed to disk as an **immutable sorted file** (an SSTable).
3. Reads check memory, then the files (Bloom filters skip files that can't hold the key, S4E08).
4. **Compaction** merges files in the background, keeping the newest value and dropping deleted keys.

**Three amplifications to balance [ours]:** write (bytes written per byte changed), read (files checked per
read), space (old versions still on disk).

[Visual: writes drop into an in-memory box; it fills and drops as a file onto a stack; compaction merges two
files into one sorted file, removing a crossed-out key.]

## 6. How the company applied it

As the post describes RocksDB:
- **An embeddable, persistent key-value store** in C++, open-sourced in 2013, **built on Google's LevelDB**.
- **LSM design:** "New writes occur to new places in the storage, and a background compaction process
  eliminates duplicates and processes delete markers. Data is stored in the form of a log-structured merge
  tree."
- **Built for flash and many cores:** fewer locks (simpler semantics, separate read-only and read-write paths);
  fast enough not to be the bottleneck on striped flash that gives "about 1 million random operations per
  second".
- **Two compaction styles**, "level style" and "universal style", trading read, write and space amplification;
  compactions are multi-threaded.
- **Pluggable parts:** compression modules, compaction filters (one app uses them for key **expiry**), custom
  write caches, file formats; Bloom filters on part of a key to cut IO for range scans.
- **Why not just LevelDB:** its **single-threaded compaction** "did not work well for certain server workloads";
  Meta saw frequent write stalls with significant 99th-percentile latency, and high write amplification
  capping flash bandwidth.
- **Scope:** "RocksDB isn't a distributed database", but a fast single-node engine.

## 7. What it cost them

- **Compaction is ongoing work.** Background merging uses CPU and disk all the time, and if it falls behind,
  reads get slower (S4E07's Discord story shows what happens when compaction lags in Cassandra).
- **Reads may check several files [ours].** Unlike a B-tree's single lookup, an LSM read may visit memory and
  multiple files, which is why Bloom filters matter.
- **Tuning.** Choosing compaction style and options is workload-specific; the post presents flexibility as a
  feature, and it is also work.
- **Unfinished areas (in 2013):** in-memory support needed more work, and write-once workloads were "just
  starting" to be explored.

## 8. Use it yourself

When an interviewer's design is write-heavy (logs, metrics, messages, likes):
1. Prefer an LSM-based store (RocksDB, Cassandra, ScyllaDB) and say why: sequential writes, good compression.
2. Mention compaction and its cost, and Bloom filters for reads.
3. For read-heavy, update-in-place data with range queries, mention that a B-tree store may suit better.

## 9. Recap card and "did it stick?"

**Recap:** LSM trees write new data to new places and merge files later; B-trees update in place. LSM wins on
write speed and flash wear; it pays in compaction and multi-file reads.

1. In RocksDB, where do new writes go? *(Answer: to new places; background compaction removes duplicates and
   delete markers.)*
2. Why did Meta move beyond LevelDB? *(Answer: single-threaded compaction, write stalls and high write
   amplification on server workloads.)*
3. Why does less write amplification matter on flash? *(Answer: flash wears out with writes; fewer writes,
   longer life.)*

## 10. Sources and "as of"

- Dhruba Borthakur, "Under the Hood: Building and open-sourcing RocksDB", Engineering at Meta, 21 Nov 2013.
  https://engineering.fb.com/2013/11/21/core-infra/under-the-hood-building-and-open-sourcing-rocksdb/
- **As of:** 21 Nov 2013. RocksDB has changed a lot since.
- The notebook analogy, the four LSM steps and the amplification triad are **[ours]**.
- Simplified, based on public sources, as of Nov 2013.

---

## Checklist

- [ ] Every claim re-traced (1.2 billion; hundreds of PB; 50 µs; twice as slow; built on LevelDB; goals;
      MVCC for read-only; 100k ops per card, ~1M striped; compression and write amplification vs B-tree; merge
      operator; LSM quote; level and universal compaction; pluggable parts; 10x and 30%; LevelDB problems;
      not distributed).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
