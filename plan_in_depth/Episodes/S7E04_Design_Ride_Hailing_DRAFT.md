# S7E04: "Design ride-hailing"

**Status:** draft v0, written 2026-12-17 (a person must re-open the sources and tick the checklist).
**Season 7, Study link:** P8 Interview toolkit.
**Focus:** a full walkthrough of ride-hailing, in interview form, using the S7E01 phases.
**Concept IDs:** `geo-spatial`, `sharding`, `saga-transactions`, `eventual-consistency`.
**Anchors (all READ; re-opened 2026-12-17):** Uber's H3 post (27 Jun 2018), Schemaless post (12 Jan 2016) and
Fulfillment Platform / Cloud Spanner post (29 Sep 2021). This builds on the S4E10 capstone and adds the
interview framing and the 2021 consistency story. The walkthrough is **[ours]**.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. S4E10 was a Canvas exercise; this is
> the spoken interview version. Don't duplicate S4E10's numbers; use the same method.

---

## 1. Hook

"Design Uber." Riders, drivers, maps, prices, payments: a whole company in one question. In 45 minutes you
can't do everything. You can do the core loop well: find a nearby driver, agree a trip, and never lose or
double-bill it.

## 2. Clarify (4 min) [ours]

- Core loop only: *request, match, trip, payment.* Not maps routing, not ETAs in depth.
- One city or many? *Many; design per city/region.*
- Pricing? *Surge when demand exceeds supply.*
- Consistency needs? *A driver can't be on two trips; a trip is billed once.*

## 3. Estimate (3 min) [ours]

Ask for driver count and update rate; then: drivers ÷ seconds-per-update = location writes/second (S4E10 shows
the method). Note the two kinds of data: **high-volume, short-lived locations** vs **low-volume, permanent
trips**.

## 4. Design (10 min)

1. **Location service:** drivers send locations; the service maps each to a **cell** and keeps
   cell → available drivers in memory. Uber's H3: hexagonal cells, 16 resolutions, `kRing` for neighbours
   (S4E05).
2. **Matching (dispatch):** for a request, look up the rider's cell plus neighbours, rank candidates, offer the
   trip.
3. **Pricing:** count supply and demand **per hexagon**; Uber's H3 post says it calculates surge pricing "by
   measuring supply and demand in hexagons in each city".
4. **Trip store:** durable, sharded by trip ID, with a driver index (Schemaless, S2E06).
5. **Billing** triggered by trip completion as an event (Schemaless triggers bill a trip when its BASE column is
   written).

## 5. Scale (6 min)

- **Locations:** shard by region/cell; keep in memory; drop old updates.
- **Trips:** shard by an evenly spread key (UUIDs, per Schemaless's advice).
- **Hot cells [ours]:** a stadium after a concert; split into finer resolution and coalesce reads (S4E07).
- **Know where your old design hits limits.** Uber's 2021 post says its previous fulfillment stack handled only
  **20 online drivers/couriers per core**, and gossip coordination slowed the cluster as nodes were added.

## 6. Failures and consistency (4 min)

**"A driver accepts two trips at once"** is the question to expect.
- **With sagas across shards:** each step needs a compensating action, and Uber's post says a failed saga could
  leave "an inconsistent state of entities that often required manual intervention" (S5E07).
- **With a strongly consistent database:** Uber moved fulfillment to **Cloud Spanner** for **multi-row,
  multi-table transactions with external consistency**, after benchmarking CockroachDB, FoundationDB, sharded
  MySQL and Spanner (S5E07, S6E07).
- **Billing exactly once:** idempotency keys on the charge (S5E04); Schemaless writes each billing attempt as a
  new STATUS cell, so retries are recorded, not overwritten.

## 7. Trade-offs to say out loud [ours]

- Strong consistency for driver/trip state costs latency (Uber built a transaction coalescer to cut round trips).
- Eventual consistency is fine for "My trips" lists and analytics (Schemaless indexes lag well under 20 ms).
- Location data can be lossy; trip data cannot.

## 8. Use it yourself

Say early which data needs strong consistency and which doesn't. In ride-hailing, that one sentence frames
the rest of the interview.

## 9. Recap card and "did it stick?"

**Recap:** cells for locations; match from a cell and its neighbours; price per cell; durable sharded trips;
strong consistency where two things must never both happen; idempotent billing.

1. What does Uber use H3 hexagons for in pricing? *(Answer: measuring supply and demand per hexagon for surge.)*
2. Why did Uber move fulfillment off sagas? *(Answer: compensating actions were hard, and failed sagas could
   leave inconsistent states needing manual fixes.)*
3. Which data can tolerate eventual consistency here? *(Answer: e.g. trip history lists, analytics, driver
   locations a few seconds old.)*

## 10. Sources and "as of"

- Isaac Brodsky, "H3: Uber's Hexagonal Hierarchical Spatial Index", 27 Jun 2018. https://www.uber.com/blog/h3/
- Jakob Holdgaard Thomsen, "Designing Schemaless, Uber Engineering's Scalable Datastore Using MySQL",
  12 Jan 2016. https://www.uber.com/blog/schemaless-part-one-mysql-datastore/
- "Building Uber's Fulfillment Platform for Planet-Scale using Google Cloud Spanner", 29 Sep 2021.
  https://www.uber.com/en-US/blog/building-ubers-fulfillment-platform/
- **As of:** 2016, 2018 and 2021.
- The walkthrough and trade-off framing are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] Uber facts match S4E05, S2E06 and S5E07 and their posts.
- [ ] No timing or scale figure that isn't in a source or marked as ours.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
