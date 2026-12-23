window.VOICE = {
 "total": 82.887,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 3.971,
   "text": "A driver opens the app: my trips in Bengaluru, last week."
  },
  {
   "id": "ask",
   "start": 4.321,
   "end": 6.878,
   "text": "Your interviewer asks: how do you make that fast?"
  },
  {
   "id": "you",
   "start": 7.128,
   "end": 10.846,
   "text": "You say: one database, an index on driver and city. Done."
  },
  {
   "id": "stat",
   "start": 11.196,
   "end": 16.895,
   "text": "Sounds right. But in early 2014, Uber was running out of database space for trip data."
  },
  {
   "id": "single",
   "start": 17.195,
   "end": 21.941,
   "text": "It all sat on one Postgres instance. Uber expected it to fail by year's end."
  },
  {
   "id": "split",
   "start": 22.341,
   "end": 27.546,
   "text": "So split trips over many machines. Now a trip and its index entry may sit on different ones."
  },
  {
   "id": "sync",
   "start": 27.846,
   "end": 32.521,
   "text": "And keep both in step, in one transaction? Two machines coordinate on every write."
  },
  {
   "id": "name",
   "start": 32.921,
   "end": 36.777,
   "text": "Here's the idea: an index is a second copy you must keep in step."
  },
  {
   "id": "library",
   "start": 37.027,
   "end": 39.159,
   "text": "Like a catalogue card for every new book."
  },
  {
   "id": "trade",
   "start": 39.459,
   "end": 47.608,
   "text": "File the card at once, with two-phase commit: correct, but slow, and stuck if anyone's down. Or a moment later: fast, briefly behind."
  },
  {
   "id": "uber",
   "start": 48.008,
   "end": 56.054,
   "text": "Uber built Schemaless on sharded MySQL. Each index has a shard field, like the driver's ID: one lookup, one shard."
  },
  {
   "id": "choice",
   "start": 56.354,
   "end": 61.563,
   "text": "Its indexes are eventually consistent: two-phase commit would add significant overhead."
  },
  {
   "id": "lag",
   "start": 61.813,
   "end": 64.445,
   "text": "The lag? Usually well below 20 milliseconds."
  },
  {
   "id": "cost",
   "start": 64.845,
   "end": 67.832,
   "text": "The cost: users may see stale data in the indexes."
  },
  {
   "id": "tips",
   "start": 68.232,
   "end": 73.877,
   "text": "In your interview: name the shard field. With the write, or after? If after, why is a short lag fine?"
  },
  {
   "id": "turn",
   "start": 74.277,
   "end": 81.487,
   "text": "Shard an index by trip status: paid or unpaid. The post calls that detrimental. Why? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "A",
   "s": 0.4,
   "e": 0.5,
   "line": "hook"
  },
  {
   "w": "driver",
   "s": 0.5,
   "e": 0.8,
   "line": "hook"
  },
  {
   "w": "opens",
   "s": 0.8,
   "e": 1.18,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 1.18,
   "e": 1.4,
   "line": "hook"
  },
  {
   "w": "app:",
   "s": 1.4,
   "e": 1.62,
   "line": "hook"
  },
  {
   "w": "my",
   "s": 1.98,
   "e": 2.12,
   "line": "hook"
  },
  {
   "w": "trips",
   "s": 2.12,
   "e": 2.46,
   "line": "hook"
  },
  {
   "w": "in",
   "s": 2.46,
   "e": 2.58,
   "line": "hook"
  },
  {
   "w": "Bengaluru,",
   "s": 2.58,
   "e": 3.14,
   "line": "hook"
  },
  {
   "w": "last",
   "s": 3.28,
   "e": 3.48,
   "line": "hook"
  },
  {
   "w": "week.",
   "s": 3.48,
   "e": 3.74,
   "line": "hook"
  },
  {
   "w": "Your",
   "s": 4.321,
   "e": 4.461,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 4.461,
   "e": 4.981,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 4.981,
   "e": 5.261,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 5.261,
   "e": 5.741,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 5.741,
   "e": 5.861,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 5.861,
   "e": 5.961,
   "line": "ask"
  },
  {
   "w": "make",
   "s": 5.961,
   "e": 6.121,
   "line": "ask"
  },
  {
   "w": "that",
   "s": 6.121,
   "e": 6.301,
   "line": "ask"
  },
  {
   "w": "fast?",
   "s": 6.301,
   "e": 6.561,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 7.128,
   "e": 7.228,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 7.228,
   "e": 7.488,
   "line": "you"
  },
  {
   "w": "one",
   "s": 7.708,
   "e": 7.868,
   "line": "you"
  },
  {
   "w": "database,",
   "s": 7.868,
   "e": 8.288,
   "line": "you"
  },
  {
   "w": "an",
   "s": 8.568,
   "e": 8.648,
   "line": "you"
  },
  {
   "w": "index",
   "s": 8.648,
   "e": 8.868,
   "line": "you"
  },
  {
   "w": "on",
   "s": 8.868,
   "e": 9.068,
   "line": "you"
  },
  {
   "w": "driver",
   "s": 9.068,
   "e": 9.368,
   "line": "you"
  },
  {
   "w": "and",
   "s": 9.368,
   "e": 9.568,
   "line": "you"
  },
  {
   "w": "city.",
   "s": 9.568,
   "e": 9.828,
   "line": "you"
  },
  {
   "w": "Done.",
   "s": 10.288,
   "e": 10.588,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 11.196,
   "e": 11.456,
   "line": "stat"
  },
  {
   "w": "right.",
   "s": 11.456,
   "e": 11.736,
   "line": "stat"
  },
  {
   "w": "But",
   "s": 12.236,
   "e": 12.416,
   "line": "stat"
  },
  {
   "w": "in",
   "s": 12.416,
   "e": 12.536,
   "line": "stat"
  },
  {
   "w": "early",
   "s": 12.536,
   "e": 12.796,
   "line": "stat"
  },
  {
   "w": "2014,",
   "s": 12.796,
   "e": 13.536,
   "line": "stat"
  },
  {
   "w": "Uber",
   "s": 13.996,
   "e": 14.236,
   "line": "stat"
  },
  {
   "w": "was",
   "s": 14.236,
   "e": 14.516,
   "line": "stat"
  },
  {
   "w": "running",
   "s": 14.516,
   "e": 14.796,
   "line": "stat"
  },
  {
   "w": "out",
   "s": 14.796,
   "e": 14.976,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 14.976,
   "e": 15.076,
   "line": "stat"
  },
  {
   "w": "database",
   "s": 15.076,
   "e": 15.456,
   "line": "stat"
  },
  {
   "w": "space",
   "s": 15.456,
   "e": 15.916,
   "line": "stat"
  },
  {
   "w": "for",
   "s": 15.916,
   "e": 16.176,
   "line": "stat"
  },
  {
   "w": "trip",
   "s": 16.176,
   "e": 16.416,
   "line": "stat"
  },
  {
   "w": "data.",
   "s": 16.416,
   "e": 16.656,
   "line": "stat"
  },
  {
   "w": "It",
   "s": 17.195,
   "e": 17.295,
   "line": "single"
  },
  {
   "w": "all",
   "s": 17.295,
   "e": 17.475,
   "line": "single"
  },
  {
   "w": "sat",
   "s": 17.475,
   "e": 17.755,
   "line": "single"
  },
  {
   "w": "on",
   "s": 17.755,
   "e": 17.935,
   "line": "single"
  },
  {
   "w": "one",
   "s": 17.935,
   "e": 18.175,
   "line": "single"
  },
  {
   "w": "Postgres",
   "s": 18.175,
   "e": 18.715,
   "line": "single"
  },
  {
   "w": "instance.",
   "s": 18.715,
   "e": 19.135,
   "line": "single"
  },
  {
   "w": "Uber",
   "s": 19.735,
   "e": 19.935,
   "line": "single"
  },
  {
   "w": "expected",
   "s": 19.935,
   "e": 20.295,
   "line": "single"
  },
  {
   "w": "it",
   "s": 20.295,
   "e": 20.635,
   "line": "single"
  },
  {
   "w": "to",
   "s": 20.635,
   "e": 20.755,
   "line": "single"
  },
  {
   "w": "fail",
   "s": 20.755,
   "e": 20.975,
   "line": "single"
  },
  {
   "w": "by",
   "s": 20.975,
   "e": 21.195,
   "line": "single"
  },
  {
   "w": "year's",
   "s": 21.195,
   "e": 21.575,
   "line": "single"
  },
  {
   "w": "end.",
   "s": 21.575,
   "e": 21.775,
   "line": "single"
  },
  {
   "w": "So",
   "s": 22.341,
   "e": 22.481,
   "line": "split"
  },
  {
   "w": "split",
   "s": 22.481,
   "e": 22.741,
   "line": "split"
  },
  {
   "w": "trips",
   "s": 22.741,
   "e": 23.141,
   "line": "split"
  },
  {
   "w": "over",
   "s": 23.141,
   "e": 23.301,
   "line": "split"
  },
  {
   "w": "many",
   "s": 23.301,
   "e": 23.541,
   "line": "split"
  },
  {
   "w": "machines.",
   "s": 23.541,
   "e": 23.901,
   "line": "split"
  },
  {
   "w": "Now",
   "s": 24.621,
   "e": 24.761,
   "line": "split"
  },
  {
   "w": "a",
   "s": 24.761,
   "e": 24.981,
   "line": "split"
  },
  {
   "w": "trip",
   "s": 24.981,
   "e": 25.281,
   "line": "split"
  },
  {
   "w": "and",
   "s": 25.281,
   "e": 25.461,
   "line": "split"
  },
  {
   "w": "its",
   "s": 25.461,
   "e": 25.581,
   "line": "split"
  },
  {
   "w": "index",
   "s": 25.581,
   "e": 25.861,
   "line": "split"
  },
  {
   "w": "entry",
   "s": 25.861,
   "e": 26.321,
   "line": "split"
  },
  {
   "w": "may",
   "s": 26.321,
   "e": 26.541,
   "line": "split"
  },
  {
   "w": "sit",
   "s": 26.541,
   "e": 26.741,
   "line": "split"
  },
  {
   "w": "on",
   "s": 26.741,
   "e": 26.861,
   "line": "split"
  },
  {
   "w": "different",
   "s": 26.861,
   "e": 27.081,
   "line": "split"
  },
  {
   "w": "ones.",
   "s": 27.081,
   "e": 27.321,
   "line": "split"
  },
  {
   "w": "And",
   "s": 27.846,
   "e": 27.946,
   "line": "sync"
  },
  {
   "w": "keep",
   "s": 27.946,
   "e": 28.086,
   "line": "sync"
  },
  {
   "w": "both",
   "s": 28.086,
   "e": 28.366,
   "line": "sync"
  },
  {
   "w": "in",
   "s": 28.366,
   "e": 28.586,
   "line": "sync"
  },
  {
   "w": "step,",
   "s": 28.586,
   "e": 28.846,
   "line": "sync"
  },
  {
   "w": "in",
   "s": 29.066,
   "e": 29.186,
   "line": "sync"
  },
  {
   "w": "one",
   "s": 29.186,
   "e": 29.366,
   "line": "sync"
  },
  {
   "w": "transaction?",
   "s": 29.366,
   "e": 29.986,
   "line": "sync"
  },
  {
   "w": "Two",
   "s": 30.586,
   "e": 30.666,
   "line": "sync"
  },
  {
   "w": "machines",
   "s": 30.666,
   "e": 31.006,
   "line": "sync"
  },
  {
   "w": "coordinate",
   "s": 31.006,
   "e": 31.446,
   "line": "sync"
  },
  {
   "w": "on",
   "s": 31.446,
   "e": 31.786,
   "line": "sync"
  },
  {
   "w": "every",
   "s": 31.786,
   "e": 32.026,
   "line": "sync"
  },
  {
   "w": "write.",
   "s": 32.026,
   "e": 32.286,
   "line": "sync"
  },
  {
   "w": "Here's",
   "s": 32.921,
   "e": 33.201,
   "line": "name"
  },
  {
   "w": "the",
   "s": 33.201,
   "e": 33.301,
   "line": "name"
  },
  {
   "w": "idea:",
   "s": 33.301,
   "e": 33.641,
   "line": "name"
  },
  {
   "w": "an",
   "s": 34.141,
   "e": 34.221,
   "line": "name"
  },
  {
   "w": "index",
   "s": 34.221,
   "e": 34.561,
   "line": "name"
  },
  {
   "w": "is",
   "s": 34.561,
   "e": 34.861,
   "line": "name"
  },
  {
   "w": "a",
   "s": 34.861,
   "e": 34.961,
   "line": "name"
  },
  {
   "w": "second",
   "s": 34.961,
   "e": 35.221,
   "line": "name"
  },
  {
   "w": "copy",
   "s": 35.221,
   "e": 35.601,
   "line": "name"
  },
  {
   "w": "you",
   "s": 35.601,
   "e": 35.821,
   "line": "name"
  },
  {
   "w": "must",
   "s": 35.821,
   "e": 35.981,
   "line": "name"
  },
  {
   "w": "keep",
   "s": 35.981,
   "e": 36.181,
   "line": "name"
  },
  {
   "w": "in",
   "s": 36.181,
   "e": 36.321,
   "line": "name"
  },
  {
   "w": "step.",
   "s": 36.321,
   "e": 36.561,
   "line": "name"
  },
  {
   "w": "Like",
   "s": 37.027,
   "e": 37.127,
   "line": "library"
  },
  {
   "w": "a",
   "s": 37.127,
   "e": 37.247,
   "line": "library"
  },
  {
   "w": "catalogue",
   "s": 37.247,
   "e": 37.747,
   "line": "library"
  },
  {
   "w": "card",
   "s": 37.747,
   "e": 37.987,
   "line": "library"
  },
  {
   "w": "for",
   "s": 37.987,
   "e": 38.247,
   "line": "library"
  },
  {
   "w": "every",
   "s": 38.247,
   "e": 38.507,
   "line": "library"
  },
  {
   "w": "new",
   "s": 38.507,
   "e": 38.707,
   "line": "library"
  },
  {
   "w": "book.",
   "s": 38.707,
   "e": 38.947,
   "line": "library"
  },
  {
   "w": "File",
   "s": 39.459,
   "e": 39.659,
   "line": "trade"
  },
  {
   "w": "the",
   "s": 39.659,
   "e": 39.819,
   "line": "trade"
  },
  {
   "w": "card",
   "s": 39.819,
   "e": 40.059,
   "line": "trade"
  },
  {
   "w": "at",
   "s": 40.059,
   "e": 40.179,
   "line": "trade"
  },
  {
   "w": "once,",
   "s": 40.179,
   "e": 40.479,
   "line": "trade"
  },
  {
   "w": "with",
   "s": 40.739,
   "e": 40.819,
   "line": "trade"
  },
  {
   "w": "two-phase",
   "s": 40.819,
   "e": 41.259,
   "line": "trade"
  },
  {
   "w": "commit:",
   "s": 41.259,
   "e": 41.639,
   "line": "trade"
  },
  {
   "w": "correct,",
   "s": 41.939,
   "e": 42.219,
   "line": "trade"
  },
  {
   "w": "but",
   "s": 42.439,
   "e": 42.519,
   "line": "trade"
  },
  {
   "w": "slow,",
   "s": 42.519,
   "e": 42.899,
   "line": "trade"
  },
  {
   "w": "and",
   "s": 43.139,
   "e": 43.189,
   "line": "trade"
  },
  {
   "w": "stuck",
   "s": 43.159,
   "e": 43.419,
   "line": "trade"
  },
  {
   "w": "if",
   "s": 43.419,
   "e": 43.639,
   "line": "trade"
  },
  {
   "w": "anyone's",
   "s": 43.639,
   "e": 44.039,
   "line": "trade"
  },
  {
   "w": "down.",
   "s": 44.039,
   "e": 44.299,
   "line": "trade"
  },
  {
   "w": "Or",
   "s": 44.879,
   "e": 45.079,
   "line": "trade"
  },
  {
   "w": "a",
   "s": 45.079,
   "e": 45.179,
   "line": "trade"
  },
  {
   "w": "moment",
   "s": 45.179,
   "e": 45.379,
   "line": "trade"
  },
  {
   "w": "later:",
   "s": 45.379,
   "e": 45.659,
   "line": "trade"
  },
  {
   "w": "fast,",
   "s": 46.139,
   "e": 46.379,
   "line": "trade"
  },
  {
   "w": "briefly",
   "s": 46.539,
   "e": 46.899,
   "line": "trade"
  },
  {
   "w": "behind.",
   "s": 46.899,
   "e": 47.279,
   "line": "trade"
  },
  {
   "w": "Uber",
   "s": 48.008,
   "e": 48.228,
   "line": "uber"
  },
  {
   "w": "built",
   "s": 48.228,
   "e": 48.508,
   "line": "uber"
  },
  {
   "w": "Schemaless",
   "s": 48.508,
   "e": 49.168,
   "line": "uber"
  },
  {
   "w": "on",
   "s": 49.168,
   "e": 49.348,
   "line": "uber"
  },
  {
   "w": "sharded",
   "s": 49.348,
   "e": 49.728,
   "line": "uber"
  },
  {
   "w": "MySQL.",
   "s": 49.728,
   "e": 50.368,
   "line": "uber"
  },
  {
   "w": "Each",
   "s": 51.168,
   "e": 51.448,
   "line": "uber"
  },
  {
   "w": "index",
   "s": 51.448,
   "e": 51.748,
   "line": "uber"
  },
  {
   "w": "has",
   "s": 51.748,
   "e": 52.068,
   "line": "uber"
  },
  {
   "w": "a",
   "s": 52.068,
   "e": 52.228,
   "line": "uber"
  },
  {
   "w": "shard",
   "s": 52.228,
   "e": 52.508,
   "line": "uber"
  },
  {
   "w": "field,",
   "s": 52.508,
   "e": 52.808,
   "line": "uber"
  },
  {
   "w": "like",
   "s": 53.108,
   "e": 53.208,
   "line": "uber"
  },
  {
   "w": "the",
   "s": 53.208,
   "e": 53.348,
   "line": "uber"
  },
  {
   "w": "driver's",
   "s": 53.348,
   "e": 53.808,
   "line": "uber"
  },
  {
   "w": "ID:",
   "s": 53.808,
   "e": 54.088,
   "line": "uber"
  },
  {
   "w": "one",
   "s": 54.588,
   "e": 54.888,
   "line": "uber"
  },
  {
   "w": "lookup,",
   "s": 54.888,
   "e": 55.248,
   "line": "uber"
  },
  {
   "w": "one",
   "s": 55.408,
   "e": 55.548,
   "line": "uber"
  },
  {
   "w": "shard.",
   "s": 55.548,
   "e": 55.928,
   "line": "uber"
  },
  {
   "w": "Its",
   "s": 56.354,
   "e": 56.474,
   "line": "choice"
  },
  {
   "w": "indexes",
   "s": 56.474,
   "e": 57.134,
   "line": "choice"
  },
  {
   "w": "are",
   "s": 57.134,
   "e": 57.274,
   "line": "choice"
  },
  {
   "w": "eventually",
   "s": 57.274,
   "e": 57.714,
   "line": "choice"
  },
  {
   "w": "consistent:",
   "s": 57.714,
   "e": 58.374,
   "line": "choice"
  },
  {
   "w": "two-phase",
   "s": 58.374,
   "e": 59.374,
   "line": "choice"
  },
  {
   "w": "commit",
   "s": 59.374,
   "e": 59.754,
   "line": "choice"
  },
  {
   "w": "would",
   "s": 59.754,
   "e": 60.094,
   "line": "choice"
  },
  {
   "w": "add",
   "s": 60.094,
   "e": 60.334,
   "line": "choice"
  },
  {
   "w": "significant",
   "s": 60.334,
   "e": 60.914,
   "line": "choice"
  },
  {
   "w": "overhead.",
   "s": 60.914,
   "e": 61.274,
   "line": "choice"
  },
  {
   "w": "The",
   "s": 61.814,
   "e": 61.914,
   "line": "lag"
  },
  {
   "w": "lag?",
   "s": 61.914,
   "e": 62.174,
   "line": "lag"
  },
  {
   "w": "Usually",
   "s": 62.494,
   "e": 62.793,
   "line": "lag"
  },
  {
   "w": "well",
   "s": 62.793,
   "e": 63.073,
   "line": "lag"
  },
  {
   "w": "below",
   "s": 63.073,
   "e": 63.274,
   "line": "lag"
  },
  {
   "w": "20",
   "s": 63.274,
   "e": 63.634,
   "line": "lag"
  },
  {
   "w": "milliseconds.",
   "s": 63.634,
   "e": 64.034,
   "line": "lag"
  },
  {
   "w": "The",
   "s": 64.845,
   "e": 64.925,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 64.925,
   "e": 65.245,
   "line": "cost"
  },
  {
   "w": "users",
   "s": 65.585,
   "e": 65.845,
   "line": "cost"
  },
  {
   "w": "may",
   "s": 65.845,
   "e": 66.125,
   "line": "cost"
  },
  {
   "w": "see",
   "s": 66.125,
   "e": 66.265,
   "line": "cost"
  },
  {
   "w": "stale",
   "s": 66.265,
   "e": 66.565,
   "line": "cost"
  },
  {
   "w": "data",
   "s": 66.565,
   "e": 66.885,
   "line": "cost"
  },
  {
   "w": "in",
   "s": 66.885,
   "e": 67.045,
   "line": "cost"
  },
  {
   "w": "the",
   "s": 67.045,
   "e": 67.145,
   "line": "cost"
  },
  {
   "w": "indexes.",
   "s": 67.145,
   "e": 67.705,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 68.232,
   "e": 68.332,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 68.332,
   "e": 68.432,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 68.432,
   "e": 68.772,
   "line": "tips"
  },
  {
   "w": "name",
   "s": 68.972,
   "e": 69.132,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 69.132,
   "e": 69.312,
   "line": "tips"
  },
  {
   "w": "shard",
   "s": 69.312,
   "e": 69.632,
   "line": "tips"
  },
  {
   "w": "field.",
   "s": 69.632,
   "e": 69.912,
   "line": "tips"
  },
  {
   "w": "With",
   "s": 70.412,
   "e": 70.512,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 70.512,
   "e": 70.672,
   "line": "tips"
  },
  {
   "w": "write,",
   "s": 70.672,
   "e": 70.872,
   "line": "tips"
  },
  {
   "w": "or",
   "s": 71.012,
   "e": 71.112,
   "line": "tips"
  },
  {
   "w": "after?",
   "s": 71.112,
   "e": 71.392,
   "line": "tips"
  },
  {
   "w": "If",
   "s": 71.812,
   "e": 71.952,
   "line": "tips"
  },
  {
   "w": "after,",
   "s": 71.952,
   "e": 72.232,
   "line": "tips"
  },
  {
   "w": "why",
   "s": 72.432,
   "e": 72.572,
   "line": "tips"
  },
  {
   "w": "is",
   "s": 72.572,
   "e": 72.772,
   "line": "tips"
  },
  {
   "w": "a",
   "s": 72.772,
   "e": 72.872,
   "line": "tips"
  },
  {
   "w": "short",
   "s": 72.872,
   "e": 73.092,
   "line": "tips"
  },
  {
   "w": "lag",
   "s": 73.092,
   "e": 73.312,
   "line": "tips"
  },
  {
   "w": "fine?",
   "s": 73.312,
   "e": 73.632,
   "line": "tips"
  },
  {
   "w": "Shard",
   "s": 74.277,
   "e": 74.617,
   "line": "turn"
  },
  {
   "w": "an",
   "s": 74.617,
   "e": 74.717,
   "line": "turn"
  },
  {
   "w": "index",
   "s": 74.717,
   "e": 75.057,
   "line": "turn"
  },
  {
   "w": "by",
   "s": 75.057,
   "e": 75.277,
   "line": "turn"
  },
  {
   "w": "trip",
   "s": 75.277,
   "e": 75.537,
   "line": "turn"
  },
  {
   "w": "status:",
   "s": 75.537,
   "e": 75.937,
   "line": "turn"
  },
  {
   "w": "paid",
   "s": 76.217,
   "e": 76.517,
   "line": "turn"
  },
  {
   "w": "or",
   "s": 76.517,
   "e": 76.797,
   "line": "turn"
  },
  {
   "w": "unpaid.",
   "s": 76.797,
   "e": 77.317,
   "line": "turn"
  },
  {
   "w": "The",
   "s": 77.757,
   "e": 77.857,
   "line": "turn"
  },
  {
   "w": "post",
   "s": 77.857,
   "e": 78.097,
   "line": "turn"
  },
  {
   "w": "calls",
   "s": 78.097,
   "e": 78.437,
   "line": "turn"
  },
  {
   "w": "that",
   "s": 78.437,
   "e": 78.717,
   "line": "turn"
  },
  {
   "w": "detrimental.",
   "s": 78.717,
   "e": 79.077,
   "line": "turn"
  },
  {
   "w": "Why?",
   "s": 79.697,
   "e": 79.937,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 80.397,
   "e": 80.537,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 80.537,
   "e": 80.697,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 80.697,
   "e": 80.797,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 80.797,
   "e": 80.877,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 80.877,
   "e": 81.137,
   "line": "turn"
  }
 ]
};
