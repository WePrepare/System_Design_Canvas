# S7E05: "Design a payments flow"

**Status:** draft v0, written 2026-12-17; UPI line added 2026-12-18. **Backlog → proposed for promotion.** Uses
the same sources as S5E12 (Airbnb, read 2026-12-17; Stripe, READ; NPCI circulars, read 2026-12-18). A person must
approve once S5E12 is approved.
**Season 7, Study link:** P8 Interview toolkit.
**Focus:** a 45-minute interview walkthrough of a payments flow, using the S7E01 phases.
**Concept IDs:** `idempotency`, `saga-transactions`, `eventual-consistency`.
**Anchors:** Airbnb, "Avoiding double payments in a distributed payments system", 16 Apr 2019; Stripe, "Designing
robust and predictable APIs with idempotency", 22 Feb 2017; NPCI UPI circular OC 215, 26 Apr 2025 (see S5E12);
Uber's Fulfillment/Spanner post (29 Sep 2021) for the saga trade-off.
The walkthrough is **[ours]**.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. S5E12 is the Canvas exercise; this is the
> spoken interview version. Keep them consistent.

---

## 1. Hook

"Design the checkout for a marketplace: charge the buyer, pay the seller." Interviewers love it because every
failure mode is expensive. The strongest answers spend more time on what can go wrong than on the happy path.

## 2. Clarify (4 min) [ours]

- Who pays whom, and when? *Buyer charged at booking; seller paid out later.*
- External processors? *Yes; card processor for charges, bank transfers for payouts.*
- Refunds? *Yes, full and partial.*
- The non-negotiable? *Never charge twice; never pay out twice; never lose a payment record.*

## 3. Estimate (3 min) [ours]

Payments are low-volume compared with feeds or chat: even 1 million bookings a day is about **12 per second**.
**[ours]** So the hard part is correctness, not throughput; say this out loud.

## 4. Design (10 min) [ours]

1. **Client** → **API Gateway** → **Checkout service**.
2. **Payments service** with an **idempotency table** in a **Relational DB** (strongly consistent).
3. **Processor adapter** calling the external card processor, passing an idempotency key onward.
4. **Ledger** (append-only records of money movements).
5. **Payouts** run later by a **Scheduler/worker**, also idempotent.
6. **Event Stream** to notify booking, email and analytics after a charge succeeds.

## 5. Scale (6 min) [ours]

Scale is mostly about isolation, not size: separate charge and payout paths; shard the idempotency and ledger
tables by account or payment ID; keep the idempotency check inside the service (Airbnb chose a **library** over a
separate service for low latency).

## 6. Failures (4 min)

Use Airbnb's and Stripe's published practices:
- **Ambiguous timeout:** retry with the **same idempotency key**; the server returns the stored result if it already
  succeeded (Stripe).
- **Double click:** a **row-level lease** on the key blocks the second request until the first finishes or the lease
  expires; lease longer than the RPC timeout (Airbnb).
- **Separate the network call from database work:** Airbnb's Pre-RPC / RPC / Post-RPC phases, "no database
  interactions in the RPC phases".
- **Retry only what's retryable:** 5xx yes, 4xx no; never change the payload between retries; use backoff with jitter
  (S5E02).
- **In India, the network sets the retry rules:** for an unclear UPI payment, NPCI's OC 215 (26 Apr 2025) allows
  the first status check only "after 90 seconds" (45 to 60 seconds under the new timers) and a "maximum of 3"
  checks, preferably within 2 hours (S5E12).
- **Multi-step flows (charge, then payout):** a saga with compensations (refund if the booking fails) or one database
  transaction where possible. Uber's 2021 post shows the cost of sagas: failures could leave "an inconsistent state of
  entities that often required manual intervention" (S5E07).

## 7. Trade-offs to say out loud [ours]

- Strong consistency for the ledger and idempotency table; eventual consistency for notifications and analytics.
- Failing closed (refusing a charge) beats risking a double charge.
- Reconciliation jobs (asynchronous repair, which Airbnb also uses) as a second line of defence.

## 8. Use it yourself

Lead with "the requirement is at-most-once money movement", then design around idempotency keys, leases and
retryable-vs-non-retryable errors.

## 9. Recap card and "did it stick?"

**Recap:** low volume, high stakes. Idempotency keys end to end, leases against duplicates, network calls kept out of
database transactions, careful retry rules, a ledger, and reconciliation.

1. Why is throughput not the main concern in a payments interview? *(Answer: volume is modest; correctness under
   failure is what matters.)*
2. What does a lease on an idempotency key prevent? *(Answer: two identical requests (e.g. double clicks) running at
   once.)*
3. Name one cost of using a saga for charge-then-payout. *(Answer: each step needs a compensation, and failed sagas can
   leave inconsistent states needing manual fixes.)*

## 10. Sources and "as of"

- Jon Chew and Ninad Khisti, "Avoiding double payments in a distributed payments system", 16 Apr 2019.
  https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb
- Brandur Leach, "Designing robust and predictable APIs with idempotency", Stripe Blog, 22 Feb 2017.
  https://stripe.com/blog/idempotency
- NPCI, NPCI/UPI/OC/215/2025-26, 26 Apr 2025 (full reference and link in S5E12).
- "Building Uber's Fulfillment Platform for Planet-Scale using Google Cloud Spanner", 29 Sep 2021.
- **As of:** the dates above.
- The walkthrough, estimates and trade-off framing are **[ours]**.

---

## Checklist (promotion)

- [ ] Facts match S5E04, S5E07 and S5E12.
- [ ] Move S7E05 from the Backlog into Season 7.
