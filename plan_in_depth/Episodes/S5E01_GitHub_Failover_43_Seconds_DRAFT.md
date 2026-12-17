# S5E01: "43 seconds that became 24 hours"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 5, Study link:** P6 Reliability and operations.
**Concept:** single points of failure, redundancy and automated failover, and how failover itself can fail.
**Concept ID:** `reliability-observability`. Related: `replication` (S3E09), `consensus` (S6E01).
**Anchor:** GitHub Blog, "October 21 post-incident analysis", 30 Oct 2018 (READ, Sources file row S5E01;
re-opened 2026-12-17). All times are UTC, from the post. Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. S3E09 used this post for how
> replication works; this episode is the failure story. Don't repeat S3E09's teaching.

---

## 1. Hook

Engineers replace a faulty piece of network equipment. The link between two buildings drops, and comes
back **43 seconds** later. Nobody's data is lost. And yet the site is degraded for more than a day. How
does less than a minute of trouble turn into 24 hours?

## 2. The scale (stat callouts)

| | |
|---|---|
| **43 seconds** | of lost connectivity between the US East Coast hub and the primary data centre |
| **24 h 11 min** | of degraded service that followed |
| **5 million+** | webhook events queued, plus **80,000** Pages builds |
| **954** | writes on one busy cluster that existed only on the East Coast |

*Source: GitHub, 30 Oct 2018.*

## 3. The naive approach

"Automate failover. If the primary database looks unreachable, promote a replica elsewhere at once."

[Diagram: East Coast primary, West Coast replica, and a "failover robot" (Orchestrator) watching both.]

## 4. Where it breaks

The timeline, as the post describes it:

1. **22:52, 21 Oct:** routine work to replace failing 100G optical equipment cuts the East Coast hub off
   from the primary East Coast data centre. Restored in **43 seconds**.
2. During those seconds, **Orchestrator** (which manages MySQL topology, built on Raft) loses its leader
   in the primary data centre. Nodes on the West Coast and in an East Coast public cloud **form a quorum**
   and **fail clusters over to the West Coast**.
3. When the link returns, applications **send writes to the new West Coast primaries**.
4. But the East Coast databases held **a brief window of writes never replicated West**. Now both sides
   have writes the other lacks, so failing back East safely is impossible.
5. East Coast applications now make **cross-country round trips** for most database calls, which they
   "are currently unable to cope with". The site is effectively unusable for many users.

[Visual: the 43-second gap on a timeline; the failover robot flips the crown from East to West; when the
link returns, two databases each hold a small pile of writes the other doesn't have.]

## 5. The concept, simply: a backup is only as good as the switch

**Analogy:** a hospital's backup generator starts automatically when the mains flicker for a second. The
mains come back, but now half the building runs on the generator in the basement across the road, through
a long cable that can't carry the load, and the two power sources can't simply be merged back.

**The lessons [ours, summary]:**
- **Redundancy needs a safe switch.** Automated failover is a powerful tool and a new way to fail.
- **Fail over within the blast radius your apps can handle.** Promoting a database far away changed
  latency, which the application couldn't absorb.
- **Asynchronous replication means a failover can strand writes.** Plan how to reconcile them.
- **Recovery has its own bottlenecks:** restoring from backup, catching replicas up, draining queues.

## 6. How the company applied it

What GitHub did during the incident (as described):
- **Froze changes** (deployment tooling locked) and escalated the status to red within about 20 minutes.
- **Chose data integrity over speed:** "the 30+ minutes of data written to the US West Coast data center
  prevented us from considering options other than failing-forward". They **paused webhook delivery and
  Pages builds** rather than risk data already received.
- **Restored from backups** (taken every four hours, stored remotely), which took hours, mostly moving and
  preparing terabytes of data. All primaries were back on the East Coast by **11:12, 22 Oct**.
- **Fought replication lag** by adding read replicas, then **failed back** to the original topology at
  **16:24** and drained the backlog; status went green at **23:03, 22 Oct**.

What GitHub said it would change:
- **Configure Orchestrator not to promote primaries across regional boundaries.** "Orchestrator's actions
  behaved as configured, despite our application tier being unable to support this topology change."
- **Clearer status reporting**, per component instead of green/yellow/red.
- Speed up an **active/active/active** design across data centres, aiming for N+1 redundancy at the facility
  level.
- **Test failure scenarios on purpose**, investing in fault injection and chaos engineering (S5E09).

## 7. What it cost them

- **A long degradation, chosen on purpose.** "We believe that the extended degradation of service was worth
  ensuring the consistency of our users' data."
- **Manual reconciliation** of writes stranded on the East Coast (e.g. 954 on one cluster).
- **Dropped work:** about **200,000** webhook payloads outlived an internal TTL and were dropped before
  the TTL was raised.

## 8. Use it yourself

When an interviewer asks "what if the primary dies?":
1. Say who detects it, who decides, and where the new primary is (same region or not).
2. Say what happens to writes not yet replicated, and how you reconcile them.
3. Say what your application can tolerate after failover (latency, stale reads).
4. Say how you'd test it before it happens for real.

## 9. Recap card and "did it stick?"

**Recap:** redundancy plus automated failover removes a single point of failure, but the switch must match
what the application can handle, and asynchronous replication can strand writes.

1. Why couldn't GitHub simply fail back to the East Coast? *(Answer: both coasts had writes the other
   didn't have.)*
2. What did GitHub change in Orchestrator's configuration? *(Answer: no promotion of primaries across
   regional boundaries.)*
3. What did GitHub prioritise over time to recovery? *(Answer: data integrity.)*

## 10. Sources and "as of"

- GitHub, "October 21 post-incident analysis", The GitHub Blog, 30 Oct 2018.
  https://github.blog/news-insights/company-news/oct21-post-incident-analysis/
- **As of:** Oct 2018.
- The generator analogy and the lessons list are **[ours]**.
- Simplified, based on public sources, as of Oct 2018.

---

## Checklist

- [ ] Every time and claim re-traced to the post (22:52; 43 s; 24 h 11 min; Orchestrator on Raft and the
      quorum; writes stranded; cross-country latency; 30+ minutes of West writes; webhooks and Pages
      paused; 4-hourly backups; 11:12, 16:24, 23:03; 5M+ hooks and 80k builds; ~200,000 dropped; 954;
      the four next steps).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
