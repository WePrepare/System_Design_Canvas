window.VOICE = {
 "total": 89.911,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 4.41,
   "text": "You tap Request. Nearby, a driver's phone should buzz within moments."
  },
  {
   "id": "hook2",
   "start": 4.71,
   "end": 9.659,
   "text": "Prices should follow how busy the area is. And billing must happen exactly once."
  },
  {
   "id": "ask",
   "start": 9.909,
   "end": 13.343,
   "text": "Your interviewer says: design ride matching for one big city."
  },
  {
   "id": "brief",
   "start": 13.593,
   "end": 21.022,
   "text": "Practice numbers: 50,000 drivers, each sending a location every 4 seconds. 2,000 ride requests a minute."
  },
  {
   "id": "est",
   "start": 21.272,
   "end": 26.819,
   "text": "Estimate: 12,500 location writes a second. Only about 33 requests."
  },
  {
   "id": "point",
   "start": 27.069,
   "end": 32.16,
   "text": "Location data is high-volume and disposable. Trips are precious. Different stores."
  },
  {
   "id": "loc",
   "start": 32.41,
   "end": 36.174,
   "text": "Driver pings update an in-memory cache: cell ID to drivers."
  },
  {
   "id": "match",
   "start": 36.374,
   "end": 40.218,
   "text": "Matching reads the request's cell and its neighbours, then offers the trip."
  },
  {
   "id": "price",
   "start": 40.418,
   "end": 42.783,
   "text": "Pricing counts supply and demand per cell."
  },
  {
   "id": "trips",
   "start": 43.033,
   "end": 48.386,
   "text": "Trips go to a store sharded by trip UUID, which spreads evenly. Events feed billing."
  },
  {
   "id": "hot",
   "start": 48.636,
   "end": 54.626,
   "text": "A concert ends: one cell becomes a hot key. Split it finer, coalesce reads, raise prices."
  },
  {
   "id": "uber",
   "start": 54.926,
   "end": 61.432,
   "text": "At Uber, H3 was built for pricing and dispatch. Surge measures supply and demand in hexagons."
  },
  {
   "id": "schem",
   "start": 61.682,
   "end": 67.56,
   "text": "Trips went to Schemaless: sharded MySQL, cells never overwritten. A new trip triggers billing."
  },
  {
   "id": "idx",
   "start": 67.81,
   "end": 73.074,
   "text": "Its driver index is eventually consistent, usually well under 20 milliseconds behind."
  },
  {
   "id": "cost",
   "start": 73.324,
   "end": 76.618,
   "text": "The cost: My trips can briefly miss a trip that just ended."
  },
  {
   "id": "intv",
   "start": 76.918,
   "end": 82.546,
   "text": "In your interview: split disposable from durable, choose each shard key, say where you accept lag."
  },
  {
   "id": "turn",
   "start": 82.796,
   "end": 88.711,
   "text": "Your turn: billing fails mid-charge. How do you retry without charging twice? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "You",
   "s": 0.4,
   "e": 0.5,
   "line": "hook"
  },
  {
   "w": "tap",
   "s": 0.5,
   "e": 0.76,
   "line": "hook"
  },
  {
   "w": "Request.",
   "s": 0.76,
   "e": 1.2,
   "line": "hook"
  },
  {
   "w": "Nearby,",
   "s": 1.62,
   "e": 2.1,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 2.32,
   "e": 2.38,
   "line": "hook"
  },
  {
   "w": "driver's",
   "s": 2.38,
   "e": 2.86,
   "line": "hook"
  },
  {
   "w": "phone",
   "s": 2.86,
   "e": 3.06,
   "line": "hook"
  },
  {
   "w": "should",
   "s": 3.06,
   "e": 3.26,
   "line": "hook"
  },
  {
   "w": "buzz",
   "s": 3.26,
   "e": 3.52,
   "line": "hook"
  },
  {
   "w": "within",
   "s": 3.52,
   "e": 3.8,
   "line": "hook"
  },
  {
   "w": "moments.",
   "s": 3.8,
   "e": 4.08,
   "line": "hook"
  },
  {
   "w": "Prices",
   "s": 4.71,
   "e": 5.07,
   "line": "hook2"
  },
  {
   "w": "should",
   "s": 5.07,
   "e": 5.29,
   "line": "hook2"
  },
  {
   "w": "follow",
   "s": 5.29,
   "e": 5.65,
   "line": "hook2"
  },
  {
   "w": "how",
   "s": 5.65,
   "e": 5.93,
   "line": "hook2"
  },
  {
   "w": "busy",
   "s": 5.93,
   "e": 6.25,
   "line": "hook2"
  },
  {
   "w": "the",
   "s": 6.25,
   "e": 6.43,
   "line": "hook2"
  },
  {
   "w": "area",
   "s": 6.43,
   "e": 6.69,
   "line": "hook2"
  },
  {
   "w": "is.",
   "s": 6.69,
   "e": 7.05,
   "line": "hook2"
  },
  {
   "w": "And",
   "s": 7.55,
   "e": 7.63,
   "line": "hook2"
  },
  {
   "w": "billing",
   "s": 7.63,
   "e": 7.89,
   "line": "hook2"
  },
  {
   "w": "must",
   "s": 7.89,
   "e": 8.25,
   "line": "hook2"
  },
  {
   "w": "happen",
   "s": 8.25,
   "e": 8.59,
   "line": "hook2"
  },
  {
   "w": "exactly",
   "s": 8.59,
   "e": 9.03,
   "line": "hook2"
  },
  {
   "w": "once.",
   "s": 9.03,
   "e": 9.41,
   "line": "hook2"
  },
  {
   "w": "Your",
   "s": 9.909,
   "e": 10.029,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 10.029,
   "e": 10.569,
   "line": "ask"
  },
  {
   "w": "says:",
   "s": 10.569,
   "e": 10.689,
   "line": "ask"
  },
  {
   "w": "design",
   "s": 10.689,
   "e": 11.409,
   "line": "ask"
  },
  {
   "w": "ride",
   "s": 11.409,
   "e": 11.809,
   "line": "ask"
  },
  {
   "w": "matching",
   "s": 11.809,
   "e": 12.269,
   "line": "ask"
  },
  {
   "w": "for",
   "s": 12.269,
   "e": 12.509,
   "line": "ask"
  },
  {
   "w": "one",
   "s": 12.509,
   "e": 12.709,
   "line": "ask"
  },
  {
   "w": "big",
   "s": 12.709,
   "e": 12.889,
   "line": "ask"
  },
  {
   "w": "city.",
   "s": 12.889,
   "e": 13.149,
   "line": "ask"
  },
  {
   "w": "Practice",
   "s": 13.593,
   "e": 13.873,
   "line": "brief"
  },
  {
   "w": "numbers:",
   "s": 13.873,
   "e": 14.273,
   "line": "brief"
  },
  {
   "w": "50,000",
   "s": 14.273,
   "e": 15.553,
   "line": "brief"
  },
  {
   "w": "drivers,",
   "s": 15.553,
   "e": 15.973,
   "line": "brief"
  },
  {
   "w": "each",
   "s": 16.333,
   "e": 16.553,
   "line": "brief"
  },
  {
   "w": "sending",
   "s": 16.553,
   "e": 16.873,
   "line": "brief"
  },
  {
   "w": "a",
   "s": 16.873,
   "e": 17.033,
   "line": "brief"
  },
  {
   "w": "location",
   "s": 17.033,
   "e": 17.493,
   "line": "brief"
  },
  {
   "w": "every",
   "s": 17.493,
   "e": 17.873,
   "line": "brief"
  },
  {
   "w": "4",
   "s": 17.873,
   "e": 18.173,
   "line": "brief"
  },
  {
   "w": "seconds.",
   "s": 18.173,
   "e": 18.533,
   "line": "brief"
  },
  {
   "w": "2,000",
   "s": 18.533,
   "e": 19.753,
   "line": "brief"
  },
  {
   "w": "ride",
   "s": 19.753,
   "e": 20.033,
   "line": "brief"
  },
  {
   "w": "requests",
   "s": 20.033,
   "e": 20.353,
   "line": "brief"
  },
  {
   "w": "a",
   "s": 20.353,
   "e": 20.673,
   "line": "brief"
  },
  {
   "w": "minute.",
   "s": 20.673,
   "e": 20.793,
   "line": "brief"
  },
  {
   "w": "Estimate:",
   "s": 21.272,
   "e": 21.692,
   "line": "est"
  },
  {
   "w": "12,500",
   "s": 21.692,
   "e": 22.892,
   "line": "est"
  },
  {
   "w": "location",
   "s": 22.892,
   "e": 23.552,
   "line": "est"
  },
  {
   "w": "writes",
   "s": 23.552,
   "e": 23.932,
   "line": "est"
  },
  {
   "w": "a",
   "s": 23.932,
   "e": 24.092,
   "line": "est"
  },
  {
   "w": "second.",
   "s": 24.092,
   "e": 24.372,
   "line": "est"
  },
  {
   "w": "Only",
   "s": 24.772,
   "e": 25.172,
   "line": "est"
  },
  {
   "w": "about",
   "s": 25.172,
   "e": 25.452,
   "line": "est"
  },
  {
   "w": "33",
   "s": 25.452,
   "e": 25.952,
   "line": "est"
  },
  {
   "w": "requests.",
   "s": 25.952,
   "e": 26.352,
   "line": "est"
  },
  {
   "w": "Location",
   "s": 27.069,
   "e": 27.569,
   "line": "point"
  },
  {
   "w": "data",
   "s": 27.569,
   "e": 27.789,
   "line": "point"
  },
  {
   "w": "is",
   "s": 27.789,
   "e": 28.109,
   "line": "point"
  },
  {
   "w": "high-volume",
   "s": 28.109,
   "e": 28.849,
   "line": "point"
  },
  {
   "w": "and",
   "s": 28.849,
   "e": 28.989,
   "line": "point"
  },
  {
   "w": "disposable.",
   "s": 28.989,
   "e": 29.489,
   "line": "point"
  },
  {
   "w": "Trips",
   "s": 30.049,
   "e": 30.309,
   "line": "point"
  },
  {
   "w": "are",
   "s": 30.309,
   "e": 30.409,
   "line": "point"
  },
  {
   "w": "precious.",
   "s": 30.409,
   "e": 30.709,
   "line": "point"
  },
  {
   "w": "Different",
   "s": 31.249,
   "e": 31.469,
   "line": "point"
  },
  {
   "w": "stores.",
   "s": 31.469,
   "e": 31.769,
   "line": "point"
  },
  {
   "w": "Driver",
   "s": 32.41,
   "e": 32.67,
   "line": "loc"
  },
  {
   "w": "pings",
   "s": 32.67,
   "e": 33.11,
   "line": "loc"
  },
  {
   "w": "update",
   "s": 33.11,
   "e": 33.39,
   "line": "loc"
  },
  {
   "w": "an",
   "s": 33.39,
   "e": 33.59,
   "line": "loc"
  },
  {
   "w": "in-memory",
   "s": 33.59,
   "e": 33.99,
   "line": "loc"
  },
  {
   "w": "cache:",
   "s": 33.99,
   "e": 34.39,
   "line": "loc"
  },
  {
   "w": "cell",
   "s": 34.75,
   "e": 35.01,
   "line": "loc"
  },
  {
   "w": "ID",
   "s": 35.01,
   "e": 35.31,
   "line": "loc"
  },
  {
   "w": "to",
   "s": 35.31,
   "e": 35.51,
   "line": "loc"
  },
  {
   "w": "drivers.",
   "s": 35.51,
   "e": 35.85,
   "line": "loc"
  },
  {
   "w": "Matching",
   "s": 36.374,
   "e": 36.814,
   "line": "match"
  },
  {
   "w": "reads",
   "s": 36.814,
   "e": 37.034,
   "line": "match"
  },
  {
   "w": "the",
   "s": 37.034,
   "e": 37.254,
   "line": "match"
  },
  {
   "w": "request's",
   "s": 37.254,
   "e": 37.754,
   "line": "match"
  },
  {
   "w": "cell",
   "s": 37.754,
   "e": 37.954,
   "line": "match"
  },
  {
   "w": "and",
   "s": 37.954,
   "e": 38.134,
   "line": "match"
  },
  {
   "w": "its",
   "s": 38.134,
   "e": 38.274,
   "line": "match"
  },
  {
   "w": "neighbours,",
   "s": 38.274,
   "e": 38.574,
   "line": "match"
  },
  {
   "w": "then",
   "s": 38.574,
   "e": 39.254,
   "line": "match"
  },
  {
   "w": "offers",
   "s": 39.254,
   "e": 39.614,
   "line": "match"
  },
  {
   "w": "the",
   "s": 39.614,
   "e": 39.834,
   "line": "match"
  },
  {
   "w": "trip.",
   "s": 39.834,
   "e": 40.034,
   "line": "match"
  },
  {
   "w": "Pricing",
   "s": 40.418,
   "e": 40.798,
   "line": "price"
  },
  {
   "w": "counts",
   "s": 40.798,
   "e": 41.018,
   "line": "price"
  },
  {
   "w": "supply",
   "s": 41.018,
   "e": 41.418,
   "line": "price"
  },
  {
   "w": "and",
   "s": 41.418,
   "e": 41.898,
   "line": "price"
  },
  {
   "w": "demand",
   "s": 41.898,
   "e": 42.158,
   "line": "price"
  },
  {
   "w": "per",
   "s": 42.158,
   "e": 42.378,
   "line": "price"
  },
  {
   "w": "cell.",
   "s": 42.378,
   "e": 42.598,
   "line": "price"
  },
  {
   "w": "Trips",
   "s": 43.033,
   "e": 43.293,
   "line": "trips"
  },
  {
   "w": "go",
   "s": 43.293,
   "e": 43.453,
   "line": "trips"
  },
  {
   "w": "to",
   "s": 43.453,
   "e": 43.593,
   "line": "trips"
  },
  {
   "w": "a",
   "s": 43.593,
   "e": 43.673,
   "line": "trips"
  },
  {
   "w": "store",
   "s": 43.673,
   "e": 43.873,
   "line": "trips"
  },
  {
   "w": "sharded",
   "s": 43.873,
   "e": 44.293,
   "line": "trips"
  },
  {
   "w": "by",
   "s": 44.293,
   "e": 44.473,
   "line": "trips"
  },
  {
   "w": "trip",
   "s": 44.473,
   "e": 44.773,
   "line": "trips"
  },
  {
   "w": "UUID,",
   "s": 44.773,
   "e": 45.513,
   "line": "trips"
  },
  {
   "w": "which",
   "s": 45.813,
   "e": 45.913,
   "line": "trips"
  },
  {
   "w": "spreads",
   "s": 45.913,
   "e": 46.193,
   "line": "trips"
  },
  {
   "w": "evenly.",
   "s": 46.193,
   "e": 46.633,
   "line": "trips"
  },
  {
   "w": "Events",
   "s": 47.353,
   "e": 47.513,
   "line": "trips"
  },
  {
   "w": "feed",
   "s": 47.513,
   "e": 47.833,
   "line": "trips"
  },
  {
   "w": "billing.",
   "s": 47.833,
   "e": 48.113,
   "line": "trips"
  },
  {
   "w": "A",
   "s": 48.636,
   "e": 48.736,
   "line": "hot"
  },
  {
   "w": "concert",
   "s": 48.736,
   "e": 49.016,
   "line": "hot"
  },
  {
   "w": "ends:",
   "s": 49.016,
   "e": 49.376,
   "line": "hot"
  },
  {
   "w": "one",
   "s": 49.796,
   "e": 49.976,
   "line": "hot"
  },
  {
   "w": "cell",
   "s": 49.976,
   "e": 50.216,
   "line": "hot"
  },
  {
   "w": "becomes",
   "s": 50.216,
   "e": 50.476,
   "line": "hot"
  },
  {
   "w": "a",
   "s": 50.476,
   "e": 50.636,
   "line": "hot"
  },
  {
   "w": "hot",
   "s": 50.636,
   "e": 50.816,
   "line": "hot"
  },
  {
   "w": "key.",
   "s": 50.816,
   "e": 51.096,
   "line": "hot"
  },
  {
   "w": "Split",
   "s": 51.556,
   "e": 51.936,
   "line": "hot"
  },
  {
   "w": "it",
   "s": 51.936,
   "e": 52.056,
   "line": "hot"
  },
  {
   "w": "finer,",
   "s": 52.056,
   "e": 52.416,
   "line": "hot"
  },
  {
   "w": "coalesce",
   "s": 52.676,
   "e": 53.216,
   "line": "hot"
  },
  {
   "w": "reads,",
   "s": 53.216,
   "e": 53.476,
   "line": "hot"
  },
  {
   "w": "raise",
   "s": 53.636,
   "e": 53.856,
   "line": "hot"
  },
  {
   "w": "prices.",
   "s": 53.856,
   "e": 54.296,
   "line": "hot"
  },
  {
   "w": "At",
   "s": 54.926,
   "e": 55.046,
   "line": "uber"
  },
  {
   "w": "Uber,",
   "s": 55.046,
   "e": 55.266,
   "line": "uber"
  },
  {
   "w": "H3",
   "s": 55.566,
   "e": 56.046,
   "line": "uber"
  },
  {
   "w": "was",
   "s": 56.046,
   "e": 56.266,
   "line": "uber"
  },
  {
   "w": "built",
   "s": 56.266,
   "e": 56.506,
   "line": "uber"
  },
  {
   "w": "for",
   "s": 56.506,
   "e": 56.726,
   "line": "uber"
  },
  {
   "w": "pricing",
   "s": 56.726,
   "e": 57.106,
   "line": "uber"
  },
  {
   "w": "and",
   "s": 57.106,
   "e": 57.366,
   "line": "uber"
  },
  {
   "w": "dispatch.",
   "s": 57.366,
   "e": 57.626,
   "line": "uber"
  },
  {
   "w": "Surge",
   "s": 58.366,
   "e": 58.806,
   "line": "uber"
  },
  {
   "w": "measures",
   "s": 58.806,
   "e": 59.066,
   "line": "uber"
  },
  {
   "w": "supply",
   "s": 59.066,
   "e": 59.626,
   "line": "uber"
  },
  {
   "w": "and",
   "s": 59.626,
   "e": 60.046,
   "line": "uber"
  },
  {
   "w": "demand",
   "s": 60.046,
   "e": 60.426,
   "line": "uber"
  },
  {
   "w": "in",
   "s": 60.426,
   "e": 60.646,
   "line": "uber"
  },
  {
   "w": "hexagons.",
   "s": 60.646,
   "e": 61.266,
   "line": "uber"
  },
  {
   "w": "Trips",
   "s": 61.682,
   "e": 61.962,
   "line": "schem"
  },
  {
   "w": "went",
   "s": 61.962,
   "e": 62.122,
   "line": "schem"
  },
  {
   "w": "to",
   "s": 62.122,
   "e": 62.262,
   "line": "schem"
  },
  {
   "w": "Schemaless:",
   "s": 62.262,
   "e": 62.822,
   "line": "schem"
  },
  {
   "w": "sharded",
   "s": 63.262,
   "e": 63.562,
   "line": "schem"
  },
  {
   "w": "MySQL,",
   "s": 63.562,
   "e": 64.182,
   "line": "schem"
  },
  {
   "w": "cells",
   "s": 64.662,
   "e": 64.842,
   "line": "schem"
  },
  {
   "w": "never",
   "s": 64.842,
   "e": 65.182,
   "line": "schem"
  },
  {
   "w": "overwritten.",
   "s": 65.182,
   "e": 65.682,
   "line": "schem"
  },
  {
   "w": "A",
   "s": 66.122,
   "e": 66.242,
   "line": "schem"
  },
  {
   "w": "new",
   "s": 66.242,
   "e": 66.362,
   "line": "schem"
  },
  {
   "w": "trip",
   "s": 66.362,
   "e": 66.642,
   "line": "schem"
  },
  {
   "w": "triggers",
   "s": 66.642,
   "e": 67.022,
   "line": "schem"
  },
  {
   "w": "billing.",
   "s": 67.022,
   "e": 67.282,
   "line": "schem"
  },
  {
   "w": "Its",
   "s": 67.81,
   "e": 67.95,
   "line": "idx"
  },
  {
   "w": "driver",
   "s": 67.95,
   "e": 68.31,
   "line": "idx"
  },
  {
   "w": "index",
   "s": 68.31,
   "e": 68.59,
   "line": "idx"
  },
  {
   "w": "is",
   "s": 68.59,
   "e": 69.01,
   "line": "idx"
  },
  {
   "w": "eventually",
   "s": 69.01,
   "e": 69.43,
   "line": "idx"
  },
  {
   "w": "consistent,",
   "s": 69.43,
   "e": 70.11,
   "line": "idx"
  },
  {
   "w": "usually",
   "s": 70.55,
   "e": 70.93,
   "line": "idx"
  },
  {
   "w": "well",
   "s": 70.93,
   "e": 71.29,
   "line": "idx"
  },
  {
   "w": "under",
   "s": 71.29,
   "e": 71.55,
   "line": "idx"
  },
  {
   "w": "20",
   "s": 71.55,
   "e": 71.91,
   "line": "idx"
  },
  {
   "w": "milliseconds",
   "s": 71.91,
   "e": 72.35,
   "line": "idx"
  },
  {
   "w": "behind.",
   "s": 72.35,
   "e": 72.73,
   "line": "idx"
  },
  {
   "w": "The",
   "s": 73.324,
   "e": 73.404,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 73.404,
   "e": 74.046,
   "line": "cost"
  },
  {
   "w": "My",
   "s": 74.046,
   "e": 74.304,
   "line": "cost"
  },
  {
   "w": "trips",
   "s": 74.304,
   "e": 74.624,
   "line": "cost"
  },
  {
   "w": "can",
   "s": 74.624,
   "e": 74.784,
   "line": "cost"
  },
  {
   "w": "briefly",
   "s": 74.784,
   "e": 75.104,
   "line": "cost"
  },
  {
   "w": "miss",
   "s": 75.104,
   "e": 75.364,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 75.364,
   "e": 75.484,
   "line": "cost"
  },
  {
   "w": "trip",
   "s": 75.484,
   "e": 75.704,
   "line": "cost"
  },
  {
   "w": "that",
   "s": 75.704,
   "e": 75.884,
   "line": "cost"
  },
  {
   "w": "just",
   "s": 75.884,
   "e": 76.064,
   "line": "cost"
  },
  {
   "w": "ended.",
   "s": 76.064,
   "e": 76.364,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 76.918,
   "e": 77.018,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 77.018,
   "e": 77.118,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 77.118,
   "e": 77.498,
   "line": "intv"
  },
  {
   "w": "split",
   "s": 77.898,
   "e": 78.198,
   "line": "intv"
  },
  {
   "w": "disposable",
   "s": 78.198,
   "e": 78.778,
   "line": "intv"
  },
  {
   "w": "from",
   "s": 78.778,
   "e": 79.078,
   "line": "intv"
  },
  {
   "w": "durable,",
   "s": 79.078,
   "e": 79.438,
   "line": "intv"
  },
  {
   "w": "choose",
   "s": 79.818,
   "e": 80.058,
   "line": "intv"
  },
  {
   "w": "each",
   "s": 80.058,
   "e": 80.258,
   "line": "intv"
  },
  {
   "w": "shard",
   "s": 80.258,
   "e": 80.578,
   "line": "intv"
  },
  {
   "w": "key,",
   "s": 80.578,
   "e": 80.858,
   "line": "intv"
  },
  {
   "w": "say",
   "s": 81.138,
   "e": 81.338,
   "line": "intv"
  },
  {
   "w": "where",
   "s": 81.338,
   "e": 81.538,
   "line": "intv"
  },
  {
   "w": "you",
   "s": 81.538,
   "e": 81.678,
   "line": "intv"
  },
  {
   "w": "accept",
   "s": 81.678,
   "e": 82.018,
   "line": "intv"
  },
  {
   "w": "lag.",
   "s": 82.018,
   "e": 82.338,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 82.796,
   "e": 82.916,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 82.916,
   "e": 83.316,
   "line": "turn"
  },
  {
   "w": "billing",
   "s": 83.316,
   "e": 83.676,
   "line": "turn"
  },
  {
   "w": "fails",
   "s": 83.676,
   "e": 84.116,
   "line": "turn"
  },
  {
   "w": "mid-charge.",
   "s": 84.116,
   "e": 85.356,
   "line": "turn"
  },
  {
   "w": "How",
   "s": 85.356,
   "e": 85.476,
   "line": "turn"
  },
  {
   "w": "do",
   "s": 85.476,
   "e": 85.596,
   "line": "turn"
  },
  {
   "w": "you",
   "s": 85.596,
   "e": 85.676,
   "line": "turn"
  },
  {
   "w": "retry",
   "s": 85.676,
   "e": 86.136,
   "line": "turn"
  },
  {
   "w": "without",
   "s": 86.136,
   "e": 86.336,
   "line": "turn"
  },
  {
   "w": "charging",
   "s": 86.336,
   "e": 86.736,
   "line": "turn"
  },
  {
   "w": "twice?",
   "s": 86.736,
   "e": 87.316,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 87.496,
   "e": 87.756,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 87.756,
   "e": 87.936,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 87.936,
   "e": 88.036,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 88.036,
   "e": 88.096,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 88.096,
   "e": 88.356,
   "line": "turn"
  }
 ]
};
