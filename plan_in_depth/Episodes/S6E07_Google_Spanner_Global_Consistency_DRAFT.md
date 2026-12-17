# S6E07: "Consistent across the planet"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 6, Study link:** P5 Distributed systems theory.
**Concept:** global strong consistency: external consistency, clock uncertainty (TrueTime) and commit wait,
on top of Paxos groups and two-phase commit.
**Concept IDs:** `consensus`, `multi-region`.
**Anchor:** Corbett et al., "Spanner: Google's Globally-Distributed Database", OSDI 2012 (READ, Sources file
row S6E07; re-opened 2026-12-17). Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. S5E07 showed Uber *using* Cloud
> Spanner; this episode is how the original system gets its guarantees. Link both ways.

---

## 1. Hook

A bank transfer commits in Mumbai. A millisecond later, someone in London reads the balance. In a database
spread across continents, can you guarantee London sees the transfer, every time, without making the whole
world wait? The answer starts with an awkward admission: nobody knows exactly what time it is.

## 2. The scale (stat callouts)

| | |
|---|---|
| **millions of machines** | across **hundreds** of datacentres: Spanner's design target |
| **trillions** | of database rows (design target) |
| **about 1–7 ms** | TrueTime's clock uncertainty (ε) in production, typically about **4 ms** |
| **5 replicas** | across the US for F1, Google's advertising back end and Spanner's first customer |

*Source: Spanner paper, OSDI 2012.*

## 3. The naive approach

"Stamp each transaction with the server's clock time. Order transactions by timestamp."

[Diagram: two datacentres on a map, each with its own clock face showing slightly different times.]

## 4. Where it breaks

**[ours]** Server clocks drift. If Mumbai's clock is 5 ms fast and London's is accurate, a transaction that
really happened *later* in London could get an *earlier* timestamp. Ordering by timestamps would then say
the later event happened first, and a reader could see effects without their causes.

The paper's goal is stronger than "eventually consistent": **external consistency**. "If a transaction T1
commits before another transaction T2 starts, then T1's commit timestamp is smaller than T2's." It claims
Spanner "is the first system to provide such guarantees at global scale."

## 5. The concept, simply: admit the uncertainty, then wait it out

**Analogy:** two friends in different cities both log "I left home at 9:00". Their watches might be a few
minutes off. To be *sure* one left after the other, the second waits until both watches would agree that
9:00 has passed everywhere, then writes it down.

**TrueTime (from the paper):** instead of one time, `TT.now()` returns an **interval** `[earliest, latest]`
guaranteed to contain the true time. Its half-width is ε, the uncertainty.
- Uncertainty is kept small "(generally less than 10ms) by using multiple modern clock references (GPS and
  atomic clocks)". In production, ε is typically a sawtooth "from about 1 to 7 ms", so "4 ms most of the
  time".
- "If the uncertainty is large, Spanner slows down to wait out that uncertainty." **[ours, the idea of commit
  wait]:** a transaction picks a timestamp, then waits until that timestamp has definitely passed everywhere
  (`TT.after(t)` is true) before making the commit visible. Any transaction that starts afterwards must get a
  later timestamp.

[Visual: a timeline with a fuzzy band (ε) around "now"; the commit waits until the band has fully passed its
timestamp, then turns green.]

## 6. How the company applied it

As the paper describes Spanner:
- **Sharded across Paxos groups.** "A database that shards data across many sets of Paxos state machines in
  datacenters spread all over the world." Each spanserver runs a **Paxos state machine per tablet**; writes
  go through the Paxos **leader**; reads can be served by any replica that is up to date. Leaders hold
  **time-based leases** (10 seconds by default).
- **Locks and two-phase commit:** the leader keeps a lock table for **two-phase locking**; transactions across
  groups use **two-phase commit over Paxos**.
- **Automatic resharding and movement** of data between machines and datacentres, for load and failures.
- **Placement:** F1 uses **five replicas across the United States**; most applications, the paper expects,
  replicate across **3 to 5 datacentres in one region**.
- **What TrueTime unlocks:** externally consistent reads and writes, **lock-free read-only transactions**,
  consistent reads at a past timestamp (for backups and MapReduce), and **atomic schema updates**.

[Visual: a world map with several Paxos groups (circles of 5 replicas); a transaction touching two groups
runs 2PC between their leaders; a TrueTime clock icon hovers over each datacentre.]

## 7. What it cost them

- **Waiting on purpose.** Commit wait adds latency roughly the size of the clock uncertainty; the whole design
  depends on keeping ε small **[ours, reading the paper's mechanism]**.
- **Special hardware.** GPS receivers and atomic clocks in datacentres; failures can cause "excursions" from
  the normal uncertainty.
- **Cross-region writes are slow [ours].** Paxos needs a majority of replicas to agree; if they're far apart,
  every write pays wide-area latency (the paper pipelines Paxos to soften this).
- **Expedient choices:** the paper notes every Paxos write was logged twice "out of expediency".

## 8. Use it yourself

When an interviewer asks for strong consistency across regions:
1. Say what guarantee you need (serializable / external consistency) and why.
2. Name the mechanism: consensus groups per shard (Paxos/Raft), two-phase commit across shards.
3. Say how you order transactions (a timestamp authority, hybrid clocks, or TrueTime-style bounded clocks).
4. Say what it costs: write latency across distance.

## 9. Recap card and "did it stick?"

**Recap:** shard into Paxos groups, use two-phase commit across them, and order transactions with timestamps
from a clock that admits its uncertainty, waiting it out before commits become visible.

1. What does `TT.now()` return? *(Answer: an interval [earliest, latest] that contains the true time.)*
2. What keeps TrueTime's uncertainty small? *(Answer: GPS and atomic clock references.)*
3. Define external consistency in one sentence. *(Answer: if T1 commits before T2 starts, T1's timestamp is
   smaller than T2's.)*

## 10. Sources and "as of"

- J. C. Corbett et al., "Spanner: Google's Globally-Distributed Database", OSDI 2012.
  https://www.usenix.org/system/files/conference/osdi12/osdi12-final-16.pdf
- **As of:** 2012 (paper). Google Cloud Spanner is the later public service (see S5E07).
- The watches analogy, the clock-drift example and the commit-wait wording are **[ours]**.
- Simplified, based on public sources, as of 2012.

---

## Checklist

- [ ] Every claim re-traced (millions of machines, hundreds of datacentres, trillions of rows; external
      consistency definition and "first at global scale"; TrueTime API and interval; <10 ms with GPS and atomic
      clocks; 1–7 ms sawtooth, 4 ms typical; slows down to wait out uncertainty; Paxos per tablet; 10 s leases;
      lock table and two-phase locking; F1 with five replicas; 3–5 datacentres; features enabled; logged twice).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
