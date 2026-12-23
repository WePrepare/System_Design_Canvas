# S5E12: Capstone, "A payments system that never charges twice"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion, without the UPI part.** Airbnb's
post was opened and read in full on 2026-12-17; Stripe's was already READ (S5E04). **UPI is left out:** the NPCI
circular of 26 Apr 2025 has still not been downloaded from npci.org.in, so no UPI claim is made (series rule 7). A
person must re-read the Airbnb post, record its claims and approve.
**Season 5 capstone, Study link:** P6 Reliability and operations.
**Concepts brought together:** retries, backoff and jitter (S5E02), circuit breakers (S5E03), idempotency (S5E04),
graceful degradation (S5E06), sagas vs transactions (S5E07), monitoring (S5E08).
**Concept IDs:** `idempotency`, `saga-transactions`, `reliability-observability`.
**Anchors:**
- Jon Chew and Ninad Khisti, "Avoiding double payments in a distributed payments system", The Airbnb Tech Blog,
  **16 Apr 2019**.
- Stripe, "Designing robust and predictable APIs with idempotency" (READ; see S5E04).
The exercise and model answers are **[ours]**.
**Review by:** 17 Jun 2027.

> Capstone = exercise. Writing notes in `[brackets]`. If a person later downloads the NPCI circular, a UPI
> section can be added; until then, don't mention UPI limits.

---

## 1. Hook

A guest taps "Book" and the connection drops. They tap again. Behind that button: a booking service, a payment
service, a card processor, a payout to the host. Any of them can time out at any moment. Season 5 was about
everything that can fail. This capstone is where failure costs real money.

## 2. The brief

> **Design the "charge the guest" step** of a booking flow: the client calls your Payments API, which calls an
> external card processor and records the result. Requirements: a guest is charged **at most once** per booking;
> transient failures are retried; the client can always find out what happened.

## 3. Step 1: list the failures (S5E04)

The reader names where a charge can fail: before the processor is called; during the processor call (timeout:
did it charge or not?); after the charge but before the response reaches the client; a double tap from the user.

## 4. Step 2: design it

Required pieces: Client → API Gateway → **Payments service** → **card processor** (external); a **Relational DB**
holding an **idempotency table**; a **retry policy** with backoff and jitter; **monitoring** on error rates and
stuck requests.

The reader must write down:
1. **Who makes the idempotency key, and from what?** *(Model [ours]: the client, per booking, e.g. `booking-982-charge`;
   the same key on every retry.)*
2. **What happens to a second request with the same key?** *(Model [ours]: if done, return the stored response; if in
   progress, wait or return "in progress"; if failed in a retryable way, carry on.)*
3. **Which errors are retryable?** *(Model [ours]: network/5xx yes; validation/4xx no.)*

## 5. Compare: what Airbnb publicly describes (Orpheus)

- **The problem:** in Airbnb's move to a service-oriented architecture, a call that triggers further calls, each
  changing state, "is equivalent to executing a complex distributed transaction". Requirements: a **generic**
  idempotency solution across payments services, **ultra-low latency** (so a library, not a separate service, which
  "would suffer from the same problems it was originally intended to solve"), and shielding product developers from
  consistency details.
- **Orpheus, a library:** an **idempotency key** per request; idempotency tables "always read and written from a
  sharded master database (for consistency)"; database work combined into transactions using Java lambdas; errors
  classed **retryable** or **non-retryable**.
- **Three phases:** **Pre-RPC** (record the request), **RPC** (the network call), **Post-RPC** (record the result).
  "No database interactions in the RPC phases", and no network calls in the Pre and Post phases, because mixing them
  caused connection-pool exhaustion.
- **Leases against double clicks:** each request must take a **row-level lock** on its key, a lease that **expires**;
  the post advises a lease longer than the RPC timeout, plus a maximum retry window.
- **Retry rules:** 5xx (network/infrastructure) → retryable; 4xx (validation, e.g. "you can't refund a refund") →
  non-retryable; default non-retryable. Mislabelling either way is dangerous: wrongly non-retryable fails a request
  forever; wrongly retryable can cause a double payment.
- **Never change the payload** between retries; use backoff or jitter for auto-retries.
- **Key choice:** request-level, or **entity-level** such as `payment-1234-refund`.

**Stripe (S5E04):** idempotency keys on every mutating endpoint via the `Idempotency-Key` header; a repeated key
returns the cached result of a completed request.

[Visual: the three phases as three boxes; the RPC box has a lightning bolt; the Pre and Post boxes have database
icons; a second click hits a locked row and waits.]

## 6. Stress test

1. **The processor times out.** *(Model: the key stays leased; after the lease expires, a retry continues with the
   same key; the processor must also receive an idempotency key so it doesn't charge twice.)*
2. **A developer marks "card declined" as retryable.** *(Model: retries hammer the processor and may double-charge
   once the card works; it should be non-retryable.)*
3. **The idempotency database is down.** *(Model [ours]: fail closed for charges: refuse rather than risk a double
   charge; degrade the rest of the booking page gracefully.)*

## 7. Recap card and "did it stick?"

**Recap:** give every money movement an idempotency key; record intent and result in a database, separate from the
network call; lease the key against double clicks; retry only retryable errors with backoff and jitter.

1. Why is Orpheus a library and not a separate service? *(Answer: low latency, and a separate service would face the
   same reliability problems it was meant to solve.)*
2. What does Orpheus forbid during the RPC phase? *(Answer: database interactions.)*
3. Which is retryable: HTTP 503 or "refund of a refund"? *(Answer: 503.)*

## 8. Sources and "as of"

- Jon Chew and Ninad Khisti, "Avoiding double payments in a distributed payments system", The Airbnb Tech Blog,
  16 Apr 2019. https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb
- Stripe, "Designing robust and predictable APIs with idempotency", Stripe Blog. https://stripe.com/blog/idempotency
- **As of:** 2019 (Airbnb); Stripe post date to confirm.
- The brief and model answers are **[ours]**. No UPI claims.

---

## Checklist (promotion)

- [ ] A person re-reads the Airbnb post and records: SOA as distributed transaction; requirements; Orpheus as a
      library; sharded master DB; lambdas; three phases; no DB in RPC, no RPC in Pre/Post; leases with expiry > RPC
      timeout; retryable vs non-retryable and dangers; unchanged payloads; entity-level keys.
- [ ] UPI section stays out until the NPCI circular is downloaded and read.
- [ ] Move S5E12 from the Backlog into Season 5.
