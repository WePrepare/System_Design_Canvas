# S3E07: "Find any tweet from ten seconds ago"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion.** The primary Earlybird paper
was opened and read in full on 2026-12-17 (via a copy; the Twitter blog post still returned 403). A person must
re-read the paper from an official copy, record the claims and approve.
**Season 3, Study link:** P2 Core building blocks.
**Concept:** search and inverted indexes, partitioning and replication of a search index, and real-time
indexing.
**Concept ID:** `search-indexing`.
**Anchor:** Busch, Gade, Larson, Lok, Luckenbill and Lin (Twitter), "Earlybird: Real-Time Search at Twitter",
ICDE 2012. Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

A big story breaks. Within seconds, people search for it and expect to see what was posted a moment ago, not
an hour ago. A normal search engine rebuilds its index every so often. How do you search hundreds of millions
of new posts a day when the newest ones matter most?

## 2. The scale (stat callouts)

| | |
|---|---|
| **250 million+** | tweets per day (Fall 2011) |
| **2 billion+** | search queries per day |
| **50 ms** | average query latency |
| **within 10 seconds** | usually, a tweet is searchable after it's posted |

*Source: Earlybird paper, ICDE 2012.*

## 3. The naive approach

"Store tweets in a database. To search, scan for rows whose text contains the words."

[Diagram: Client -> Application Service -> Relational DB with `WHERE text LIKE '%word%'`.]

## 4. Where it breaks

**[ours]** Scanning every row for every query is hopeless at 250M new rows a day and 2B queries. A normal
database index on the text column doesn't help with "contains this word".

The paper adds what is special about real-time search: "the timestamp of the document is a very important (if
not the most important) signal", so results are naturally shown newest first, which means walking the index in
**reverse chronological order**, "an access pattern that is foreign to standard web search engines". And
documents arrive in spikes ("flash crowds") but must be searchable at once.

## 5. The concept, simply: the index at the back of a book

**Analogy:** a textbook's index lists each word and the pages where it appears. To find "photosynthesis" you
don't read the whole book; you look it up and jump to the pages.

**An inverted index (from the paper):** "a mapping from vocabulary terms to postings lists". Each posting
points to a document (and may carry extra data like term frequency). A query looks up each word's list and
combines them.

**At scale [the paper's background section]:** the collection is split into partitions served by different
machines; a **broker** sends the query to every partition and merges the results; **replication** adds
throughput.

[Visual: tweets broken into words; each word gets a growing list of tweet IDs; a query "cricket final" intersects
two lists.]

## 6. How the company applied it

As the paper describes Earlybird:
- **Built on Lucene**, adapted for tweets only.
- **Ingestion:** tweets are tokenised and annotated (e.g. language), then **hash partitioned across Earlybird
  servers**, which index them as soon as they arrive.
- **Querying:** a front-end "**Blender**" parses the query and sends it, with the user's local social graph, to
  multiple Earlybird servers; each scores tweets; the Blender **merges and re-ranks** the results.
- **Small, rolling segments:** each Earlybird manages multiple index segments (12 at the time), each holding
  about **2²³ ≈ 8.4 million** tweets; new tweets fill one segment before moving to the next, which limits the scope
  of updates.
- **Write and read at once:** "a single-writer, multiple-reader lock-free algorithm" lets indexing continue
  while queries run, with targeted use of memory barriers.
- **Newest first:** postings are traversed in reverse chronological order, so recent tweets come first.

[Visual: tweets flow into a hash partitioner, out to several Earlybird boxes, each with a row of segments where
only the rightmost is being written; a Blender above fans a query out and merges answers.]

## 7. What it cost them

- **A specialised engine.** Optimisations that "may not be applicable in the general case", built for tweets
  only.
- **Every query fans out [ours].** With tweets hash-partitioned, a query must visit every partition and the
  Blender must merge, which costs network and tail latency.
- **Freshness vs. ranking.** Ordering mostly by time keeps it simple; adding relevance signals and personalised
  scoring needs extra components (the paper's "Updater" and the Blender's re-ranking).

## 8. Use it yourself

When an interviewer's design needs search:
1. Use an inverted index (a search engine like Elasticsearch, or a Lucene-based service), not database scans.
2. Say how documents get from the write path into the index, and how fast (seconds?).
3. Say how the index is partitioned and how a query is fanned out and merged.
4. Say how results are ordered (time, relevance, both).

**Canvas link:** Search Index node, fed by an Event Stream from the write path.

## 9. Recap card and "did it stick?"

**Recap:** an inverted index maps words to the documents containing them. Partition it, fan queries out, merge
results; for real-time search, index on arrival and walk newest first.

1. What is an inverted index? *(Answer: a map from each term to the list of documents containing it.)*
2. How fast were tweets usually searchable? *(Answer: within 10 seconds.)*
3. What does Twitter's "Blender" do? *(Answer: sends the query to many Earlybird servers and merges/re-ranks the
   results.)*

## 10. Sources and "as of"

- M. Busch, K. Gade, B. Larson, P. Lok, S. Luckenbill and J. Lin, "Earlybird: Real-Time Search at Twitter",
  ICDE 2012. Read at http://notes.stephenholiday.com/Earlybird.pdf (a copy of the paper; confirm against the
  official proceedings).
- **As of:** Fall 2011 figures, ICDE 2012.
- The book-index analogy and section 7's fan-out point are **[ours]**.
- Simplified, based on public sources.

---

## Checklist (promotion)

- [ ] A person re-reads the paper (official copy) and records: 100M+ active users and 250M+ tweets/day (Fall
      2011); 2B+ queries/day; 50 ms; within 10 s; Lucene; hash partitioning; Blender; 12 segments of ~8.4M tweets;
      single-writer multiple-reader lock-free; reverse chronological traversal.
- [ ] Move S3E07 from the Backlog into Season 3.
