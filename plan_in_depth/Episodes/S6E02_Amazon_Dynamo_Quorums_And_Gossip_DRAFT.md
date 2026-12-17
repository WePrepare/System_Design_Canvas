# S6E02: "Agreeing without a boss"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 6, Study link:** P5 Distributed systems theory.
**Concept:** quorums (N, R, W), sloppy quorums with hinted handoff, and gossip-based membership.
**Concept ID:** `eventual-consistency`. Related: `consistent-hashing` (S4E02), `consensus` (S6E01).
**Anchor:** DeCandia et al., "Dynamo: Amazon's Highly Available Key-value Store", SOSP 2007 (READ, Sources
file row S6E02; re-opened 2026-12-17). Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. S6E01 was "elect a leader". This one
> is the opposite design: no leader at all.

---

## 1. Hook

Last episode, machines elected a boss. But elections take time, and a cut-off minority can't do anything.
What if no machine was in charge? Every copy accepts reads and writes, and the group still gives sensible
answers. How many copies have to agree before you say "done"?

## 2. The scale (stat callouts)

| | |
|---|---|
| **(3, 2, 2)** | Dynamo's common setting: N = 3 copies, R = 2 to read, W = 2 to write |
| **R + W > N** | the rule that makes it "quorum-like" |
| **every second** | each node gossips with a random peer about membership |
| **a couple hundred** | nodes in the live (3,2,2) system the paper measured |

*Source: Dynamo paper, SOSP 2007.*

## 3. The naive approach

"Write to all copies; read from any one." Or: "Write to one; read from all."

[Diagram: Client -> Coordinator (Application Service) -> three NoSQL DB copies.]

## 4. Where it breaks

**[ours]**
- **Write to all, read from one:** one copy down means no writes at all.
- **Write to one, read from one:** fast, but a read may hit a copy that never got the write.
- And who keeps the list of which nodes are alive? A central registry is a single point of failure.

The paper adds the real-world twist: a "traditional quorum approach" would make Dynamo "unavailable during
server failures and network partitions".

## 5. The concept, simply: overlapping groups

**Analogy:** a class keeps a shared notice in three notebooks. Every update must be written in **at least two**
(W = 2). Anyone checking the notice reads **at least two** (R = 2). Since 2 + 2 > 3, any two notebooks you read
must include at least one that has the latest update.

**The knobs (from the paper):**
- **N:** copies of each item (its preference list, S4E02).
- **R:** minimum nodes in a successful read. **W:** minimum nodes in a successful write.
- **R + W > N** "yields a quorum-like system". Latency is set by the slowest of the R (or W) replicas, so R and
  W are "usually configured to be less than N".

**Sloppy quorum and hinted handoff:** if a node in the key's list is down, the write goes to the next healthy
node instead, with a **hint** naming the intended owner. When the owner recovers, the hinted copy is handed
back.

**Gossip:** each node "contacts a peer chosen at random every second" and the two reconcile their view of who
is in the cluster, giving "an eventually consistent view of membership", with no central registry.

[Visual: three notebooks; a write lands in two; a read checks two; the overlap is highlighted. Then node A
goes grey; its write lands on D with a sticky note "for A"; A returns and D hands the note back.]

## 6. How the company applied it

As the paper describes Dynamo:
- **Tunable per service.** The common (N,R,W) is **(3,2,2)**, chosen "to meet the necessary levels of
  performance, durability, consistency, and availability SLAs".
- **"First N healthy nodes":** reads and writes use the first N healthy nodes in the preference list, "skipping
  over those that are down or inaccessible", the **sloppy quorum**.
- **Hinted replicas** are kept in a separate local database, scanned periodically, and delivered when the
  intended node recovers.
- **Permanent failures:** background anti-entropy using **Merkle trees** to sync replicas that drifted.
- **Membership and failure detection** by gossip, which "preserves symmetry and avoids having a centralized
  registry".

## 7. What it cost them

- **Quorums are "quorum-like", not strict.** With sloppy quorums, the nodes that took a write may not be the
  ones a later read reaches, so reads can still see old or conflicting versions, which the application must
  reconcile (S4E03).
- **Latency of the slowest replica.** Every operation waits for the slowest of its R or W replies.
- **Background machinery.** Hinted handoff, Merkle-tree repair and gossip all run constantly.

## 8. Use it yourself

When an interviewer's design replicates data without a leader:
1. State N, R and W, and whether R + W > N.
2. Say what happens when a replica is down (sloppy quorum, hinted handoff).
3. Say how nodes learn who is alive (gossip) and how replicas re-converge (anti-entropy).
4. Say what conflicts the application might see.

## 9. Recap card and "did it stick?"

**Recap:** with N copies, writing to W and reading from R where R + W > N gives overlap. Sloppy quorums and
hinted handoff keep writes flowing through failures; gossip spreads membership without a boss.

1. What does (3,2,2) mean? *(Answer: 3 copies; 2 must answer a read; 2 must acknowledge a write.)*
2. What is hinted handoff? *(Answer: a write for a down node is stored elsewhere with a hint, then handed
   back when the node returns.)*
3. With N = 5, pick R and W so reads always overlap writes, with the smallest W. *(Answer: W = 1, R = 5; or
   W = 3, R = 3 for balance. A practice question.)*

## 10. Sources and "as of"

- G. DeCandia et al., "Dynamo: Amazon's Highly Available Key-value Store", SOSP 2007.
  https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf
- **As of:** 2007 (paper).
- The notebook analogy and the practice question are **[ours]**.
- Simplified, based on public sources, as of 2007.

---

## Checklist

- [ ] Every claim re-traced (R and W definitions; R + W > N; latency of slowest; (3,2,2) and why; couple
      hundred nodes; traditional quorum unavailable; first N healthy; hinted replicas in separate DB;
      Merkle trees; gossip every second; no central registry).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
