window.VOICE = {
 "total": 88.765,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 4.007,
   "text": "You open a ride app. Within moments, it shows the cars near you."
  },
  {
   "id": "ask",
   "start": 4.307,
   "end": 7.195,
   "text": "The interviewer asks: how does it find the nearest driver?"
  },
  {
   "id": "you",
   "start": 7.445,
   "end": 11.141,
   "text": "You say: measure the distance to every driver, and pick the closest."
  },
  {
   "id": "slip",
   "start": 11.441,
   "end": 13.882,
   "text": "Sounds right. Here's where the round slips away."
  },
  {
   "id": "brk1",
   "start": 14.282,
   "end": 18.557,
   "text": "A city has a lot of drivers, all moving. And a lot of riders, all asking."
  },
  {
   "id": "brk2",
   "start": 18.857,
   "end": 23.337,
   "text": "Every rider checks every driver. The work grows with riders times drivers."
  },
  {
   "id": "name",
   "start": 23.737,
   "end": 27.862,
   "text": "The fix is called geospatial indexing. Put the city on a honeycomb."
  },
  {
   "id": "cells",
   "start": 28.162,
   "end": 31.897,
   "text": "Every location falls in one cell, and every cell has an ID."
  },
  {
   "id": "near",
   "start": 32.197,
   "end": 36.939,
   "text": "Now, nearest driver means: your cell, plus the ring around it. Measure only those."
  },
  {
   "id": "hex",
   "start": 37.389,
   "end": 43.157,
   "text": "Why hexagons? A square has two neighbour distances, edge and corner. A hexagon has just one."
  },
  {
   "id": "uber",
   "start": 43.607,
   "end": 52.354,
   "text": "Uber built this as H3, its grid for pricing and dispatch. It calculates surge pricing by measuring supply and demand in hexagons."
  },
  {
   "id": "nums",
   "start": 52.754,
   "end": 59.689,
   "text": "122 base cells cover the Earth. 16 resolutions, each finer cell about one seventh the area."
  },
  {
   "id": "cmp",
   "start": 60.039,
   "end": 67.462,
   "text": "Compact with mixed sizes, and California drops from 10,633 hexagons to 901."
  },
  {
   "id": "cost",
   "start": 67.912,
   "end": 75.098,
   "text": "The cost? Hexagons alone can't cover a globe. Twelve pentagons are unavoidable, and Uber put them all in the ocean."
  },
  {
   "id": "tips",
   "start": 75.548,
   "end": 81.686,
   "text": "In your interview: index locations into cells, search the cell and its neighbours, then measure the few left."
  },
  {
   "id": "twist",
   "start": 82.036,
   "end": 87.165,
   "text": "Your turn: what goes wrong if the cells are too big? And if they're too small? Tell me in the comments."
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
   "w": "open",
   "s": 0.5,
   "e": 0.76,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 0.76,
   "e": 0.92,
   "line": "hook"
  },
  {
   "w": "ride",
   "s": 0.92,
   "e": 1.16,
   "line": "hook"
  },
  {
   "w": "app.",
   "s": 1.16,
   "e": 1.48,
   "line": "hook"
  },
  {
   "w": "Within",
   "s": 1.9,
   "e": 2.0,
   "line": "hook"
  },
  {
   "w": "moments,",
   "s": 2.0,
   "e": 2.36,
   "line": "hook"
  },
  {
   "w": "it",
   "s": 2.64,
   "e": 2.7,
   "line": "hook"
  },
  {
   "w": "shows",
   "s": 2.7,
   "e": 2.92,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 2.92,
   "e": 3.12,
   "line": "hook"
  },
  {
   "w": "cars",
   "s": 3.12,
   "e": 3.36,
   "line": "hook"
  },
  {
   "w": "near",
   "s": 3.36,
   "e": 3.64,
   "line": "hook"
  },
  {
   "w": "you.",
   "s": 3.64,
   "e": 3.86,
   "line": "hook"
  },
  {
   "w": "The",
   "s": 4.307,
   "e": 4.407,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 4.407,
   "e": 4.927,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 4.927,
   "e": 5.227,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 5.227,
   "e": 5.767,
   "line": "ask"
  },
  {
   "w": "does",
   "s": 5.767,
   "e": 5.907,
   "line": "ask"
  },
  {
   "w": "it",
   "s": 5.907,
   "e": 5.987,
   "line": "ask"
  },
  {
   "w": "find",
   "s": 5.987,
   "e": 6.167,
   "line": "ask"
  },
  {
   "w": "the",
   "s": 6.167,
   "e": 6.327,
   "line": "ask"
  },
  {
   "w": "nearest",
   "s": 6.327,
   "e": 6.567,
   "line": "ask"
  },
  {
   "w": "driver?",
   "s": 6.567,
   "e": 6.927,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 7.445,
   "e": 7.565,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 7.565,
   "e": 7.805,
   "line": "you"
  },
  {
   "w": "measure",
   "s": 7.805,
   "e": 8.305,
   "line": "you"
  },
  {
   "w": "the",
   "s": 8.305,
   "e": 8.505,
   "line": "you"
  },
  {
   "w": "distance",
   "s": 8.505,
   "e": 8.785,
   "line": "you"
  },
  {
   "w": "to",
   "s": 8.785,
   "e": 9.085,
   "line": "you"
  },
  {
   "w": "every",
   "s": 9.085,
   "e": 9.325,
   "line": "you"
  },
  {
   "w": "driver,",
   "s": 9.325,
   "e": 9.705,
   "line": "you"
  },
  {
   "w": "and",
   "s": 10.065,
   "e": 10.165,
   "line": "you"
  },
  {
   "w": "pick",
   "s": 10.165,
   "e": 10.345,
   "line": "you"
  },
  {
   "w": "the",
   "s": 10.345,
   "e": 10.485,
   "line": "you"
  },
  {
   "w": "closest.",
   "s": 10.485,
   "e": 10.745,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 11.441,
   "e": 11.681,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 11.681,
   "e": 11.961,
   "line": "slip"
  },
  {
   "w": "Here's",
   "s": 12.281,
   "e": 12.581,
   "line": "slip"
  },
  {
   "w": "where",
   "s": 12.581,
   "e": 12.681,
   "line": "slip"
  },
  {
   "w": "the",
   "s": 12.681,
   "e": 12.761,
   "line": "slip"
  },
  {
   "w": "round",
   "s": 12.761,
   "e": 13.001,
   "line": "slip"
  },
  {
   "w": "slips",
   "s": 13.001,
   "e": 13.341,
   "line": "slip"
  },
  {
   "w": "away.",
   "s": 13.341,
   "e": 13.661,
   "line": "slip"
  },
  {
   "w": "A",
   "s": 14.282,
   "e": 14.382,
   "line": "brk1"
  },
  {
   "w": "city",
   "s": 14.382,
   "e": 14.602,
   "line": "brk1"
  },
  {
   "w": "has",
   "s": 14.602,
   "e": 14.842,
   "line": "brk1"
  },
  {
   "w": "a",
   "s": 14.842,
   "e": 14.962,
   "line": "brk1"
  },
  {
   "w": "lot",
   "s": 14.962,
   "e": 15.102,
   "line": "brk1"
  },
  {
   "w": "of",
   "s": 15.102,
   "e": 15.202,
   "line": "brk1"
  },
  {
   "w": "drivers,",
   "s": 15.202,
   "e": 15.582,
   "line": "brk1"
  },
  {
   "w": "all",
   "s": 15.862,
   "e": 16.002,
   "line": "brk1"
  },
  {
   "w": "moving.",
   "s": 16.002,
   "e": 16.282,
   "line": "brk1"
  },
  {
   "w": "And",
   "s": 16.782,
   "e": 16.942,
   "line": "brk1"
  },
  {
   "w": "a",
   "s": 16.942,
   "e": 17.022,
   "line": "brk1"
  },
  {
   "w": "lot",
   "s": 17.022,
   "e": 17.182,
   "line": "brk1"
  },
  {
   "w": "of",
   "s": 17.182,
   "e": 17.302,
   "line": "brk1"
  },
  {
   "w": "riders,",
   "s": 17.302,
   "e": 17.622,
   "line": "brk1"
  },
  {
   "w": "all",
   "s": 17.782,
   "e": 17.982,
   "line": "brk1"
  },
  {
   "w": "asking.",
   "s": 17.982,
   "e": 18.302,
   "line": "brk1"
  },
  {
   "w": "Every",
   "s": 18.857,
   "e": 19.057,
   "line": "brk2"
  },
  {
   "w": "rider",
   "s": 19.057,
   "e": 19.357,
   "line": "brk2"
  },
  {
   "w": "checks",
   "s": 19.357,
   "e": 19.697,
   "line": "brk2"
  },
  {
   "w": "every",
   "s": 19.697,
   "e": 20.057,
   "line": "brk2"
  },
  {
   "w": "driver.",
   "s": 20.057,
   "e": 20.417,
   "line": "brk2"
  },
  {
   "w": "The",
   "s": 20.937,
   "e": 21.037,
   "line": "brk2"
  },
  {
   "w": "work",
   "s": 21.037,
   "e": 21.237,
   "line": "brk2"
  },
  {
   "w": "grows",
   "s": 21.237,
   "e": 21.557,
   "line": "brk2"
  },
  {
   "w": "with",
   "s": 21.557,
   "e": 21.797,
   "line": "brk2"
  },
  {
   "w": "riders",
   "s": 21.797,
   "e": 22.037,
   "line": "brk2"
  },
  {
   "w": "times",
   "s": 22.037,
   "e": 22.597,
   "line": "brk2"
  },
  {
   "w": "drivers.",
   "s": 22.597,
   "e": 22.937,
   "line": "brk2"
  },
  {
   "w": "The",
   "s": 23.737,
   "e": 23.837,
   "line": "name"
  },
  {
   "w": "fix",
   "s": 23.837,
   "e": 24.117,
   "line": "name"
  },
  {
   "w": "is",
   "s": 24.117,
   "e": 24.377,
   "line": "name"
  },
  {
   "w": "called",
   "s": 24.377,
   "e": 24.637,
   "line": "name"
  },
  {
   "w": "geospatial",
   "s": 24.637,
   "e": 25.517,
   "line": "name"
  },
  {
   "w": "indexing.",
   "s": 25.517,
   "e": 26.097,
   "line": "name"
  },
  {
   "w": "Put",
   "s": 26.377,
   "e": 26.597,
   "line": "name"
  },
  {
   "w": "the",
   "s": 26.597,
   "e": 26.717,
   "line": "name"
  },
  {
   "w": "city",
   "s": 26.717,
   "e": 26.957,
   "line": "name"
  },
  {
   "w": "on",
   "s": 26.957,
   "e": 27.177,
   "line": "name"
  },
  {
   "w": "a",
   "s": 27.177,
   "e": 27.257,
   "line": "name"
  },
  {
   "w": "honeycomb.",
   "s": 27.257,
   "e": 27.657,
   "line": "name"
  },
  {
   "w": "Every",
   "s": 28.162,
   "e": 28.382,
   "line": "cells"
  },
  {
   "w": "location",
   "s": 28.382,
   "e": 28.782,
   "line": "cells"
  },
  {
   "w": "falls",
   "s": 28.782,
   "e": 29.282,
   "line": "cells"
  },
  {
   "w": "in",
   "s": 29.282,
   "e": 29.502,
   "line": "cells"
  },
  {
   "w": "one",
   "s": 29.502,
   "e": 29.722,
   "line": "cells"
  },
  {
   "w": "cell,",
   "s": 29.722,
   "e": 30.002,
   "line": "cells"
  },
  {
   "w": "and",
   "s": 30.322,
   "e": 30.502,
   "line": "cells"
  },
  {
   "w": "every",
   "s": 30.502,
   "e": 30.782,
   "line": "cells"
  },
  {
   "w": "cell",
   "s": 30.782,
   "e": 31.062,
   "line": "cells"
  },
  {
   "w": "has",
   "s": 31.062,
   "e": 31.322,
   "line": "cells"
  },
  {
   "w": "an",
   "s": 31.322,
   "e": 31.442,
   "line": "cells"
  },
  {
   "w": "ID.",
   "s": 31.442,
   "e": 31.642,
   "line": "cells"
  },
  {
   "w": "Now,",
   "s": 32.197,
   "e": 32.397,
   "line": "near"
  },
  {
   "w": "nearest",
   "s": 32.537,
   "e": 32.737,
   "line": "near"
  },
  {
   "w": "driver",
   "s": 32.737,
   "e": 33.137,
   "line": "near"
  },
  {
   "w": "means:",
   "s": 33.137,
   "e": 33.457,
   "line": "near"
  },
  {
   "w": "your",
   "s": 33.457,
   "e": 33.957,
   "line": "near"
  },
  {
   "w": "cell,",
   "s": 33.957,
   "e": 34.257,
   "line": "near"
  },
  {
   "w": "plus",
   "s": 34.337,
   "e": 34.517,
   "line": "near"
  },
  {
   "w": "the",
   "s": 34.517,
   "e": 34.737,
   "line": "near"
  },
  {
   "w": "ring",
   "s": 34.737,
   "e": 34.917,
   "line": "near"
  },
  {
   "w": "around",
   "s": 34.917,
   "e": 35.157,
   "line": "near"
  },
  {
   "w": "it.",
   "s": 35.157,
   "e": 35.377,
   "line": "near"
  },
  {
   "w": "Measure",
   "s": 35.697,
   "e": 35.997,
   "line": "near"
  },
  {
   "w": "only",
   "s": 35.997,
   "e": 36.317,
   "line": "near"
  },
  {
   "w": "those.",
   "s": 36.317,
   "e": 36.657,
   "line": "near"
  },
  {
   "w": "Why",
   "s": 37.389,
   "e": 37.549,
   "line": "hex"
  },
  {
   "w": "hexagons?",
   "s": 37.549,
   "e": 38.209,
   "line": "hex"
  },
  {
   "w": "A",
   "s": 38.609,
   "e": 38.689,
   "line": "hex"
  },
  {
   "w": "square",
   "s": 38.689,
   "e": 38.869,
   "line": "hex"
  },
  {
   "w": "has",
   "s": 38.869,
   "e": 39.169,
   "line": "hex"
  },
  {
   "w": "two",
   "s": 39.169,
   "e": 39.409,
   "line": "hex"
  },
  {
   "w": "neighbour",
   "s": 39.409,
   "e": 39.609,
   "line": "hex"
  },
  {
   "w": "distances,",
   "s": 39.609,
   "e": 40.109,
   "line": "hex"
  },
  {
   "w": "edge",
   "s": 40.429,
   "e": 40.669,
   "line": "hex"
  },
  {
   "w": "and",
   "s": 40.669,
   "e": 40.829,
   "line": "hex"
  },
  {
   "w": "corner.",
   "s": 40.829,
   "e": 41.129,
   "line": "hex"
  },
  {
   "w": "A",
   "s": 41.689,
   "e": 41.789,
   "line": "hex"
  },
  {
   "w": "hexagon",
   "s": 41.789,
   "e": 42.269,
   "line": "hex"
  },
  {
   "w": "has",
   "s": 42.269,
   "e": 42.529,
   "line": "hex"
  },
  {
   "w": "just",
   "s": 42.529,
   "e": 42.749,
   "line": "hex"
  },
  {
   "w": "one.",
   "s": 42.749,
   "e": 42.989,
   "line": "hex"
  },
  {
   "w": "Uber",
   "s": 43.607,
   "e": 43.847,
   "line": "uber"
  },
  {
   "w": "built",
   "s": 43.847,
   "e": 44.107,
   "line": "uber"
  },
  {
   "w": "this",
   "s": 44.107,
   "e": 44.407,
   "line": "uber"
  },
  {
   "w": "as",
   "s": 44.407,
   "e": 44.547,
   "line": "uber"
  },
  {
   "w": "H3,",
   "s": 44.547,
   "e": 45.147,
   "line": "uber"
  },
  {
   "w": "its",
   "s": 45.627,
   "e": 45.807,
   "line": "uber"
  },
  {
   "w": "grid",
   "s": 45.807,
   "e": 46.047,
   "line": "uber"
  },
  {
   "w": "for",
   "s": 46.047,
   "e": 46.247,
   "line": "uber"
  },
  {
   "w": "pricing",
   "s": 46.247,
   "e": 46.647,
   "line": "uber"
  },
  {
   "w": "and",
   "s": 46.647,
   "e": 46.947,
   "line": "uber"
  },
  {
   "w": "dispatch.",
   "s": 46.947,
   "e": 47.207,
   "line": "uber"
  },
  {
   "w": "It",
   "s": 48.027,
   "e": 48.147,
   "line": "uber"
  },
  {
   "w": "calculates",
   "s": 48.147,
   "e": 48.747,
   "line": "uber"
  },
  {
   "w": "surge",
   "s": 48.747,
   "e": 49.007,
   "line": "uber"
  },
  {
   "w": "pricing",
   "s": 49.007,
   "e": 49.527,
   "line": "uber"
  },
  {
   "w": "by",
   "s": 49.527,
   "e": 49.807,
   "line": "uber"
  },
  {
   "w": "measuring",
   "s": 49.807,
   "e": 50.207,
   "line": "uber"
  },
  {
   "w": "supply",
   "s": 50.207,
   "e": 50.627,
   "line": "uber"
  },
  {
   "w": "and",
   "s": 50.627,
   "e": 50.947,
   "line": "uber"
  },
  {
   "w": "demand",
   "s": 50.947,
   "e": 51.347,
   "line": "uber"
  },
  {
   "w": "in",
   "s": 51.347,
   "e": 51.547,
   "line": "uber"
  },
  {
   "w": "hexagons.",
   "s": 51.547,
   "e": 52.167,
   "line": "uber"
  },
  {
   "w": "122",
   "s": 52.754,
   "e": 53.814,
   "line": "nums"
  },
  {
   "w": "base",
   "s": 53.814,
   "e": 54.014,
   "line": "nums"
  },
  {
   "w": "cells",
   "s": 54.014,
   "e": 54.374,
   "line": "nums"
  },
  {
   "w": "cover",
   "s": 54.374,
   "e": 54.654,
   "line": "nums"
  },
  {
   "w": "the",
   "s": 54.654,
   "e": 54.814,
   "line": "nums"
  },
  {
   "w": "Earth.",
   "s": 54.814,
   "e": 55.054,
   "line": "nums"
  },
  {
   "w": "16",
   "s": 55.654,
   "e": 56.014,
   "line": "nums"
  },
  {
   "w": "resolutions,",
   "s": 56.014,
   "e": 56.514,
   "line": "nums"
  },
  {
   "w": "each",
   "s": 57.094,
   "e": 57.334,
   "line": "nums"
  },
  {
   "w": "finer",
   "s": 57.334,
   "e": 57.634,
   "line": "nums"
  },
  {
   "w": "cell",
   "s": 57.634,
   "e": 58.034,
   "line": "nums"
  },
  {
   "w": "about",
   "s": 58.034,
   "e": 58.294,
   "line": "nums"
  },
  {
   "w": "one",
   "s": 58.294,
   "e": 58.654,
   "line": "nums"
  },
  {
   "w": "seventh",
   "s": 58.654,
   "e": 58.974,
   "line": "nums"
  },
  {
   "w": "the",
   "s": 58.974,
   "e": 59.234,
   "line": "nums"
  },
  {
   "w": "area.",
   "s": 59.234,
   "e": 59.474,
   "line": "nums"
  },
  {
   "w": "Compact",
   "s": 60.039,
   "e": 60.519,
   "line": "cmp"
  },
  {
   "w": "with",
   "s": 60.519,
   "e": 60.699,
   "line": "cmp"
  },
  {
   "w": "mixed",
   "s": 60.699,
   "e": 60.959,
   "line": "cmp"
  },
  {
   "w": "sizes,",
   "s": 60.959,
   "e": 61.479,
   "line": "cmp"
  },
  {
   "w": "and",
   "s": 61.959,
   "e": 62.119,
   "line": "cmp"
  },
  {
   "w": "California",
   "s": 62.119,
   "e": 62.639,
   "line": "cmp"
  },
  {
   "w": "drops",
   "s": 62.639,
   "e": 63.139,
   "line": "cmp"
  },
  {
   "w": "from",
   "s": 63.139,
   "e": 63.439,
   "line": "cmp"
  },
  {
   "w": "10,633",
   "s": 63.439,
   "e": 65.099,
   "line": "cmp"
  },
  {
   "w": "hexagons",
   "s": 65.099,
   "e": 65.779,
   "line": "cmp"
  },
  {
   "w": "to",
   "s": 65.779,
   "e": 66.219,
   "line": "cmp"
  },
  {
   "w": "901.",
   "s": 66.219,
   "e": 67.279,
   "line": "cmp"
  },
  {
   "w": "The",
   "s": 67.912,
   "e": 67.992,
   "line": "cost"
  },
  {
   "w": "cost?",
   "s": 67.992,
   "e": 68.372,
   "line": "cost"
  },
  {
   "w": "Hexagons",
   "s": 68.712,
   "e": 69.192,
   "line": "cost"
  },
  {
   "w": "alone",
   "s": 69.192,
   "e": 69.412,
   "line": "cost"
  },
  {
   "w": "can't",
   "s": 69.412,
   "e": 69.952,
   "line": "cost"
  },
  {
   "w": "cover",
   "s": 69.952,
   "e": 70.172,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 70.172,
   "e": 70.312,
   "line": "cost"
  },
  {
   "w": "globe.",
   "s": 70.312,
   "e": 70.572,
   "line": "cost"
  },
  {
   "w": "Twelve",
   "s": 71.152,
   "e": 71.392,
   "line": "cost"
  },
  {
   "w": "pentagons",
   "s": 71.392,
   "e": 72.192,
   "line": "cost"
  },
  {
   "w": "are",
   "s": 72.192,
   "e": 72.332,
   "line": "cost"
  },
  {
   "w": "unavoidable,",
   "s": 72.332,
   "e": 73.072,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 73.392,
   "e": 73.512,
   "line": "cost"
  },
  {
   "w": "Uber",
   "s": 73.512,
   "e": 73.752,
   "line": "cost"
  },
  {
   "w": "put",
   "s": 73.752,
   "e": 73.992,
   "line": "cost"
  },
  {
   "w": "them",
   "s": 73.992,
   "e": 74.132,
   "line": "cost"
  },
  {
   "w": "all",
   "s": 74.132,
   "e": 74.312,
   "line": "cost"
  },
  {
   "w": "in",
   "s": 74.312,
   "e": 74.432,
   "line": "cost"
  },
  {
   "w": "the",
   "s": 74.432,
   "e": 74.532,
   "line": "cost"
  },
  {
   "w": "ocean.",
   "s": 74.532,
   "e": 74.852,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 75.548,
   "e": 75.668,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 75.668,
   "e": 75.788,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 75.788,
   "e": 76.148,
   "line": "tips"
  },
  {
   "w": "index",
   "s": 76.588,
   "e": 76.908,
   "line": "tips"
  },
  {
   "w": "locations",
   "s": 76.908,
   "e": 77.568,
   "line": "tips"
  },
  {
   "w": "into",
   "s": 77.568,
   "e": 77.868,
   "line": "tips"
  },
  {
   "w": "cells,",
   "s": 77.868,
   "e": 78.228,
   "line": "tips"
  },
  {
   "w": "search",
   "s": 78.608,
   "e": 78.748,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 78.748,
   "e": 78.988,
   "line": "tips"
  },
  {
   "w": "cell",
   "s": 78.988,
   "e": 79.268,
   "line": "tips"
  },
  {
   "w": "and",
   "s": 79.268,
   "e": 79.428,
   "line": "tips"
  },
  {
   "w": "its",
   "s": 79.428,
   "e": 79.588,
   "line": "tips"
  },
  {
   "w": "neighbours,",
   "s": 79.588,
   "e": 79.868,
   "line": "tips"
  },
  {
   "w": "then",
   "s": 79.868,
   "e": 80.528,
   "line": "tips"
  },
  {
   "w": "measure",
   "s": 80.528,
   "e": 80.788,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 80.788,
   "e": 80.968,
   "line": "tips"
  },
  {
   "w": "few",
   "s": 80.968,
   "e": 81.168,
   "line": "tips"
  },
  {
   "w": "left.",
   "s": 81.168,
   "e": 81.448,
   "line": "tips"
  },
  {
   "w": "Your",
   "s": 82.036,
   "e": 82.156,
   "line": "twist"
  },
  {
   "w": "turn:",
   "s": 82.156,
   "e": 82.516,
   "line": "twist"
  },
  {
   "w": "what",
   "s": 82.716,
   "e": 82.816,
   "line": "twist"
  },
  {
   "w": "goes",
   "s": 82.816,
   "e": 82.996,
   "line": "twist"
  },
  {
   "w": "wrong",
   "s": 82.996,
   "e": 83.236,
   "line": "twist"
  },
  {
   "w": "if",
   "s": 83.236,
   "e": 83.376,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 83.376,
   "e": 83.496,
   "line": "twist"
  },
  {
   "w": "cells",
   "s": 83.496,
   "e": 83.696,
   "line": "twist"
  },
  {
   "w": "are",
   "s": 83.696,
   "e": 83.856,
   "line": "twist"
  },
  {
   "w": "too",
   "s": 83.856,
   "e": 84.016,
   "line": "twist"
  },
  {
   "w": "big?",
   "s": 84.016,
   "e": 84.236,
   "line": "twist"
  },
  {
   "w": "And",
   "s": 84.676,
   "e": 84.856,
   "line": "twist"
  },
  {
   "w": "if",
   "s": 84.856,
   "e": 84.956,
   "line": "twist"
  },
  {
   "w": "they're",
   "s": 84.956,
   "e": 85.136,
   "line": "twist"
  },
  {
   "w": "too",
   "s": 85.136,
   "e": 85.336,
   "line": "twist"
  },
  {
   "w": "small?",
   "s": 85.336,
   "e": 85.636,
   "line": "twist"
  },
  {
   "w": "Tell",
   "s": 86.056,
   "e": 86.216,
   "line": "twist"
  },
  {
   "w": "me",
   "s": 86.216,
   "e": 86.376,
   "line": "twist"
  },
  {
   "w": "in",
   "s": 86.376,
   "e": 86.476,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 86.476,
   "e": 86.556,
   "line": "twist"
  },
  {
   "w": "comments.",
   "s": 86.556,
   "e": 86.796,
   "line": "twist"
  }
 ]
};
