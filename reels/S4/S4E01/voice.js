window.VOICE = {
 "total": 87.903,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 4.668,
   "text": "Your database takes every write. It's already on the biggest machine you can rent."
  },
  {
   "id": "hook2",
   "start": 4.968,
   "end": 8.873,
   "text": "Some tables are so big that routine maintenance shakes the whole site."
  },
  {
   "id": "ask",
   "start": 9.322,
   "end": 12.533,
   "text": "The interviewer asks: your database is too big. What now?"
  },
  {
   "id": "you",
   "start": 12.783,
   "end": 14.356,
   "text": "You say: split it by feature."
  },
  {
   "id": "stat",
   "start": 14.756,
   "end": 24.832,
   "text": "Figma, 2020: one Postgres database on AWS's largest physical instance. Since then, their database stack grew almost a hundredfold."
  },
  {
   "id": "vert",
   "start": 25.182,
   "end": 30.247,
   "text": "By the end of 2022, they had done just that, with a dozen separate databases."
  },
  {
   "id": "brk",
   "start": 30.647,
   "end": 34.688,
   "text": "Still, some single tables held several terabytes and billions of rows."
  },
  {
   "id": "vac",
   "start": 34.987,
   "end": 37.892,
   "text": "Background maintenance began to hurt reliability."
  },
  {
   "id": "quote",
   "start": 38.242,
   "end": 42.028,
   "text": "Splitting by feature can't help. The smallest piece is a whole table."
  },
  {
   "id": "name",
   "start": 42.478,
   "end": 45.311,
   "text": "So split the rows. This is horizontal sharding."
  },
  {
   "id": "key",
   "start": 45.661,
   "end": 52.332,
   "text": "A shard key picks the shard for each row. Figma used a few, like user ID, file ID or org ID."
  },
  {
   "id": "hash",
   "start": 52.632,
   "end": 57.328,
   "text": "Sequential IDs would pile onto one shard, so they route by a hash of the key."
  },
  {
   "id": "proxy",
   "start": 57.728,
   "end": 63.458,
   "text": "A new proxy reads each query. With the key, it goes to one shard. Without it, to every shard."
  },
  {
   "id": "result",
   "start": 63.858,
   "end": 68.972,
   "text": "The first table took about nine months. The switch: ten seconds of partial availability."
  },
  {
   "id": "cost",
   "start": 69.422,
   "end": 73.91,
   "text": "The cost? No atomic transactions across shards, and slower range scans."
  },
  {
   "id": "intv",
   "start": 74.51,
   "end": 79.488,
   "text": "In your interview: cheaper steps first. Then your shard key, your routing, and what you give up."
  },
  {
   "id": "turn",
   "start": 79.888,
   "end": 86.103,
   "text": "Your turn. Keys are hashed across four shards. You add a fifth. Which rows have to move? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Your",
   "s": 0.4,
   "e": 0.52,
   "line": "hook1"
  },
  {
   "w": "database",
   "s": 0.52,
   "e": 0.8,
   "line": "hook1"
  },
  {
   "w": "takes",
   "s": 0.8,
   "e": 1.44,
   "line": "hook1"
  },
  {
   "w": "every",
   "s": 1.44,
   "e": 1.74,
   "line": "hook1"
  },
  {
   "w": "write.",
   "s": 1.74,
   "e": 2.02,
   "line": "hook1"
  },
  {
   "w": "It's",
   "s": 2.52,
   "e": 2.66,
   "line": "hook1"
  },
  {
   "w": "already",
   "s": 2.66,
   "e": 2.9,
   "line": "hook1"
  },
  {
   "w": "on",
   "s": 2.9,
   "e": 3.12,
   "line": "hook1"
  },
  {
   "w": "the",
   "s": 3.12,
   "e": 3.24,
   "line": "hook1"
  },
  {
   "w": "biggest",
   "s": 3.24,
   "e": 3.46,
   "line": "hook1"
  },
  {
   "w": "machine",
   "s": 3.46,
   "e": 3.88,
   "line": "hook1"
  },
  {
   "w": "you",
   "s": 3.88,
   "e": 4.06,
   "line": "hook1"
  },
  {
   "w": "can",
   "s": 4.06,
   "e": 4.2,
   "line": "hook1"
  },
  {
   "w": "rent.",
   "s": 4.2,
   "e": 4.42,
   "line": "hook1"
  },
  {
   "w": "Some",
   "s": 4.968,
   "e": 5.148,
   "line": "hook2"
  },
  {
   "w": "tables",
   "s": 5.148,
   "e": 5.588,
   "line": "hook2"
  },
  {
   "w": "are",
   "s": 5.588,
   "e": 5.748,
   "line": "hook2"
  },
  {
   "w": "so",
   "s": 5.748,
   "e": 6.008,
   "line": "hook2"
  },
  {
   "w": "big",
   "s": 6.008,
   "e": 6.288,
   "line": "hook2"
  },
  {
   "w": "that",
   "s": 6.288,
   "e": 6.688,
   "line": "hook2"
  },
  {
   "w": "routine",
   "s": 6.688,
   "e": 6.988,
   "line": "hook2"
  },
  {
   "w": "maintenance",
   "s": 6.988,
   "e": 7.568,
   "line": "hook2"
  },
  {
   "w": "shakes",
   "s": 7.568,
   "e": 8.068,
   "line": "hook2"
  },
  {
   "w": "the",
   "s": 8.068,
   "e": 8.328,
   "line": "hook2"
  },
  {
   "w": "whole",
   "s": 8.328,
   "e": 8.488,
   "line": "hook2"
  },
  {
   "w": "site.",
   "s": 8.488,
   "e": 8.748,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 9.322,
   "e": 9.422,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 9.422,
   "e": 9.842,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 9.842,
   "e": 10.142,
   "line": "ask"
  },
  {
   "w": "your",
   "s": 10.402,
   "e": 10.522,
   "line": "ask"
  },
  {
   "w": "database",
   "s": 10.522,
   "e": 10.902,
   "line": "ask"
  },
  {
   "w": "is",
   "s": 10.902,
   "e": 11.222,
   "line": "ask"
  },
  {
   "w": "too",
   "s": 11.222,
   "e": 11.422,
   "line": "ask"
  },
  {
   "w": "big.",
   "s": 11.422,
   "e": 11.642,
   "line": "ask"
  },
  {
   "w": "What",
   "s": 11.902,
   "e": 12.142,
   "line": "ask"
  },
  {
   "w": "now?",
   "s": 12.142,
   "e": 12.282,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 12.783,
   "e": 12.903,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 12.903,
   "e": 13.103,
   "line": "you"
  },
  {
   "w": "split",
   "s": 13.103,
   "e": 13.523,
   "line": "you"
  },
  {
   "w": "it",
   "s": 13.523,
   "e": 13.663,
   "line": "you"
  },
  {
   "w": "by",
   "s": 13.663,
   "e": 13.763,
   "line": "you"
  },
  {
   "w": "feature.",
   "s": 13.763,
   "e": 14.003,
   "line": "you"
  },
  {
   "w": "Figma,",
   "s": 14.756,
   "e": 15.036,
   "line": "stat"
  },
  {
   "w": "2020:",
   "s": 15.276,
   "e": 15.816,
   "line": "stat"
  },
  {
   "w": "one",
   "s": 16.296,
   "e": 16.596,
   "line": "stat"
  },
  {
   "w": "Postgres",
   "s": 16.596,
   "e": 17.256,
   "line": "stat"
  },
  {
   "w": "database",
   "s": 17.256,
   "e": 17.696,
   "line": "stat"
  },
  {
   "w": "on",
   "s": 17.696,
   "e": 18.036,
   "line": "stat"
  },
  {
   "w": "AWS's",
   "s": 18.036,
   "e": 19.016,
   "line": "stat"
  },
  {
   "w": "largest",
   "s": 19.016,
   "e": 19.476,
   "line": "stat"
  },
  {
   "w": "physical",
   "s": 19.476,
   "e": 19.916,
   "line": "stat"
  },
  {
   "w": "instance.",
   "s": 19.916,
   "e": 20.456,
   "line": "stat"
  },
  {
   "w": "Since",
   "s": 21.076,
   "e": 21.336,
   "line": "stat"
  },
  {
   "w": "then,",
   "s": 21.336,
   "e": 21.676,
   "line": "stat"
  },
  {
   "w": "their",
   "s": 21.996,
   "e": 22.176,
   "line": "stat"
  },
  {
   "w": "database",
   "s": 22.176,
   "e": 22.536,
   "line": "stat"
  },
  {
   "w": "stack",
   "s": 22.536,
   "e": 22.936,
   "line": "stat"
  },
  {
   "w": "grew",
   "s": 22.936,
   "e": 23.296,
   "line": "stat"
  },
  {
   "w": "almost",
   "s": 23.296,
   "e": 23.816,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 23.816,
   "e": 24.036,
   "line": "stat"
  },
  {
   "w": "hundredfold.",
   "s": 24.036,
   "e": 24.596,
   "line": "stat"
  },
  {
   "w": "By",
   "s": 25.182,
   "e": 25.282,
   "line": "vert"
  },
  {
   "w": "the",
   "s": 25.282,
   "e": 25.402,
   "line": "vert"
  },
  {
   "w": "end",
   "s": 25.402,
   "e": 25.562,
   "line": "vert"
  },
  {
   "w": "of",
   "s": 25.562,
   "e": 25.662,
   "line": "vert"
  },
  {
   "w": "2022,",
   "s": 25.662,
   "e": 26.102,
   "line": "vert"
  },
  {
   "w": "they",
   "s": 26.102,
   "e": 26.922,
   "line": "vert"
  },
  {
   "w": "had",
   "s": 26.922,
   "e": 27.042,
   "line": "vert"
  },
  {
   "w": "done",
   "s": 27.042,
   "e": 27.222,
   "line": "vert"
  },
  {
   "w": "just",
   "s": 27.222,
   "e": 27.422,
   "line": "vert"
  },
  {
   "w": "that,",
   "s": 27.422,
   "e": 27.802,
   "line": "vert"
  },
  {
   "w": "with",
   "s": 28.102,
   "e": 28.282,
   "line": "vert"
  },
  {
   "w": "a",
   "s": 28.282,
   "e": 28.442,
   "line": "vert"
  },
  {
   "w": "dozen",
   "s": 28.442,
   "e": 28.702,
   "line": "vert"
  },
  {
   "w": "separate",
   "s": 28.702,
   "e": 29.222,
   "line": "vert"
  },
  {
   "w": "databases.",
   "s": 29.222,
   "e": 29.662,
   "line": "vert"
  },
  {
   "w": "Still,",
   "s": 30.647,
   "e": 30.887,
   "line": "brk"
  },
  {
   "w": "some",
   "s": 31.187,
   "e": 31.327,
   "line": "brk"
  },
  {
   "w": "single",
   "s": 31.327,
   "e": 31.587,
   "line": "brk"
  },
  {
   "w": "tables",
   "s": 31.587,
   "e": 32.107,
   "line": "brk"
  },
  {
   "w": "held",
   "s": 32.107,
   "e": 32.347,
   "line": "brk"
  },
  {
   "w": "several",
   "s": 32.347,
   "e": 32.727,
   "line": "brk"
  },
  {
   "w": "terabytes",
   "s": 32.727,
   "e": 33.287,
   "line": "brk"
  },
  {
   "w": "and",
   "s": 33.287,
   "e": 33.607,
   "line": "brk"
  },
  {
   "w": "billions",
   "s": 33.607,
   "e": 33.907,
   "line": "brk"
  },
  {
   "w": "of",
   "s": 33.907,
   "e": 34.167,
   "line": "brk"
  },
  {
   "w": "rows.",
   "s": 34.167,
   "e": 34.407,
   "line": "brk"
  },
  {
   "w": "Background",
   "s": 34.988,
   "e": 35.308,
   "line": "vac"
  },
  {
   "w": "maintenance",
   "s": 35.308,
   "e": 35.868,
   "line": "vac"
  },
  {
   "w": "began",
   "s": 35.868,
   "e": 36.448,
   "line": "vac"
  },
  {
   "w": "to",
   "s": 36.448,
   "e": 36.747,
   "line": "vac"
  },
  {
   "w": "hurt",
   "s": 36.747,
   "e": 36.967,
   "line": "vac"
  },
  {
   "w": "reliability.",
   "s": 36.967,
   "e": 37.427,
   "line": "vac"
  },
  {
   "w": "Splitting",
   "s": 38.242,
   "e": 38.602,
   "line": "quote"
  },
  {
   "w": "by",
   "s": 38.602,
   "e": 38.782,
   "line": "quote"
  },
  {
   "w": "feature",
   "s": 38.782,
   "e": 39.102,
   "line": "quote"
  },
  {
   "w": "can't",
   "s": 39.102,
   "e": 39.522,
   "line": "quote"
  },
  {
   "w": "help.",
   "s": 39.522,
   "e": 39.702,
   "line": "quote"
  },
  {
   "w": "The",
   "s": 40.102,
   "e": 40.222,
   "line": "quote"
  },
  {
   "w": "smallest",
   "s": 40.222,
   "e": 40.582,
   "line": "quote"
  },
  {
   "w": "piece",
   "s": 40.582,
   "e": 40.922,
   "line": "quote"
  },
  {
   "w": "is",
   "s": 40.922,
   "e": 41.182,
   "line": "quote"
  },
  {
   "w": "a",
   "s": 41.182,
   "e": 41.282,
   "line": "quote"
  },
  {
   "w": "whole",
   "s": 41.282,
   "e": 41.462,
   "line": "quote"
  },
  {
   "w": "table.",
   "s": 41.462,
   "e": 41.822,
   "line": "quote"
  },
  {
   "w": "So",
   "s": 42.478,
   "e": 42.638,
   "line": "name"
  },
  {
   "w": "split",
   "s": 42.638,
   "e": 42.858,
   "line": "name"
  },
  {
   "w": "the",
   "s": 42.858,
   "e": 43.018,
   "line": "name"
  },
  {
   "w": "rows.",
   "s": 43.018,
   "e": 43.238,
   "line": "name"
  },
  {
   "w": "This",
   "s": 43.718,
   "e": 43.858,
   "line": "name"
  },
  {
   "w": "is",
   "s": 43.858,
   "e": 43.998,
   "line": "name"
  },
  {
   "w": "horizontal",
   "s": 43.998,
   "e": 44.478,
   "line": "name"
  },
  {
   "w": "sharding.",
   "s": 44.478,
   "e": 45.178,
   "line": "name"
  },
  {
   "w": "A",
   "s": 45.661,
   "e": 45.761,
   "line": "key"
  },
  {
   "w": "shard",
   "s": 45.761,
   "e": 46.081,
   "line": "key"
  },
  {
   "w": "key",
   "s": 46.081,
   "e": 46.281,
   "line": "key"
  },
  {
   "w": "picks",
   "s": 46.281,
   "e": 46.541,
   "line": "key"
  },
  {
   "w": "the",
   "s": 46.541,
   "e": 46.741,
   "line": "key"
  },
  {
   "w": "shard",
   "s": 46.741,
   "e": 47.061,
   "line": "key"
  },
  {
   "w": "for",
   "s": 47.061,
   "e": 47.241,
   "line": "key"
  },
  {
   "w": "each",
   "s": 47.241,
   "e": 47.401,
   "line": "key"
  },
  {
   "w": "row.",
   "s": 47.401,
   "e": 47.641,
   "line": "key"
  },
  {
   "w": "Figma",
   "s": 48.221,
   "e": 48.521,
   "line": "key"
  },
  {
   "w": "used",
   "s": 48.521,
   "e": 48.801,
   "line": "key"
  },
  {
   "w": "a",
   "s": 48.801,
   "e": 48.921,
   "line": "key"
  },
  {
   "w": "few,",
   "s": 48.921,
   "e": 49.121,
   "line": "key"
  },
  {
   "w": "like",
   "s": 49.301,
   "e": 49.401,
   "line": "key"
  },
  {
   "w": "user",
   "s": 49.401,
   "e": 49.661,
   "line": "key"
  },
  {
   "w": "ID,",
   "s": 49.661,
   "e": 50.021,
   "line": "key"
  },
  {
   "w": "file",
   "s": 50.401,
   "e": 50.681,
   "line": "key"
  },
  {
   "w": "ID",
   "s": 50.681,
   "e": 51.021,
   "line": "key"
  },
  {
   "w": "or",
   "s": 51.021,
   "e": 51.521,
   "line": "key"
  },
  {
   "w": "org",
   "s": 51.521,
   "e": 51.781,
   "line": "key"
  },
  {
   "w": "ID.",
   "s": 51.781,
   "e": 52.061,
   "line": "key"
  },
  {
   "w": "Sequential",
   "s": 52.632,
   "e": 53.172,
   "line": "hash"
  },
  {
   "w": "IDs",
   "s": 53.172,
   "e": 53.592,
   "line": "hash"
  },
  {
   "w": "would",
   "s": 53.592,
   "e": 54.092,
   "line": "hash"
  },
  {
   "w": "pile",
   "s": 54.092,
   "e": 54.392,
   "line": "hash"
  },
  {
   "w": "onto",
   "s": 54.392,
   "e": 54.632,
   "line": "hash"
  },
  {
   "w": "one",
   "s": 54.632,
   "e": 54.852,
   "line": "hash"
  },
  {
   "w": "shard,",
   "s": 54.852,
   "e": 55.272,
   "line": "hash"
  },
  {
   "w": "so",
   "s": 55.432,
   "e": 55.752,
   "line": "hash"
  },
  {
   "w": "they",
   "s": 55.752,
   "e": 55.872,
   "line": "hash"
  },
  {
   "w": "route",
   "s": 55.872,
   "e": 56.132,
   "line": "hash"
  },
  {
   "w": "by",
   "s": 56.132,
   "e": 56.392,
   "line": "hash"
  },
  {
   "w": "a",
   "s": 56.392,
   "e": 56.492,
   "line": "hash"
  },
  {
   "w": "hash",
   "s": 56.492,
   "e": 56.732,
   "line": "hash"
  },
  {
   "w": "of",
   "s": 56.732,
   "e": 56.852,
   "line": "hash"
  },
  {
   "w": "the",
   "s": 56.852,
   "e": 56.952,
   "line": "hash"
  },
  {
   "w": "key.",
   "s": 56.952,
   "e": 57.132,
   "line": "hash"
  },
  {
   "w": "A",
   "s": 57.728,
   "e": 57.828,
   "line": "proxy"
  },
  {
   "w": "new",
   "s": 57.828,
   "e": 57.948,
   "line": "proxy"
  },
  {
   "w": "proxy",
   "s": 57.948,
   "e": 58.328,
   "line": "proxy"
  },
  {
   "w": "reads",
   "s": 58.328,
   "e": 58.708,
   "line": "proxy"
  },
  {
   "w": "each",
   "s": 58.708,
   "e": 58.928,
   "line": "proxy"
  },
  {
   "w": "query.",
   "s": 58.928,
   "e": 59.308,
   "line": "proxy"
  },
  {
   "w": "With",
   "s": 59.788,
   "e": 59.948,
   "line": "proxy"
  },
  {
   "w": "the",
   "s": 59.948,
   "e": 60.148,
   "line": "proxy"
  },
  {
   "w": "key,",
   "s": 60.148,
   "e": 60.348,
   "line": "proxy"
  },
  {
   "w": "it",
   "s": 60.548,
   "e": 60.648,
   "line": "proxy"
  },
  {
   "w": "goes",
   "s": 60.648,
   "e": 60.848,
   "line": "proxy"
  },
  {
   "w": "to",
   "s": 60.848,
   "e": 61.088,
   "line": "proxy"
  },
  {
   "w": "one",
   "s": 61.088,
   "e": 61.268,
   "line": "proxy"
  },
  {
   "w": "shard.",
   "s": 61.268,
   "e": 61.708,
   "line": "proxy"
  },
  {
   "w": "Without",
   "s": 61.988,
   "e": 62.248,
   "line": "proxy"
  },
  {
   "w": "it,",
   "s": 62.248,
   "e": 62.488,
   "line": "proxy"
  },
  {
   "w": "to",
   "s": 62.508,
   "e": 62.648,
   "line": "proxy"
  },
  {
   "w": "every",
   "s": 62.648,
   "e": 62.888,
   "line": "proxy"
  },
  {
   "w": "shard.",
   "s": 62.888,
   "e": 63.328,
   "line": "proxy"
  },
  {
   "w": "The",
   "s": 63.858,
   "e": 63.958,
   "line": "result"
  },
  {
   "w": "first",
   "s": 63.958,
   "e": 64.158,
   "line": "result"
  },
  {
   "w": "table",
   "s": 64.158,
   "e": 64.558,
   "line": "result"
  },
  {
   "w": "took",
   "s": 64.558,
   "e": 64.798,
   "line": "result"
  },
  {
   "w": "about",
   "s": 64.798,
   "e": 64.978,
   "line": "result"
  },
  {
   "w": "nine",
   "s": 64.978,
   "e": 65.318,
   "line": "result"
  },
  {
   "w": "months.",
   "s": 65.318,
   "e": 65.638,
   "line": "result"
  },
  {
   "w": "The",
   "s": 66.138,
   "e": 66.298,
   "line": "result"
  },
  {
   "w": "switch:",
   "s": 66.298,
   "e": 66.97,
   "line": "result"
  },
  {
   "w": "ten",
   "s": 66.97,
   "e": 67.258,
   "line": "result"
  },
  {
   "w": "seconds",
   "s": 67.258,
   "e": 67.618,
   "line": "result"
  },
  {
   "w": "of",
   "s": 67.618,
   "e": 67.778,
   "line": "result"
  },
  {
   "w": "partial",
   "s": 67.778,
   "e": 68.118,
   "line": "result"
  },
  {
   "w": "availability.",
   "s": 68.118,
   "e": 68.558,
   "line": "result"
  },
  {
   "w": "The",
   "s": 69.422,
   "e": 69.522,
   "line": "cost"
  },
  {
   "w": "cost?",
   "s": 69.522,
   "e": 69.842,
   "line": "cost"
  },
  {
   "w": "No",
   "s": 70.182,
   "e": 70.322,
   "line": "cost"
  },
  {
   "w": "atomic",
   "s": 70.322,
   "e": 70.702,
   "line": "cost"
  },
  {
   "w": "transactions",
   "s": 70.702,
   "e": 71.382,
   "line": "cost"
  },
  {
   "w": "across",
   "s": 71.382,
   "e": 71.662,
   "line": "cost"
  },
  {
   "w": "shards,",
   "s": 71.662,
   "e": 72.202,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 72.422,
   "e": 72.642,
   "line": "cost"
  },
  {
   "w": "slower",
   "s": 72.642,
   "e": 72.922,
   "line": "cost"
  },
  {
   "w": "range",
   "s": 72.922,
   "e": 73.242,
   "line": "cost"
  },
  {
   "w": "scans.",
   "s": 73.242,
   "e": 73.582,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 74.51,
   "e": 74.61,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 74.61,
   "e": 74.71,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 74.71,
   "e": 75.05,
   "line": "intv"
  },
  {
   "w": "cheaper",
   "s": 75.29,
   "e": 75.49,
   "line": "intv"
  },
  {
   "w": "steps",
   "s": 75.49,
   "e": 75.79,
   "line": "intv"
  },
  {
   "w": "first.",
   "s": 75.79,
   "e": 76.15,
   "line": "intv"
  },
  {
   "w": "Then",
   "s": 76.67,
   "e": 76.89,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 76.89,
   "e": 77.03,
   "line": "intv"
  },
  {
   "w": "shard",
   "s": 77.03,
   "e": 77.41,
   "line": "intv"
  },
  {
   "w": "key,",
   "s": 77.41,
   "e": 77.71,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 77.97,
   "e": 78.02,
   "line": "intv"
  },
  {
   "w": "routing,",
   "s": 78.01,
   "e": 78.35,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 78.59,
   "e": 78.69,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 78.69,
   "e": 78.83,
   "line": "intv"
  },
  {
   "w": "you",
   "s": 78.83,
   "e": 78.99,
   "line": "intv"
  },
  {
   "w": "give",
   "s": 78.99,
   "e": 79.15,
   "line": "intv"
  },
  {
   "w": "up.",
   "s": 79.15,
   "e": 79.31,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 79.888,
   "e": 80.008,
   "line": "turn"
  },
  {
   "w": "turn.",
   "s": 80.008,
   "e": 80.388,
   "line": "turn"
  },
  {
   "w": "Keys",
   "s": 80.668,
   "e": 80.888,
   "line": "turn"
  },
  {
   "w": "are",
   "s": 80.888,
   "e": 81.068,
   "line": "turn"
  },
  {
   "w": "hashed",
   "s": 81.068,
   "e": 81.468,
   "line": "turn"
  },
  {
   "w": "across",
   "s": 81.468,
   "e": 81.568,
   "line": "turn"
  },
  {
   "w": "four",
   "s": 81.568,
   "e": 81.948,
   "line": "turn"
  },
  {
   "w": "shards.",
   "s": 81.948,
   "e": 82.408,
   "line": "turn"
  },
  {
   "w": "You",
   "s": 82.668,
   "e": 82.748,
   "line": "turn"
  },
  {
   "w": "add",
   "s": 82.748,
   "e": 82.948,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 82.948,
   "e": 83.028,
   "line": "turn"
  },
  {
   "w": "fifth.",
   "s": 83.028,
   "e": 83.248,
   "line": "turn"
  },
  {
   "w": "Which",
   "s": 83.648,
   "e": 83.808,
   "line": "turn"
  },
  {
   "w": "rows",
   "s": 83.808,
   "e": 84.048,
   "line": "turn"
  },
  {
   "w": "have",
   "s": 84.048,
   "e": 84.308,
   "line": "turn"
  },
  {
   "w": "to",
   "s": 84.308,
   "e": 84.448,
   "line": "turn"
  },
  {
   "w": "move?",
   "s": 84.448,
   "e": 84.648,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 85.008,
   "e": 85.168,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 85.168,
   "e": 85.328,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 85.328,
   "e": 85.428,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 85.428,
   "e": 85.488,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 85.488,
   "e": 85.748,
   "line": "turn"
  }
 ]
};
