# S5E05: "When 25 million fans tap at once"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 5, Study link:** P6 Reliability and operations.
**Concept:** traffic spikes: pre-scaling vs autoscaling, and load testing ("game days").
**Concept ID:** `reliability-observability`. Related: `backpressure`.
**Anchor:** Gaurav Kamboj (Hotstar), "Scaling hotstar.com for 25 million concurrent viewers", AWS re:Invent
2019, session CMY302, slide deck (READ, Sources file row S5E05; re-opened 2026-12-17). Most slides are
pictures; on 2026-12-17 they were **rendered and read as images**, which recovered the bullets of the
"Why we don't use auto scaling" slide that the Sources file marked as not extractable. It is a **slide
deck**: the spoken explanation is not available, so every point below is a slide's own words or labelled
**[ours]**.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. Correction from the Sources file
> applies: 25.3M was the **2019 World Cup, India v New Zealand**, not IPL. IPL 2019 final was 18.6M.

---

## 1. Hook

India needs runs. The match goes down to the wire, and a push notification goes out: "India batting:
tune in now". Within a minute, a million more people press Play. Then another million. Your servers take
about a minute just to start. How do you get ahead of a crowd that grows faster than machines can boot?

## 2. The scale (stat callouts)

| | |
|---|---|
| **25.3 million** | concurrent viewers: World Cup, India v New Zealand (2019) |
| **18.6 million** | IPL 2019 final, for comparison |
| **1M+ per minute** | growth rate of viewers |
| **~1 minute** | application boot-up time, against a **90-second** reaction time |

*Source: Hotstar slides, AWS re:Invent 2019.*

## 3. The naive approach

"Turn on autoscaling. When CPU goes up, the cloud adds servers."

[Diagram, from the deck's own load-test slide: Internet / CDN -> Load Balancer -> Auto Scaling Group ->
EC2 instances.]

## 4. Where it breaks

The deck's "Race against time" slide: **1M+ growth rate per minute**; **~minute application boot-up time**;
**90 seconds reaction time**; **push notifications**; **fully baked AMIs**.

**[ours, reading those bullets together]:** if viewers grow by a million a minute and a new server takes
about a minute to boot, a scaler that waits to *see* the load is always a minute or more behind, and a push
notification can send a wave faster than any scaler reacts.

The deck's slide **"Why we don't use auto scaling"** lists:
- Insufficient capacity errors
- Single instance type per auto scaling group (ASG)
- Step size of ASG
- Retries and exponential backoff
- Game of (availability) zones

[Keep these as the slide's bullets. Don't expand each into a full explanation: the talk's spoken detail
isn't available. One neutral sentence of [ours] gloss each is fine if clearly labelled.]

[Visual: the deck's concurrency chart redrawn: Day one peaks at 13.9M while New Zealand bat; Day two
climbs to 16.2M, then to 25.3M while India bat. A "new servers booting" bar lags behind the curve.]

## 5. The concept, simply: scale *before* the crowd, and practise the crowd

**Analogy:** a stadium doesn't open extra gates when the queue is already around the block. It opens them
before kick-off, based on tickets sold, and it runs a full evacuation drill before the season.

**The ideas [ours, summary]:**
- **Reactive autoscaling** adds capacity after a metric rises. Fine for slow, smooth growth.
- **Pre-scaling (pre-warming)** adds capacity *before* an expected event.
- **Scale on the real signal:** for streaming, the number of concurrent viewers or requests, not CPU.
- **Load testing / game days:** generate the expected crowd yourself and find what breaks first.

## 6. How the company applied it

As the slides describe it:

- **"Battle-tested scaling strategy":**
  - **Pre-warm infra before match time.**
  - **Scale up based on request count or platform concurrency.**
  - **Proactive automated scale up based on concurrency.**
  - **EC2 Spot Fleet: diversified instance types.**
- **"Game Day: face the real game before actual game."** A load-generation setup across four AWS regions
  (us-east-1, us-west-1, eu-west-1, eu-west-2) sends traffic through the Internet/CDN to the platform.
- **"Ingredients of actual chaos"** they simulate: push notification; **tsunami traffic**; delayed scale-up;
  bandwidth constraints; increased latency; network failures (CDN).
- **"What are we looking for?":** the breaking point of each system; the "death wave"; bottlenecks and
  choke points; undiscovered issues and hidden patterns; failures at network and application level.
- **Key takeaways (closing slide):** prepare for failures; understand your user journey; it's okay to
  degrade gracefully (S5E06).

[Visual: four load-generator regions fire a synthetic crowd at the platform; one component turns red
first ("breaking point"); the team notes it before match day.]

## 7. What it cost them

- **Paying for idle capacity [ours].** Pre-warming means running servers before viewers arrive.
- **Rehearsal is a project of its own.** A multi-region load generator and planned chaos are engineering
  work that a smaller service would skip.
- **Prediction can be wrong [ours].** Pre-scaling depends on knowing when the spike comes; a surprise
  still needs fast reaction and graceful degradation.

## 8. Use it yourself

When an interviewer's system has predictable spikes (sales, launches, live events):
1. Say you'll pre-scale ahead of the event, based on forecasts.
2. Scale on a business signal (concurrent users, requests), not only CPU.
3. Load-test to the expected peak and beyond, and find the first bottleneck.
4. Have a degrade plan for when the spike beats the forecast.

## 9. Recap card and "did it stick?"

**Recap:** when traffic grows faster than servers boot, reactive autoscaling is too late. Pre-warm, scale
on concurrency, and rehearse the spike.

1. Which match set Hotstar's 25.3M record? *(Answer: 2019 World Cup, India v New Zealand.)*
2. Name two reasons on Hotstar's "Why we don't use auto scaling" slide. *(Answer: any two of: insufficient
   capacity errors; single instance type per ASG; step size of ASG; retries and exponential backoff;
   availability zones.)*
3. Viewers grow by 1 million a minute; servers take 1 minute to boot; each server handles 10,000 viewers.
   How many servers must already be booting when growth starts, just to keep up for the next minute?
   *(Answer: about 100. A practice question.)*

## 10. Sources and "as of"

- Gaurav Kamboj, "Scaling hotstar.com for 25 million concurrent viewers", AWS re:Invent 2019 (CMY302).
  https://d1.awsstatic.com/events/reinvent/2019/Scaling_Hotstar.com_for_25_million_concurrent_viewers_CMY302.pdf
- **As of:** 2019.
- The stadium analogy, the reading of the "Race against time" bullets and the practice question are **[ours]**.
- Simplified, based on public sources, as of 2019.

---

## Checklist

- [ ] Every figure and bullet re-read on the slides (25.3M; 18.6M; 13.9M and 16.2M; 1M+/min; ~1 min boot;
      90 s; the five "Why we don't use auto scaling" bullets; four scaling-strategy bullets; four load-test
      regions; chaos ingredients; what we look for; key takeaways).
- [ ] Sources file row S5E05: the autoscaling slide's bullets are now recorded (read as images).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
