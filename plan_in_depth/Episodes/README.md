# System Design IRL: episode drafts

All 65 episodes of the series plan ([Series_System_Design_IRL.md](../Series_System_Design_IRL.md)) have a
**draft v0** here, written 2026-12-17 (S1E05 earlier, as the pilot). Every draft follows the same 10-part shape
(series §2) and the same rules (series §3):

- Every company number was **re-checked against its source** when the draft was written. Our own arithmetic and
  explanations are marked **[ours]**.
- Every draft ends with a **checklist** a person must tick before publishing: re-open the source, confirm each claim,
  time the work.
- Writing notes for the team are in `[brackets]`; delete them before publishing.

**Nothing here is published, and drafts are not reviewed.** Rule 1 still applies: an episode enters the series only
after a person has read its primary source and recorded what it confirms.

## Status

| Group | Episodes | State |
|---|---|---|
| Verified set (series §4) | 47 | Draft v0. Sources were READ in the 2026-10-06 pass and re-opened on 2026-12-17. |
| Backlog (series §5) | 18 | Draft v0, **proposed for promotion**. Sources were opened by an automated fetch on 2026-12-17, not yet by a person. Several use a **new anchor** (below). |

## Backlog drafts and their anchors

| ID | Draft anchor | Change from the plan |
|---|---|---|
| S1E04 | Instagram, "What Powers Instagram", 2 Dec 2011 | Same anchor (read via the Medium copy) |
| S2E03 | Instagram 2011 + Netflix Eureka wiki | **New**: the Netflix post was never pinned |
| S2E04 | Cloudflare learning page + Pingora post (2022) | **New**: Pingora gives the real story |
| S3E04 | Kreps, Narkhede, Rao, "Kafka", NetDB 2011 | **New**: "The Log" still 404 |
| S3E06 | Netflix, "Announcing Zuul", 12 Jun 2013 | Same anchor; snippet figures confirmed |
| S3E07 | Busch et al., "Earlybird", ICDE 2012 | Same anchor (paper; blog still 403) |
| S3E10 | Netflix, "Rapid Event Notification System", 18 Feb 2022 | **New**: Swiggy and Razorpay posts returned 404 |
| S4E06 | Silberstein et al., "Feeding Frenzy", SIGMOD 2010 (Yahoo!) + Instagram | **New**: Twitter's talk is video only |
| S5E08 | Google SRE book, chapters 4 and 6 | Same anchor; tracing not covered |
| S5E11 | Ward and Beyer, "BeyondCorp", ;login: Dec 2014 | Same anchor; full paper read |
| S5E12 | Airbnb (16 Apr 2019) + Stripe | Same anchors; **UPI left out** (NPCI circular not downloaded) |
| S6E05 | Netflix, "Scaling Event Sourcing for Netflix Downloads", Eps 1–2 (Sept 2017) | Same anchor; Cassandra not claimed |
| S6E06 | Netflix, "Active-Active for Multi-Regional Resiliency" (2013) | Same anchor; date pinned to late 2013 by content |
| S6E08 | Shopify, "Deconstructing the Monolith", 21 Feb 2019 + Envoy docs | Same anchors; Prime Video stays on hold |
| S6E09 | Kreps, "Questioning the Lambda Architecture", 2 Jul 2014 | **New**: was a GAP |
| S6E10 | Capstone: reuses S6E06 and S6E07 | Depends on S6E06's promotion |
| S7E05 | Airbnb + Stripe + Uber Fulfillment | Same as S5E12; no UPI |
| S7E06 | Compilation of earlier episodes | No source of its own |

## Still open

- **Dates to confirm on the page:** Stripe rate limiters (S3E05), Stripe idempotency (S5E04, S5E12, S7E05), Cloudflare
  July 2019 postmortem (S5E10), Pingora (S2E04), the 2015 AWS jitter blog's author and date (S5E02).
- **Titles flagged in drafts:** S4E05 ("in milliseconds": the source gives no timing) and S4E08 ("counting": it's about
  membership).
- **Concept IDs:** many episodes propose IDs that `packages/problems/concepts.json` doesn't have yet (listed in each
  draft's header).
- **Reel/video versions:** not started (deferred).
