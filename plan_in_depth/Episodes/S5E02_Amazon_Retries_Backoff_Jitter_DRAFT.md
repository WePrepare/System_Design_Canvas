# S5E02: "Retrying makes it worse"

**Status:** draft v0, written 2026-12-17 (a person must re-open the sources and tick the checklist).
**Season 5, Study link:** P6 Reliability and operations.
**Concept:** timeouts, retries, exponential backoff and jitter.
**Concept ID:** none in `concepts.json` yet. Proposed: `retries-backoff`. Related: `backpressure`.
**Anchors (both READ; re-opened 2026-12-17):**
- Marc Brooker, "Exponential Backoff And Jitter", AWS Architecture Blog, **4 Mar 2015** (updated May 2023).
- Amazon Builders' Library, "Timeouts, retries, and backoff with jitter", published 5 Dec 2019.
Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

A server is struggling. Some requests fail. Every client does the sensible thing: try again. Now the
struggling server gets the original load *plus* all the retries, at the same moments. It falls over
completely. The cure made the illness worse. How do you retry without kicking a service that's down?

## 2. The scale (stat callouts)

| | |
|---|---|
| **243x** | extra load on a database when 5 layers each retry 3 times |
| **more than half** | fewer calls with jitter, for 100 contending clients in AWS's simulation |
| **0.1%** | an example "acceptable rate of false timeouts" used to pick a timeout |
| **3** | tools Amazon names: timeouts, retries, backoff (plus jitter) |

*Sources: AWS Architecture Blog (2015) and Builders' Library (2019).*

## 3. The naive approach

"If a call fails, retry it immediately. If it's slow, wait as long as it takes."

[Diagram: Client -> Service A -> Service B -> Service C -> Relational DB; every arrow has a "retry x3" badge.]

## 4. Where it breaks

As the Builders' Library explains:
- **Waiting forever holds resources.** A client waiting longer than usual keeps memory, threads and
  connections; enough of them and the server runs out.
- **"Retries are 'selfish.'"** A retrying client spends more of the server's time for a better chance of
  success. Fine when failures are rare; harmful under overload.
- **Retries multiply through layers.** A five-deep stack, each retrying three times, raises database load
  **243x** when the database starts failing, "making it unlikely to ever recover".
- **Synchronised retries come in waves.** "If errors are caused by load, retries can be ineffective if all
  clients retry at the same time."
- **Side effects.** A timeout doesn't prove the work didn't happen; retrying can do it twice (S5E04).

**[ours, arithmetic]:** 3 × 3 × 3 × 3 × 3 = 3⁵ = 243.

[Visual: one failing database; the retry counts at each layer multiply 3, 9, 27, 81, 243 as the dots
pile up.]

## 5. The concept, simply: knock, wait longer each time, and don't all knock at once

**Analogy:** a crowded shop door is stuck. If everyone pushes again every second, all at once, it never
opens. If each person waits a bit longer after each failed push, and *at a slightly random moment*, the
crowd spreads out and the door gets a chance.

**The tools [from the sources]:**
- **Timeout:** the most time a client waits. Amazon sets one "on any remote call", both connect and
  request. Pick it from the dependency's latency: choose an acceptable false-timeout rate (e.g. 0.1%) and
  use that percentile.
- **Retry:** try again for transient or partial failures, **at a single point in the stack** rather than
  at every layer.
- **Capped exponential backoff:** multiply the wait after each failure, up to a maximum.
- **Jitter:** add randomness to the wait, to "spread out the spikes to an approximately constant rate".

[Visual: two timelines. Backoff only: calls bunch into waves with silent gaps. Backoff + jitter: an even
trickle.]

## 6. How the company applied it

**The 2015 blog's simulation** (optimistic concurrency, many clients updating one row, simulated network
delay of 10 ms mean):
- Plain backoff "helps a small amount, but doesn't solve the problem": calls still arrive in clusters.
- **With jitter**, "the gaps are gone"; for 100 contending clients it cut calls by **more than half** and
  greatly improved completion time.
- Of the variants: "Full Jitter" and "Decorrelated Jitter" both win clearly; "Equal Jitter" is slower; no
  jitter is "the clear loser". The blog's conclusion: jittered backoff "should be considered a standard
  approach for remote clients".
- The 2023 update says most AWS SDKs now support exponential backoff and jitter in their standard or
  adaptive retry modes.

**The Builders' Library practices (2019):**
- Timeouts on every remote call, chosen from downstream latency metrics, with care that the timeout covers
  what you think it covers (it describes 20 ms timeouts firing after deployments because new TLS
  connections took longer).
- Retry at one layer; make APIs idempotent so retries are safe.
- Use jitter even for scheduled work, since periodic jobs (cron) cause bursts too.

## 7. What it cost them

- **Slower success for some calls [ours].** Backoff deliberately makes an individual retry wait longer.
- **Timeouts are a guess.** "Setting a timeout too high reduces its usefulness"; too low causes needless
  retries and can turn "small backend latency" into a complete outage.
- **It doesn't remove the root problem.** The blog notes jitter doesn't change the N² nature of contention;
  it reduces work "at reasonable levels of contention".

## 8. Use it yourself

When an interviewer's design calls other services:
1. Put a timeout on every remote call and say how you'd pick it.
2. Retry only idempotent operations, at one layer, a small number of times.
3. Use capped exponential backoff **with jitter**.
4. Mention circuit breakers (S5E03) for when retries aren't enough.

## 9. Recap card and "did it stick?"

**Recap:** time out every call; retry at one layer; back off exponentially; add jitter so clients don't
retry in waves; make retried operations idempotent.

1. Why does retrying at every layer of a 5-deep stack hurt so much? *(Answer: retries multiply: 3⁵ = 243x
   load on the bottom service.)*
2. What does jitter fix that plain backoff doesn't? *(Answer: clients retrying in synchronised waves.)*
3. Why must a retried request be idempotent? *(Answer: a timeout doesn't prove the first attempt failed;
   it may have taken effect.)*

## 10. Sources and "as of"

- Marc Brooker, "Exponential Backoff And Jitter", AWS Architecture Blog, 4 Mar 2015 (updated May 2023).
  https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/
- Amazon Builders' Library, "Timeouts, retries, and backoff with jitter", 5 Dec 2019.
  https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/
- **As of:** 2015, 2019 and the May 2023 update.
- The shop-door analogy and the 3⁵ arithmetic line are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] Every claim re-traced (simulation setup; clusters with backoff; >half fewer calls with jitter for
      100 clients; Full/Equal/Decorrelated comparison; SDK note; "selfish"; 243x; single point in the
      stack; timeouts on every remote call; 0.1% example; 20 ms story; cron bursts).
- [ ] 2015 blog's author and date seen on the page (Marc Brooker, 4 Mar 2015).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
