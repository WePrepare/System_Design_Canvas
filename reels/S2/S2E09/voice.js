window.VOICE = {
 "total": 85.864,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 6.651,
   "text": "Your version 0 works. Then it takes off: ten times the customers, a nightly file ten times bigger."
  },
  {
   "id": "ask",
   "start": 6.951,
   "end": 10.873,
   "text": "Your interviewer asks: what breaks first, and what do you change, in what order?"
  },
  {
   "id": "brief",
   "start": 11.173,
   "end": 16.911,
   "text": "Practice numbers: 20 million customers, about 2,000 report requests a second at peak."
  },
  {
   "id": "rows",
   "start": 17.111,
   "end": 21.376,
   "text": "200 million new rows a night. Data heading past 20 terabytes."
  },
  {
   "id": "rank",
   "start": 21.726,
   "end": 27.703,
   "text": "Rank before you change anything. Report reads hurt first: ten times as many, each a heavy query."
  },
  {
   "id": "rest",
   "start": 27.903,
   "end": 33.087,
   "text": "Then the nightly import. Then old data on costly machines. Web servers are easiest."
  },
  {
   "id": "fix",
   "start": 33.437,
   "end": 38.257,
   "text": "Don't leap to shards. Cheapest first: more app servers behind the load balancer."
  },
  {
   "id": "cache",
   "start": 38.457,
   "end": 42.741,
   "text": "A cache for report results, so sorting and filtering skip the main database."
  },
  {
   "id": "repl",
   "start": 42.941,
   "end": 47.301,
   "text": "Read replicas, if reads still dominate. Mind the lag after the import."
  },
  {
   "id": "split",
   "start": 47.501,
   "end": 52.642,
   "text": "Only then, split by time: current year on the big machine, older years on cheaper ones."
  },
  {
   "id": "zer",
   "start": 52.992,
   "end": 59.639,
   "text": "At Zerodha, the cache came first: a separate Postgres database holding report results, rebuilt every night."
  },
  {
   "id": "shard",
   "start": 59.889,
   "end": 64.069,
   "text": "Then about 20 terabytes, split by financial year over four shards."
  },
  {
   "id": "link",
   "start": 64.269,
   "end": 70.646,
   "text": "Older years on smaller servers, linked back: no query rewrites. Under two hours, zero schema changes."
  },
  {
   "id": "cost",
   "start": 70.996,
   "end": 75.026,
   "text": "The cost: a three-year report crosses the network. Slower, but rare."
  },
  {
   "id": "intv",
   "start": 75.376,
   "end": 80.233,
   "text": "In your interview: stateless tier, cache, replicas, then shards. Say what triggered each."
  },
  {
   "id": "turn",
   "start": 80.533,
   "end": 84.464,
   "text": "Your turn: why split by year, not by customer? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Your",
   "s": 0.4,
   "e": 0.52,
   "line": "hook"
  },
  {
   "w": "version",
   "s": 0.52,
   "e": 0.84,
   "line": "hook"
  },
  {
   "w": "0",
   "s": 0.84,
   "e": 1.24,
   "line": "hook"
  },
  {
   "w": "works.",
   "s": 1.24,
   "e": 1.7,
   "line": "hook"
  },
  {
   "w": "Then",
   "s": 2.14,
   "e": 2.28,
   "line": "hook"
  },
  {
   "w": "it",
   "s": 2.28,
   "e": 2.38,
   "line": "hook"
  },
  {
   "w": "takes",
   "s": 2.38,
   "e": 2.6,
   "line": "hook"
  },
  {
   "w": "off:",
   "s": 2.6,
   "e": 2.9,
   "line": "hook"
  },
  {
   "w": "ten",
   "s": 2.9,
   "e": 3.42,
   "line": "hook"
  },
  {
   "w": "times",
   "s": 3.42,
   "e": 3.84,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 3.84,
   "e": 3.98,
   "line": "hook"
  },
  {
   "w": "customers,",
   "s": 3.98,
   "e": 4.4,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 4.68,
   "e": 4.8,
   "line": "hook"
  },
  {
   "w": "nightly",
   "s": 4.8,
   "e": 5.18,
   "line": "hook"
  },
  {
   "w": "file",
   "s": 5.18,
   "e": 5.46,
   "line": "hook"
  },
  {
   "w": "ten",
   "s": 5.46,
   "e": 5.76,
   "line": "hook"
  },
  {
   "w": "times",
   "s": 5.76,
   "e": 6.2,
   "line": "hook"
  },
  {
   "w": "bigger.",
   "s": 6.2,
   "e": 6.38,
   "line": "hook"
  },
  {
   "w": "Your",
   "s": 6.951,
   "e": 7.071,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 7.071,
   "e": 7.591,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 7.591,
   "e": 7.891,
   "line": "ask"
  },
  {
   "w": "what",
   "s": 8.311,
   "e": 8.451,
   "line": "ask"
  },
  {
   "w": "breaks",
   "s": 8.451,
   "e": 8.671,
   "line": "ask"
  },
  {
   "w": "first,",
   "s": 8.671,
   "e": 8.991,
   "line": "ask"
  },
  {
   "w": "and",
   "s": 9.231,
   "e": 9.371,
   "line": "ask"
  },
  {
   "w": "what",
   "s": 9.371,
   "e": 9.471,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 9.471,
   "e": 9.591,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 9.591,
   "e": 9.671,
   "line": "ask"
  },
  {
   "w": "change,",
   "s": 9.671,
   "e": 10.011,
   "line": "ask"
  },
  {
   "w": "in",
   "s": 10.211,
   "e": 10.291,
   "line": "ask"
  },
  {
   "w": "what",
   "s": 10.291,
   "e": 10.411,
   "line": "ask"
  },
  {
   "w": "order?",
   "s": 10.411,
   "e": 10.651,
   "line": "ask"
  },
  {
   "w": "Practice",
   "s": 11.173,
   "e": 11.453,
   "line": "brief"
  },
  {
   "w": "numbers:",
   "s": 11.453,
   "e": 11.853,
   "line": "brief"
  },
  {
   "w": "20",
   "s": 12.433,
   "e": 12.713,
   "line": "brief"
  },
  {
   "w": "million",
   "s": 12.713,
   "e": 13.053,
   "line": "brief"
  },
  {
   "w": "customers,",
   "s": 13.053,
   "e": 13.613,
   "line": "brief"
  },
  {
   "w": "about",
   "s": 14.073,
   "e": 14.313,
   "line": "brief"
  },
  {
   "w": "2,000",
   "s": 14.313,
   "e": 15.013,
   "line": "brief"
  },
  {
   "w": "report",
   "s": 15.013,
   "e": 15.353,
   "line": "brief"
  },
  {
   "w": "requests",
   "s": 15.353,
   "e": 15.813,
   "line": "brief"
  },
  {
   "w": "a",
   "s": 15.813,
   "e": 16.033,
   "line": "brief"
  },
  {
   "w": "second",
   "s": 16.033,
   "e": 16.313,
   "line": "brief"
  },
  {
   "w": "at",
   "s": 16.313,
   "e": 16.473,
   "line": "brief"
  },
  {
   "w": "peak.",
   "s": 16.473,
   "e": 16.693,
   "line": "brief"
  },
  {
   "w": "200",
   "s": 17.111,
   "e": 17.371,
   "line": "rows"
  },
  {
   "w": "million",
   "s": 17.371,
   "e": 17.831,
   "line": "rows"
  },
  {
   "w": "new",
   "s": 17.831,
   "e": 18.191,
   "line": "rows"
  },
  {
   "w": "rows",
   "s": 18.191,
   "e": 18.491,
   "line": "rows"
  },
  {
   "w": "a",
   "s": 18.491,
   "e": 18.651,
   "line": "rows"
  },
  {
   "w": "night.",
   "s": 18.651,
   "e": 18.931,
   "line": "rows"
  },
  {
   "w": "Data",
   "s": 19.091,
   "e": 19.551,
   "line": "rows"
  },
  {
   "w": "heading",
   "s": 19.551,
   "e": 19.911,
   "line": "rows"
  },
  {
   "w": "past",
   "s": 19.911,
   "e": 20.231,
   "line": "rows"
  },
  {
   "w": "20",
   "s": 20.231,
   "e": 20.611,
   "line": "rows"
  },
  {
   "w": "terabytes.",
   "s": 20.611,
   "e": 21.091,
   "line": "rows"
  },
  {
   "w": "Rank",
   "s": 21.726,
   "e": 21.946,
   "line": "rank"
  },
  {
   "w": "before",
   "s": 21.946,
   "e": 22.266,
   "line": "rank"
  },
  {
   "w": "you",
   "s": 22.266,
   "e": 22.446,
   "line": "rank"
  },
  {
   "w": "change",
   "s": 22.446,
   "e": 22.746,
   "line": "rank"
  },
  {
   "w": "anything.",
   "s": 22.746,
   "e": 23.146,
   "line": "rank"
  },
  {
   "w": "Report",
   "s": 23.526,
   "e": 24.006,
   "line": "rank"
  },
  {
   "w": "reads",
   "s": 24.006,
   "e": 24.326,
   "line": "rank"
  },
  {
   "w": "hurt",
   "s": 24.326,
   "e": 24.586,
   "line": "rank"
  },
  {
   "w": "first:",
   "s": 24.586,
   "e": 24.866,
   "line": "rank"
  },
  {
   "w": "ten",
   "s": 24.866,
   "e": 25.566,
   "line": "rank"
  },
  {
   "w": "times",
   "s": 25.566,
   "e": 25.946,
   "line": "rank"
  },
  {
   "w": "as",
   "s": 25.946,
   "e": 26.106,
   "line": "rank"
  },
  {
   "w": "many,",
   "s": 26.106,
   "e": 26.346,
   "line": "rank"
  },
  {
   "w": "each",
   "s": 26.586,
   "e": 26.766,
   "line": "rank"
  },
  {
   "w": "a",
   "s": 26.766,
   "e": 26.906,
   "line": "rank"
  },
  {
   "w": "heavy",
   "s": 26.906,
   "e": 27.066,
   "line": "rank"
  },
  {
   "w": "query.",
   "s": 27.066,
   "e": 27.406,
   "line": "rank"
  },
  {
   "w": "Then",
   "s": 27.903,
   "e": 28.023,
   "line": "rest"
  },
  {
   "w": "the",
   "s": 28.023,
   "e": 28.123,
   "line": "rest"
  },
  {
   "w": "nightly",
   "s": 28.123,
   "e": 28.483,
   "line": "rest"
  },
  {
   "w": "import.",
   "s": 28.483,
   "e": 28.783,
   "line": "rest"
  },
  {
   "w": "Then",
   "s": 29.243,
   "e": 29.383,
   "line": "rest"
  },
  {
   "w": "old",
   "s": 29.383,
   "e": 29.603,
   "line": "rest"
  },
  {
   "w": "data",
   "s": 29.603,
   "e": 29.923,
   "line": "rest"
  },
  {
   "w": "on",
   "s": 29.923,
   "e": 30.163,
   "line": "rest"
  },
  {
   "w": "costly",
   "s": 30.163,
   "e": 30.543,
   "line": "rest"
  },
  {
   "w": "machines.",
   "s": 30.543,
   "e": 31.083,
   "line": "rest"
  },
  {
   "w": "Web",
   "s": 31.463,
   "e": 31.763,
   "line": "rest"
  },
  {
   "w": "servers",
   "s": 31.763,
   "e": 32.083,
   "line": "rest"
  },
  {
   "w": "are",
   "s": 32.083,
   "e": 32.383,
   "line": "rest"
  },
  {
   "w": "easiest.",
   "s": 32.383,
   "e": 32.683,
   "line": "rest"
  },
  {
   "w": "Don't",
   "s": 33.437,
   "e": 33.677,
   "line": "fix"
  },
  {
   "w": "leap",
   "s": 33.677,
   "e": 33.777,
   "line": "fix"
  },
  {
   "w": "to",
   "s": 33.777,
   "e": 33.997,
   "line": "fix"
  },
  {
   "w": "shards.",
   "s": 33.997,
   "e": 34.397,
   "line": "fix"
  },
  {
   "w": "Cheapest",
   "s": 34.857,
   "e": 35.257,
   "line": "fix"
  },
  {
   "w": "first:",
   "s": 35.257,
   "e": 35.517,
   "line": "fix"
  },
  {
   "w": "more",
   "s": 35.937,
   "e": 36.177,
   "line": "fix"
  },
  {
   "w": "app",
   "s": 36.177,
   "e": 36.437,
   "line": "fix"
  },
  {
   "w": "servers",
   "s": 36.437,
   "e": 36.777,
   "line": "fix"
  },
  {
   "w": "behind",
   "s": 36.777,
   "e": 37.137,
   "line": "fix"
  },
  {
   "w": "the",
   "s": 37.137,
   "e": 37.337,
   "line": "fix"
  },
  {
   "w": "load",
   "s": 37.337,
   "e": 37.517,
   "line": "fix"
  },
  {
   "w": "balancer.",
   "s": 37.517,
   "e": 38.017,
   "line": "fix"
  },
  {
   "w": "A",
   "s": 38.457,
   "e": 38.557,
   "line": "cache"
  },
  {
   "w": "cache",
   "s": 38.557,
   "e": 38.817,
   "line": "cache"
  },
  {
   "w": "for",
   "s": 38.817,
   "e": 39.017,
   "line": "cache"
  },
  {
   "w": "report",
   "s": 39.017,
   "e": 39.256,
   "line": "cache"
  },
  {
   "w": "results,",
   "s": 39.256,
   "e": 39.637,
   "line": "cache"
  },
  {
   "w": "so",
   "s": 39.917,
   "e": 40.177,
   "line": "cache"
  },
  {
   "w": "sorting",
   "s": 40.177,
   "e": 40.597,
   "line": "cache"
  },
  {
   "w": "and",
   "s": 40.597,
   "e": 40.837,
   "line": "cache"
  },
  {
   "w": "filtering",
   "s": 40.837,
   "e": 41.216,
   "line": "cache"
  },
  {
   "w": "skip",
   "s": 41.216,
   "e": 41.557,
   "line": "cache"
  },
  {
   "w": "the",
   "s": 41.557,
   "e": 41.797,
   "line": "cache"
  },
  {
   "w": "main",
   "s": 41.797,
   "e": 41.997,
   "line": "cache"
  },
  {
   "w": "database.",
   "s": 41.997,
   "e": 42.357,
   "line": "cache"
  },
  {
   "w": "Read",
   "s": 42.941,
   "e": 43.121,
   "line": "repl"
  },
  {
   "w": "replicas,",
   "s": 43.121,
   "e": 43.701,
   "line": "repl"
  },
  {
   "w": "if",
   "s": 43.881,
   "e": 43.981,
   "line": "repl"
  },
  {
   "w": "reads",
   "s": 43.981,
   "e": 44.221,
   "line": "repl"
  },
  {
   "w": "still",
   "s": 44.221,
   "e": 44.541,
   "line": "repl"
  },
  {
   "w": "dominate.",
   "s": 44.541,
   "e": 45.041,
   "line": "repl"
  },
  {
   "w": "Mind",
   "s": 45.541,
   "e": 45.741,
   "line": "repl"
  },
  {
   "w": "the",
   "s": 45.741,
   "e": 45.961,
   "line": "repl"
  },
  {
   "w": "lag",
   "s": 45.961,
   "e": 46.241,
   "line": "repl"
  },
  {
   "w": "after",
   "s": 46.241,
   "e": 46.561,
   "line": "repl"
  },
  {
   "w": "the",
   "s": 46.561,
   "e": 46.721,
   "line": "repl"
  },
  {
   "w": "import.",
   "s": 46.721,
   "e": 46.921,
   "line": "repl"
  },
  {
   "w": "Only",
   "s": 47.501,
   "e": 47.741,
   "line": "split"
  },
  {
   "w": "then,",
   "s": 47.741,
   "e": 48.061,
   "line": "split"
  },
  {
   "w": "split",
   "s": 48.221,
   "e": 48.421,
   "line": "split"
  },
  {
   "w": "by",
   "s": 48.421,
   "e": 48.621,
   "line": "split"
  },
  {
   "w": "time:",
   "s": 48.621,
   "e": 49.001,
   "line": "split"
  },
  {
   "w": "current",
   "s": 49.441,
   "e": 49.721,
   "line": "split"
  },
  {
   "w": "year",
   "s": 49.721,
   "e": 49.981,
   "line": "split"
  },
  {
   "w": "on",
   "s": 49.981,
   "e": 50.161,
   "line": "split"
  },
  {
   "w": "the",
   "s": 50.161,
   "e": 50.241,
   "line": "split"
  },
  {
   "w": "big",
   "s": 50.241,
   "e": 50.421,
   "line": "split"
  },
  {
   "w": "machine,",
   "s": 50.421,
   "e": 50.801,
   "line": "split"
  },
  {
   "w": "older",
   "s": 51.101,
   "e": 51.341,
   "line": "split"
  },
  {
   "w": "years",
   "s": 51.341,
   "e": 51.621,
   "line": "split"
  },
  {
   "w": "on",
   "s": 51.621,
   "e": 51.821,
   "line": "split"
  },
  {
   "w": "cheaper",
   "s": 51.821,
   "e": 52.081,
   "line": "split"
  },
  {
   "w": "ones.",
   "s": 52.081,
   "e": 52.381,
   "line": "split"
  },
  {
   "w": "At",
   "s": 52.992,
   "e": 53.132,
   "line": "zer"
  },
  {
   "w": "Zerodha,",
   "s": 53.132,
   "e": 53.732,
   "line": "zer"
  },
  {
   "w": "the",
   "s": 53.952,
   "e": 54.012,
   "line": "zer"
  },
  {
   "w": "cache",
   "s": 54.012,
   "e": 54.312,
   "line": "zer"
  },
  {
   "w": "came",
   "s": 54.312,
   "e": 54.532,
   "line": "zer"
  },
  {
   "w": "first:",
   "s": 54.532,
   "e": 54.832,
   "line": "zer"
  },
  {
   "w": "a",
   "s": 55.412,
   "e": 55.572,
   "line": "zer"
  },
  {
   "w": "separate",
   "s": 55.572,
   "e": 55.872,
   "line": "zer"
  },
  {
   "w": "Postgres",
   "s": 55.872,
   "e": 56.392,
   "line": "zer"
  },
  {
   "w": "database",
   "s": 56.392,
   "e": 56.832,
   "line": "zer"
  },
  {
   "w": "holding",
   "s": 56.832,
   "e": 57.292,
   "line": "zer"
  },
  {
   "w": "report",
   "s": 57.292,
   "e": 57.652,
   "line": "zer"
  },
  {
   "w": "results,",
   "s": 57.652,
   "e": 58.232,
   "line": "zer"
  },
  {
   "w": "rebuilt",
   "s": 58.392,
   "e": 58.732,
   "line": "zer"
  },
  {
   "w": "every",
   "s": 58.732,
   "e": 59.172,
   "line": "zer"
  },
  {
   "w": "night.",
   "s": 59.172,
   "e": 59.432,
   "line": "zer"
  },
  {
   "w": "Then",
   "s": 59.889,
   "e": 60.029,
   "line": "shard"
  },
  {
   "w": "about",
   "s": 60.029,
   "e": 60.269,
   "line": "shard"
  },
  {
   "w": "20",
   "s": 60.269,
   "e": 60.649,
   "line": "shard"
  },
  {
   "w": "terabytes,",
   "s": 60.649,
   "e": 61.149,
   "line": "shard"
  },
  {
   "w": "split",
   "s": 61.509,
   "e": 61.829,
   "line": "shard"
  },
  {
   "w": "by",
   "s": 61.829,
   "e": 62.049,
   "line": "shard"
  },
  {
   "w": "financial",
   "s": 62.049,
   "e": 62.529,
   "line": "shard"
  },
  {
   "w": "year",
   "s": 62.529,
   "e": 62.889,
   "line": "shard"
  },
  {
   "w": "over",
   "s": 62.889,
   "e": 63.109,
   "line": "shard"
  },
  {
   "w": "four",
   "s": 63.109,
   "e": 63.389,
   "line": "shard"
  },
  {
   "w": "shards.",
   "s": 63.389,
   "e": 63.869,
   "line": "shard"
  },
  {
   "w": "Older",
   "s": 64.269,
   "e": 64.569,
   "line": "link"
  },
  {
   "w": "years",
   "s": 64.569,
   "e": 64.749,
   "line": "link"
  },
  {
   "w": "on",
   "s": 64.749,
   "e": 64.969,
   "line": "link"
  },
  {
   "w": "smaller",
   "s": 64.969,
   "e": 65.269,
   "line": "link"
  },
  {
   "w": "servers,",
   "s": 65.269,
   "e": 65.709,
   "line": "link"
  },
  {
   "w": "linked",
   "s": 65.929,
   "e": 66.089,
   "line": "link"
  },
  {
   "w": "back:",
   "s": 66.089,
   "e": 66.389,
   "line": "link"
  },
  {
   "w": "no",
   "s": 66.769,
   "e": 66.889,
   "line": "link"
  },
  {
   "w": "query",
   "s": 66.889,
   "e": 67.229,
   "line": "link"
  },
  {
   "w": "rewrites.",
   "s": 67.229,
   "e": 67.769,
   "line": "link"
  },
  {
   "w": "Under",
   "s": 68.269,
   "e": 68.429,
   "line": "link"
  },
  {
   "w": "two",
   "s": 68.429,
   "e": 68.709,
   "line": "link"
  },
  {
   "w": "hours,",
   "s": 68.709,
   "e": 68.969,
   "line": "link"
  },
  {
   "w": "zero",
   "s": 69.289,
   "e": 69.489,
   "line": "link"
  },
  {
   "w": "schema",
   "s": 69.489,
   "e": 69.929,
   "line": "link"
  },
  {
   "w": "changes.",
   "s": 69.929,
   "e": 70.309,
   "line": "link"
  },
  {
   "w": "The",
   "s": 70.996,
   "e": 71.076,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 71.076,
   "e": 71.376,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 71.616,
   "e": 71.696,
   "line": "cost"
  },
  {
   "w": "three-year",
   "s": 71.696,
   "e": 72.116,
   "line": "cost"
  },
  {
   "w": "report",
   "s": 72.116,
   "e": 72.436,
   "line": "cost"
  },
  {
   "w": "crosses",
   "s": 72.436,
   "e": 72.756,
   "line": "cost"
  },
  {
   "w": "the",
   "s": 72.756,
   "e": 73.036,
   "line": "cost"
  },
  {
   "w": "network.",
   "s": 73.036,
   "e": 73.376,
   "line": "cost"
  },
  {
   "w": "Slower,",
   "s": 73.776,
   "e": 74.276,
   "line": "cost"
  },
  {
   "w": "but",
   "s": 74.456,
   "e": 74.516,
   "line": "cost"
  },
  {
   "w": "rare.",
   "s": 74.516,
   "e": 74.776,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 75.376,
   "e": 75.476,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 75.476,
   "e": 75.576,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 75.576,
   "e": 75.936,
   "line": "intv"
  },
  {
   "w": "stateless",
   "s": 76.276,
   "e": 76.656,
   "line": "intv"
  },
  {
   "w": "tier,",
   "s": 76.656,
   "e": 76.996,
   "line": "intv"
  },
  {
   "w": "cache,",
   "s": 77.156,
   "e": 77.436,
   "line": "intv"
  },
  {
   "w": "replicas,",
   "s": 77.596,
   "e": 77.996,
   "line": "intv"
  },
  {
   "w": "then",
   "s": 77.996,
   "e": 78.236,
   "line": "intv"
  },
  {
   "w": "shards.",
   "s": 78.236,
   "e": 78.696,
   "line": "intv"
  },
  {
   "w": "Say",
   "s": 78.996,
   "e": 79.256,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 79.256,
   "e": 79.456,
   "line": "intv"
  },
  {
   "w": "triggered",
   "s": 79.456,
   "e": 79.876,
   "line": "intv"
  },
  {
   "w": "each.",
   "s": 79.876,
   "e": 79.956,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 80.533,
   "e": 80.653,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 80.653,
   "e": 81.033,
   "line": "turn"
  },
  {
   "w": "why",
   "s": 81.253,
   "e": 81.393,
   "line": "turn"
  },
  {
   "w": "split",
   "s": 81.393,
   "e": 81.613,
   "line": "turn"
  },
  {
   "w": "by",
   "s": 81.613,
   "e": 81.833,
   "line": "turn"
  },
  {
   "w": "year,",
   "s": 81.833,
   "e": 82.093,
   "line": "turn"
  },
  {
   "w": "not",
   "s": 82.193,
   "e": 82.313,
   "line": "turn"
  },
  {
   "w": "by",
   "s": 82.313,
   "e": 82.513,
   "line": "turn"
  },
  {
   "w": "customer?",
   "s": 82.513,
   "e": 82.873,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 83.313,
   "e": 83.553,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 83.553,
   "e": 83.713,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 83.713,
   "e": 83.793,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 83.793,
   "e": 83.873,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 83.873,
   "e": 84.113,
   "line": "turn"
  }
 ]
};
