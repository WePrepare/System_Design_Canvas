# S7E06: "What every company gave up"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion.** A compilation: it has no source of
its own and only restates the "What it cost them" sections of earlier episodes, each of which cites its source.
Promote it only after the episodes it quotes are published, and re-check each line against those episodes.
**Season 7, Study link:** P8 Interview toolkit.
**Focus:** trade-off language: every design choice gives something up; say what, out loud.
**Concept ID:** none in `concepts.json` yet. Proposed: `tradeoffs`.
**Anchor:** the series itself. Every company fact below is from the named episode and its source; nothing new is
claimed here.
**Review by:** whenever any quoted episode is revised.

> Writing notes are in `[brackets]`. Delete them before publishing. If an episode's facts change, change this
> page too.

---

## 1. Hook

Interviewers rarely fail people for a wrong box. They fail them for a design with no costs, as if every choice
were free. Across this series, every company paid for its design somewhere. Learn to name the price, and your
answers start to sound like an engineer's.

## 2. The pattern

Each line: **what they chose → what it cost.**

## 3. Consistency vs availability

- **Amazon Dynamo (S4E03):** "always writeable" carts → conflicting versions merged on read; "deleted items can
  resurface".
- **Discord on Cassandra (S2E05):** an AP database → edit/delete races left broken rows to clean up.
- **Uber Schemaless (S2E06):** fast writes without two-phase commit → indexes may briefly show stale data.
- **GitHub (S5E01):** kept data consistent → accepted 24 hours of degraded service.
- **Uber Fulfillment (S5E07):** moved to strongly consistent transactions → new latency, so they built a transaction
  coalescer.
- **Google Spanner (S6E07):** global external consistency → commits wait out clock uncertainty; special clock hardware.

## 4. Simple vs scalable

- **Zerodha (S1E07):** a primary-replica pair for years → eventually slow nightly imports and recovery worries led to
  sharding.
- **Stack Overflow (S2E01):** scaled the database up → expensive, finite machines and a hard-working primary.
- **Shopify (S6E08):** modular monolith over microservices → boundaries need discipline and tooling, not the network.
- **Instagram (S1E04):** "keep it very simple" with 3 engineers → still "dozens of technologies" and cloud quirks.

## 5. Speed vs safety

- **Cloudflare WAF (S5E10):** rules pushed globally in seconds → one bad rule took everything down; now staged.
- **AWS S3 (S1E06):** a fast capacity tool → one typo removed too much; the tool now removes capacity slowly.
- **Netflix Zuul (S3E06):** change filters at run time → power to change production instantly, which needs care.
- **Stripe (S3E05):** limiters fail open → if Redis dies, protection is off too.

## 6. Cost vs readiness

- **Hotstar (S5E05):** pre-warm before matches → pay for capacity before viewers arrive.
- **Netflix active-active (S6E06):** two live regions → each must carry nearly all traffic, and more environments.
- **Zomato (S1E01, S5E06):** 300+ services and kill switches → war rooms, reviews and chaos tests every year.
- **Netflix Open Connect (S2E08):** hardware inside ISPs → provide, monitor and support it for free.

## 7. Freshness vs work

- **Facebook memcache (S2E07):** a cache with leases → some requests wait, some get "stale" values.
- **Yahoo! feeds (S4E06):** push for some producers, pull for others → two code paths, chosen per pair.
- **LinkedIn Kafka (S3E04):** at-least-once delivery → consumers must de-duplicate.
- **Kreps on Lambda (S6E09):** batch plus stream → the same logic written twice; Kappa trades it for retained logs.

## 8. Use it yourself: three sentences that earn marks

1. "I'm choosing **X** because the requirement is **Y**."
2. "The cost is **Z**; here's why that's acceptable for this product."
3. "If **Y** changes, I'd switch to **W**."

**Practice:** take any Canvas design you've drawn and write one such triple for each component.

## 9. Recap card and "did it stick?"

**Recap:** every choice costs something: consistency, simplicity, safety, money or freshness. Name the cost and why
it's acceptable.

1. What did Dynamo give up to stay "always writeable"? *(Answer: consistency; conflicting versions, and deleted items
   can come back.)*
2. What did Cloudflare give up by pushing WAF rules globally in seconds, and how did it change? *(Answer: safety;
   moved to staged rollouts for non-emergency rules.)*
3. Write the three-sentence trade-off for choosing a cache. *(Answer, e.g.: "A cache, because reads repeat; the cost is
   stale data and invalidation work; if data must always be fresh, I'd read from the database." Practice.)*

## 10. Sources and "as of"

- Every fact is from the episode named beside it; see each episode's section 10 for its sources and dates.
- The grouping and the three-sentence template are **[ours]**.

---

## Checklist (promotion)

- [ ] Every line re-checked against the current text of the episode it cites.
- [ ] Only published episodes are quoted at release time.
- [ ] Move S7E06 from the Backlog into Season 7.
