# S4E05 reel: Uber H3, geospatial indexing ("How does Uber find the nearest driver?")

Draft: `plan_in_depth/Episodes/S4E05_Uber_H3_Geospatial_Index_DRAFT.md` (draft v0, 2026-12-17).
Source: Isaac Brodsky, "H3: Uber's Hexagonal Hierarchical Spatial Index", Uber Engineering, 27 Jun 2018.
As of: 27 Jun 2018 (draft §10). The draft's title flag is kept: the post gives no timing for finding
drivers, so the reel never says "milliseconds" or any latency (only the draft's own "within moments", §1).

Rebuild of the pre-kit S4E05 (50 s: a dot field, a honeycomb, squares vs hexagons, a static "H3 in numbers"
list and a static recap). This one is on the kit, in the S4E02 look, and follows the reference reel's order
(request a ride → the obvious approach, measure every driver → why it breaks: many riders, moving drivers →
hex cells → search your cell and its ring), with none of its wording, look or numbers ("7 cells",
"thousands → a few hundred" are not in our draft, so they are not used).

Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 234 caption words, voice.wav 88.8 s.

## Order and how it connects

Hook (a ride app shows the cars near you, §1) → interview question → naive answer, measure every driver and
pick the closest (§3) → "Sounds right. Here's where the round slips away." → where it breaks (lots of moving
drivers, lots of riders; every rider checks every driver, work grows with riders × drivers: §4 [ours], tagged
OUR REASONING) → the concept named (geospatial indexing, §5; honeycomb = our analogy, tagged) → step 1, every
location in one cell, every cell an ID (§5) → step 2, your cell plus the ring around it, measure only those
(§5 + §6 [ours], tagged OUR SKETCH; `kRing(cell, 1)`, §6/§9) → why hexagons (§5) → how Uber did it: H3, grid
for pricing and dispatch, surge from supply and demand in hexagons (§6) → H3 in numbers: 122 base cells,
icosahedron, 16 resolutions, about 1/7 area (§2, §6) → compacting California 10,633 → 901 (§2, §6) → the cost:
twelve pentagons, all in the ocean (§7, §6) → in your interview (§8) → your turn (cell size, §8 point 3).

Next card: S4E07 "When one key gets all the traffic" (S4E06 is a backlog episode).

## Shot list (line id → what is on screen)

| line | on screen |
|---|---|
| hook | A RIDE APP · RIGHT NOW. "You open a ride app." A city map (our drawing: blocks, streets); the YOU pin pops and pulses; a bottom sheet "Finding cars near you…" with a spinner. From "Within" cars pop in along the streets and keep driving; WITHIN MOMENTS tag; on "cars" the sheet turns green, "Cars near you". |
| ask | THE INTERVIEW (amber). INTERVIEWER bubble types "How does it find the nearest driver?"; an amber "?" hops from car to car on the map. |
| you | YOU bubble types "Measure the distance to every driver, / and pick the closest."; a radar sweep turns round YOU and draws an amber line to every car it passes; on "closest" the nearest car's line turns thick green, CLOSEST tag. |
| slip | LOOKS FINE (green) on "Sounds right"; on "slips" both answer lines struck through in red, bubble border red. Mood red. |
| brk1 | WHERE IT BREAKS. Red card: "Lots of drivers" (on "lot"), 30 more cars join, ALL MOVING + motion trails + EVERY DRIVER, MOVING tag (on "all moving"); "Lots of riders" (on "riders"), eight violet rider pins pop with "?" over each (ALL ASKING). |
| brk2 | Each rider draws a red line to every car, one rider after another; your lines turn red; map border red. DISTANCE CHECKS bar fills red, OUR REASONING tag; `work = riders × drivers` on "riders times drivers". |
| name | THE FIX (green). Lines, riders and extra cars clear. Card THIS IS CALLED / Geospatial indexing pops on "geospatial"; "Put the city on a honeycomb" + OUR ANALOGY; the hex grid sweeps out over the map from YOU. |
| cells | STEP 1 "Every location → one cell"; on "falls" each cell shades by how many cars are in it (live, as they drive); on "every cell" "Every cell → an ID"; on "ID" small IDs (#101…) appear in every cell and a table "#148 → 🚗 …" lists the cars in your cell and two neighbours, live. |
| near | STEP 2 · NEAREST DRIVER, OUR SKETCH. "Your cell + the ring around it"; your cell lights green on "your cell", the six around it on "ring"; cars outside dim; `kRing(cell, 1)` "H3's name for it, 2018"; "Measure: ~~every driver~~ → only these"; green lines to the cars in the lit cells only, CLOSEST on the nearest. Poster frame (end of this line). |
| hex | WHY HEXAGONS? Two cards. SQUARE GRID: 3×3 squares; on "edge" cyan lines to the 4 edge neighbours and a dashed circle through them, on "corner" longer amber lines to the corners (outside the circle); "2 distances" EDGE / CORNER. HEXAGON GRID: a cell and its six neighbours; on "just one" six equal green lines, all on the dashed circle; "1 distance" EVERY NEIGHBOUR. Pulses run along every line. Card from "Why hexagons?": "…minimize the quantization error introduced when users move through a city", THE H3 POST · one distance also makes analysis and smoothing simpler. |
| uber | HOW UBER DID IT. Card UBER ENGINEERING · 2018, "H3" (pops on "H3"), "Uber's hexagonal hierarchical spatial index", chips PRICING, DISPATCH, OPEN SOURCE. Card SURGE PRICING · PER HEXAGON: a hex field; cyan car marks (supply) fill the cells on "calculates", amber rider dots (demand) on "measuring"; legend SUPPLY · DRIVERS / DEMAND · RIDERS on their words; on "demand" the cells with more demand than supply fill amber (MORE DEMAND THAN SUPPLY), and the counts keep changing. No multiplier or price anywhere. |
| nums | H3 IN NUMBERS. Card: a rotating globe (our pretend land) with an icosahedron wireframe; "122" pops on "122", "base cells cover the Earth", ICOSAHEDRON · 20 FACES, EACH CELL → A 64-BIT ID. Card: "16" pops on "16", "resolutions (0 to 15)"; a cell with its 7 children and 49 grandchildren zooms in one level every 1.25 s (RES n → n+1); "≈ 1/7 the area, each finer level" on "seventh"; CHILDREN ONLY ROUGHLY FIT. |
| cmp | MIXED SIZES · COMPACTING. Card CALIFORNIA · RESOLUTION 6. Our rough sketch of the state fills with small hexagons, a scan line runs down it (ALL ONE SIZE); "10,633" pops on its word; groups of seven merge into bigger cells, then groups of those into bigger ones, the edges stay small (MIXED SIZES); 10,633 struck through, "→ 901" on "901". ROUGH SKETCH · NOT TO SCALE. |
| cost | WHAT IT COST THEM (amber). "Hexagons alone can't cover a globe"; the globe, bigger, turning; on "Twelve" a big "12 pentagons" and amber pentagons pop at the icosahedron's corners (AT THE ICOSAHEDRON'S CORNERS); on "ocean" the sea brightens, rings pulse round each pentagon, ALL 12 · IN THE OCEAN; OUR SKETCH · NOT A REAL MAP. "Also, from the post": CHILD CELLS ONLY ROUGHLY FIT · CELLS IGNORE STREETS. |
| tips | IN YOUR INTERVIEW: three cards tick on "index", "search", "measure": Index locations into cells (H3, GEOHASH OR A QUADTREE · CELL → ITEMS) / Search the cell + its neighbours (kRing(cell, 1)) / Exact distances on the few left (NOT ON EVERY DRIVER). |
| twist | YOUR TURN + WHAT IF. A small city map with a hex grid, YOU and your ring lit green, cars driving (green inside the ring); a CELL SIZE slider: the cells grow on "too big" (TOO BIG?), shrink on "too small" (TOO SMALL?), then keep swinging. "What goes wrong if the cells are too big?" / "And if they're too small?"; COMMENT YOUR ANSWER; NEXT EPISODE · S4E07 "When one key gets all the traffic". |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| you open a ride app; within moments it shows the cars near you | §1 Hook ("Within moments it knows which cars are near you") |
| naive answer: measure the distance to every driver, pick the closest | §3 |
| lots of drivers, all moving; lots of riders | §1 ("a lot of cars in a city, all moving"), §4 [ours] |
| every rider checks every driver; the work grows with riders × drivers — OUR REASONING tag | §4 **[ours]** |
| it's called geospatial indexing | §5 heading / concept line ("geospatial indexing: turning locations into grid cells") |
| put the city on a honeycomb — OUR ANALOGY tag | §5 analogy (§10: the honeycomb analogy is **[ours]**) |
| every location falls in exactly one cell, every cell has an ID | §5 |
| nearest driver = your cell plus the ring around it, then measure only those — OUR SKETCH tag | §5 analogy, §6 **[ours]** lookup, §8 point 2 |
| `kRing(cell, 1)`: H3's name (2018) for the cell and its immediate neighbours | §6 (kRing), §9 Q3, §10 (the post's function names are kept) |
| a square has two neighbour distances (edge, corner); a hexagon has one | §5 ("only one distance… A square has two") |
| "…minimize the quantization error introduced when users move through a city"; one distance makes analysis and smoothing simpler | §5 (the post's words as the draft quotes them) |
| H3, Uber's hexagonal hierarchical spatial index; Uber Engineering, 2018; open source | §6 (post title, "Open source"), §10 |
| its grid for pricing and dispatch | §6 ("grid system for efficiently optimizing ride pricing and dispatch") |
| Uber calculates surge pricing by measuring supply and demand in hexagons | §6 |
| 122 base cells cover the Earth | §2, §6 |
| icosahedron, 20 faces | §6 |
| each cell → a 64-bit ID | §6 ("returns a 64-bit cell index") |
| 16 resolutions (0 to 15) | §2, §6 |
| each finer cell about one seventh the area | §2, §5 |
| children only roughly fit | §7 ("only approximately contained") |
| California at resolution 6: 10,633 hexagons → 901 after compacting (mixed resolutions) | §2, §6 |
| hexagons alone can't cover a globe; twelve pentagons are unavoidable | §7 |
| at the icosahedron's corners; Uber put them all in the ocean | §6 ("12 pentagons at the icosahedron's corners, oriented so all corners fall in water"), §7 |
| cells ignore streets | §7 ("do not align to streets and neighborhoods") |
| interview: index locations into cells (H3, geohash or a quadtree, cell → items), search the cell and its neighbours, exact distances on the few left | §8 points 1–2 |
| your turn: what goes wrong if the cells are too big, or too small? (answer not given) | §8 point 3 ("how you pick the cell size") |
| Next: S4E07 "When one key gets all the traffic" | S4E07 draft title; S4E06 is backlog |

Placeholders, not claims: the city map, the cars and riders and their routes, the cell IDs (#101…), the
counts of cars per cell, the supply/demand dots per hexagon, the globe's land (our pretend continents, placed so
the corners sit in water), the California outline (a rough hand-made polygon) and how its hexagons merge (two
merge levels, drawn by us; the real compaction is not shown cell for cell).

Left out on purpose: any latency or "milliseconds" (title flag); the reference reel's "7 cells" and
"thousands → a few hundred" (not in our draft); "an index on latitude only helps one direction" (§4 [ours]) and
the postal-code / hand-drawn-zone point (§4) to keep the reel under 90 s; ID truncation to the parent (§5) is
only implied by the zoom; geoToH3 / h3ToGeo names (§6).
No logos; "Uber" and "H3" in plain type; all diagrams are ours.

## Checks

- `voice.py --check` (prompted) + an unprompted line-by-line Whisper pass (`_tools/voice_and_check.py`).
  Round 1 (88.8 s): every line heard as written except the twist, "Your turn: cells too big…" heard unprompted as
  "sells too big". Reworded to "Your turn: what goes wrong if the cells are too big? And if they're too small?"
  (screen question changed to match), tail 1.6 → 1.4 s, two pauses 0.05 s shorter. Round 2: all 16 lines heard
  as written, prompted and unprompted. 88.8 s, 234 caption words.
- Stills of every beat (30 frames, tiled with `_tools/beats.py`) before any video. Fixed:
  - the interviewer beat had nothing moving on the map → an amber "?" hops from car to car;
  - the zoom hexagons ran under "16 resolutions" → clipped to the left half of the card;
  - nearly every surge hexagon was amber → demand beats supply in a minority of cells, and the set drifts;
  - the "more demand than supply" tag hit the legend → back at the card's top right;
  - the globe's land dots were too dim → brighter, bigger;
  - the California scan line ran past the state → clipped to the outline; the state drawn smaller; the
    ROUGH SKETCH tag moved off its southern tip to the top right;
  - the hex beat's lower half was empty for 4 s → the post's quote card now comes in after "Why hexagons?".
  Re-checked only the changed beats (8 + 6 frames).
- Final render: `out/S4E05.mp4`, h264 + AAC, 1080x1920, 30 fps, **88.8 s** (2,663 frames). Integrated
  -15.1 LUFS, LRA 2.0 LU. freezedetect (1.5 s): none. Sheet `out/sheet.png` from the mp4 matches the stills.
- Unprompted Whisper on the final mp4 (faster-whisper small): the whole script word for word; differences are
  spelling only ("neighbor", "earth", "one-seventh", numbers as digits) and punctuation ("Sounds right?",
  "And if they're too small, tell me").

## Final render

`out/S4E05.mp4` (88.8 s). Poster `out/S4E05_poster.jpg` = end of the "near" line (your cell and its ring lit
green, CLOSEST, STEP 2 card with kRing(cell, 1) and "every driver → only these"). One output file, rendered once.

## Unsure

- 88.8 s is inside 60–90 s but near the top; the "an index on latitude" and postal-code points were cut for it.
- "Within moments" is the draft's §1 hook wording, not a timing claim; no latency is stated anywhere.
- "Geospatial indexing" is the draft's concept name; the post itself calls H3 a "hexagonal hierarchical
  spatial index".
- The California outline is our rough polygon and the merge is two levels of 7-into-1 drawn by us, to show
  "mixed sizes"; only 10,633 and 901 are the post's numbers. Tagged ROUGH SKETCH · NOT TO SCALE.
- The globe's land is invented (tagged OUR SKETCH · NOT A REAL MAP), placed so the twelve corners sit in water,
  as Uber oriented the real one.
- "PENTAGONS" label sits under an empty slot for about 2 s before "12" pops on "Twelve" (no number shown early).
- Kit idea: `render.py stills` could tile its own output (here `_tools/beats.py`), as S1E05 also noted.
