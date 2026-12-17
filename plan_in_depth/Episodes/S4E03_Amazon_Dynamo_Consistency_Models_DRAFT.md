# S4E03: "Never lose an item in the cart"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 4, Study link:** P5 Distributed systems theory.
**Concept:** consistency models: strong vs eventual consistency, CAP and PACELC, and resolving conflicts.
**Concept IDs:** `cap-theorem`, `eventual-consistency`.
**Anchor:** DeCandia et al., "Dynamo: Amazon's Highly Available Key-value Store", SOSP 2007 (READ,
Sources file row S4E03; re-opened 2026-12-17). The paper does not use the names "CAP" or "PACELC";
those framings are **[ours]**.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

It's the busiest shopping day of the year. A data centre is having a bad day: some servers can't talk to
others. You tap "Add to cart". Should the store say "Sorry, try again later" to stay perfectly
consistent, or accept the item and sort out any mess afterwards? Amazon's answer cost them something.
What?

## 2. The scale (stat callouts)

| | |
|---|---|
| **"always writeable"** | the design goal for the cart store: no update rejected |
| **99.94%** | of requests saw exactly one version of the cart (24 hours profiled) |
| **0.06%** | saw two or more versions **[ours, 100% − 99.94%]** |
| **99.9th percentile** | the level at which Amazon measures latency promises, not the average |

*Source: Dynamo paper, SOSP 2007.*

## 3. The naive approach

"Every write must reach every copy (or a majority) before we say OK. Then all copies always agree."

[Diagram: Client -> Application Service -> three NoSQL DB copies; a write waits for all three ticks.]

## 4. Where it breaks

The paper explains the problem with that approach: such systems may **reject writes** "if the data store
cannot reach all (or a majority of) the replicas at a given time". For a shopping cart, "rejecting
customer updates could result in a poor customer experience". The cart service must let customers "add
and remove items from their shopping cart even amidst network and server failures."

[Visual: one copy goes grey (unreachable); the write spinner turns into "Sorry, try again".]

## 5. The concept, simply: when the line drops, keep both notes

**Analogy:** two people share a shopping list on paper, in two different rooms, and the phone line
between them drops. Option one: nobody writes anything until the line is back (consistent, but
useless while it's down). Option two: each keeps writing on their own copy, and when they meet, they
**merge** the two lists (always available, but they must reconcile).

**The vocabulary [ours]:**
- **Strong consistency:** every read sees the latest write.
- **Eventual consistency:** copies may differ for a while, but converge if updates stop.
- **CAP:** during a network **P**artition, a system must choose **C**onsistency (refuse some requests) or
  **A**vailability (answer, maybe with stale or conflicting data).
- **PACELC:** *Else*, when there's no partition, you still trade **L**atency for **C**onsistency, because
  waiting for more copies takes longer.

Dynamo chose availability for writes, and pays at read time.

[Visual: two rooms, two lists, a cut phone line; later the lists slide together and merge into one.]

## 6. How the company applied it

As the paper describes it:

- **Push complexity to reads, never reject writes.** "This requirement forces us to push the complexity
  of conflict resolution to the reads in order to ensure that writes are never rejected."
- **Every change is a new, immutable version.** Several versions of an object may exist at once.
- **Vector clocks** track which version came from which; versions that are clearly older are dropped
  automatically; truly concurrent versions are all returned to the application.
- **The application decides how to merge.** The cart service "merges" conflicting versions into one cart.
  Another service (session information) uses simple **last write wins** by timestamp.
- **Conflicts are rare in practice:** over 24 hours, **99.94%** of cart requests saw exactly one
  version; 0.00057% saw two, 0.00047% three, 0.00009% four.
- **Tunable per service:** how many copies must answer reads and writes (R and W, S6E02) trades
  consistency against latency and availability.

[Visual: a version tree: v1 splits into v2a and v2b during a partition; the cart app merges them into v3.]

## 7. What it cost them

- **"Deleted items can resurface."** The paper says plainly that with merge-based reconciliation "an
  'add to cart' operation is never lost. However, deleted items can resurface."
- **Applications must handle conflicts.** Developers using Dynamo had to write merge logic, or accept
  last-write-wins and its lost updates.
- **Reads do more work.** Gathering and reconciling versions happens on the read path.

## 8. Use it yourself

When an interviewer asks "what consistency do you need?":
1. Ask what a stale or conflicting read would cost *this* feature (a cart vs a bank balance).
2. Name the choice in CAP terms: under a partition, refuse or answer?
3. If you choose availability, say how conflicts are detected (versions) and resolved (merge, or last
   write wins), and what users might see (a deleted item coming back).

## 9. Recap card and "did it stick?"

**Recap:** under a partition you choose consistency or availability. Dynamo chose "always writeable" and
resolves conflicts on read, by merge or last write wins.

1. Why did Amazon want the cart store to be "always writeable"? *(Answer: rejecting a customer's update
   is a poor experience, even during failures.)*
2. What odd thing can merging carts cause? *(Answer: deleted items can resurface.)*
3. Pick strong or eventual consistency for: a "likes" counter; a bank transfer. *(Answer: eventual for
   likes, strong for the transfer. A practice question.)*

## 10. Sources and "as of"

- G. DeCandia et al., "Dynamo: Amazon's Highly Available Key-value Store", SOSP 2007.
  https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf
- **As of:** 2007 (paper).
- CAP, PACELC, the shopping-list analogy and the practice question are **[ours]**.
- Simplified, based on public sources, as of 2007.

---

## Checklist

- [ ] Every claim re-traced to the paper ("always writeable"; writes rejected in majority systems; cart
      quote; complexity pushed to reads; immutable versions; vector clocks; merge vs last write wins;
      99.94% and the 2/3/4-version shares; "deleted items can resurface"; 99.9th percentile SLAs).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
