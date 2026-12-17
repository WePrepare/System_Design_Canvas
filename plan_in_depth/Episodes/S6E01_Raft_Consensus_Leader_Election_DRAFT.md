# S6E01: "Who's in charge?"

**Status:** draft v0, written 2026-12-17 (a person must re-open the sources and tick the checklist).
**Season 6, Study link:** P5 Distributed systems theory.
**Concept:** consensus and leader election: how a group of machines agrees on one leader and one history.
**Concept ID:** `consensus`.
**Anchors (both READ; re-opened 2026-12-17):**
- Diego Ongaro and John Ousterhout, "In Search of an Understandable Consensus Algorithm (Extended
  Version)" (the Raft paper), published 20 May 2014.
- GitHub, "October 21 post-incident analysis", 30 Oct 2018 (Orchestrator, built on Raft).
Google's Chubby is in the Sources file at abstract level only, and is **not** used. Anything marked
**[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

Five servers keep copies of the same data. One of them must be the boss, deciding the order of every
change, or the copies drift apart. The boss crashes. The other four can't all take over, or you'd have four
bosses issuing different orders. How do machines that can't fully trust the network agree on one new boss?

## 2. The scale (stat callouts)

| | |
|---|---|
| **5** | a typical Raft cluster size, which tolerates **2** failures |
| **a majority** | must be up and talking for the cluster to work |
| **150–300 ms** | example range for Raft's randomised election timeouts |
| **43 students** | in the user study showing Raft is easier to learn than Paxos |

*Source: Raft paper, 2014.*

## 3. The naive approach

"Server 1 is always the leader. If it dies, whichever server notices first takes over."

[Diagram: five boxes in a ring; one wears a crown; arrows from the crown to the others.]

## 4. Where it breaks

**[ours]** "Notices first" is the problem. Over an unreliable network, two servers can each believe the leader
is dead and each crown themselves (**split brain**). Both accept writes; the copies diverge. Or a server cut
off by a network partition keeps acting as leader for clients who can still reach it.

GitHub's 2018 incident (S5E01) shows the real version: during a 43-second partition, Orchestrator "began a
process of leadership deselection, according to Raft consensus", and nodes elsewhere "were able to establish
a quorum" and fail over database clusters to another coast.

## 5. The concept, simply: elections that need a majority

**Analogy:** a club elects its chair. A vote only counts if **more than half** the members take part, and
each member votes once per election. Two rival chairs can't both win, because two majorities of the same
club always share at least one member, and that member voted only once.

**Raft in brief (from the paper):**
- Every server is a **leader**, **follower** or **candidate**. Normally there is exactly one leader.
- Time is divided into **terms**, each starting with an election.
- If a follower hears nothing from a leader for a while, it becomes a candidate and asks for votes. A
  candidate "wins an election if it receives votes from a majority of the servers in the full cluster".
  Each server votes for "at most one candidate in a given term".
- **Randomised election timeouts** (e.g. 150–300 ms) mean usually one server times out first, wins, and
  starts sending heartbeats before others try. Split votes are "rare" and "resolved quickly".
- **Log replication:** "log entries only flow from the leader to other servers". An entry counts once it is
  safely on a majority.
- The cluster works "as long as any majority of the servers are operational and can communicate".

[Visual: five servers; the leader fades; random countdown timers start on the others; one hits zero first,
asks for votes, gets three, takes the crown.]

## 6. How it is used

**Raft (paper):** designed for **understandability**. It "produces a result equivalent to (multi-)Paxos, and it
is as efficient as Paxos", but separates leader election, log replication and safety. A user study with **43
students** at two universities found it "significantly easier to understand than Paxos". The paper notes
several open-source implementations already used by several companies.

**GitHub (2018 post):** **Orchestrator**, which manages MySQL topologies and automated failover, "is built on
top of Raft for consensus". In the incident, the Raft quorum did exactly its job (it elected leadership where
a majority could talk). The trouble was what that leadership then did: promote databases across the country,
which applications couldn't handle. GitHub's fix was configuration ("prevent the promotion of database
primaries across regional boundaries"), not abandoning consensus.

[Visual: an Orchestrator Raft group spread across sites; a partition cuts one site off; the majority side
keeps a leader; the minority side stops making decisions.]

## 7. What it cost them

- **You need a majority.** Five servers survive two failures; lose three and the cluster stops accepting
  changes. Availability is traded for never having two leaders **[ours, from the majority rule]**.
- **Elections take time [ours].** During an election, nobody is leader, so writes wait.
- **Consensus decides *who*, not *whether it's wise* (GitHub's lesson).** The system around the elected
  leader still needs rules.

## 8. Use it yourself

When an interviewer's design needs one coordinator, lock holder or primary:
1. Say you'll use a consensus system (Raft-based, e.g. etcd, or ZooKeeper) rather than "first to notice".
2. Size the group (3 or 5) and say how many failures it survives.
3. Say what happens to writes during an election and on the minority side of a partition.

## 9. Recap card and "did it stick?"

**Recap:** a leader needs votes from a majority; each server votes once per term; randomised timeouts avoid
split votes; entries count once on a majority.

1. How many failures can a 5-server Raft cluster tolerate? *(Answer: 2.)*
2. Why does Raft randomise election timeouts? *(Answer: so usually one server times out first and wins,
   avoiding repeated split votes.)*
3. In GitHub's incident, what did Raft get right, and what went wrong? *(Answer: a majority elected new
   leadership correctly; the failover it triggered crossed regions, which the apps couldn't handle.)*

## 10. Sources and "as of"

- D. Ongaro and J. Ousterhout, "In Search of an Understandable Consensus Algorithm (Extended Version)",
  20 May 2014. https://raft.github.io/raft.pdf
- GitHub, "October 21 post-incident analysis", 30 Oct 2018.
  https://github.blog/news-insights/company-news/oct21-post-incident-analysis/
- **As of:** 2014 and 2018.
- The club analogy, split-brain explanation and section 7's first two points are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] Raft claims re-traced (equivalent to multi-Paxos; decomposition; three states; terms; majority vote;
      one vote per term; 150–300 ms; leader-only log flow; majority availability; five servers tolerate two;
      43-student study; implementations in use).
- [ ] GitHub claims re-traced (Orchestrator on Raft; deselection; quorum; cross-region fix).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
