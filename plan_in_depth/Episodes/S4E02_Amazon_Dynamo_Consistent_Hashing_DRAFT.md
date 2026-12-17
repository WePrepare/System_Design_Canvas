# S4E02: "Add a server without moving everything"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 4, Study link:** P3 Data.
**Concept:** consistent hashing (the ring, virtual nodes, preference lists).
**Concept ID:** `consistent-hashing`.
**Anchor:** DeCandia et al., "Dynamo: Amazon's Highly Available Key-value Store", SOSP 2007 (READ,
Sources file row S4E02; re-opened 2026-12-17). Anything marked **[ours]** is our own arithmetic or
explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. S4E03 (consistency) and S6E02
> (quorums, gossip) use the same paper; keep each to its own concept.

---

## 1. Hook

You store shopping carts across 10 servers using the simplest rule: cart number mod 10. Business is
booming, so you add an 11th server. The rule becomes "mod 11" and suddenly almost every cart lives on a
different server than before. During the busiest shopping week of the year, you'd be moving nearly all
your data at once.

## 2. The scale (stat callouts)

| | |
|---|---|
| **tens of millions** | of requests served by the Shopping Cart Service in a single day |
| **well over 3 million** | checkouts in that day |
| **hundreds** | of services in Amazon's platform, many needing only primary-key access |
| **(3, 2, 2)** | the common replication setting: 3 copies, 2 to read, 2 to write (S6E02) |

*Source: Dynamo paper, SOSP 2007, describing Amazon's busy holiday season.*

## 3. The naive approach

"Server = hash(key) mod number_of_servers."

[Diagram: keys k1..k12 in a row; arrows to 10 NoSQL DB boxes by "mod 10".]

## 4. Where it breaks

**[ours, arithmetic]** With "mod N", changing N from 10 to 11 moves a key unless hash mod 10 equals hash
mod 11. That's true for only about 1 key in 11, so **about 90% of keys move**. Every move is network
traffic and a moment where the key may be missing. Removing a failed server is just as bad.

The paper states the goal plainly: nodes must be added and removed "without requiring any manual
partitioning or redistribution". Its answer is consistent hashing, whose "principle advantage" is that
"departure or arrival of a node only affects its immediate neighbors and other nodes remain unaffected."

[Visual: add one box to the "mod" picture; almost every arrow re-draws itself, in red.]

## 5. The concept, simply: a clock face

**Analogy:** put every server at a position on a clock face. Put every key on the same clock, by its
hash. Each key belongs to the **next server clockwise**. Add a server at 4 o'clock: only the keys between
3 o'clock's server and 4 o'clock move, to the new one. Everyone else stays put.

**Two refinements from the paper:**
- **Virtual nodes:** random positions make some servers own big arcs and others small ones. So each
  physical server takes **many positions** ("tokens") on the ring. When one fails, its load spreads
  evenly over the others; when one joins, it takes a little from each; and a bigger machine can take
  more positions.
- **Preference list:** to keep copies, a key is stored on its home node and the next **N − 1** nodes
  clockwise. Every node can work out this list for any key.

[Visual: the clock; a new server dot appears at 4 o'clock and only the arc before it changes colour.
Then each server splits into several small dots of the same colour around the ring.]

## 6. How the company applied it

As the paper describes Dynamo:

- **Built for primary-key access:** best-seller lists, shopping carts, customer preferences, session
  management, sales rank, product catalogue; for these, a relational database "would lead to
  inefficiencies and limit scale and availability".
- **"Data is partitioned and replicated using consistent hashing."** The output of the hash function is
  treated as a ring; each node owns the region between it and its predecessor.
- **Virtual nodes** for even load and for machines of different sizes.
- **Replication by preference list:** a key in node B's range is also copied to the next nodes, e.g. C
  and D for N = 3.
- **Completely decentralised:** "minimal need for manual administration"; nodes join and leave without
  manual repartitioning.

[Visual: the ring with nodes A–G; key K lands in (A, B]; copies glow on B, C and D.]

## 7. What it cost them

- **Plain consistent hashing isn't even enough.** The paper names its two problems (uneven load from
  random positions; ignoring different machine sizes) and adds virtual nodes to fix them.
- **No rich queries.** Dynamo offers a "simple primary-key only interface"; anything else is the
  application's job.
- **More moving parts per node [ours]:** each machine must know the ring, its tokens and everyone's
  preference lists, which is why Dynamo also needs a membership protocol (S6E02).

## 8. Use it yourself

When an interviewer's design spreads keys over servers (caches, key-value stores, chat channels):
1. Say "consistent hashing" and draw the ring.
2. Explain what moves when a node joins or leaves (only its neighbour's arc).
3. Add virtual nodes for even spread, and a preference list for replicas.

**Canvas link:** NoSQL DB nodes arranged in a ring; label one key's preference list.

## 9. Recap card and "did it stick?"

**Recap:** put servers and keys on a ring; each key goes to the next server clockwise; adding or removing
a server moves only one arc; virtual nodes even it out.

1. With "hash mod N", about what fraction of keys move when you go from 10 to 11 servers? *(Answer: about
   90%.)*
2. Why does Dynamo give each server many positions on the ring? *(Answer: to spread load evenly, and to
   give bigger machines more load.)*
3. With N = 3, where are a key's copies? *(Answer: on its home node and the next two nodes clockwise.)*

## 10. Sources and "as of"

- G. DeCandia et al., "Dynamo: Amazon's Highly Available Key-value Store", SOSP 2007.
  https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf
- **As of:** 2007 (paper). Amazon's DynamoDB service is a different, later system; don't conflate them.
- The "mod N" arithmetic and the clock analogy are **[ours]**.
- Simplified, based on public sources, as of 2007.

---

## Checklist

- [ ] Every claim re-traced to the paper (tens of millions of requests, 3 million+ checkouts in one day;
      hundreds of services; primary-key use cases; ring; neighbour-only effect; virtual nodes and their
      three advantages; preference list; decentralised; (3,2,2)).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
