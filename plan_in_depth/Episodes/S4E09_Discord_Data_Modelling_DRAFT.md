# S4E09: "Design the data first"

**Status:** draft v0, written 2026-12-17 (a person must re-open the sources and tick the checklist).
**Season 4, Study link:** P3 Data.
**Concept:** data modelling around access patterns: partition key, clustering key, and bounded partitions.
**Concept ID:** none in `concepts.json` yet. Proposed: `data-modelling`. Related: `sharding`, `hot-keys`.
**Anchors (both READ; re-opened 2026-12-17):**
- Stanislav Vishnevskiy, "How Discord Stores Billions of Messages", Discord Blog, 13 Jan 2017.
- Bo Ingram, "How Discord Stores Trillions of Messages", Discord Blog, 6 Mar 2023 (for how the model held
  up).
Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. The Sources file suggested merging
> this with S4E07. Kept separate: S4E07 is about traffic (hot partitions), this one is about the shape of
> the key. Cross-link both ways.

---

## 1. Hook

In a relational database you design tables first and figure out queries later; indexes cover the gaps.
In many distributed databases it's the other way round: the questions you'll ask decide how the data is
laid out on disk, and a wrong layout can't be fixed with an index. So which question comes first?

## 2. The scale (stat callouts)

| | |
|---|---|
| **(channel_id, message_id)** | Discord's first primary key for messages |
| **((channel_id, bucket), message_id)** | the key after they bounded partition size |
| **about 10 days** | of messages per bucket, to keep partitions under 100 MB |
| **4 of 16** | columns set on the average message (so 12 nulls were being written) |

*Source: Discord, 2017.*

## 3. The naive approach

"Copy the old table: messages with an index on `channel_id` and `created_at`."

[Diagram: one NoSQL DB table "messages", columns listed, with an index arrow.]

## 4. Where it breaks

As the 2017 post describes it:
- In Cassandra, the primary key has two parts. The **partition key** decides which node holds the data and
  where it is on disk; the **clustering key** orders rows inside the partition. "You can think of a
  partition as an ordered dictionary."
- `created_at` is a bad clustering key: "two messages can have the same creation time."
- Partitioning by channel alone meant partitions grew forever: imports produced warnings about partitions
  **over 100 MB**. Cassandra "advertises that it can support 2GB partitions", but large partitions caused
  garbage-collection pressure and "cannot be distributed around the cluster".

## 5. The concept, simply: start from the question

**Analogy:** a filing cabinet. If you'll always ask "show me this customer's latest letters", you file by
customer, newest first, and split each customer's folder by year so no folder gets too fat to carry.
You'd file very differently if the question were "all letters sent on Tuesdays".

**The steps [ours, summary]:**
1. **List the queries** ("latest 50 messages in a channel", "jump to a message").
2. **Pick the partition key** so each query reads **one partition** (or few).
3. **Pick the clustering key** so the rows come out **already sorted** the way the query wants.
4. **Bound partition size**: add a time bucket (or similar) so no partition grows forever.
5. **Check the spread**: does any single partition get far more traffic than others? (S4E07)

[Visual: the cabinet; a fat folder labelled "channel 42" splits into "channel 42 · bucket 1, 2, 3…".]

## 6. How the company applied it

As the posts describe Discord's messages table:

- **Partition by channel**, since "all queries operate on a channel".
- **Cluster by message ID**, not time: every Discord ID is a **Snowflake** (S4E04), so it is unique and
  sorts by time. Key: `(channel_id, message_id)`. Loading a channel becomes one range scan.
- **Bucket by time** to bound partitions: about **10 days** per bucket for the largest channels kept them
  comfortably under 100 MB. Key: `((channel_id, bucket), message_id)`, with buckets derivable from the
  message ID. Recent messages: query buckets from now backwards until enough are found.
- **Don't write nulls:** the schema has 16 columns but the average message sets 4; writing nulls creates
  **tombstones** (delete markers), so they changed to "only write non-null values".
- **Six years later (2023 post):** the same idea, "partition our messages by the channel they're sent in,
  along with a bucket, which is a static time window", carried over to ScyllaDB.

[Visual: a channel timeline cut into 10-day buckets; a "latest messages" query reads the newest bucket
first and stops when it has 50.]

## 7. What it cost them

- **Quiet channels need several queries.** The 2017 post: "rarely active Discords will have to query
  multiple buckets to collect enough messages over time." Accepted because active channels, the majority,
  usually find enough in the first bucket.
- **The model fixes size, not popularity.** A bucket in a huge, busy channel can still become a hot
  partition (S4E07).
- **Changing the key later is a migration [ours].** In these databases, the key *is* the layout; a new
  access pattern may need a new table.

## 8. Use it yourself

When an interviewer's design uses Cassandra, DynamoDB or similar:
1. Write the top 3 queries first.
2. Give each table a partition key and a sort/clustering key that serve them, and say why.
3. Say how you stop partitions growing forever, and what happens for a very busy key.

**Canvas link:** annotate a NoSQL DB node with its partition key and clustering key.

## 9. Recap card and "did it stick?"

**Recap:** start from the queries; the partition key picks the node, the clustering key sorts within it;
bound partitions with buckets; then check for hot spots.

1. Why didn't `created_at` work as Discord's clustering key? *(Answer: two messages can share a creation
   time; Snowflake message IDs are unique and still time-ordered.)*
2. Why add a time bucket to the partition key? *(Answer: to stop a channel's partition growing forever.)*
3. What does writing a null do in Cassandra? *(Answer: creates a tombstone, like a delete.)*

## 10. Sources and "as of"

- Stanislav Vishnevskiy, "How Discord Stores Billions of Messages", Discord Blog, 13 Jan 2017.
  https://discord.com/blog/how-discord-stores-billions-of-messages
- Bo Ingram, "How Discord Stores Trillions of Messages", Discord Blog, 6 Mar 2023.
  https://discord.com/blog/how-discord-stores-trillions-of-messages
- **As of:** 2017 for the model, 2023 for how it held up.
- The cabinet analogy and the five steps are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] Every claim re-traced (partition vs clustering key; ordered dictionary; created_at problem; Snowflake
      IDs; 100 MB warnings vs 2 GB; ~10-day buckets; compound key; multi-bucket queries for quiet
      channels; 16 columns / 4 set / 12 tombstones; 2023 schema description).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
