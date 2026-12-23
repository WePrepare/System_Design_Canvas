# S5E04: "Charged twice?"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 5, Study link:** P6 Reliability and operations.
**Concept:** idempotency and idempotency keys: making retries safe for operations that must happen once.
**Concept ID:** `idempotency`.
**Anchor:** Stripe, "Designing robust and predictable APIs with idempotency", Stripe Blog (READ, Sources
file row S5E04; re-opened 2026-12-17). **The publication date did not appear in the fetched page; confirm
it before publishing.** UPI status-check rules are **SECONDARY** in the Sources file and are **not** used
here. Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. The Stripe post's example request
> contains a sample API key. Don't copy it into our page; use a placeholder.

---

## 1. Hook

You tap "Pay ₹499". The spinner turns. The network drops. The app says "Something went wrong". Did the
payment go through? If you tap "Pay" again, will you be charged twice? The app doesn't know either. That
uncertainty is one of the oldest problems in distributed systems.

## 2. The scale (stat callouts)

| | |
|---|---|
| **3** | ways a call can fail: connecting, midway, or after success but before the reply |
| **1** | header that makes a Stripe charge safe to retry: `Idempotency-Key` |
| **2ⁿ** | how Stripe's post suggests waiting after the n-th failure (exponential backoff) |
| **2 computers** | enough to be "a distributed system" in the post's sense |

*Source: Stripe Blog. This episode's "scale" is the size of the uncertainty, not a traffic number.*

## 3. The naive approach

"If the payment request fails, the app retries it."

[Diagram: Client -> API Gateway -> Payment service -> Relational DB; a retry arrow from the client.]

## 4. Where it breaks

The post lists the failures between any two machines:
1. The **initial connection** fails. (Safe to retry: nothing happened.)
2. The call fails **midway**, "leaving the work in limbo".
3. The call **succeeds, but the connection breaks** before the server can say so.

Cases 2 and 3 leave the client in an "uncertain situation". "Accidentally calling it twice would lead to the
customer being double-charged, which is very bad."

[Visual: three timelines of the same request, each cut at a different point by a lightning bolt; only the
first is obviously safe to retry.]

## 5. The concept, simply: give every operation a receipt number

**Analogy:** at a busy counter you get a token number before paying. If you're not sure the cashier
processed you, you show the *same* token again. The cashier checks: "Token 482? Already paid; here's your
receipt." No second charge.

**Definitions [from the post]:**
- **Idempotent:** an operation that "can be called any number of times while guaranteeing that side effects
  only occur once". In HTTP, `PUT` and `DELETE` are idempotent by definition.
- **Idempotency key:** for operations that are *not* naturally idempotent (like "charge money"), the client
  generates a **unique ID** for the operation and sends it with the request. Retries reuse the same ID.

**What the server does with a repeated key (from the post):**
- First time it sees the key (the earlier attempt never arrived): process normally.
- Failed midway: carry the work through, or retry it wholesale if an ACID database rolled it back.
- Already succeeded (only the reply was lost): **reply with the cached result**.

[Visual: the token counter; the same token shown twice; the second time, the cashier hands back the same
receipt.]

## 6. How the company applied it

As the post describes Stripe's API:
- **Idempotency keys on all mutating endpoints** (anything under `POST`), passed in an `Idempotency-Key`
  header. "If the above Stripe request fails due to a network connection error, you can safely retry it with
  the same idempotency key, and the customer is charged only once."
- **Retry considerately:** exponential backoff (wait proportional to 2ⁿ after n failures) plus random
  **jitter** to avoid a "thundering herd" of synchronised retries (S5E02).
- **Client libraries do it for you:** Stripe's Ruby library retries automatically with an idempotency key,
  increasing backoff and jitter.
- **Three principles:** handle failures **consistently** (clients retry), **safely** (idempotency and keys),
  and **responsibly** (backoff and jitter).

[Visual: request with header "Idempotency-Key: 7f3c…"; network fails; retry with the same key; server
looks up the key, finds "succeeded", returns the stored response.]

## 7. What it cost them

- **State to keep [ours].** The server must store each key with its result, for some period, and look it up
  on every mutating request.
- **Clients must cooperate [ours].** The client must generate a truly unique key per operation and reuse it
  only for retries of that same operation; a reused key on a *different* payment would be wrong.
- **Hard cases stay hard.** The post notes behaviour after a midway failure is "heavily dependent on
  implementation".

## 8. Use it yourself

When an interviewer's design includes payments, orders, or any "do this once" action:
1. Say which operations are naturally idempotent and which need keys.
2. Have the client generate an idempotency key; store key → result on the server.
3. On a repeat: return the stored result, or finish the in-progress work.
4. Combine with retries using backoff and jitter.

## 9. Recap card and "did it stick?"

**Recap:** failures leave clients unsure. Make retries safe: idempotent operations, and idempotency keys
whose results the server remembers.

1. Which failure leaves the client most unsure: connection refused, or connection dropped after sending?
   *(Answer: dropped after sending; the work may or may not have happened.)*
2. What does Stripe's server do when it sees an idempotency key for a charge that already succeeded?
   *(Answer: returns the cached result instead of charging again.)*
3. Is `PUT /users/7 {name: "Asha"}` idempotent? *(Answer: yes; doing it twice leaves the same state. A
   practice question.)*

## 10. Sources and "as of"

- Stripe, "Designing robust and predictable APIs with idempotency", Stripe Blog.
  https://stripe.com/blog/idempotency **Date: confirm on the page.**
- **As of:** the post's date.
- The token analogy and section 7's first two points are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] Publication date confirmed and filled in.
- [ ] Every claim re-traced to the post (three failure points; definition; PUT/DELETE; double-charge quote;
      key behaviour in the three cases; POST endpoints and header; charged only once; 2ⁿ backoff; jitter
      and thundering herd; Ruby library; three principles).
- [ ] No API key copied from the post.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
