# S4E04: "How do you number a billion tweets?"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 4, Study link:** P3 Data.
**Concept:** unique ID generation across many machines without coordination.
**Concept ID:** `id-generation`.
**Anchor:** Twitter, Snowflake README (GitHub `twitter-archive/snowflake`, branch `snowflake-2010`)
(READ, Sources file row S4E04; re-opened 2026-12-17). Instagram's ID scheme is only LISTED in the Sources
file and is **not** used here. Anything marked **[ours]** is our own arithmetic.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. The hook says "a billion tweets" as
> a figure of speech; the README gives no tweet counts. Keep it that way or rephrase.

---

## 1. Hook

Every new post needs a number that no other post will ever have. On one database, that's easy: the
database counts 1, 2, 3. Now spread writes over many machines in several data centres, all creating posts
at once, with none of them allowed to stop and ask the others. Who hands out the next number?

## 2. The scale (stat callouts)

| | |
|---|---|
| **64 bits** | the ID must fit under 64 bits |
| **10,000+** | IDs per second per process, at minimum |
| **2 ms** | target response time (plus network latency) |
| **1,024** | machines the 10-bit machine ID allows |

*Source: Snowflake README (2010 branch).*

## 3. The naive approach

"Let the database auto-increment: 1, 2, 3, …" Or: "Use random 128-bit UUIDs."

[Diagram: several Application Service boxes all calling one "next number" Relational DB.]

## 4. Where it breaks

The README gives the reasons:
- Twitter was moving from MySQL to Cassandra, and "there is no sequential id generation facility in
  Cassandra, nor should there be."
- **Uncoordinated:** "machines generating ids should not have to coordinate with each other", for high
  availability within and across data centres. **[ours]** One central counter is a single point of
  failure and a bottleneck.
- **Roughly time ordered and directly sortable:** many API calls look things up "since this id", so IDs
  must sort by time *without loading the objects*.
- **Compact:** "many otherwise reasonable solutions … require 128bit numbers"; Twitter needed **under 64
  bits**. Random UUIDs are 128 bits and don't sort by time.

## 5. The concept, simply: build the number from parts

**Analogy:** a ticket printed with *the time*, *the counter number*, and *that counter's own running
count*. Two counters can print at the same moment without talking, because their counter numbers
differ. Sort the tickets and they come out roughly in time order.

**The Snowflake layout (from the README):**

| Part | Bits | What it gives |
|---|---|---|
| Time (milliseconds, custom epoch) | 41 | about **69 years** of time |
| Machine ID (configured) | 10 | up to **1,024** machines |
| Sequence | 12 | **4,096** IDs per machine before it rolls over (protected within the same ms) |

**[ours]** 41 + 10 + 12 = 63 bits, which fits in a signed 64-bit integer. In theory, one machine can mint
up to 4,096 IDs per millisecond, about 4 million per second, far above the 10,000-per-second minimum.

[Visual: a 64-bit strip lights up section by section: time, machine, sequence. Two machines mint IDs in
the same millisecond; the machine bits differ, so no clash.]

## 6. How the company applied it

As the README describes Snowflake:
- A network service (a **Thrift server written in Scala**) that hands out IDs.
- IDs are **k-sorted**: ordered by time "within a reasonable bound", promising 1 second and "shooting for
  10's of ms".
- **The clock matters.** Use NTP to keep clocks accurate. Snowflake "protects from non-monotonic clocks":
  if a clock moves backwards, "snowflake will refuse to generate ids until a time that is after the last
  time we generated an id". Better still, run NTP in a mode that never moves the clock backwards.

[Visual: a clock jumps back by 3 ms; the ID machine shows a pause sign until the clock passes the last
timestamp used.]

## 7. What it cost them

- **Only roughly ordered.** Two IDs made a few milliseconds apart on different machines may sort in either
  order. The README accepts this because, with many asynchronous operations, they "already don't guarantee
  in-order delivery".
- **Dependence on clocks.** A clock that runs backwards stops ID generation on that machine until time
  catches up.
- **Machine IDs must be assigned [ours].** Ten bits means someone must give each generator a unique number
  and never reuse one by accident.
- **IDs leak time [ours].** Anyone can read roughly when an object was created from its ID.

## 8. Use it yourself

When an interviewer's design needs unique IDs across shards:
1. Rule out a central counter (bottleneck, single point of failure) unless scale is small.
2. Compare UUIDs (no coordination, 128 bits, no time order) with Snowflake-style IDs (64 bits, time
   ordered, needs machine IDs and sane clocks).
3. Say what you do when a clock goes backwards.

**Canvas link:** an "ID service" Application Service beside the writers.

## 9. Recap card and "did it stick?"

**Recap:** time + machine + sequence gives unique, roughly time-ordered 64-bit IDs without coordination,
as long as clocks don't run backwards.

1. How many bits does Snowflake use for the timestamp? *(Answer: 41.)*
2. What does Snowflake do if the system clock moves backwards? *(Answer: refuses to generate IDs until
   the clock passes the last time it used.)*
3. Why not just use random 128-bit UUIDs? *(Answer: Twitter needed IDs under 64 bits that sort by time.)*

## 10. Sources and "as of"

- Twitter, Snowflake README, `snowflake-2010` branch (archived).
  https://github.com/twitter-archive/snowflake/tree/snowflake-2010
- **As of:** 2010 (archived branch); read 17 Dec 2026.
- The bit arithmetic, the ticket analogy and the last two costs are **[ours]**.
- Simplified, based on public sources, as of 2010.

---

## Checklist

- [ ] Every claim re-traced to the README (MySQL → Cassandra; 10k ids/s/process; 2 ms; uncoordinated;
      k-sorted within 1 s, aiming for tens of ms; under 64 bits; Scala Thrift server; 41/10/12 bits;
      69 years; 1,024 machines; 4,096 sequence; refuses on backwards clocks; NTP advice).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
