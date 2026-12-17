# S4E06: "Building a feed for millions of followers"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion, with a new anchor.** The planned
source (Twitter's "Timelines at Scale" talk) is a video; only its summary page could be read, and the circulating
figures are secondary. This draft uses a **primary research paper from Yahoo! Research** on exactly this
problem, read in full on 2026-12-17, plus one line from Instagram's 2011 post. A person must re-read them,
record the claims and approve the anchor change.
**Season 4, Study link:** P3 Data.
**Concept:** fan-out and feed generation: push (fan-out on write) vs pull (fan-out on read), and hybrids.
**Concept ID:** `fan-out`.
**Anchors:**
- Silberstein, Terrace, Cooper and Ramakrishnan, "Feeding Frenzy: Selectively Materializing Users' Event Feeds",
  SIGMOD 2010 (Yahoo! Research and Princeton).
- Instagram Engineering, "What Powers Instagram…", 2 Dec 2011 (one line on feed fan-out).
Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. Do **not** use the "150M users / 300K QPS"
> or "celebrity threshold" figures from third-party summaries of Twitter's talk. The paper's own Twitter
> example (4.6 million followers, March 2010) is fine because the paper states it, but attribute it to the paper.

---

## 1. Hook

You open your feed. It shows the latest posts from the 300 people you follow, already merged and sorted.
Somebody had to do that merge: either when each of those 300 people posted, or right now, as you open the app.
Which one is cheaper? It depends on who's posting, and who's reading.

## 2. The scale (stat callouts)

| | |
|---|---|
| **4.6 million** | followers one Twitter user's updates went to (March 2010, cited in the paper) |
| **tens of GB → 3 TB** | Digg's stored data after materialising a feed feature (cited in the paper) |
| **2** | basic strategies: push and pull |
| **1 ratio** | decides each case: how often a producer posts vs how often a consumer reads |

*Source: Feeding Frenzy, SIGMOD 2010.*

## 3. The naive approach

Either:
- **Pull:** when you open the app, fetch the latest posts from everyone you follow and merge them. Or
- **Push:** when someone posts, copy the post into every follower's feed right away.

[Diagram: pull = Client -> Feed service -> many producer stores at read time. Push = Producer -> fan-out
workers -> millions of per-user feed boxes.]

## 4. Where it breaks

As the paper explains:
- "The wide fanout of popular streams (those with many followers) and high skew (fanout and update rates vary
  widely) make it difficult to scale such applications."
- **Push** for a producer with millions of followers means millions of writes per post.
- **Pull** for a user who follows many active producers means many reads every time they open the app.
- Users expect feeds to "load fast", which pushes teams toward heavy materialisation, with "associated high
  capital and operations expenditure" (e.g. Digg's growth to 3 TB).

## 5. The concept, simply: deliver to the doorstep, or keep it at the shop

**Analogy:** a newspaper. **Push** is home delivery: a copy to every subscriber's door, every morning. Cheap to
read (it's already there), expensive for a paper with millions of subscribers. **Pull** is buying at the shop:
nothing is sent, but the reader does the walking every time.

**The paper's insight:** don't pick one strategy for everybody. For **each producer–consumer pair**, compare the
producer's **update rate** with the consumer's **view rate**:
- Producer posts rarely, consumer reads often → **push** (materialise it in advance).
- Producer posts very often (or has huge fan-out), consumer reads rarely → **pull** at read time.
"We can minimize global cost by making local decisions about each producer/consumer pair."

[Visual: a grid of producers and consumers; each pair is coloured push or pull by the ratio; a celebrity row
is mostly pull, a quiet friend's row mostly push.]

## 6. How the companies applied it

**Yahoo! Research (paper):**
- Models feeds as a **view materialisation** problem: "push" = events pushed to materialised per-consumer
  feeds; "pull" = events pulled from a per-producer store at query time.
- Built on Yahoo!'s web-scale database **PNUTS**, their experiments show "this hybrid strategy results in the
  lowest system load (and hence improves scalability) under a variety of workloads".
- Notes Facebook "reportedly employs different feed materialization strategies for wide-fanout users like bands
  and politicians" than for most users. *[The paper says "reportedly"; keep that word.]*

**Instagram (2011 post):** "We also do our feed fan-out in Gearman" (a task queue), "so posting is as responsive
for a new user as it is for a user with many followers." **[ours]** That's push, done asynchronously, so the
poster never waits for the fan-out (S3E03).

## 7. What it cost them

- **Complexity.** A hybrid needs per-pair decisions and both code paths **[ours]**.
- **Storage.** Push materialises copies for every follower (Digg's tens of GB to 3 TB).
- **Freshness vs cost.** Pull is always fresh but slow to assemble; push is fast to read but does work for posts
  nobody may read **[ours]**.

## 8. Use it yourself

When an interviewer says "design a news feed":
1. Name push (fan-out on write) and pull (fan-out on read).
2. Point out the skew: celebrities vs ordinary users.
3. Propose a hybrid: push for most producers, pull for very high fan-out or very active producers, merged at read
   time; do push fan-out asynchronously.
4. Cache the top of each feed; only "most recent" events matter.

**Canvas link:** Application Service (fan-out workers) -> Message Queue -> per-user feed Cache; plus a read path
that merges celebrity posts.

## 9. Recap card and "did it stick?"

**Recap:** push copies posts into followers' feeds; pull assembles feeds on read. Decide per pair by comparing
how often the producer posts with how often the consumer reads; hybrids cost least overall.

1. What two rates does the Feeding Frenzy paper compare? *(Answer: the producer's update rate and the consumer's
   view rate.)*
2. Why is pure push bad for a user with millions of followers? *(Answer: each post means millions of writes.)*
3. How did Instagram keep posting fast despite fan-out? *(Answer: fan-out ran asynchronously in a task queue,
   Gearman.)*

## 10. Sources and "as of"

- A. Silberstein, J. Terrace, B. F. Cooper and R. Ramakrishnan, "Feeding Frenzy: Selectively Materializing Users'
  Event Feeds", SIGMOD 2010. Read at http://jeffterrace.com/docs/feeding-frenzy-sigmod10-web.pdf (an author's
  copy).
- Instagram Engineering, "What Powers Instagram: Hundreds of Instances, Dozens of Technologies", 2 Dec 2011.
- **As of:** 2010 and 2011.
- The newspaper analogy and section 7's marked points are **[ours]**.
- Simplified, based on public sources.

---

## Checklist (promotion)

- [ ] A person re-reads the paper and records: push/pull definitions; per-pair update-rate vs view-rate rule;
      hybrid lowest load on PNUTS; 4.6M followers (Mar 2010); Digg tens of GB → 3 TB; Facebook "reportedly".
- [ ] Approve the anchor change (Twitter talk → Yahoo! Research paper + Instagram).
- [ ] Move S4E06 from the Backlog into Season 4.
