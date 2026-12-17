# S4E05: "Find the nearest driver in milliseconds"

**Status:** draft v0, written 2026-12-17 (pilot episode per the series plan; a person must re-open the
source, time the writing, and tick the checklist).
**Season 4, Study link:** P3 Data.
**Concept:** geospatial indexing: turning locations into grid cells you can look up, group and compare.
**Concept ID:** `geo-spatial`.
**Anchor:** Isaac Brodsky, "H3: Uber's Hexagonal Hierarchical Spatial Index", Uber Engineering,
27 Jun 2018 (READ, Sources file row S4E05; re-opened 2026-12-17). Anything marked **[ours]** is our own
explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. The title's "milliseconds" is a
> hook; the post gives **no** timing for finding drivers. Do not state a latency. Consider retitling
> to "Find the nearest driver, fast" if a reviewer objects.

---

## 1. Hook

You open a ride app. Within moments it knows which cars are near you, whether it's busier than usual in
your area, and what to charge. There are a lot of cars in a city, all moving. Checking the distance from
you to every single one would take forever. How does the app know where to look?

## 2. The scale (stat callouts)

| | |
|---|---|
| **122** | base cells covering the Earth |
| **16** | resolutions, each finer one with cells **one seventh** the area |
| **12** | pentagons, the only non-hexagons, all placed in the ocean |
| **10,633 → 901** | hexagons needed to cover California before and after "compacting" |

*Source: Uber Engineering, 2018.*

## 3. The naive approach

"Store each driver's latitude and longitude. For each rider, compute the distance to every driver and
pick the closest."

[Diagram: Client -> Application Service -> Relational DB of (driver, lat, lng); the service loops over
every row.]

## 4. Where it breaks

**[ours]**
- Checking every driver for every request grows with (riders × drivers). In a busy city, that's a lot of
  distance maths every second.
- An ordinary index on latitude, or on longitude, helps only one direction at a time.
- Questions like "is demand higher than supply in this neighbourhood?" need areas, not points.

The post adds why areas must be chosen carefully: postal-code zones have "unusual shapes and sizes" and
change for unrelated reasons; zones drawn by hand need frequent updating and have arbitrary edges.

## 5. The concept, simply: put the city on a honeycomb

**Analogy:** cover the map with a honeycomb. Every location falls in exactly one cell, and every cell has
an ID. "Drivers near me" becomes "drivers in my cell and the ring of cells around it". Counting demand in
an area becomes counting events per cell.

**Why hexagons (from the post):** a hexagon has **only one distance** from its centre to each neighbour's
centre. A square has two (edge neighbours and corner neighbours); a triangle has three. One distance makes
analysis and smoothing simpler, and hexagons "minimize the quantization error introduced when users move
through a city".

**Why hierarchical:** each finer level has cells about one seventh the size, and a cell's ID can be
**truncated** to get its parent, so you can zoom out with a cheap bit operation.

[Visual: a city map; dots (cars) fall into hexagons; hexagons shade by count; then a rider's cell glows
and its first ring of neighbours lights up.]

## 6. How the company applied it

As the post describes H3:

- **Purpose:** Uber's "grid system for efficiently optimizing ride pricing and dispatch". For example,
  Uber calculates **surge pricing by measuring supply and demand in hexagons** in each city.
- **The grid:** the Earth is projected onto an icosahedron (20 faces); **122 base cells**; **12
  pentagons** at the icosahedron's corners, oriented so all corners fall in water.
- **16 resolutions (0 to 15).** `geoToH3(lat, lng, resolution)` returns a **64-bit** cell index;
  `h3ToGeo` and `h3ToGeoBoundary` go back to the centre and outline.
- **Neighbours approximate circles:** `kRing` returns all cells within grid distance k, a cheap stand-in for
  "within a radius".
- **Compact sets:** a set of cells can be compacted to mixed resolutions; California at resolution 6 is
  10,633 hexagons uncompacted, 901 compacted.
- **Open source:** the C library and bindings on GitHub.

**[ours]** For "nearest drivers", keep a map from cell ID to the drivers currently in it; look up the
rider's cell plus a `kRing`, then compute exact distances only for that small set.

[Visual: the rider's hexagon, k = 1 ring, k = 2 ring; only drivers in lit cells get a distance line.]

## 7. What it cost them

- **Pentagons.** You can't tile the icosahedron with hexagons alone; twelve pentagons are unavoidable.
  Uber placed them in the ocean to keep them out of the way.
- **Children don't fit exactly.** A hexagon can't be perfectly split into seven hexagons, so finer cells
  are "only approximately contained" in their parent; truncating an ID introduces "a fixed amount of
  shape distortion".
- **Grids ignore streets.** The post notes grid cells "do not align to streets and neighborhoods", which
  is why Uber clusters cells into shapes for analysis.

## 8. Use it yourself

When an interviewer asks for "nearby X" (drivers, restaurants, friends):
1. Index locations into cells (H3, geohash or a quadtree) and store a cell → items map.
2. Search the user's cell and its neighbours, then compute exact distances on the few candidates.
3. Say how moving items update their cell, and how you pick the cell size.

**Canvas link:** Application Service (location service) -> Cache keyed by cell ID.

## 9. Recap card and "did it stick?"

**Recap:** turn points into cells; look up the cell and its neighbours; compute exact distances only on
that small set. Hexagons have one neighbour distance; hierarchy lets you zoom out cheaply.

1. Why did Uber choose hexagons over squares? *(Answer: hexagons have one centre-to-neighbour distance;
   squares have two.)*
2. What does Uber measure in each hexagon to set surge pricing? *(Answer: supply and demand.)*
3. What does `kRing(cell, 1)` give you? *(Answer: the cell and its immediate neighbours.)*

## 10. Sources and "as of"

- Isaac Brodsky, "H3: Uber's Hexagonal Hierarchical Spatial Index", Uber Engineering, 27 Jun 2018.
  https://www.uber.com/blog/h3/
- **As of:** 27 Jun 2018. Function names have changed in later H3 versions; the post's names are kept.
- The nearest-driver lookup in section 6 and the honeycomb analogy are **[ours]**.
- Simplified, based on public sources, as of Jun 2018.

---

## Pilot checklist (for Gate 1)

- [ ] Every claim re-traced to the post (pricing and dispatch; surge by supply/demand in hexagons; one
      neighbour distance; icosahedron; 122 base cells; 12 pentagons in water; 16 resolutions, 1/7 area;
      64-bit index; geoToH3 etc.; kRing; 10,633 vs 901; open source).
- [ ] No latency figure anywhere.
- [ ] Time spent writing: ______ h (target 4 to 6). Diagrams: ______ h.
