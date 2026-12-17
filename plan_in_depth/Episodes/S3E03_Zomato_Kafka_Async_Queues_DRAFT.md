# S3E03: "Don't make the customer wait for the kitchen"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 3, Study link:** P4 Async and messaging.
**Concept:** message queues and asynchronous work: answer the user now, do the rest in the background.
**Concept ID:** `message-queues`. Related: `event-streaming`.
**Anchor:** Zomato Engineering, "A Tale of Scale: Behind the Scenes at Zomato Tech for NYE 2023",
29 Feb 2024 (READ, Sources file rows S1E01/S3E03; re-opened 2026-12-17). The post **names** Kafka as
its event backbone and gives its throughput; it does **not** describe Zomato's order flow step by step.
So the flow in sections 5 and 6 is labelled **[ours]** wherever it goes beyond the post.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. Swiggy's Kafka post is only
> LISTED in the Sources file; do not use it here.

---

## 1. Hook

You place an order. Before the app says "Order placed", should it wait until the restaurant's tablet
has beeped, a rider has been found, an SMS has gone out and the analytics team's dashboards have
updated? If it did, you would stare at a spinner, and one slow tablet would freeze everyone's orders.

## 2. The scale (stat callouts)

| | |
|---|---|
| **450+ million** | Kafka messages per minute on New Year's Eve 2023 |
| **5.6 GBps** | total peak throughput of the Kafka clusters |
| **8,400** | orders per minute at the peak |
| **300+** | microservices |

*Source: Zomato, 2024. Kafka is, in the post's words, "the backbone of our event-driven architecture".*

## 3. The naive approach

"When an order comes in, the order service calls the restaurant service, then the rider service, then
the notification service, then analytics, one after another, and only then replies to the user."

[Diagram: Client -> Order service -> four arrows in a chain to four other Application Service boxes.]

## 4. Where it breaks

**[ours]** In a chain of calls:
- The user waits for the **sum** of every step's time.
- If **any** step is slow or down, the order fails or hangs, even if that step (say analytics) has
  nothing to do with the user.
- A spike in orders hits every downstream service at the same instant.

Put a number on it **[ours]**: 450 million messages a minute is about **7.5 million a second** flowing
between services. If each of those were a direct call that had to finish before anyone could move on,
any slow service would back up the whole platform.

[Visual: the chain; one box (analytics) turns amber and slow; the spinner on the phone keeps spinning.]

## 5. The concept, simply: drop a note in a tray

**Analogy:** a restaurant kitchen. The waiter takes your order, writes a ticket, drops it on the rail,
and comes back to you right away: "Your order is in." Cooks pick tickets off the rail at their own pace.
If one cook is slow, tickets queue on the rail; they are not lost, and the waiter keeps serving tables.

**The pattern [ours, summary]:**
- The service that receives the request does only the **must-happen-now** work (save the order), then
  **publishes an event** ("order placed") to a queue or log.
- Other services **subscribe** and process it in their own time.
- The queue **absorbs bursts**: consumers fall behind for a moment, then catch up.
- Messages can be **retried** if a consumer fails.

| | Queue (e.g. a task queue) | Log/stream (e.g. Kafka) |
|---|---|---|
| A message goes to | one worker | every subscribing group, each at its own pace |
| After reading | usually removed | kept for a set time; can be re-read |

[Visual: the waiter drops a ticket on the rail and turns back to the customer; cooks pull tickets.]

## 6. How the company applied it

What the post says (as publicly described):
- Kafka is "the backbone of our event-driven architecture", handling **450+ million messages per minute**
  with a **5.6 GBps** peak on New Year's Eve 2023.
- Zomato ran **300+ microservices** that night.
- Its chaos tests injected "unrealistically high response times" from upstream services and triggered
  kill switches to put services into degraded mode, to check that slow dependencies don't take down
  core functions.

**[ours, a typical flow; the post does not draw Zomato's]:** the order service saves the order and
publishes "order placed". Restaurant, rider-matching, notification and analytics services each consume
it independently. The customer's "Order placed" screen only waits for the save.

[Visual: the chain from section 3 rewires: Order service -> Event Stream; four services hang off the
stream, each with its own small backlog counter.]

## 7. What it cost them

- **"Placed" isn't "done" [ours].** The restaurant hears a moment later. The app has to show progress
  honestly ("waiting for the restaurant to accept").
- **Duplicates and order [ours].** With retries, a consumer may see the same event twice; it must be
  safe to process twice (idempotency, S5E04). Ordering is only guaranteed within a partition of the log.
- **One more critical system to run.** The post calls Kafka "the backbone"; at 5.6 GBps it is itself
  something that must not fail, and it is part of what Zomato benchmarks and watches.

## 8. Use it yourself

When an interviewer's design has one request triggering many follow-ups:
1. Split the work: what must finish before replying, and what can happen after.
2. Put a queue or log between the two.
3. Say what happens when a consumer is slow (backlog grows, then drains) and when it fails (retry; make
   handlers idempotent).
4. Say how the user sees progress.

**Canvas link:** Message Queue or Event Stream node between the front service and the workers.

## 9. Recap card and "did it stick?"

**Recap:** reply after the essential step, publish an event for the rest, let consumers work at their
own pace, and make them safe to retry.

1. What does Zomato's post call Kafka? *(Answer: "the backbone of our event-driven architecture".)*
2. Name one thing a queue does for a sudden spike of orders. *(Answer: it absorbs the burst; consumers
   catch up instead of being overwhelmed.)*
3. Why must a consumer be able to process the same event twice safely? *(Answer: retries can deliver an
   event more than once.)*

## 10. Sources and "as of"

- Zomato Engineering, "A Tale of Scale: Behind the Scenes at Zomato Tech for NYE 2023", 29 Feb 2024.
  https://www.zomato.com/blog/a-tale-of-scale-behind-the-scenes-at-zomato-tech-for-nye-2023
- **As of:** 31 Dec 2023.
- The order flow, the kitchen analogy and the queue-vs-log table are **[ours]**.
- Simplified, based on public sources, as of Dec 2023.

---

## Checklist

- [ ] Kafka figures re-traced to the post (450+ million/min; 5.6 GBps; "backbone" quote).
- [ ] The flow stays labelled **[ours]** unless a Zomato source describing it is found and read.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
