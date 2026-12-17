# S3E09: "One database is a single point of failure"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 3, Study link:** P3 Data.
**Concept:** replication: a primary for writes, read replicas for reads, and replication lag.
**Concept ID:** `replication`.
**Anchor:** GitHub Blog, "October 21 post-incident analysis", 30 Oct 2018 (READ, Sources file row S3E09;
re-opened 2026-12-17). This episode uses the post for **how GitHub replicates**; the failover story is
S5E01. Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

You open a pull request and see a comment your teammate says they deleted an hour ago. You refresh: now
it's gone. Refresh again: it's back. Nothing is broken in the comment code. You're being served by
different copies of the database, and some of those copies are behind.

## 2. The scale (stat callouts)

| | |
|---|---|
| **up to nearly 5 TB** | per MySQL cluster (from hundreds of GB upward) |
| **up to dozens** | of read replicas per cluster |
| **every 4 hours** | MySQL backups, kept for many years |
| **954** | writes on one busy cluster that never reached the other coast during the incident |

*Source: GitHub, 30 Oct 2018.*

## 3. The naive approach

"One database server does all the reads and writes."

[Diagram: many Application Service boxes -> one Relational DB.]

## 4. Where it breaks

**[ours]**
- **It's a single point of failure.** If it dies, everything that needs data stops.
- **Reads crowd out writes.** Most traffic on a site like GitHub is reading (viewing issues, PRs, files).
  One machine has to do all of it.
- **Maintenance means downtime.** Upgrading or replacing the machine stops the site.

## 5. The concept, simply: one writer, many readers

**Analogy:** a teacher writes on the main whiteboard (the **primary**). Students in the back copy it into
their notebooks (the **replicas**). Anyone who wants to *read* the notes can ask any student. Only the
teacher *writes*. If the teacher leaves, one student with a complete copy can take over the board.

**The pattern [ours, summary]:**
- **All writes go to the primary**, which records them in a log.
- **Replicas copy that log** and apply it, usually **asynchronously** (a little behind).
- **Reads go to replicas**, spreading the load.
- **Replication lag** is how far behind a replica is. Usually milliseconds; under stress, much more.
- If the primary fails, a replica can be **promoted** (S5E01 shows how that can go wrong).

[Visual: the teacher writes; dots stream to the students' notebooks; one student is slow and their
notebook shows an older line, highlighted "lag".]

## 6. How the company applied it

As the post describes GitHub's MySQL setup in 2018:

- **Many clusters, split by function:** "multiple MySQL clusters varying in size from hundreds of
  gigabytes to nearly five terabytes", with different data on different clusters ("functional sharding").
- **Writes to the primary, reads to replicas:** applications "direct writes to the relevant primary for
  each cluster, but delegate read requests to a subset of replica servers in the vast majority of cases",
  with **up to dozens of read replicas per cluster**.
- **Automated topology management:** **Orchestrator**, built on Raft, manages the cluster topologies and
  automated failover.
- **Backups separate from replicas:** backups every four hours, kept for many years, stored remotely in a
  public cloud blob service.

**What lag looked like in the incident (as described):** after the primaries were restored, "dozens of
database read replicas" were "multiple hours delayed behind the primary". Because reads were spread
across that pool, "each request to our services had a good chance of hitting a read replica that was
multiple hours delayed", and users saw inconsistent data. Catching up was slower than predicted, following
"a power decay function instead of a linear trajectory", and only improved when they added more read
replicas to cut each replica's load.

[Visual: a primary with a fan of replicas; most are green, several red with "3 h behind"; a request dot
picks a replica at random and lands on a red one.]

## 7. What it cost them

- **Stale reads are part of the deal.** Asynchronous replicas can be behind; the post shows how far that
  can go under stress.
- **Copies can disagree.** During the incident, the East Coast primary had "a few seconds" of writes that
  never reached the West Coast; one busy cluster had 954 of them, needing manual reconciliation.
- **A replica is not a backup.** Restoring from backups took hours, mostly moving and preparing
  multiple terabytes of data from remote storage.

## 8. Use it yourself

When an interviewer's design has a database under heavy reads:
1. Add read replicas; send writes to the primary and reads to replicas.
2. Say what lag means for users, and where it matters ("read your own writes": after posting, read from
   the primary or wait for the replica).
3. Say how a failed primary is replaced, and keep backups separate from replicas.

**Canvas link:** Relational DB (primary) with replica nodes; label the arrows "async replication".

## 9. Recap card and "did it stick?"

**Recap:** one primary takes writes; replicas copy and serve reads; lag is the price; backups are
separate.

1. Where did GitHub send most read requests? *(Answer: to a subset of read replicas.)*
2. Why did users see inconsistent data after the primaries were restored? *(Answer: many read replicas
   were hours behind, and reads were spread across them.)*
3. You post a comment and immediately reload the page, but the comment is missing. What likely happened?
   *(Answer: the reload read from a replica that hadn't caught up yet. A practice question.)*

## 10. Sources and "as of"

- GitHub, "October 21 post-incident analysis", The GitHub Blog, 30 Oct 2018.
  https://github.blog/news-insights/company-news/oct21-post-incident-analysis/
- **As of:** Oct 2018.
- The whiteboard analogy and the read-your-own-writes advice are **[ours]**.
- Simplified, based on public sources, as of Oct 2018.

---

## Checklist

- [ ] Every claim re-traced to the post (hundreds of GB to nearly 5 TB; functional sharding; writes to
      primary, reads to replicas; up to dozens of replicas; Orchestrator on Raft; 4-hourly backups in
      cloud blob storage; replicas hours behind; power-decay catch-up; more replicas helped; 954 writes).
- [ ] The post's date (30 Oct 2018) confirmed on the page.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
