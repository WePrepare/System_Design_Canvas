# S3E10: Capstone, "Design a notification system"

**Status:** draft v0, written 2026-12-17; Indian examples added 2026-12-18. **Backlog → proposed for
promotion.** The two planned sources (Swiggy Kabootar, Razorpay) returned 404 on 2026-12-17, so the draft was
built on Netflix's **RENO** post. On 2026-12-18 both planned posts were **recovered from the Internet Archive**
and read in full; they are now section 6b. A person must re-read all three, record the claims and approve.
**Review pack:** [Backlog_Review_Pack.md](Backlog_Review_Pack.md#s3e10).
**Season 3 capstone, Study link:** P4 Async and messaging.
**Concepts brought together:** queues and async work (S3E03), pub/sub (S3E04), rate limiting and load shedding
(S3E05), API gateway (S3E06), real-time delivery (S3E08), replication (S3E09).
**Concept IDs:** `message-queues`, `fan-out`, `backpressure`.
**Anchors:**
- Ankush Gulati and David Gevorkyan, "Rapid Event Notification System at Netflix", Netflix Technology Blog,
  **18 Feb 2022**.
- Swiggy Bytes, "Kabootar — Swiggy's Communication Platform" (post contributed by Siddhant Srivastava),
  **31 May 2017**. Original URL no longer opens; read from the Internet Archive's copy.
- Anand Prakash (Razorpay Engineering), "How Razorpay's Notification Service Handles Increasing Load",
  **16 May 2022**. Original URL no longer opens; read from the Internet Archive's copy.

The exercise and model answers are **[ours]**.
**Review by:** 17 Jun 2027.

> Capstone = exercise. The reader designs on the Canvas, then compares. Writing notes in `[brackets]`.

---

## 1. Hook

You add a show to "My List" on your phone. Later, you turn on the TV and it's there. You change your plan on
the laptop, and your tablet updates at once. Somewhere, a system decides which events matter, which devices to
tell, and how, without flooding phones or forgetting TVs that were switched off.

## 2. The brief

> **Design a notification service** that tells a user's devices about changes (watch progress, list changes,
> profile settings, recommendations) quickly and consistently, across phones, TVs and browsers.

Practice figures (**not Netflix's**): 50 million users, 3 devices each; 20 events per user per active hour;
peak 1 million users active in the same hour.

## 3. Step 1: estimate [ours]

- Peak events: 1,000,000 × 20 / 3,600 ≈ **5,600 events/second**, each possibly fanning out to several devices.
- Not every event deserves every device; some are stale within seconds.

## 4. Step 2: draw it

Required pieces: **event sources** (services that publish changes) → an **event stream** → **queues by
priority** → **workers** that apply rules → **delivery**: push services (APNS/FCM), a live connection for online
devices, and a **pull** endpoint devices call when they open → a **device registry** (which devices are online).

## 5. Step 3: decide three things

1. **Push, pull or both?** *(Model [ours]: both: push for speed; pull on app open for devices that were offline.)*
2. **What if a spike of events arrives?** *(Model [ours]: priority queues, drop stale events, de-duplicate, scale
   workers up fast.)*
3. **What if Apple's push service is slow?** *(Model [ours]: isolate each platform's delivery so one can't block
   the others.)*

## 6. Compare: what Netflix publicly describes (RENO)

- **Scale:** "more than 220 million active members"; at peak, RENO serves "about **150k events per second**".
- **Single source of events:** Netflix's near-real-time event framework (Manhattan) forwards events from many
  microservices to RENO.
- **Priorities:** each use case has a priority; traffic is **sharded into priority-specific queues (Amazon SQS)
  and processing clusters**, so each can scale independently. A maturity-level change outranks a diagnostic
  signal.
- **Hybrid push AND pull:** pure pull makes mobile apps "chatty" and hits OS limits; pure push makes TVs miss
  notifications while off. So the server pushes immediately, and devices "call home at various stages of the
  application lifecycle".
- **Targeted delivery:** only eligible device categories for each use case.
- **Taming high load:**
  - **Staleness filter:** events older than a threshold are dropped early.
  - **Online devices only,** using a registry kept up to date by **Zuul** (S3E06).
  - **Scale up faster than down,** to beat the thundering herd.
  - **De-duplication,** since iOS and Android restrict background activity.
  - **Bulkheaded delivery** per platform (APNS, FCM), "best-effort per platform", so one failing provider doesn't
    block others (S5E03).

[Visual: the reader's diagram beside RENO's: Manhattan → priority SQS queues → priority clusters → push
(APNS/FCM) and pull, with the Zuul registry on the side.]

## 6b. Compare: two Indian platforms (Swiggy Kabootar, Razorpay)

**Swiggy, "Kabootar" (2017): one platform instead of every team's own.**
- Before: "a communication engine was a decentralized system in Swiggy, with each team having their own logic
  embedded in their microservices". As Swiggy grew, it needed "a centralized platform, which can cater to the
  needs of all the teams".
- Requirements it set: transactional and marketing messages "with different priorities"; "A support for
  fallback and retry was must"; templates grouped into **campaigns**.
