# S4E10: Capstone, "Match riders and drivers"

**Status:** draft v0, written 2026-12-17 (a person must re-open the sources and tick the checklist).
**Season 4 capstone, Study link:** P3 Data.
**Concepts brought together:** sharding (S4E01), consistent hashing (S4E02), consistency (S4E03), IDs
(S4E04), geospatial indexing (S4E05), hot keys (S4E07), data modelling (S4E09), and Season 2's index
trade-off (S2E06).
**Concept IDs:** `geo-spatial`, `sharding`, `eventual-consistency`.
**Anchors (READ; re-opened 2026-12-17):** Isaac Brodsky, "H3: Uber's Hexagonal Hierarchical Spatial Index",
27 Jun 2018; Jakob Holdgaard Thomsen, "Designing Schemaless, Uber Engineering's Scalable Datastore Using
MySQL", 12 Jan 2016. The exercise, its numbers and model answers are **[ours]**.
**Review by:** 17 Jun 2027.

> Capstone = exercise. The reader designs on the Canvas, then compares. Writing notes in `[brackets]`.

---

## 1. Hook

A rider taps "Request". Somewhere nearby, a driver's phone should buzz within moments, the price should
reflect how busy that part of town is, and when the trip ends, billing must happen exactly once, even if
servers fail. Every Season 4 idea shows up in this one flow.

## 2. The brief

> **Design "ride matching v1"** for one large city. Riders request rides; nearby available drivers are
> offered the trip; prices rise where demand outstrips supply; finished trips are stored and billed.

Practice figures (**not Uber's**):

| | |
|---|---|
| **50,000** | drivers online at peak, each sending a location every **4 seconds** |
| **2,000** | ride requests per minute at peak |
| **10 years** | of trip history kept |

## 3. Step 1: estimate

Model answers **[ours]**:
- Location updates: 50,000 / 4 = **12,500 writes per second**, each tiny and short-lived.
- Requests: 2,000 / 60 = about **33 per second**, each needing a "nearby drivers" lookup.
- **The point:** location data is high-volume and disposable; trip data is low-volume and precious. They
  deserve different stores.

## 4. Step 2: draw it

Required pieces:
1. **Client** apps for riders and drivers.
2. **Load Balancer** -> **Application Service**s (stateless).
3. **Location service** keeping "cell ID -> drivers in that cell" in a **Cache** (in memory), updated by
   driver pings. Cells come from a geospatial index such as H3 (S4E05).
4. **Matching service** that, for a request, reads the rider's cell plus a ring of neighbours, ranks the
   candidates, and offers the trip.
5. **Pricing service** that counts supply and demand per cell.
6. **Trip store**: sharded, durable, with an index for "this driver's trips" (S2E06).
7. **Event Stream** from the trip store to **billing** and other downstream services.

## 5. Step 3: justify three choices

The reader writes one paragraph each:
- **Which key shards the location data, and which shards the trips?** *(Model [ours]: location by cell or
  city region, since lookups are by area; trips by trip UUID, since UUIDs spread evenly.)*
- **What consistency does each need?** *(Model [ours]: locations can be a few seconds stale; trips must not
  be lost; the driver index can lag slightly.)*
- **What happens at a stadium when a concert ends?** *(Model [ours]: one cell becomes a hot key (S4E07);
  split the cell into finer resolution, cache and coalesce reads, and raise prices there.)*

## 6. Compare: what Uber has described publicly

**H3 (2018 post):**
- Uber built H3 "for efficiently optimizing ride pricing and dispatch".
- **Surge pricing** is calculated "by measuring supply and demand in hexagons in each city".
- Hexagons have one centre-to-neighbour distance; `kRing` gives the cells within k steps, approximating
  a circle.

**Schemaless (2016 post):**
- Trip data moved from a single Postgres to Schemaless: **append-only sharded MySQL**, storing JSON cells
  that are never overwritten.
- A trip's data arrives over time (base trip, billing status, notes, fare adjustments), stored in separate
  columns "to avoid data races".
- **Triggers:** when a trip's BASE column is written, the billing service picks it up and bills the trip;
  the result is written back to the STATUS column. "Schemaless acts as an asynchronous event bus."
- **A driver index** (driver_partner_index) sharded by driver UUID, with trip time and city copied in, so
  "all the trips for a driver in a city within a given time range" is a single-shard query. It is
  **eventually consistent**, usually well under 20 ms behind.

[Visual: the reader's diagram beside a "publicly described" diagram: H3 cells feeding pricing and
dispatch; Schemaless shards with a trigger arrow to billing.]

## 7. Stress test

1. **Billing fails halfway through a charge.** *(Model, from Schemaless: the result, success or failure, is
   written back as a new STATUS cell; retries add new cells. Making the charge itself safe to retry is
   idempotency, S5E04.)*
2. **A trip finishes, and the driver opens "My trips" 5 ms later.** *(Model: the index may lag by a few ms;
   the app can show the trip from the write path or accept a brief delay.)*
3. **A data centre region goes down.** *(Not covered by these sources; park it for Season 6, S6E06/S6E10.)*

## 8. Recap card and "did it stick?"

**Recap:** separate disposable, high-volume location data from durable trip data; index locations by cell;
shard trips by an evenly spread key; let downstream work run off change events; know where you accept lag.

1. What does Uber measure in each hexagon to set surge pricing? *(Answer: supply and demand.)*
2. In Schemaless, what starts billing? *(Answer: a trigger on the BASE column being written.)*
3. Why can a driver's "My trips" list briefly miss a just-finished trip? *(Answer: the index is eventually
   consistent.)*

## 9. Sources and "as of"

- Isaac Brodsky, "H3: Uber's Hexagonal Hierarchical Spatial Index", Uber Engineering, 27 Jun 2018.
  https://www.uber.com/blog/h3/
- Jakob Holdgaard Thomsen, "Designing Schemaless, Uber Engineering's Scalable Datastore Using MySQL", Uber
  Engineering, 12 Jan 2016. https://www.uber.com/blog/schemaless-part-one-mysql-datastore/
- **As of:** 2016 and 2018. Uber's current systems differ (see S5E07 for its later move to Spanner).
- The brief, its numbers and the model answers are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] Brief numbers visibly marked as practice figures.
- [ ] Uber facts match S4E05 and S2E06 and their posts.
- [ ] Canvas palette and compare view specified.
- [ ] Time spent writing: ______ h. Canvas setup: ______ h.
