# S4E08: "Counting without touching the disk"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 4, Study link:** P3 Data.
**Concept:** Bloom filters: a tiny in-memory structure that says "definitely not here" or "maybe here".
**Concept ID:** none in `concepts.json` yet. Proposed: `bloom-filters`. Related: `lsm-storage` (S6E04).
**Anchor:** Chang et al., "Bigtable: A Distributed Storage System for Structured Data", OSDI 2006 (READ,
Sources file row S4E08; re-opened 2026-12-17). Reddit's view counting is only LISTED in the Sources file
and is **not** used. How a Bloom filter works inside is background, marked **[ours]**.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. The title says "counting"; this
> episode is about *membership* ("is it there?"), not counting. Consider retitling to "Knowing it's not
> there without touching the disk".

---

## 1. Hook

You ask a huge library for a book it has never owned. A careful librarian walks every aisle, checks every
shelf, and comes back an hour later: "Not here." What if, instead, a small card at the front desk could
say "definitely not here" in one glance, for almost every book that's missing?

## 2. The scale (stat callouts)

| | |
|---|---|
| **petabytes** | of data across **thousands** of commodity servers, Bigtable's design target |
| **more than sixty** | Google products and projects using Bigtable (as of the paper) |
| **64 KB** | typical block size inside an SSTable file |
| **"most lookups"** | for rows that don't exist never need to touch disk, thanks to Bloom filters |

*Source: Bigtable paper, OSDI 2006.*

## 3. The naive approach

"To find a row, check every data file that could hold it."

[Diagram: Application Service -> NoSQL DB node with a stack of on-disk files; a lookup arrow visits
each file in turn.]

## 4. Where it breaks

The paper explains the cost: a read "has to read from all SSTables that make up the state of a tablet",
and if those files aren't in memory, "we may end up doing many disk accesses."

**[ours]** Disk seeks are slow compared with memory. Asking about a row that doesn't exist is the worst
case: you check *every* file and find nothing in any of them.

[Visual: a dot visits five disk files one after another, each time coming back empty; a stopwatch runs.]

## 5. The concept, simply: a guest list that never says "no" by mistake

**Analogy:** a club bouncer with a smudged guest list. If your name isn't on the list, you're definitely
not invited. If it looks like it's there, you *might* be, so they go and check properly. The bouncer
sometimes says "maybe" wrongly (a **false positive**), but never says "no" to a real guest (**no false
negatives**).

**How it works [ours]:**
- Start with a row of bits, all 0.
- To add a key, run it through a few hash functions; each gives a position; set those bits to 1.
- To ask about a key, check its positions. **Any 0 → definitely absent.** All 1s → maybe present (go and
  look).
- More bits per key → fewer wrong "maybe"s. It never stores the keys themselves, so it stays small.

[Visual: a strip of 20 bits; "alice" sets bits 3, 9, 14; asking about "bob" hits bit 6 = 0 → "definitely
not here", no disk touched.]

## 6. How the company applied it

As the paper describes Bigtable:
- Data for a tablet lives in several **SSTables**: persistent, ordered, immutable files of key → value,
  made of blocks (typically 64 KB) with a block index loaded into memory.
- Clients can ask for **Bloom filters to be created for SSTables in a particular locality group**.
- "A Bloom filter allows us to ask whether an SSTable might contain any data for a specified row/column
  pair."
- "For certain applications, a small amount of tablet server memory used for storing Bloom filters
  drastically reduces the number of disk seeks required for read operations."
- "Our use of Bloom filters also implies that most lookups for non-existent rows or columns do not need
  to touch disk."

[Visual: five SSTable files each with a tiny Bloom filter badge in memory; a lookup checks the badges and
opens only the one file that answered "maybe".]

## 7. What it cost them

- **Memory.** The paper calls it "a small amount of tablet server memory", but it is memory on every server.
- **"Maybe" still costs a read [ours].** False positives send you to disk for nothing, so the filter must be
  sized for an acceptable error rate.
- **Opt-in, for certain applications.** Bigtable lets clients enable filters per locality group, because
  they don't help every workload (e.g. one that always reads rows that exist) **[ours, reasoning]**.

## 8. Use it yourself

When an interviewer's design checks "have we seen this before?" at scale (usernames taken, URLs crawled,
rows on disk):
1. Put a Bloom filter in front of the expensive check.
2. Say it can return false positives but never false negatives, and what a false positive costs you.
3. Say how big it is and how you rebuild it (it can't delete items without extra tricks).

## 9. Recap card and "did it stick?"

**Recap:** a Bloom filter is a small bit array that can say "definitely not" or "maybe". Bigtable uses one
per SSTable so most lookups for missing rows never touch disk.

1. Can a Bloom filter say "not present" when the item *is* present? *(Answer: no; it has no false
   negatives.)*
2. What problem did Bloom filters solve in Bigtable? *(Answer: reads that would otherwise check many
   SSTables on disk, especially for rows that don't exist.)*
3. A web crawler must skip URLs it already visited. Where could a Bloom filter help? *(Answer: before the
   database check; "definitely not seen" URLs skip the lookup. A practice question.)*

## 10. Sources and "as of"

- F. Chang et al., "Bigtable: A Distributed Storage System for Structured Data", OSDI 2006.
  https://static.googleusercontent.com/media/research.google.com/en//archive/bigtable-osdi06.pdf
- **As of:** 2006 (paper).
- How Bloom filters work, the bouncer analogy and the practice question are **[ours]**.
- Simplified, based on public sources, as of 2006.

---

## Checklist

- [ ] Every claim re-traced to the paper (petabytes, thousands of servers; more than sixty products;
      SSTables and 64 KB blocks; reads touch all SSTables; filters per locality group; the two quoted
      sentences on disk seeks and non-existent rows).
- [ ] Decide on the title (membership, not counting).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
