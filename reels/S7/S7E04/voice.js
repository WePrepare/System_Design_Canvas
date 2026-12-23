window.VOICE = {
 "total": 88.412,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 2.438,
   "text": "The interviewer asks: design Uber."
  },
  {
   "id": "slice",
   "start": 2.738,
   "end": 8.028,
   "text": "Too big for 45 minutes. Take the core loop: find a driver, agree a trip, bill once."
  },
  {
   "id": "clar",
   "start": 8.328,
   "end": 12.615,
   "text": "Clarify: many cities, surge pricing, and never a driver on two trips."
  },
  {
   "id": "est",
   "start": 12.865,
   "end": 18.417,
   "text": "Estimate: ask for drivers, and seconds between updates. Divide: location writes a second."
  },
  {
   "id": "est2",
   "start": 18.617,
   "end": 23.78,
   "text": "Two kinds of data: high-volume, short-lived locations, and low-volume, permanent trips."
  },
  {
   "id": "d1",
   "start": 24.08,
   "end": 30.486,
   "text": "Design. Drivers stream locations into cells, held in memory. Uber's H3 makes them hexagons."
  },
  {
   "id": "d2",
   "start": 30.736,
   "end": 35.192,
   "text": "A rider requests: search their cell and neighbours, rank drivers, offer the trip."
  },
  {
   "id": "d3",
   "start": 35.392,
   "end": 37.959,
   "text": "Surge? Count supply and demand per hexagon."
  },
  {
   "id": "d4",
   "start": 38.209,
   "end": 43.001,
   "text": "Trips: a durable store, sharded by trip ID. Finishing a trip fires the bill."
  },
  {
   "id": "scale",
   "start": 43.301,
   "end": 48.403,
   "text": "Scale: shard locations by region. A concert ends? Split that hot cell finer."
  },
  {
   "id": "limit",
   "start": 48.603,
   "end": 53.194,
   "text": "Uber's old stack handled only 20 online drivers or couriers per core."
  },
  {
   "id": "fail",
   "start": 53.494,
   "end": 57.432,
   "text": "Failures. Expect this one: a driver accepts two trips at once."
  },
  {
   "id": "fail2",
   "start": 57.682,
   "end": 63.443,
   "text": "Failed sagas could leave states needing manual fixes. So Uber moved fulfillment to Cloud Spanner."
  },
  {
   "id": "bill",
   "start": 63.693,
   "end": 67.644,
   "text": "Billing: an idempotency key, so a retry never charges twice."
  },
  {
   "id": "trade",
   "start": 67.944,
   "end": 74.749,
   "text": "Trade-offs: strong consistency costs latency. Trip history can lag. Locations can be lossy; trips can't."
  },
  {
   "id": "intv",
   "start": 75.049,
   "end": 79.203,
   "text": "In your interview: say early what needs strong consistency, and what doesn't."
  },
  {
   "id": "turn",
   "start": 79.502,
   "end": 84.715,
   "text": "Your turn: the rider cancels as the driver accepts. Which wins? Tell me in the comments."
  },
  {
   "id": "end",
   "start": 85.064,
   "end": 86.012,
   "text": "That's the series."
  }
 ],
 "words": [
  {
   "w": "The",
   "s": 0.4,
   "e": 0.5,
   "line": "hook"
  },
  {
   "w": "interviewer",
   "s": 0.5,
   "e": 0.94,
   "line": "hook"
  },
  {
   "w": "asks:",
   "s": 0.94,
   "e": 1.26,
   "line": "hook"
  },
  {
   "w": "design",
   "s": 1.26,
   "e": 1.82,
   "line": "hook"
  },
  {
   "w": "Uber.",
   "s": 1.82,
   "e": 2.16,
   "line": "hook"
  },
  {
   "w": "Too",
   "s": 2.738,
   "e": 2.898,
   "line": "slice"
  },
  {
   "w": "big",
   "s": 2.898,
   "e": 3.098,
   "line": "slice"
  },
  {
   "w": "for",
   "s": 3.098,
   "e": 3.298,
   "line": "slice"
  },
  {
   "w": "45",
   "s": 3.298,
   "e": 3.758,
   "line": "slice"
  },
  {
   "w": "minutes.",
   "s": 3.758,
   "e": 4.178,
   "line": "slice"
  },
  {
   "w": "Take",
   "s": 4.618,
   "e": 4.878,
   "line": "slice"
  },
  {
   "w": "the",
   "s": 4.878,
   "e": 5.018,
   "line": "slice"
  },
  {
   "w": "core",
   "s": 5.018,
   "e": 5.238,
   "line": "slice"
  },
  {
   "w": "loop:",
   "s": 5.238,
   "e": 5.518,
   "line": "slice"
  },
  {
   "w": "find",
   "s": 5.818,
   "e": 6.018,
   "line": "slice"
  },
  {
   "w": "a",
   "s": 6.018,
   "e": 6.138,
   "line": "slice"
  },
  {
   "w": "driver,",
   "s": 6.138,
   "e": 6.478,
   "line": "slice"
  },
  {
   "w": "agree",
   "s": 6.698,
   "e": 6.878,
   "line": "slice"
  },
  {
   "w": "a",
   "s": 6.878,
   "e": 7.038,
   "line": "slice"
  },
  {
   "w": "trip,",
   "s": 7.038,
   "e": 7.238,
   "line": "slice"
  },
  {
   "w": "bill",
   "s": 7.358,
   "e": 7.478,
   "line": "slice"
  },
  {
   "w": "once.",
   "s": 7.478,
   "e": 7.738,
   "line": "slice"
  },
  {
   "w": "Clarify:",
   "s": 8.328,
   "e": 8.828,
   "line": "clar"
  },
  {
   "w": "many",
   "s": 9.188,
   "e": 9.368,
   "line": "clar"
  },
  {
   "w": "cities,",
   "s": 9.368,
   "e": 9.648,
   "line": "clar"
  },
  {
   "w": "surge",
   "s": 10.028,
   "e": 10.328,
   "line": "clar"
  },
  {
   "w": "pricing,",
   "s": 10.328,
   "e": 10.768,
   "line": "clar"
  },
  {
   "w": "and",
   "s": 11.048,
   "e": 11.108,
   "line": "clar"
  },
  {
   "w": "never",
   "s": 11.108,
   "e": 11.348,
   "line": "clar"
  },
  {
   "w": "a",
   "s": 11.348,
   "e": 11.468,
   "line": "clar"
  },
  {
   "w": "driver",
   "s": 11.468,
   "e": 11.748,
   "line": "clar"
  },
  {
   "w": "on",
   "s": 11.748,
   "e": 11.948,
   "line": "clar"
  },
  {
   "w": "two",
   "s": 11.948,
   "e": 12.128,
   "line": "clar"
  },
  {
   "w": "trips.",
   "s": 12.128,
   "e": 12.448,
   "line": "clar"
  },
  {
   "w": "Estimate:",
   "s": 12.865,
   "e": 13.285,
   "line": "est"
  },
  {
   "w": "ask",
   "s": 13.485,
   "e": 13.645,
   "line": "est"
  },
  {
   "w": "for",
   "s": 13.645,
   "e": 13.825,
   "line": "est"
  },
  {
   "w": "drivers,",
   "s": 13.825,
   "e": 14.205,
   "line": "est"
  },
  {
   "w": "and",
   "s": 14.465,
   "e": 14.545,
   "line": "est"
  },
  {
   "w": "seconds",
   "s": 14.545,
   "e": 14.845,
   "line": "est"
  },
  {
   "w": "between",
   "s": 14.845,
   "e": 15.165,
   "line": "est"
  },
  {
   "w": "updates.",
   "s": 15.165,
   "e": 15.645,
   "line": "est"
  },
  {
   "w": "Divide:",
   "s": 16.225,
   "e": 16.785,
   "line": "est"
  },
  {
   "w": "location",
   "s": 17.005,
   "e": 17.425,
   "line": "est"
  },
  {
   "w": "writes",
   "s": 17.425,
   "e": 17.785,
   "line": "est"
  },
  {
   "w": "a",
   "s": 17.785,
   "e": 17.925,
   "line": "est"
  },
  {
   "w": "second.",
   "s": 17.925,
   "e": 18.165,
   "line": "est"
  },
  {
   "w": "Two",
   "s": 18.617,
   "e": 18.757,
   "line": "est2"
  },
  {
   "w": "kinds",
   "s": 18.757,
   "e": 19.017,
   "line": "est2"
  },
  {
   "w": "of",
   "s": 19.017,
   "e": 19.137,
   "line": "est2"
  },
  {
   "w": "data:",
   "s": 19.137,
   "e": 19.397,
   "line": "est2"
  },
  {
   "w": "high-volume,",
   "s": 19.397,
   "e": 20.326,
   "line": "est2"
  },
  {
   "w": "short-lived",
   "s": 20.326,
   "e": 21.177,
   "line": "est2"
  },
  {
   "w": "locations,",
   "s": 21.177,
   "e": 21.677,
   "line": "est2"
  },
  {
   "w": "and",
   "s": 22.017,
   "e": 22.097,
   "line": "est2"
  },
  {
   "w": "low-volume,",
   "s": 22.097,
   "e": 22.897,
   "line": "est2"
  },
  {
   "w": "permanent",
   "s": 22.897,
   "e": 23.157,
   "line": "est2"
  },
  {
   "w": "trips.",
   "s": 23.157,
   "e": 23.617,
   "line": "est2"
  },
  {
   "w": "Design.",
   "s": 24.08,
   "e": 24.38,
   "line": "d1"
  },
  {
   "w": "Drivers",
   "s": 24.82,
   "e": 25.22,
   "line": "d1"
  },
  {
   "w": "stream",
   "s": 25.22,
   "e": 25.52,
   "line": "d1"
  },
  {
   "w": "locations",
   "s": 25.52,
   "e": 26.08,
   "line": "d1"
  },
  {
   "w": "into",
   "s": 26.08,
   "e": 26.36,
   "line": "d1"
  },
  {
   "w": "cells,",
   "s": 26.36,
   "e": 26.76,
   "line": "d1"
  },
  {
   "w": "held",
   "s": 27.04,
   "e": 27.24,
   "line": "d1"
  },
  {
   "w": "in",
   "s": 27.24,
   "e": 27.38,
   "line": "d1"
  },
  {
   "w": "memory.",
   "s": 27.38,
   "e": 27.7,
   "line": "d1"
  },
  {
   "w": "Uber's",
   "s": 28.34,
   "e": 28.7,
   "line": "d1"
  },
  {
   "w": "H3",
   "s": 28.7,
   "e": 29.22,
   "line": "d1"
  },
  {
   "w": "makes",
   "s": 29.22,
   "e": 29.46,
   "line": "d1"
  },
  {
   "w": "them",
   "s": 29.46,
   "e": 29.68,
   "line": "d1"
  },
  {
   "w": "hexagons.",
   "s": 29.68,
   "e": 30.28,
   "line": "d1"
  },
  {
   "w": "A",
   "s": 30.736,
   "e": 30.836,
   "line": "d2"
  },
  {
   "w": "rider",
   "s": 30.836,
   "e": 31.096,
   "line": "d2"
  },
  {
   "w": "requests:",
   "s": 31.096,
   "e": 31.556,
   "line": "d2"
  },
  {
   "w": "search",
   "s": 32.076,
   "e": 32.256,
   "line": "d2"
  },
  {
   "w": "their",
   "s": 32.256,
   "e": 32.556,
   "line": "d2"
  },
  {
   "w": "cell",
   "s": 32.556,
   "e": 32.776,
   "line": "d2"
  },
  {
   "w": "and",
   "s": 32.776,
   "e": 32.996,
   "line": "d2"
  },
  {
   "w": "neighbours,",
   "s": 32.996,
   "e": 33.336,
   "line": "d2"
  },
  {
   "w": "rank",
   "s": 33.576,
   "e": 33.796,
   "line": "d2"
  },
  {
   "w": "drivers,",
   "s": 33.796,
   "e": 34.236,
   "line": "d2"
  },
  {
   "w": "offer",
   "s": 34.416,
   "e": 34.636,
   "line": "d2"
  },
  {
   "w": "the",
   "s": 34.636,
   "e": 34.796,
   "line": "d2"
  },
  {
   "w": "trip.",
   "s": 34.796,
   "e": 35.016,
   "line": "d2"
  },
  {
   "w": "Surge?",
   "s": 35.392,
   "e": 35.852,
   "line": "d3"
  },
  {
   "w": "Count",
   "s": 36.032,
   "e": 36.172,
   "line": "d3"
  },
  {
   "w": "supply",
   "s": 36.172,
   "e": 36.532,
   "line": "d3"
  },
  {
   "w": "and",
   "s": 36.532,
   "e": 36.832,
   "line": "d3"
  },
  {
   "w": "demand",
   "s": 36.832,
   "e": 37.112,
   "line": "d3"
  },
  {
   "w": "per",
   "s": 37.112,
   "e": 37.352,
   "line": "d3"
  },
  {
   "w": "hexagon.",
   "s": 37.352,
   "e": 37.792,
   "line": "d3"
  },
  {
   "w": "Trips:",
   "s": 38.209,
   "e": 38.569,
   "line": "d4"
  },
  {
   "w": "a",
   "s": 38.669,
   "e": 38.749,
   "line": "d4"
  },
  {
   "w": "durable",
   "s": 38.749,
   "e": 39.009,
   "line": "d4"
  },
  {
   "w": "store,",
   "s": 39.009,
   "e": 39.489,
   "line": "d4"
  },
  {
   "w": "sharded",
   "s": 39.789,
   "e": 40.049,
   "line": "d4"
  },
  {
   "w": "by",
   "s": 40.049,
   "e": 40.229,
   "line": "d4"
  },
  {
   "w": "trip",
   "s": 40.229,
   "e": 40.509,
   "line": "d4"
  },
  {
   "w": "ID.",
   "s": 40.509,
   "e": 40.789,
   "line": "d4"
  },
  {
   "w": "Finishing",
   "s": 41.309,
   "e": 41.709,
   "line": "d4"
  },
  {
   "w": "a",
   "s": 41.709,
   "e": 41.889,
   "line": "d4"
  },
  {
   "w": "trip",
   "s": 41.889,
   "e": 42.069,
   "line": "d4"
  },
  {
   "w": "fires",
   "s": 42.069,
   "e": 42.369,
   "line": "d4"
  },
  {
   "w": "the",
   "s": 42.369,
   "e": 42.629,
   "line": "d4"
  },
  {
   "w": "bill.",
   "s": 42.629,
   "e": 42.789,
   "line": "d4"
  },
  {
   "w": "Scale:",
   "s": 43.301,
   "e": 43.661,
   "line": "scale"
  },
  {
   "w": "shard",
   "s": 43.661,
   "e": 44.081,
   "line": "scale"
  },
  {
   "w": "locations",
   "s": 44.081,
   "e": 44.481,
   "line": "scale"
  },
  {
   "w": "by",
   "s": 44.481,
   "e": 44.861,
   "line": "scale"
  },
  {
   "w": "region.",
   "s": 44.861,
   "e": 45.221,
   "line": "scale"
  },
  {
   "w": "A",
   "s": 45.561,
   "e": 45.681,
   "line": "scale"
  },
  {
   "w": "concert",
   "s": 45.681,
   "e": 46.001,
   "line": "scale"
  },
  {
   "w": "ends?",
   "s": 46.001,
   "e": 46.361,
   "line": "scale"
  },
  {
   "w": "Split",
   "s": 46.801,
   "e": 47.081,
   "line": "scale"
  },
  {
   "w": "that",
   "s": 47.081,
   "e": 47.321,
   "line": "scale"
  },
  {
   "w": "hot",
   "s": 47.321,
   "e": 47.541,
   "line": "scale"
  },
  {
   "w": "cell",
   "s": 47.541,
   "e": 47.841,
   "line": "scale"
  },
  {
   "w": "finer.",
   "s": 47.841,
   "e": 48.181,
   "line": "scale"
  },
  {
   "w": "Uber's",
   "s": 48.603,
   "e": 49.003,
   "line": "limit"
  },
  {
   "w": "old",
   "s": 49.003,
   "e": 49.183,
   "line": "limit"
  },
  {
   "w": "stack",
   "s": 49.183,
   "e": 49.543,
   "line": "limit"
  },
  {
   "w": "handled",
   "s": 49.543,
   "e": 50.223,
   "line": "limit"
  },
  {
   "w": "only",
   "s": 50.223,
   "e": 50.543,
   "line": "limit"
  },
  {
   "w": "20",
   "s": 50.543,
   "e": 50.883,
   "line": "limit"
  },
  {
   "w": "online",
   "s": 50.883,
   "e": 51.183,
   "line": "limit"
  },
  {
   "w": "drivers",
   "s": 51.183,
   "e": 51.683,
   "line": "limit"
  },
  {
   "w": "or",
   "s": 51.683,
   "e": 52.103,
   "line": "limit"
  },
  {
   "w": "couriers",
   "s": 52.103,
   "e": 52.583,
   "line": "limit"
  },
  {
   "w": "per",
   "s": 52.583,
   "e": 52.783,
   "line": "limit"
  },
  {
   "w": "core.",
   "s": 52.783,
   "e": 52.983,
   "line": "limit"
  },
  {
   "w": "Failures.",
   "s": 53.494,
   "e": 54.034,
   "line": "fail"
  },
  {
   "w": "Expect",
   "s": 54.174,
   "e": 54.434,
   "line": "fail"
  },
  {
   "w": "this",
   "s": 54.434,
   "e": 54.814,
   "line": "fail"
  },
  {
   "w": "one:",
   "s": 54.814,
   "e": 54.974,
   "line": "fail"
  },
  {
   "w": "a",
   "s": 55.434,
   "e": 55.514,
   "line": "fail"
  },
  {
   "w": "driver",
   "s": 55.514,
   "e": 55.874,
   "line": "fail"
  },
  {
   "w": "accepts",
   "s": 55.874,
   "e": 56.174,
   "line": "fail"
  },
  {
   "w": "two",
   "s": 56.174,
   "e": 56.574,
   "line": "fail"
  },
  {
   "w": "trips",
   "s": 56.574,
   "e": 56.874,
   "line": "fail"
  },
  {
   "w": "at",
   "s": 56.874,
   "e": 56.974,
   "line": "fail"
  },
  {
   "w": "once.",
   "s": 56.974,
   "e": 57.174,
   "line": "fail"
  },
  {
   "w": "Failed",
   "s": 57.682,
   "e": 57.942,
   "line": "fail2"
  },
  {
   "w": "sagas",
   "s": 57.942,
   "e": 58.462,
   "line": "fail2"
  },
  {
   "w": "could",
   "s": 58.462,
   "e": 58.662,
   "line": "fail2"
  },
  {
   "w": "leave",
   "s": 58.662,
   "e": 58.902,
   "line": "fail2"
  },
  {
   "w": "states",
   "s": 58.902,
   "e": 59.242,
   "line": "fail2"
  },
  {
   "w": "needing",
   "s": 59.242,
   "e": 59.602,
   "line": "fail2"
  },
  {
   "w": "manual",
   "s": 59.602,
   "e": 60.042,
   "line": "fail2"
  },
  {
   "w": "fixes.",
   "s": 60.042,
   "e": 60.482,
   "line": "fail2"
  },
  {
   "w": "So",
   "s": 61.142,
   "e": 61.242,
   "line": "fail2"
  },
  {
   "w": "Uber",
   "s": 61.242,
   "e": 61.482,
   "line": "fail2"
  },
  {
   "w": "moved",
   "s": 61.482,
   "e": 61.862,
   "line": "fail2"
  },
  {
   "w": "fulfillment",
   "s": 61.862,
   "e": 62.422,
   "line": "fail2"
  },
  {
   "w": "to",
   "s": 62.422,
   "e": 62.642,
   "line": "fail2"
  },
  {
   "w": "Cloud",
   "s": 62.642,
   "e": 62.882,
   "line": "fail2"
  },
  {
   "w": "Spanner.",
   "s": 62.882,
   "e": 63.282,
   "line": "fail2"
  },
  {
   "w": "Billing:",
   "s": 63.693,
   "e": 64.054,
   "line": "bill"
  },
  {
   "w": "an",
   "s": 64.054,
   "e": 64.274,
   "line": "bill"
  },
  {
   "w": "idempotency",
   "s": 64.274,
   "e": 64.953,
   "line": "bill"
  },
  {
   "w": "key,",
   "s": 64.953,
   "e": 65.293,
   "line": "bill"
  },
  {
   "w": "so",
   "s": 65.533,
   "e": 65.813,
   "line": "bill"
  },
  {
   "w": "a",
   "s": 65.813,
   "e": 65.914,
   "line": "bill"
  },
  {
   "w": "retry",
   "s": 65.914,
   "e": 66.253,
   "line": "bill"
  },
  {
   "w": "never",
   "s": 66.253,
   "e": 66.514,
   "line": "bill"
  },
  {
   "w": "charges",
   "s": 66.514,
   "e": 66.874,
   "line": "bill"
  },
  {
   "w": "twice.",
   "s": 66.874,
   "e": 67.434,
   "line": "bill"
  },
  {
   "w": "Trade-offs:",
   "s": 67.944,
   "e": 68.684,
   "line": "trade"
  },
  {
   "w": "strong",
   "s": 68.684,
   "e": 68.964,
   "line": "trade"
  },
  {
   "w": "consistency",
   "s": 68.964,
   "e": 69.504,
   "line": "trade"
  },
  {
   "w": "costs",
   "s": 69.504,
   "e": 69.924,
   "line": "trade"
  },
  {
   "w": "latency.",
   "s": 69.924,
   "e": 70.424,
   "line": "trade"
  },
  {
   "w": "Trip",
   "s": 70.864,
   "e": 71.244,
   "line": "trade"
  },
  {
   "w": "history",
   "s": 71.244,
   "e": 71.504,
   "line": "trade"
  },
  {
   "w": "can",
   "s": 71.504,
   "e": 71.784,
   "line": "trade"
  },
  {
   "w": "lag.",
   "s": 71.784,
   "e": 72.084,
   "line": "trade"
  },
  {
   "w": "Locations",
   "s": 72.504,
   "e": 73.084,
   "line": "trade"
  },
  {
   "w": "can",
   "s": 73.084,
   "e": 73.284,
   "line": "trade"
  },
  {
   "w": "be",
   "s": 73.284,
   "e": 73.404,
   "line": "trade"
  },
  {
   "w": "lossy;",
   "s": 73.404,
   "e": 73.864,
   "line": "trade"
  },
  {
   "w": "trips",
   "s": 74.004,
   "e": 74.304,
   "line": "trade"
  },
  {
   "w": "can't.",
   "s": 74.304,
   "e": 74.664,
   "line": "trade"
  },
  {
   "w": "In",
   "s": 75.049,
   "e": 75.149,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 75.149,
   "e": 75.249,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 75.249,
   "e": 75.629,
   "line": "intv"
  },
  {
   "w": "say",
   "s": 76.069,
   "e": 76.229,
   "line": "intv"
  },
  {
   "w": "early",
   "s": 76.229,
   "e": 76.549,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 76.549,
   "e": 76.749,
   "line": "intv"
  },
  {
   "w": "needs",
   "s": 76.749,
   "e": 76.949,
   "line": "intv"
  },
  {
   "w": "strong",
   "s": 76.949,
   "e": 77.329,
   "line": "intv"
  },
  {
   "w": "consistency,",
   "s": 77.329,
   "e": 77.989,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 78.329,
   "e": 78.509,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 78.509,
   "e": 78.689,
   "line": "intv"
  },
  {
   "w": "doesn't.",
   "s": 78.689,
   "e": 79.089,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 79.502,
   "e": 79.622,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 79.622,
   "e": 80.022,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 80.022,
   "e": 80.242,
   "line": "turn"
  },
  {
   "w": "rider",
   "s": 80.242,
   "e": 80.502,
   "line": "turn"
  },
  {
   "w": "cancels",
   "s": 80.502,
   "e": 81.142,
   "line": "turn"
  },
  {
   "w": "as",
   "s": 81.142,
   "e": 81.302,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 81.302,
   "e": 81.442,
   "line": "turn"
  },
  {
   "w": "driver",
   "s": 81.442,
   "e": 81.742,
   "line": "turn"
  },
  {
   "w": "accepts.",
   "s": 81.742,
   "e": 82.182,
   "line": "turn"
  },
  {
   "w": "Which",
   "s": 82.662,
   "e": 82.902,
   "line": "turn"
  },
  {
   "w": "wins?",
   "s": 82.902,
   "e": 83.222,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 83.702,
   "e": 83.782,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 83.782,
   "e": 83.942,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 83.942,
   "e": 84.022,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 84.022,
   "e": 84.102,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 84.102,
   "e": 84.362,
   "line": "turn"
  },
  {
   "w": "That's",
   "s": 85.064,
   "e": 85.304,
   "line": "end"
  },
  {
   "w": "the",
   "s": 85.304,
   "e": 85.424,
   "line": "end"
  },
  {
   "w": "series.",
   "s": 85.424,
   "e": 85.664,
   "line": "end"
  }
 ]
};
