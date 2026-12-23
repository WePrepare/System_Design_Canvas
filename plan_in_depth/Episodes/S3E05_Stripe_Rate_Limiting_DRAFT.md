# S3E05: "How do you say *slow down*?"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 3, Study link:** P6 Reliability and operations.
**Concept:** rate limiting (token bucket, concurrency limits) and load shedding.
**Concept ID:** `rate-limiting`. Related: `backpressure`.
**Anchor:** Stripe, "Scaling your API with rate limiters", Stripe Blog (READ, Sources file row S3E05;
re-opened 2026-12-17). **The publication date did not appear in the fetched page; confirm it on the
page before publishing.** The post's counts are for "this month" at the time of writing. Anything marked
**[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

A payments company serves thousands of businesses through one API. One customer's script goes wrong and
fires requests in a tight loop. Another runs a giant analytics export during a flash sale. Everybody
else still needs their card payments to go through. How do you tell one caller to slow down without
hurting the rest?

## 2. The scale (stat callouts)

| | |
|---|---|
| **4** | kinds of limiters Stripe runs in production |
| **millions** | of requests the request-rate limiter rejected in one month |
| **12,000** | requests rejected by the concurrency limiter that month |
| **100** | requests rejected by the last-line-of-defence load shedder that month |

*Source: Stripe Blog. "This month" means the month the post was written.*

## 3. The naive approach

"Accept every request. If traffic grows, add more servers."

[Diagram: many Client boxes -> API Gateway -> Application Service -> Relational DB; one client's arrow
is ten times thicker than the rest.]

## 4. Where it breaks

The post lists when "just add capacity" stops working:
- One user causes a spike, and you "need to stay up for everyone else".
- A misbehaving script sends a flood by accident, or someone tries to overwhelm you on purpose.
- Lots of low-priority requests (analytics) crowd out high-priority ones (payments).
- Something breaks internally and you can't serve all normal traffic, so you must drop the least
  important requests.

The concurrency case is subtle: users waiting on a slow, expensive endpoint retry, and "these retries add
more demand to the already overloaded resource, slowing things down even more."

## 5. The concept, simply: tokens in a bucket

**Analogy:** a ticket machine at a busy counter. Each customer gets a small bucket of tokens. Every
visit costs a token. Tokens drip back in at a steady rate. Run out, and you wait until one drips back.
A customer who visits steadily never notices; one who hammers the counter is slowed down; nobody else is
affected.

**Two different questions [ours]:**
- **Rate limiting** asks: is *this caller* sending too much? Decided per user.
- **Load shedding** asks: is *the whole system* in trouble? Decided from system state, dropping the least
  important work first. (The post draws this same line.)

[Visual: a bucket per user with tokens dripping in; one user's bucket empties and their requests bounce
with "429"; other buckets stay full.]

## 6. How the company applied it

As the post describes Stripe's four limiters:

1. **Request rate limiter** ("by far the most important"): each user gets **N requests per second**.
   Same behaviour in test and live mode, so scripts don't change when moved to production. Later
   allowed brief bursts above the cap for events like flash sales.
2. **Concurrent requests limiter:** not "1000 times a second" but "only 20 API requests in progress at
   the same time". It "totally solved" contention on CPU-heavy endpoints.
3. **Fleet usage load shedder:** traffic is split into **critical** (e.g. creating charges) and
   **non-critical** (e.g. listing charges). A fraction of the fleet is always reserved for critical
   requests; with a 20% reservation, non-critical requests beyond their 80% share get a 503.
4. **Worker utilization load shedder** (last line of defence): traffic is ranked **critical methods,
   POSTs, GETs, test mode**. A busy box sheds test mode first, then more if needed, and brings traffic
   back **slowly** to avoid "flapping".

**How they built them:**
- **Token bucket** algorithm; every user has a bucket; implemented on **Redis**.
- **Fail open:** if the limiter code or Redis breaks, requests still go through.
- **Clear errors:** choose between HTTP **429** (Too Many Requests) and **503** (Service Unavailable),
  with an actionable message.
- **Kill switches** to turn limiters off, **alerts and metrics**, and a **dark launch** of each limiter
  to see what it *would* block before it blocks anything.

[Visual: four gates in a row, each labelled; a stream of mixed-colour dots (critical, POST, GET, test)
passes; under load, the test-mode dots are the first to be turned away.]

## 7. What it cost them

- **Users must adapt.** The post says Stripe sometimes worked with customers "to change their code so
  that the new rate limit would work for them".
- **Choosing who loses.** Load shedding means deciding that some requests (test mode, listing) matter less
  than others (creating charges). That is a product decision, not just an engineering one **[ours]**.
- **Failing open is a risk accepted [ours].** If the limiter's Redis is down, the protection is off too,
  in exchange for never blocking good traffic because of a limiter bug.

## 8. Use it yourself

When an interviewer asks "how do you protect your API?":
1. Rate limit per user (token bucket), and say where the counters live (a shared store such as Redis).
2. Add a concurrency limit for expensive endpoints.
3. Add load shedding by priority for emergencies.
4. Say what the client sees (429 vs 503, with retry advice) and what happens if the limiter itself fails.

**Canvas link:** the Rate Limiter node sits after the API Gateway, with a Cache (Redis) beside it.

## 9. Recap card and "did it stick?"

**Recap:** limit each caller with a token bucket, cap expensive work in flight, shed low-priority traffic
when the whole system struggles, and fail open.

1. What is the difference between a rate limiter and a load shedder, in Stripe's terms? *(Answer: a rate
   limiter decides per user; a load shedder decides from the whole system's state.)*
2. Which traffic does Stripe's worker load shedder drop first? *(Answer: test mode traffic.)*
3. A user's bucket holds 10 tokens and refills 1 per second. They send 15 requests at once. How many
   succeed immediately? *(Answer: 10. A practice question.)*

## 10. Sources and "as of"

- Stripe, "Scaling your API with rate limiters", Stripe Blog. https://stripe.com/blog/rate-limiters
  **Date: confirm on the page.**
- **As of:** the post's date. Its monthly counts are for the month it was written.
- The ticket-machine analogy and practice question are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] Publication date confirmed and filled in.
- [ ] Every claim re-traced to the post (four limiters; N per second; bursts; 20 in progress; 12,000;
      critical vs non-critical and 20%/80% example; four traffic classes; flapping; 100; token bucket;
      Redis; fail open; 429 vs 503; kill switches; dark launch).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
