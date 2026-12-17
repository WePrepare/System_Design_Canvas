# S1E06: "What does 99.9% really cost you?"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 1, Study link:** P1 Fundamentals.
**Concept:** latency, throughput and availability ("nines"), and the blast radius of a dependency.
**Concept ID:** `reliability-observability`.
**Anchor:** AWS, "Summary of the Amazon S3 Service Disruption in the Northern Virginia (US-EAST-1)
Region", about the event of 28 Feb 2017 (READ, Sources file row S1E06; re-opened 2026-12-17).
All times are from that summary. The availability arithmetic is **[ours]**, not AWS's.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

One morning, a large part of the Internet stopped loading pictures, files and apps, all at once.
Nobody hacked anything. One person typed one command, with one input wrong. How can a single typo
cost hours, and what does "99.9% available" even promise?

## 2. The scale (stat callouts)

| | |
|---|---|
| **9:37 AM PST** | the command is run |
| **1:54 PM PST** | S3 is operating normally again |
| **about 4 h 17 min** | from command to full recovery **[ours, from the two times above]** |
| **4 other services hit** | the S3 console, EC2 new launches, EBS volumes restored from S3 snapshots, Lambda |

*Source: AWS summary of the 28 Feb 2017 event.*

## 3. The naive approach

"Our storage is very reliable, so we can build everything else on top of it and not worry."

[Diagram, Canvas node kinds: several Application Service boxes (Console, Compute, Functions) all
pointing at one Object Store (S3).]

## 4. Where it breaks

What the summary says happened:

1. The S3 team was debugging a slow billing system. Using an established playbook, a team member ran
   a command meant to remove **a small number of servers** from a billing subsystem.
2. One input was entered incorrectly. **A larger set of servers was removed** than intended.
3. Those servers supported two other subsystems: the **index** subsystem (metadata and location of
   every object, needed for every GET, LIST, PUT and DELETE) and the **placement** subsystem (allocates
   storage for new objects, and needs the index to work).
4. Losing that much capacity meant both needed a **full restart**. While they restarted, S3 could not
   serve requests.
5. Everything built on S3 in the region went down with it, including the dashboard AWS uses to post
   status: until 11:37 AM it could not update per-service status, because that console depended on S3.

[Visual: the dot travels from each service into S3; S3 turns red; one by one every arrow into it turns
red too, including a small "status page" box.]

## 5. The concept, simply: three numbers that describe "working"

**Analogy:** a toll plaza on a highway.
- **Latency** is how long one car waits at the booth.
- **Throughput** is how many cars get through per hour.
- **Availability** is the fraction of the year the plaza is open at all.

A plaza can be fast and wide and still useless if it is closed.

**What the "nines" allow [ours, arithmetic on a 365-day year]:**

| Availability | Down per year | Down per 30-day month |
|---|---|---|
| 99% | about 3.65 days | about 7.2 hours |
| 99.9% ("three nines") | about 8.8 hours | about 43 minutes |
| 99.99% | about 53 minutes | about 4.3 minutes |
| 99.999% | about 5.3 minutes | about 26 seconds |

An outage of about 4 h 17 min **[ours]** would use up roughly six months' worth of a 99.9% downtime
allowance in one morning.

**The hidden multiplier [ours]:** if your app needs S3 *and* a database *and* a login service, and
each is 99.9% available, your app is at most about 99.7% available (0.999 x 0.999 x 0.999). Every
dependency you add takes a bite.

[Visual: the toll plaza; then a stack of three plazas in a row, and the "open" percentage drops as
each is added.]

[Do not quote an AWS S3 SLA or durability figure here: the summary gives none. If added, cite the
current AWS SLA page with its date.]

## 6. How the company applied it

What AWS says it changed (as publicly described):

- **Slower, safer tools.** The capacity-removal tool now removes capacity more slowly, and refuses to
  take any subsystem below its minimum required capacity. The team is auditing other operational
  tools for similar checks.
- **Faster recovery through cells.** AWS breaks services into small partitions called **cells**, so a
  failure hits a smaller part (smaller "blast radius") and recovery can be tested. The index subsystem
  had been planned for further partitioning later that year; that work was moved up to start at once.
- **A status page that does not depend on the thing it reports on.** The dashboard's admin console
  was changed to run across multiple AWS regions.

Recovery timeline from the summary: by 12:26 PM the index served GET, LIST and DELETE again; by
1:18 PM it was fully recovered; the placement subsystem (needed for PUT) finished at 1:54 PM.
Some other services then needed extra time to work through a backlog built up during the outage.

[Visual: the one big S3 box splits into many small "cells"; a red cell now stays contained while the
others stay green.]

## 7. What it cost them

- **Restarts at scale are slow.** The summary says the index and placement subsystems had not been
  fully restarted in larger regions "for many years", and with S3's growth the restart and its safety
  checks "took longer than expected".
- **Guardrails slow people down on purpose.** A tool that removes capacity more slowly makes routine
  work slower too. That is the price of a typo not becoming an outage.
- **Cells add design work [ours].** Splitting one subsystem into many partitions means more pieces to
  route between, deploy and watch.

## 8. Use it yourself

When an interviewer asks "how available should this be?":
1. Convert the target into minutes of downtime a month. Numbers make the trade-off real.
2. List the dependencies on the critical path and multiply their availabilities.
3. Ask what fails *with* each dependency, and whether the status page or the monitoring is one of them.
4. Propose cells or partitions to limit blast radius, and guardrails on dangerous operations.

**Canvas link:** in any Canvas design, mark which nodes sit on the critical path of a request.

## 9. Recap card and "did it stick?"

**Recap:** latency is waiting time, throughput is volume, availability is "open at all". Each nine
cuts allowed downtime by ten. Dependencies multiply, and cells limit blast radius.

1. About how much downtime does 99.9% allow in a 30-day month? *(Answer: about 43 minutes.)*
2. Why could AWS not update its status page at first? *(Answer: its admin console depended on S3.)*
3. Your service depends on two others, each 99.9% available. What is the most your service can
   promise? *(Answer: about 99.8%. A practice question.)*

## 10. Sources and "as of"

- AWS, "Summary of the Amazon S3 Service Disruption in the Northern Virginia (US-EAST-1) Region",
  event of 28 Feb 2017. https://aws.amazon.com/message/41926/
- **As of:** 28 Feb 2017 and the fixes announced in that summary.
- The availability table, the duration and the multiplication rule are **[ours]**.
- Simplified, based on public sources, as of Feb 2017.

---

## Checklist

- [ ] Every time and claim re-traced to the summary (9:37, 11:37, 12:26, 1:18, 1:54 PM PST; index and
      placement roles; four affected services; tool changes; cells; multi-region status console).
- [ ] The publication date of the summary confirmed on the page.
- [ ] Every **[ours]** line labelled in the published version.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
