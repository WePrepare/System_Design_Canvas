# S5E03: "Stop calling the thing that's down"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 5, Study link:** P6 Reliability and operations.
**Concept:** circuit breakers, bulkheads, timeouts and fallbacks: stopping one failing dependency from
taking everything down.
**Concept ID:** none in `concepts.json` yet. Proposed: `circuit-breakers`. Related: `reliability-observability`.
**Anchor:** Netflix Hystrix wiki, "Home" and "How it Works" pages (GitHub `Netflix/Hystrix`) (READ, Sources
file row S5E03; re-opened 2026-12-17). The wiki is undated; it describes Hystrix's history from 2011.
Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. Hystrix itself was later put into
> maintenance mode by Netflix; if you mention it, cite the repo's own notice, which was not checked here.

---

## 1. Hook

A streaming app's home page calls thirty back-end services: recommendations, ratings, artwork, your
watch history. One of them, say ratings, starts answering in 30 seconds instead of 30 milliseconds. A few
seconds later the *whole* home page is down, for everyone. Ratings were a small thing. How did they take
out everything?

## 2. The scale (stat callouts)

| | |
|---|---|
| **99.99%^30 = 99.7%** | uptime if you depend on 30 services that are each 99.99% up |
| **3,000,000** | failures in every 1 billion requests at 99.7% |
| **2+ hours** | of downtime a month, "even if all dependencies have excellent uptime" |
| **tens of billions** | thread-isolated calls through Hystrix at Netflix every day |

*Source: Hystrix wiki. The first three figures are the wiki's own worked example.*

## 3. The naive approach

"Call each dependency directly from the request thread and wait for the answer."

[Diagram: Client -> API (Application Service) -> 30 small service boxes, all on the same thread pool.]

## 4. Where it breaks

As the wiki describes it:
- "When one of many backend systems becomes latent it can block the entire user request."
- "With high volume traffic a single backend dependency becoming latent can cause all resources to become
  saturated in seconds on all servers."
- Slowness is worse than failure: it "backs up queues, threads, and other system resources causing even
  more cascading failures across the system."

**[ours]** Every request waiting on the slow ratings service holds a thread. Threads run out. Now
requests that don't even need ratings have no thread to run on.

[Visual: the thread pool as a row of seats; requests to ratings sit down and never get up; soon every seat
is taken and new requests queue outside.]

## 5. The concept, simply: fuses, bulkheads and a plan B

**Analogy:** a house's electrics. Each room has its own **fuse** (circuit breaker): when a heater shorts,
its fuse trips and the rest of the house stays lit. Ships have **bulkheads**: watertight walls so one
leak floods one compartment, not the ship. And when the heater's out, you put on a jumper (**fallback**).

**The pieces [from the wiki, summarised]:**
- **Timeouts:** never wait forever.
- **Bulkheads (isolation):** give each dependency its own small thread pool or semaphore, so it can only
  use up its own share.
- **Circuit breaker:** watch success and failure; when too many fail, stop calling for a while.
- **Fallback:** a default answer (cached, empty, or simpler) instead of an error.
- **Fail fast** and shed load instead of queueing.

**The breaker's states:** CLOSED (calls flow) → too many errors → OPEN (calls skipped, fallback used) →
after a sleep window, HALF-OPEN (let one call through) → success closes it, failure re-opens it.

[Visual: the house with room fuses; one trips; the house stays lit. Then the three-state diagram.]

## 6. How the company applied it

As the wiki describes Hystrix:
- **History:** began in **2011** as resilience work by the Netflix API team; adopted by many Netflix teams
  in 2012. "Today tens of billions of thread-isolated, and hundreds of billions of semaphore-isolated calls
  are executed via Hystrix every day at Netflix."
- **Design principles:** prevent any single dependency from using up all container (e.g. Tomcat) threads;
  shed load and fail fast instead of queueing; provide fallbacks; isolate with **bulkhead, swimlane and
  circuit breaker** patterns; near real-time metrics; change settings live.
- **Circuit breaker logic:** if the request volume passes a threshold **and** the error percentage exceeds
  a threshold, the breaker goes from CLOSED to OPEN and "short-circuits all requests". After a sleep
  window, "the next single request is let through" (HALF-OPEN); failure re-opens it, success closes it.
- **Fallback whenever anything goes wrong:** an exception, an open circuit, a full thread pool or
  semaphore, or a timeout.
- **Cost-aware:** thread isolation adds overhead; for very low-latency calls (e.g. in-memory caches) the
  wiki suggests semaphores instead, which give most of the benefit without timeouts.

[Visual: the API with one small thread pool per dependency; the ratings pool fills and its breaker opens;
home pages keep loading with "ratings unavailable".]

## 7. What it cost them

- **Overhead on every call.** The wiki measures Hystrix's own cost and calls it "acceptable for most Netflix
  use cases", not free.
- **Fallbacks must be designed [ours].** Each dependency needs a sensible "plan B", which is product work.
- **Thresholds are tuning work [ours].** Too sensitive and breakers trip on noise; too lax and they trip
  too late.

## 8. Use it yourself

When an interviewer's design has a service calling several others:
1. Put a timeout on each call (S5E02).
2. Isolate each dependency (its own pool or concurrency limit).
3. Add a circuit breaker with a fallback, and say what the user sees when it's open.
4. Say how you'd notice: per-dependency error and latency metrics.

## 9. Recap card and "did it stick?"

**Recap:** slowness spreads by eating shared resources. Isolate each dependency, time out, trip a breaker
when errors climb, and serve a fallback.

1. If you depend on 30 services each 99.99% up, about how available are you at best? *(Answer: about 99.7%.)*
2. What happens in the HALF-OPEN state? *(Answer: one request is let through to test the dependency.)*
3. What is a bulkhead in software? *(Answer: a separate, limited pool of threads or permits per dependency.)*

## 10. Sources and "as of"

- Netflix, Hystrix wiki: "Home" and "How it Works", GitHub, read 17 Dec 2026.
  https://github.com/Netflix/Hystrix/wiki and https://github.com/Netflix/Hystrix/wiki/How-it-Works
- **As of:** the wiki as read on 17 Dec 2026 (undated; history from 2011).
- The fuse and bulkhead analogies are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] Every claim re-traced to the wiki (2011, 2012; tens/hundreds of billions per day; the 30-service
      example and its three lines; latent dependency saturating resources; design principles; circuit
      breaker volume + error thresholds, OPEN, sleep window, HALF-OPEN; fallback triggers; semaphore note).
- [ ] Check the repo's current status notice before publishing.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
