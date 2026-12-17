# S2E06: "The index that costs you consistency"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 2, Study link:** P3 Data.
**Concept:** indexes and transactions: what a secondary index costs once data is spread over many machines.
**Concept ID:** `indexing`. Related: `eventual-consistency`.
**Anchor:** Jakob Holdgaard Thomsen, "Designing Schemaless, Uber Engineering's Scalable Datastore Using
MySQL", Uber Engineering, 12 Jan 2016 (READ, Sources file row S2E06; re-opened 2026-12-17). Anything
marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

A driver opens the app and asks: "Show me my trips in Bengaluru last week." Easy on one database:
look it up in an index. Now spread the trips over hundreds of machines. Where does the index live,
and does it have to be perfectly up to date the instant a trip is saved?

## 2. The scale (stat callouts)

| | |
|---|---|
| **early 2014** | Uber was running out of database space for trip data |
| **"by the end of the year"** | when Uber expected its infrastructure "would fail to function" without a new store |
| **5** | requirements for the new trip store |
| **well below 20 ms** | typical lag between saving a trip and its index catching up |

*Source: Uber Engineering, 2016. The post gives no trip counts; don't add any.*

## 3. The naive approach

"Keep trips in one relational database. Add an index on `driver_id` and `city`. Done."

[Diagram: Application Service -> one Relational DB with a small index book icon beside the table.]

## 4. Where it breaks

As the post describes Uber in 2014:
- Trip data lived in **a single Postgres instance**, and each new city "pushed us to the precipice":
  they "simply couldn't store enough trip data with Postgres".
- The setup could not "linearly add capacity by adding more servers".
- Writes could fail; a Redis buffer caught them, but while a trip sat in Redis it could not be read
  from Postgres, so functions such as billing were lost until it landed.

**[ours]** The moment you split trips across many machines (sharding, S4E01), an index on "driver" has
a problem: a driver's trips may sit on many machines, and the index entry for a trip may live on a
different machine from the trip itself. Keeping both in step in one transaction means coordinating
two machines on every write.

## 5. The concept, simply: an index is a second copy you must keep in step

**Analogy:** a library. The books are on shelves (the data). The card catalogue (the index) says which
shelf holds which author. Add a book and you must also add a card. In one small library, you do both at
once. In a city with fifty branch libraries and one central catalogue, either you make every new book
wait until the central card is filed (slow, and stuck if the catalogue office is closed), or you shelve
the book now and file the card a moment later (fast, but for a moment the catalogue is behind).

**The trade [ours]:**
- **Consistent index:** the data and its index entry change together, using a distributed transaction
  such as **two-phase commit (2PC)**. Always correct, slower, and blocked when any participant is down.
- **Eventually consistent index:** write the data, then update the index separately. Fast and available;
  readers may briefly see a stale index.

[Visual: a book lands on a shelf; its catalogue card follows a beat later, with a small clock showing
"<20 ms".]

## 6. How the company applied it

As the post describes Schemaless:

- **Requirements:** add capacity by adding servers; **write availability**; notify downstream systems of
  changes; **secondary indexes**; and **operational trust** ("If we get paged at 3 am ... would we have the
  operational knowledge to quickly fix it?").
- **Options compared:** Cassandra, Riak, MongoDB and others. The post says they all scaled by adding
  nodes, but indexing many values led to slow **scatter-gather** queries across all nodes, and the
  decision "ultimately came down to operational trust". (It adds that Uber later adopted Cassandra and
  Riak successfully elsewhere.)
- **What they built:** a key-value store on **append-only sharded MySQL**, storing JSON "without strict
  schema validation", with buffered writes for failing masters, **triggers** for change notification, and
  **global indexes**. Cells are immutable; an update writes a new version.
- **Indexes that hit one shard:** every index has a **shard field** (for the driver index, the driver's
  ID), so an index query goes to a single shard. Data can be copied ("denormalized") into the index, so
  one shard answers both the lookup and the data: "we thereby trade storage for fast query lookup".
- **The consistency choice:** "The indexes are eventually consistent". Making them consistent "would
  need to introduce 2PC in the writes, which would incur significant overhead". Lag is "well below 20ms"
  most of the time.

[Visual: trips spread across many MySQL shards; a separate index shard keyed by driver; an arrow from a
new trip to its shard, then a slightly later arrow to the index shard.]

## 7. What it cost them

- **Stale reads, sometimes.** The post: "Schemaless users may see stale data in the indexes."
- **Storage for speed.** Denormalising data into indexes stores it twice.
- **Rules on the shard field.** It must be immutable, and it must spread well: the post says UUIDs are
  best, city IDs "suboptimal" and status fields "detrimental".
- **Building and owning a database.** They chose to build because of trust in operating it; that is a
  large, permanent engineering commitment **[ours]**.

## 8. Use it yourself

When your interview design has sharded data and someone asks "how do you query by X?":
1. Say where the index for X lives and which field it is sharded by.
2. Say whether it is updated in the same transaction or after, and what a reader might see in between.
3. If you choose "after", say why a short lag is acceptable for this feature.

## 9. Recap card and "did it stick?"

**Recap:** an index is a second copy. Across shards, keeping it exactly in step needs a distributed
transaction; many systems accept a short lag instead.

1. Why didn't Uber make Schemaless indexes strongly consistent? *(Answer: it would need two-phase commit
   on writes, with significant overhead.)*
2. What does a shard field do for an index? *(Answer: decides which shard holds each entry, so a query
   goes to one shard.)*
3. Why would a status field (like "paid/unpaid") make a bad shard field? *(Answer: very few distinct
   values, so entries pile onto a few shards.)*

## 10. Sources and "as of"

- Jakob Holdgaard Thomsen, "Designing Schemaless, Uber Engineering's Scalable Datastore Using MySQL",
  Uber Engineering, 12 Jan 2016. https://www.uber.com/blog/schemaless-part-one-mysql-datastore/
- **As of:** 12 Jan 2016.
- The library analogy and the 2PC explanation are **[ours]**.
- Simplified, based on public sources, as of Jan 2016.

---

## Checklist

- [ ] Every claim re-traced to the post (early 2014; single Postgres; five requirements; Cassandra/Riak/
      MongoDB compared; ops trust; append-only sharded MySQL; triggers; shard field; denormalised
      indexes; eventually consistent; 2PC overhead; well below 20 ms; shard-field advice).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
