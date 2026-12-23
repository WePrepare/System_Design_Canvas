# S5E12: Capstone, "A payments system that never charges twice"

**Status:** draft v0, written 2026-12-17; UPI section added 2026-12-18. **Backlog → proposed for promotion.**
Airbnb's post was opened and read in full on 2026-12-17; Stripe's was already READ (S5E04). On 2026-12-18 the
NPCI circulars (OC 214 and OC 215 of 26 Apr 2025, OC 215A of 21 May 2025) were downloaded from the Internet
Archive's copies of npci.org.in and read page by page (they are scanned images). A person must re-read the
Airbnb post and the circulars, record the claims and approve.
**Review pack:** [Backlog_Review_Pack.md](Backlog_Review_Pack.md#s5e12).
**Season 5 capstone, Study link:** P6 Reliability and operations.
**Concepts brought together:** retries, backoff and jitter (S5E02), circuit breakers (S5E03), idempotency (S5E04),
graceful degradation (S5E06), sagas vs transactions (S5E07), monitoring (S5E08).
**Concept IDs:** `idempotency`, `saga-transactions`, `reliability-observability`.
**Anchors:**
- Jon Chew and Ninad Khisti, "Avoiding double payments in a distributed payments system", The Airbnb Tech Blog,
  **16 Apr 2019**.
- Brandur Leach, "Designing robust and predictable APIs with idempotency", Stripe Blog, **22 Feb 2017** (READ;
  see S5E04).
- NPCI circulars NPCI/UPI/OC/214/2025-26 and NPCI/UPI/OC/215/2025-26 (**26 Apr 2025**) and
  NPCI/UPI/OC/215A/2025-26 (**21 May 2025**).
The exercise and model answers are **[ours]**.
**Review by:** 17 Jun 2027.

> Capstone = exercise. Writing notes in `[brackets]`. The UPI section (5b) quotes the circulars only; don't add
> UPI figures from news reports.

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

## 5b. India: what UPI's rules say about an unknown result

When a UPI payment's outcome is unclear, the app asks UPI for the status ("Check Transaction Status"). In April
2025 NPCI said apps and banks were doing this too often: its circular was issued because of a "high number of
"Check Transaction Status" APIs by PSP banks at a very high Transactions Per Second (TPS) rate in repetitive
manner". The rules it set (OC 215, 26 Apr 2025):
- **Wait before asking:** the first status check comes "after **90 seconds** from the initiation/authentication of
  the original transaction"; once UPI's new timers apply (OC 214), "after **45 to 60 seconds**".
- **Ask a few times, not forever:** "**maximum of 3** check transaction status APIs, preferably within **2 hours**".
- **Some answers are final:** on an error listed in its Annexure 1 (for example "Connection timeout" or "HTTP
  Status code: 429"), banks "shall consider the transaction failed" and "shall not initiate further check
  transaction status API". Once NPCI has confirmed success or failure, there's nothing left to check either.
- **No bulk replays:** "no batch processing (by processing file and converting to online request at high TPS)" of
  non-financial APIs. NPCI "may also consider implementing rate limiters".

The same day, OC 214 cut UPI's own response times from **16 Jun 2025**: Request Pay / Response Pay from 30 to
**15 seconds**; Check Transaction Status and Transaction Reversal from 30 to **10 seconds**.

A month later (OC 215A, 21 May 2025) NPCI added per-API limits, for example Balance Enquiry "**50 per app per
customer per day** (rolling 24 hours)" and Autopay mandates "Maximum of **1 attempt and 3 retries** per mandate",
and asked that system-initiated calls avoid peak hours, defined as "10:00 hrs to 13:00 hrs and from 17:00 hrs to
21:30 hrs". PSP systems must not be "a pass through for back-end generated API transactions".

**What this teaches [ours]:** the same ideas as Airbnb and Stripe, enforced across a whole country's payment
network: wait before retrying, cap the number of retries, treat some answers as final, and never let a backlog
replay at full speed into a shared system (S5E02, S5E05).

[Visual: the three phases as three boxes; the RPC box has a lightning bolt; the Pre and Post boxes have database
icons; a second click hits a locked row and waits.]

## 6. Stress test

1. **The processor times out.** *(Model: the key stays leased; after the lease expires, a retry continues with the
   same key; the processor must also receive an idempotency key so it doesn't charge twice.)*
2. **A developer marks "card declined" as retryable.** *(Model: retries hammer the processor and may double-charge
   once the card works; it should be non-retryable.)*
3. **Your app's UPI payment shows "pending" and the user taps "check status" every second.** *(Model, from NPCI
   OC 215: don't pass that through; the first check comes after 90 s (45–60 s under the new timers), at most 3
   checks, preferably within 2 hours.)*
4. **The idempotency database is down.** *(Model [ours]: fail closed for charges: refuse rather than risk a double
   charge; degrade the rest of the booking page gracefully.)*

## 7. Recap card and "did it stick?"

**Recap:** give every money movement an idempotency key; record intent and result in a database, separate from the
network call; lease the key against double clicks; retry only retryable errors with backoff and jitter.

1. Why is Orpheus a library and not a separate service? *(Answer: low latency, and a separate service would face the
   same reliability problems it was meant to solve.)*
2. What does Orpheus forbid during the RPC phase? *(Answer: database interactions.)*
3. Which is retryable: an HTTP 503, or an attempt to refund a refund? *(Answer: the 503; "you can't refund a
   refund" is a non-retryable 4XX.)*
4. Under NPCI's April 2025 rules, how many status checks may a bank make for one UPI transaction? *(Answer: at
   most 3, preferably within 2 hours of the transaction.)*

## 8. Sources and "as of"

- Jon Chew and Ninad Khisti, "Avoiding double payments in a distributed payments system", The Airbnb Tech Blog,
  16 Apr 2019. https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb
- Brandur Leach, "Designing robust and predictable APIs with idempotency", Stripe Blog, 22 Feb 2017.
  https://stripe.com/blog/idempotency
- NPCI, NPCI/UPI/OC/215/2025-26, "Initial Streamlining the Check Transaction usage in UPI and overuse / misuse of all
  UPI APIs", 26 Apr 2025. https://www.npci.org.in/PDF/npci/upi/circular/2025/UPI-OC-No-215-FY-2025-26-Streamlining-the-initiation-of-Check-Transaction-in-UPI-and-misuse-of-APIs.pdf
- NPCI, NPCI/UPI/OC/214/2025-26, "Reduction in response time of UPI Transactions", 26 Apr 2025.
  https://www.npci.org.in/PDF/npci/upi/circular/2025/UPI-OC-No-214-FY-2025-26-Reduction-in-response-time-of-UPI-Transaction.pdf
- NPCI, NPCI/UPI/OC/215A/2025-26, "Guidelines on usage of UPI API", 21 May 2025.
  https://www.npci.org.in/PDF/npci/upi/circular/2025/UPI-OC-No-215-A-FY-2025-26-Guidelines-on-usage-of-UPI-APIs.pdf
- npci.org.in refuses automated downloads; the PDFs were read from the Internet Archive's copies (2025 captures)
  on 2026-12-18. A person can open the links above in a normal browser.
- **As of:** 16 Apr 2019 (Airbnb), 22 Feb 2017 (Stripe), 21 May 2025 (NPCI).
- The brief and model answers are **[ours]**.

---

## Checklist (promotion)

- [ ] A person re-reads the Airbnb post and records: SOA as distributed transaction; requirements; Orpheus as a
      library; sharded master DB; lambdas; three phases; no DB in RPC, no RPC in Pre/Post; leases with expiry > RPC
      timeout; retryable vs non-retryable and dangers; unchanged payloads; entity-level keys.
- [ ] A person opens the three NPCI circulars and records: the reason for OC 215; 90 s (45–60 s later) before the
      first check; at most 3 checks, preferably within 2 hours; Annexure 1 means "failed", stop checking; no
      batch processing; rate limiters; OC 214's 30 → 15 s and 30 → 10 s from 16 Jun 2025; OC 215A's 50 balance
      enquiries per app per customer per day, 1 attempt + 3 retries for Autopay, peak hours, "not a pass
      through".
- [ ] Move S5E12 from the Backlog into Season 5.