- Shape: "Interactions in our system happen through a RabbitMq backbone"; the platform "is built out of 8
  microservices". Events → campaign service → templating → a **router** that "determines the type of
  communication and pushes it to the right gateway". Messages come in both "Push based(HTTP) and Pull
  based(Queues)".
- Scheduling is its own system, **Samay**, built on Quartz.
- Measured: on "a 4 node machine (m4.xlarge) with one instance of each microservice. We were able to process
  1 million messages in a 15 minute window."

**Razorpay (2022): webhooks for payments, where a slow customer can hurt everyone.**
- Load: "The existing system could handle a load of up to 2K TPS. Generally, we experience a peak load of up to
  1k TPS", and at those levels p99 rose "from ~2 secs to ~4 secs". Spikes come on "Quarter Closing, Special
  market trading occasions like Festivals, Annual Flagship sales by e-com, World Cup, IPL".
- **The database was the bottleneck,** not the workers: scaling worker pods raised database IOPS, and growing
  the database "from 2x.large to 4x.large to 8x.large" was "not a long-term solution".
- **Priority queues:** P0 (critical, "an exclusive queue"), P1 ("a default queue"), P2 ("All burst events").
  Plus a **rate limit per event** inside the queues, so one "rogue" event type can't starve the rest.
- **Write to the database asynchronously:** "We introduced a stream between DB writes and workers", so "even
  if the load is high, the number of messages written to the DB remains constant."
- **Quality of service per customer:** if a customer's server is slow to answer the webhook ("say 5 mins"),
  Razorpay lowers that customer's priority for the next few minutes, then re-checks.

**Same lesson, three companies [ours]:** separate traffic by priority, keep one bad producer or consumer from
hurting everyone (rate limits, bulkheads, per-customer QoS), and protect the slowest shared part (Razorpay's
database, Netflix's device push providers).

## 7. Stress test

1. **A TV was off all day.** How does it catch up? *(Model, from RENO: it pulls on start-up.)*
2. **A burst of duplicate "progress" events.** *(Model, from RENO: de-duplicate when no context is lost; drop stale
   ones.)*
3. **FCM is down.** *(Model, from RENO: Android pushes fail best-effort; iOS and pull still work.)*
4. **One merchant's server takes minutes to answer every webhook.** *(Model, from Razorpay: lower that
   customer's priority for a few minutes, then re-check, so other merchants keep their SLAs.)*

## 8. Recap card and "did it stick?"

**Recap:** one event source; priority queues; targeted, online-only delivery; push plus pull; drop stale,
de-duplicate, scale up fast, and isolate each delivery platform.

1. Why does RENO use both push and pull? *(Answer: pull alone is chatty on mobile; push alone misses devices that
   are off, like TVs.)*
2. How does RENO keep one priority from starving another? *(Answer: separate priority queues and clusters, scaled
   independently.)*
3. Name two ways RENO handles peak load. *(Answer: any two of: staleness filter, online devices only, aggressive
   scale-up, de-duplication, bulkheaded delivery.)*
4. What did Razorpay put between its workers and its database, and why? *(Answer: a stream; it keeps the write
   rate to the database constant even when load is high.)*

## 9. Sources and "as of"

- A. Gulati and D. Gevorkyan, "Rapid Event Notification System at Netflix", Netflix Technology Blog,
  18 Feb 2022. https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1
- Swiggy Bytes, "Kabootar — Swiggy's Communication Platform", 31 May 2017 (contributed by Siddhant Srivastava).
  Original: https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629 (no longer opens).
  Archived copy read on 2026-12-18:
  https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a
- Anand Prakash, "How Razorpay's Notification Service Handles Increasing Load", Razorpay Engineering,
  16 May 2022. Original:
  https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f
  (no longer opens). Archived copy read on 2026-12-18:
  https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d
- **As of:** 18 Feb 2022 (Netflix), 16 May 2022 (Razorpay), 31 May 2017 (Swiggy).
- The brief, its numbers and model answers are **[ours]**.
- Simplified, based on public sources.

---

## Checklist (promotion)

- [ ] A person re-reads the post and records: 220M+ members; ~150k events/s peak; Manhattan; priority SQS queues
      and clusters; hybrid push/pull and why; targeted delivery; staleness filter; Zuul registry; scale-up vs
      scale-down; de-duplication; bulkheaded APNS/FCM delivery.
- [ ] A person opens the two archived posts (links in section 9) and records: Swiggy's decentralised start;
      priorities, fallback and retry; campaigns; RabbitMQ; 8 microservices; router; Samay; 1M messages in 15
      minutes on 4 m4.xlarge nodes. Razorpay's 2K TPS capacity and 1k TPS peak; p99 ~2 s → ~4 s; festival/IPL
      spikes; DB bottleneck and 2x → 8x.large; P0/P1/P2; per-event rate limits; stream before DB writes; QoS.
- [ ] Approve the anchors: RENO plus the two recovered Indian posts (the plan's originals).
- [ ] Move S3E10 from the Backlog into Season 3.
