# S6E10: Capstone, "Design a global system"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion.** It depended on S6E06, whose source
was read on 2026-12-17; it also reuses S6E07 (READ). A person must approve once S6E06 is promoted.
**Season 6 capstone, Study link:** P5 Distributed systems theory.
**Concepts brought together:** consensus (S6E01), quorums and gossip (S6E02), conflict resolution (S6E03), event
sourcing (S6E05), multi-region active-active (S6E06), global consistency (S6E07), microservices (S6E08), stream
processing (S6E09).
**Concept IDs:** `multi-region`, `consensus`, `eventual-consistency`.
**Anchors (both READ; re-opened 2026-12-17):** Netflix, "Active-Active for Multi-Regional Resiliency" (2013);
Corbett et al., "Spanner: Google's Globally-Distributed Database" (OSDI 2012). The exercise and model answers are
**[ours]**.
**Review by:** 17 Jun 2027.

> Capstone = exercise. The reader designs on the Canvas, then compares. Writing notes in `[brackets]`.

---

## 1. Hook

Your app now has users in India, Europe and the US. They want it fast wherever they are, and it must survive a
whole region going down. Some data can be a little out of date; some can never be. This capstone asks you to
decide, for each kind of data, which of Season 6's tools it needs.

## 2. The brief

> **Design "Global Notes"**: users create and share notes; collaborators edit together; each user has a paid
> subscription and a storage quota. Serve three regions; survive the loss of any one.

Practice figures (**not from any source**): 30 million users spread over three regions; 5% online at peak.

## 3. Step 1: sort the data by what it needs [ours]

| Data | Can be briefly stale? | Model choice |
|---|---|---|
| Note contents | yes, seconds | replicate asynchronously; resolve edit conflicts (S6E03) |
| Sharing settings | not for revocations | stronger consistency, or check at read time |
| Subscription and payments | no | strongly consistent store (S6E07) or a single home region |
| Quota usage | slightly | count per region, reconcile asynchronously |
| Activity history | yes | event log, processed as a stream (S6E05, S6E09) |

## 4. Step 2: draw it

Required pieces: geo-DNS steering users to the nearest region; in each region an edge (API Gateway with load
shedding), stateless services, a local cache and a local data store; cross-region **asynchronous replication** for
most data; a **strongly consistent** store (Paxos/Raft-based) for money and permissions; cache invalidation across
regions; an event stream for history and analytics.

## 5. Compare: what the anchors publicly describe

**Netflix (active-active):** services stateless; resources accessed locally; "no cross-regional calls on user's call
path"; asynchronous replication (Cassandra); geo-DNS splitting traffic ~50/50 with tools to move everyone to a healthy
region; Zuul handling mis-routed requests and shedding load above a cap; EvCache invalidations via SQS; regular
failover exercises (Split-brain, Chaos Kong).

**Google (Spanner):** data sharded across Paxos groups in datacentres worldwide; externally consistent transactions
using TrueTime and commit wait; F1 with five replicas across the US; most applications expected to replicate across 3
to 5 datacentres in one region.

[Visual: three regions on a world map; most arrows between them are dashed (async); one thick "consensus" ring spans
them for subscriptions only.]

## 6. Stress test

1. **Europe goes offline.** *(Model: DNS moves European users to the US region; their recent unreplicated note edits
   may arrive later; payments are safe in the consistent store.)*
2. **A user revokes sharing in India while a collaborator in the US is reading.** *(Model [ours]: enforce permissions
   from the consistent store at read time, or accept a short window and say how long.)*
3. **The consistent store's majority is in two regions and one fails.** *(Model: it keeps working if a majority of
   replicas remain; if not, writes to that data stop, which is the price of consistency, S6E01.)*

## 7. Recap card and "did it stick?"

**Recap:** classify data by how stale it may be; replicate most of it asynchronously and keep calls local; reserve
global consensus for the little that must never disagree; practise region failover.

1. What rule kept Netflix's user requests fast across regions? *(Answer: no cross-region calls on the user's call
   path; resources accessed locally.)*
2. When would you pay for Spanner-style global consistency? *(Answer: for data that must never disagree, like money
   or permissions.)*
3. Why do failover exercises matter? *(Answer: an untested failover is likely to fail when needed.)*

## 8. Sources and "as of"

- R. Meshenberg, N. Gopalani and L. Kosewski, "Active-Active for Multi-Regional Resiliency", Netflix Technology Blog,
  2013. https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b
- J. C. Corbett et al., "Spanner: Google's Globally-Distributed Database", OSDI 2012.
  https://www.usenix.org/system/files/conference/osdi12/osdi12-final-16.pdf
- **As of:** 2012–2013.
- The brief, table and model answers are **[ours]**.

---

## Checklist (promotion)

- [ ] Facts match S6E06 and S6E07.
- [ ] Brief numbers visibly marked as practice figures.
- [ ] Move S6E10 from the Backlog into Season 6 after S6E06 is promoted.
