# S6E06: "What if a whole region goes dark?"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion.** The post was opened and read in
full on 2026-12-17 (Medium repost of the Netflix Tech Blog). **Date confirmed on
2026-12-18:** the original page on techblog.netflix.com, read from the Internet Archive, is headed "Monday,
December 2, 2013". (The Medium repost's "Feb 12, 2013" is wrong; the post itself mentions June 2013.) A person
must re-read and approve.
**Review pack:** [Backlog_Review_Pack.md](Backlog_Review_Pack.md#s6e06).
**Season 6, Study link:** P5 Distributed systems theory.
**Concept:** multi-region active-active and disaster recovery: routing, asynchronous replication, cache
invalidation, and failover exercises.
**Concept ID:** `multi-region`.
**Anchor:** Ruslan Meshenberg, Naresh Gopalani and Luke Kosewski, "Active-Active for Multi-Regional Resiliency",
Netflix Technology Blog, **2 Dec 2013**. Anything marked **[ours]** is our own
explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

A cloud region is a group of data centres in one area. They rarely fail all at once. But "rarely" isn't
"never", and a bad deploy can break a service across a whole region in minutes. If all your users depend on
one region, its worst day is your worst day. How do you run a service so that a whole region can go dark and
viewers barely notice?

## 2. The scale (stat callouts)

| | |
|---|---|
| **99.99%** | Netflix's internal availability goal |
| **2** | US regions running active-active: US-East-1 (Virginia) and US-West-2 (Oregon) |
| **1 million / 500 ms** | records written in one region, all read successfully in the other 500 ms later (their test) |
| **24+ hours** | that most US traffic ran from US-West-2 alone in the "Chaos Kong" exercise |

*Source: Netflix Technology Blog, 2 Dec 2013.*

## 3. The naive approach

"One primary region serves everyone. A second region holds backups; if the first fails, we'll switch."
(Active-passive.)

[Diagram: users -> Region A (active, green); Region B (cold, grey) with a dashed "backup" arrow.]

## 4. Where it breaks

**[ours]** A cold standby is often untested and under-sized; when you finally switch, caches are empty, capacity
is short, and surprises appear at the worst time.

The post explains Netflix's motive: failure grows with both **scale** and **speed of change**; "if you're running at
scale and still pursuing high velocity — things will break all the time." Regional outages are "extremely unlikely,
but our pace of change sometimes breaks critical services in a region".

## 5. The concept, simply: two shops, both open

**Analogy:** a bakery chain with two kitchens in different cities, both baking every day and each serving half
the customers. If one kitchen floods, the other already knows the recipes and has warm ovens; it just needs to bake
more.

**Active-active rules (from the post):**
- **Services must be stateless**; "all data / state replication needs to [be] handled in data tier".
- Access resources **locally in-region** (S3, SQS…); "there should not be any cross-regional calls on user's call
  path".
- **Data replication should be asynchronous.**
- Normally, users are **geo-DNS routed** to the nearest region, roughly **50/50**; in a big outage, tools override
  DNS to send everyone to the healthy region.

## 6. How the company applied it

As the post describes it:
- **DNS steering:** UltraDNS for directional routing plus a **Route53** layer whose CNAMEs can be switched quickly;
  their open-source **Denominator** controls both. They avoided latency-based routing because it could move
  traffic unpredictably.
- **Zuul at the edge (S3E06)**, enhanced to: detect **mis-routed** requests so one device session doesn't span
  regions; declare a region in **failover mode**; and cap traffic, **shedding** anything above a maximum to protect
  services still scaling up or with cold caches.
- **Data in Cassandra**, which replicates asynchronously across regions; their test (1 million writes, read 500 ms
  later in the other region under production load) "gave us enough confidence".
- **Caches:** instead of multi-master Memcached, the **EvCache** client sends an **invalidation message via SQS** to
  the other region on each write, so the next read there recomputes or falls through to Cassandra.
- **Practise failure:** **Chaos Gorilla** (take out a whole availability zone), **Split-brain** (sever connectivity
  between regions), and **Chaos Kong** (shift most US traffic to one region; they ran US-West-2 for **over 24 hours**,
  then shifted back gradually). A real middle-tier failure was also handled by failing users over, restoring service
  "within a short time".

[Visual: a US map, two regions, users split 50/50 by DNS; Cassandra arrows replicating between them; one region
turns red and the DNS switch sends everyone west.]

## 7. What it cost them

- **More environments.** Deployment environments grew from four (Test/Prod × US-East/EU-West) to six with US-West.
- **Eventual consistency between regions.** Asynchronous replication means a short window where regions differ;
  they tested timeliness but note the test "wasn't exhaustive".
- **Capacity for the worst day [ours].** Each region must be able to take (nearly) all traffic, so you pay for spare
  capacity most of the time.
- **Unsolved problems:** the post lists partial failures ("dependencies responding slowly, or returning errors, but
  only some of the time") and automating failover decisions as next steps.

## 8. Use it yourself

When an interviewer asks "what if a region fails?":
1. Active-passive (cheaper, slower to recover) vs active-active (costlier, faster).
2. For active-active: stateless services, local resources, asynchronous replication, DNS steering, load shedding at the
   edge.
3. How caches stay correct across regions (invalidate on write).
4. How you prove it works: regular failover exercises.

## 9. Recap card and "did it stick?"

**Recap:** serve from several regions at once; keep services stateless and calls local; replicate data
asynchronously; steer with DNS; shed load during failover; practise it.

1. Name two rules Netflix set for active-active services. *(Answer: any two of: stateless; local resources only; no
   cross-region calls on the user path; asynchronous replication.)*
2. How did EvCache keep caches consistent across regions? *(Answer: on each write, it sent an invalidation via SQS to
   the other region.)*
3. What was Chaos Kong? *(Answer: an exercise shifting most traffic to one region to prove it could carry the load.)*

## 10. Sources and "as of"

- R. Meshenberg, N. Gopalani and L. Kosewski, "Active-Active for Multi-Regional Resiliency", Netflix Technology Blog,
  2 Dec 2013. Read at https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b
  Original page, archived (shows the date):
  https://web.archive.org/web/20140101202919/http://techblog.netflix.com/2013/12/active-active-for-multi-regional.html
- **As of:** 2 Dec 2013.
- The bakery analogy and section 7's marked point are **[ours]**.
- Simplified, based on public sources.

---

## Checklist (promotion)

- [ ] A person sees the date, "Monday, December 2, 2013", on the archived original (link in section 10).
- [ ] Records: 99.99% goal; US-East-1/US-West-2; four rules; 50/50 geo-DNS; UltraDNS + Route53 + Denominator; Zuul
      enhancements; Cassandra and the 1M/500 ms test; EvCache + SQS invalidation; Gorilla, Split-brain, Chaos Kong
      (24+ h); real failover; environments 4 → 6; next steps.
- [ ] Move S6E06 from the Backlog into Season 6.
