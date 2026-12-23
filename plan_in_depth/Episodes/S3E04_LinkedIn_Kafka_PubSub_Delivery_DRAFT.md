# S3E04: "One message, many listeners"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion.** Built on
LinkedIn's **original Kafka paper**, read in full on 2026-12-17 (the copy read is byte-identical to Microsoft
Research's). The plan's original anchor, "The Log" (Jay Kreps, 16 Dec 2013), was recovered from the Internet
Archive on 2026-12-18 and added as a second source. A person must re-read both, record the claims and approve.
**Review pack:** [Backlog_Review_Pack.md](Backlog_Review_Pack.md#s3e04).
**Season 3, Study link:** P4 Async and messaging.
**Concept:** publish/subscribe, logs vs queues, consumer groups, and delivery guarantees (at-least-once,
ordering).
**Concept ID:** `event-streaming`. Related: `message-queues` (S3E03), `idempotency` (S5E04).
**Anchor:** Jay Kreps, Neha Narkhede and Jun Rao (LinkedIn), "Kafka: a Distributed Messaging System for Log
Processing", NetDB '11, 12 Jun 2011. Second source: Jay Kreps, "The Log: What every software engineer should know
about real-time data's unifying abstraction", LinkedIn Engineering, **16 Dec 2013**. Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. S3E03 introduced queues using Zomato.
> This episode is about how a log-based system delivers, and what it promises.

---

## 1. Hook

Every click on LinkedIn produces a tiny record. The search team wants it now. The ads team wants it now. The
data warehouse wants it tonight. If each team built its own pipe, there'd be a tangle of pipes. What if every
record went into one place, and every team read from it at its own speed?

## 2. The scale (stat callouts)

| | |
|---|---|
| **hundreds of gigabytes** | of new data a day through Kafka at LinkedIn (2011) |
| **a few seconds** | the delay LinkedIn's real-time uses needed |
| **typically 7 days** | how long a message is kept, whether or not it's been read |
| **1 GB** | approximate size of each log segment file |

*Source: Kafka paper, NetDB 2011.*

## 3. The naive approach

"Use a classic message queue: the broker pushes each message to a consumer, tracks what each consumer has
acknowledged, and deletes messages once they're consumed."

[Diagram: producers -> a Message Queue node -> consumers; the queue holds a small, short-lived buffer.]

## 4. Where it breaks

The paper explains why traditional messaging systems didn't fit LinkedIn's log data:
- Delivery guarantees like per-message acknowledgement and transactions "are often overkill for collecting log
  data"; "losing a few pageview events occasionally is certainly not the end of the world".
- Many systems need "a full TCP/IP roundtrip" per message, too slow for the volume.
- They're "weak in distributed support", with no easy way to partition across machines.
- They "assume near immediate consumption", so performance suffers when unconsumed messages pile up (e.g. a
  warehouse load that runs nightly).
- **Push** models can flood a consumer; LinkedIn found **pull** better, so "each consumer can retrieve the
  messages at the maximum rate it can sustain".

## 5. The concept, simply: a shared diary that everyone reads at their own pace

**Analogy:** a ship's logbook. Entries are only ever added at the end. Each crew member keeps a bookmark and
reads from where they left off: some read every minute, some once a day. The logbook doesn't care who has read
what; old pages are archived after a week.

**The ideas (from the paper):**
- **Topics and partitions:** messages go to a topic, split into partitions spread across brokers.
- **A partition is an append-only log;** messages are addressed by **offset**, not by ID.
- **Consumers pull** and track their own position; brokers are **stateless** about consumers.
- **Consumer groups:** within a group, each message goes to one consumer (work sharing); **different groups each
  get every message** (pub/sub).
- **Retention by time** (typically 7 days), so consumers can **rewind** and re-read after a bug.

[Visual: one log with three bookmarks (search, ads, warehouse) at different positions; new entries append on the
right; a bookmark jumps back to re-read.]

## 6. How the company applied it

As the paper describes Kafka at LinkedIn:
- Producers publish to topics; brokers store partitions as sets of ~1 GB **segment files**; consumers **pull**.
- **Efficiency:** simple storage; no per-message index; batching; and the OS `sendfile` API to send bytes from
  file to socket, avoiding "2 of the copies and 1 system call".
- **Stateless broker:** consumers track their own consumption; messages are deleted by a time-based retention
  policy, which "works well in practice".
- **Consumer groups** with **a partition as the smallest unit of parallelism**: each partition is read by one
  consumer in a group at a time, avoiding locking between consumers.
- **One system for online and offline:** "It greatly simplifies our infrastructure, since we can exploit a single
  piece of software for both online and offline consumption of the log data of all types."

**Two years later, in "The Log" (Kreps, 16 Dec 2013),** the same idea as a general pattern:
- "Records are appended to the end of the log, and reads proceed left-to-right. Each entry is assigned a unique
  sequential log entry number."
- The log is "a buffer that makes data production asynchronous from data consumption": "a subscribing system can
  crash or go down for maintenance and catch up when it comes back: the subscriber consumes at a pace it
  controls."
- Why he says "log" and not "pub sub": two systems "promising publish-subscribe" can "guarantee very different
  things".

**Delivery guarantees, in the paper's words:**
- "Kafka only guarantees **at-least-once** delivery." Exactly-once "typically requires two-phase commits and is
  not necessary for our applications."
- After a consumer crash, its replacement "may get some duplicate messages"; applications that care must
  **de-duplicate** using offsets or a unique key in the message (S5E04).
- "Messages from a single partition are delivered to a consumer **in order**", but there's no ordering across
  partitions.

## 7. What it cost them

- **Duplicates are the consumer's problem.** At-least-once means handlers must be idempotent.
- **Order only per partition.** Anything that must be ordered has to share a partition (choose the key carefully)
  **[ours, from the guarantee]**.
- **Deletion by time, not by consumption.** A consumer that falls more than the retention period behind loses
  data **[ours, from the 7-day policy]**.

## 8. Use it yourself

When an interviewer's design has many consumers of the same events:
1. Use a log (Kafka-like) with topics and partitions.
2. Say the partition key and what order you get.
3. Say the delivery guarantee (usually at-least-once) and how consumers de-duplicate.
4. Use consumer groups for scale and separate groups for separate uses.

**Canvas link:** Event Stream (Kafka-like log) node vs Message Queue node.

## 9. Recap card and "did it stick?"

**Recap:** an append-only, partitioned log; consumers pull and track offsets; groups share work; every group
sees every message; at-least-once, ordered per partition.

1. Why did LinkedIn choose pull over push? *(Answer: each consumer reads at the rate it can sustain, isn't
   flooded, and can rewind.)*
2. What delivery guarantee does Kafka give, per the paper? *(Answer: at-least-once.)*
3. Two consumers in the same group: does each get every message? *(Answer: no; each message goes to one
   consumer in a group. Different groups each get all messages.)*

## 10. Sources and "as of"

- J. Kreps, N. Narkhede and J. Rao, "Kafka: a Distributed Messaging System for Log Processing", NetDB '11,
  12 Jun 2011. https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf
- J. Kreps, "The Log: What every software engineer should know about real-time data's unifying abstraction",
  LinkedIn Engineering, 16 Dec 2013. Archived copy read on 2026-12-18:
  https://web.archive.org/web/20150203061524/http://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying
- **As of:** June 2011 (paper), Dec 2013 ("The Log"). Kafka has added much since (replication, exactly-once options).
- The logbook analogy and section 7's last two points are **[ours]**.
- Simplified, based on public sources, as of 2011.

---

## Checklist (promotion)

- [ ] A person opens the archived "The Log" and records: appended to the end, read left-to-right, sequential entry
      numbers; the log as a buffer so a subscriber "can crash or go down for maintenance and catch up"; why he says
      "log" and not "pub sub".
- [ ] A person re-reads the paper (link in section 10) and records: hundreds of GB/day; few-seconds latency need;
      critique of traditional messaging; pull; topics/partitions/brokers; offsets; ~1 GB segments; sendfile;
      stateless broker; 7-day retention; rewind; consumer groups; at-least-once; order per partition.
- [ ] Approve the two sources: the Kafka paper plus "The Log" (the plan's original).
- [ ] Move S3E04 from the Backlog into Season 3.
