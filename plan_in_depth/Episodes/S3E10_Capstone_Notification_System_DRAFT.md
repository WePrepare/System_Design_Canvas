# S3E10: Capstone, "Design a notification system"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion, with a new anchor.** Neither
planned source (Swiggy Kabootar, Razorpay) could be opened (both returned 404 on 2026-12-17). This draft uses
Netflix's **RENO** post, read in full the same day. A person must re-read it, record the claims and approve
the anchor change.
**Season 3 capstone, Study link:** P4 Async and messaging.
**Concepts brought together:** queues and async work (S3E03), pub/sub (S3E04), rate limiting and load shedding
(S3E05), API gateway (S3E06), real-time delivery (S3E08), replication (S3E09).
**Concept IDs:** `message-queues`, `fan-out`, `backpressure`.
**Anchor:** Ankush Gulati and David Gevorkyan, "Rapid Event Notification System at Netflix", Netflix
Technology Blog, **18 Feb 2022**. The exercise and model answers are **[ours]**.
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

## 7. Stress test

1. **A TV was off all day.** How does it catch up? *(Model, from RENO: it pulls on start-up.)*
2. **A burst of duplicate "progress" events.** *(Model, from RENO: de-duplicate when no context is lost; drop stale
   ones.)*
3. **FCM is down.** *(Model, from RENO: Android pushes fail best-effort; iOS and pull still work.)*

## 8. Recap card and "did it stick?"

**Recap:** one event source; priority queues; targeted, online-only delivery; push plus pull; drop stale,
de-duplicate, scale up fast, and isolate each delivery platform.

1. Why does RENO use both push and pull? *(Answer: pull alone is chatty on mobile; push alone misses devices that
   are off, like TVs.)*
2. How does RENO keep one priority from starving another? *(Answer: separate priority queues and clusters, scaled
   independently.)*
3. Name two ways RENO handles peak load. *(Answer: any two of: staleness filter, online devices only, aggressive
   scale-up, de-duplication, bulkheaded delivery.)*

## 9. Sources and "as of"

- A. Gulati and D. Gevorkyan, "Rapid Event Notification System at Netflix", Netflix Technology Blog,
  18 Feb 2022. https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1
- **As of:** 18 Feb 2022.
- The brief, its numbers and model answers are **[ours]**.
- Simplified, based on public sources.

---

## Checklist (promotion)

- [ ] A person re-reads the post and records: 220M+ members; ~150k events/s peak; Manhattan; priority SQS queues
      and clusters; hybrid push/pull and why; targeted delivery; staleness filter; Zuul registry; scale-up vs
      scale-down; de-duplication; bulkheaded APNS/FCM delivery.
- [ ] Approve the anchor change (Kabootar/Razorpay → Netflix RENO).
- [ ] Move S3E10 from the Backlog into Season 3.
