# S6E09: "Process it tonight, or process it now?"

**Status:** draft v0, written 2026-12-17. **Backlog (was a GAP) → proposed for promotion, with a new anchor.** The
Sources file had no source for this episode. This draft uses Jay Kreps's essay "Questioning the Lambda
Architecture" (O'Reilly Radar, 2 Jul 2014), written from his work building LinkedIn's real-time data
infrastructure, read in full on 2026-12-17. A person must re-read it, record the claims and approve.
**Season 6, Study link:** P7 Architecture patterns.
**Concept:** batch vs stream processing; the Lambda architecture (both) and the "Kappa" alternative (stream only,
reprocess by replaying the log).
**Concept ID:** `stream-aggregation`. Related: `event-streaming` (S3E04).
**Anchor:** Jay Kreps, "Questioning the Lambda Architecture", O'Reilly Radar, **2 Jul 2014**. Anything marked
**[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. This is an opinion essay by an engineer
> about LinkedIn's experience. Frame it as "Kreps argues…", not as settled fact.

---

## 1. Hook

A news app must rank stories as they break, within seconds. It also needs to recompute everything when the
ranking code changes. One team suggests two systems: a fast one for now and a careful one that reruns overnight.
Another says: one system is enough, if you can replay history. Who's right?

## 2. The scale (stat callouts)

| | |
|---|---|
| **2** | systems, and two copies of the logic, in the Lambda architecture |
| **1** | system in Kreps's alternative |
| **e.g. 30 days** | of log retained in Kafka, to be able to reprocess 30 days of data |
| **more than a petabyte** | of Kafka storage LinkedIn kept online (as stated in the essay) |

*Source: Kreps, O'Reilly Radar, 2014.*

## 3. The naive approach

**[ours]** "Run everything as nightly batch jobs." Results are always hours old. Or: "Run everything as a stream
and never look back." Then a bug fix can't be applied to past results.

## 4. Where it breaks: the Lambda architecture

As Kreps describes it: "an immutable sequence of records is captured and fed into a batch system and a stream
processing system in parallel. You implement your transformation logic twice", then "stitch together the results
from both systems at query time".

What he likes: keeping input data **unchanged**, and taking **reprocessing** seriously: "Code will always change",
for new fields or bug fixes, and you must be able to recompute outputs.

What he doesn't: "maintaining code that needs to produce the same result in two complex distributed systems is
exactly as painful as it seems like it would be. I don't think this problem is fixable." Frameworks that compile to
both help "a little", but "the operational burden of running and debugging two systems is going to be very high".
He also rejects two claims made for Lambda: that streaming is inherently lossy or approximate, and that it "beats the
CAP theorem" ("The CAP theorem, sadly, remains intact").

[Visual: one input log feeding two pipelines (batch and stream) with the same logic drawn twice; a "merge at query
time" box at the end.]

## 5. The concept, simply: one kitchen that can also replay yesterday's orders

**Analogy:** a kitchen cooks orders as they arrive. When the recipe changes, instead of building a second kitchen,
you keep every order slip for 30 days; a second shift of cooks remakes them all quickly with the new recipe, then
takes over.

**The alternative, in Kreps's steps:**
1. Use Kafka (or similar) to **retain the full log** you might need to reprocess, with multiple subscribers.
2. To reprocess, **start a second instance** of the stream job from the beginning of the retained data, writing to a
   **new output table**.
3. When it has caught up, **switch** the application to the new table.
4. **Stop the old job** and delete the old table.

"Maybe we could call this the **Kappa Architecture**, though it may be too simple of an idea to merit a Greek letter."

**[ours, summary]** Batch: high throughput, high latency, simple reruns. Stream: low latency, continuous output;
reruns by replay. Kappa: stream for both.

## 6. How the company applied it

As the essay describes LinkedIn's experience:
- Kreps was "involved in building out the real-time data processing infrastructure at LinkedIn using Kafka and
  Samza", and says LinkedIn went through "a number of rounds" of hybrid Hadoop/stream architectures.
- Reprocessing is easy with a log: a stream processor keeps an **offset** per partition, so "changing the consumer's
  position to go back and reprocess data is as simple as restarting the job with a different offset" (S3E04).
- Data can still be mirrored into Hadoop (HDFS) for analysis with tools like Hive; you just don't run reprocessing
  there.
- Keeping both output tables briefly allows comparing versions (e.g. an A/B test) before switching.

## 7. What it cost them

- **Storage for history.** Reprocessing N days means retaining N days of the log.
- **Bursty capacity [ours].** Replay jobs need extra parallelism to catch up quickly.
- **Two outputs for a while.** Switching tables needs care so readers don't see a half-built result.
- **It's an argument, not a proof [ours].** Some workloads (huge historical recomputations) may still fit batch tools
  better.

## 8. Use it yourself

When an interviewer's design has analytics or derived data:
1. Ask how fresh results must be (seconds? hours?).
2. If seconds: stream processing on a retained log; reprocess by replaying into a new output.
3. If hours: batch may be simpler.
4. Avoid writing the same logic twice unless you must; say why.

## 9. Recap card and "did it stick?"

**Recap:** Lambda runs batch and stream side by side with logic written twice; Kappa uses one stream system and
reprocesses by replaying a retained log into a new output, then switching.

1. What does Kreps think is "not fixable" about Lambda? *(Answer: keeping two codebases in two distributed systems
   producing the same results.)*
2. How does Kappa reprocess after a code change? *(Answer: start a second job from the start of the retained log,
   write to a new table, switch when caught up.)*
3. What makes replay easy in Kafka? *(Answer: consumers track their own offsets; restart from an earlier offset.)*

## 10. Sources and "as of"

- Jay Kreps, "Questioning the Lambda Architecture", O'Reilly Radar, 2 Jul 2014.
  https://www.oreilly.com/radar/questioning-the-lambda-architecture/
- **As of:** Jul 2014.
- The kitchen analogy, the summary and section 7's marked points are **[ours]**.

---

## Checklist (promotion)

- [ ] A person re-reads the essay and records: Lambda definition; what's good (immutable input, reprocessing); what's
      bad (two codebases, ops burden, abstraction limits); rejected claims (lossy streams, CAP); Kappa steps; 30-day
      example; Kafka/Samza at LinkedIn; offsets; HDFS mirroring; "LinkedIn keeps more than a petabyte of Kafka storage online"
      (sentence confirmed in the fetched text on 2026-12-17).
- [ ] Record S6E09's new anchor in the Sources file (it was a GAP).
- [ ] Move S6E09 from the Backlog into Season 6.
