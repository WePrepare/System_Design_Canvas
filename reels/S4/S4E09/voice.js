window.VOICE = {
 "total": 84.165,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 4.339,
   "text": "You open a channel. The newest messages appear instantly, in order."
  },
  {
   "id": "ask",
   "start": 4.639,
   "end": 7.293,
   "text": "The interviewer asks: how would you store the messages?"
  },
  {
   "id": "you",
   "start": 7.543,
   "end": 11.536,
   "text": "You say: copy the old table, with an index on channel and created at."
  },
  {
   "id": "slip",
   "start": 11.786,
   "end": 14.227,
   "text": "Sounds right. Here's where the round slips away."
  },
  {
   "id": "keys",
   "start": 14.577,
   "end": 20.269,
   "text": "But this is Cassandra. The partition key picks the node. The clustering key sorts rows inside it."
  },
  {
   "id": "tie",
   "start": 20.569,
   "end": 24.878,
   "text": "Created at can't be that sort key: two messages can share a creation time."
  },
  {
   "id": "grow",
   "start": 25.178,
   "end": 31.518,
   "text": "And partitions by channel grow forever. Discord's imports warned of partitions over 100 megabytes."
  },
  {
   "id": "name",
   "start": 31.918,
   "end": 37.507,
   "text": "So start from the questions, not the tables. This is data modelling around access patterns."
  },
  {
   "id": "chan",
   "start": 37.857,
   "end": 42.235,
   "text": "Discord's queries all work on one channel, so the channel is the partition key."
  },
  {
   "id": "sort",
   "start": 42.485,
   "end": 48.236,
   "text": "Rows sort by message ID: unique, and in time order. A channel loads with one range scan."
  },
  {
   "id": "bucket",
   "start": 48.536,
   "end": 50.915,
   "text": "Then a time bucket joins the partition key."
  },
  {
   "id": "days",
   "start": 51.115,
   "end": 55.797,
   "text": "About ten days per bucket kept even the largest channels under 100 megabytes."
  },
  {
   "id": "nulls",
   "start": 56.147,
   "end": 62.295,
   "text": "And the average message fills 4 of 16 columns. They stopped writing nulls, which become tombstones."
  },
  {
   "id": "cost",
   "start": 62.695,
   "end": 68.441,
   "text": "The cost: quiet channels must query several buckets. And buckets fix size, not popularity."
  },
  {
   "id": "tips",
   "start": 68.841,
   "end": 75.045,
   "text": "In your interview: list the top queries first. Choose keys that serve them. Say how partitions stop growing."
  },
  {
   "id": "twist",
   "start": 75.395,
   "end": 82.465,
   "text": "Your turn: a new query. One user's messages, across all channels. Does this table still work? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "You",
   "s": 0.4,
   "e": 0.52,
   "line": "hook1"
  },
  {
   "w": "open",
   "s": 0.52,
   "e": 0.78,
   "line": "hook1"
  },
  {
   "w": "a",
   "s": 0.78,
   "e": 0.94,
   "line": "hook1"
  },
  {
   "w": "channel.",
   "s": 0.94,
   "e": 1.22,
   "line": "hook1"
  },
  {
   "w": "The",
   "s": 1.76,
   "e": 1.84,
   "line": "hook1"
  },
  {
   "w": "newest",
   "s": 1.84,
   "e": 2.1,
   "line": "hook1"
  },
  {
   "w": "messages",
   "s": 2.1,
   "e": 2.66,
   "line": "hook1"
  },
  {
   "w": "appear",
   "s": 2.66,
   "e": 3.0,
   "line": "hook1"
  },
  {
   "w": "instantly,",
   "s": 3.0,
   "e": 3.54,
   "line": "hook1"
  },
  {
   "w": "in",
   "s": 3.86,
   "e": 3.92,
   "line": "hook1"
  },
  {
   "w": "order.",
   "s": 3.92,
   "e": 4.12,
   "line": "hook1"
  },
  {
   "w": "The",
   "s": 4.639,
   "e": 4.739,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 4.739,
   "e": 5.239,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 5.239,
   "e": 5.539,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 5.539,
   "e": 6.039,
   "line": "ask"
  },
  {
   "w": "would",
   "s": 6.039,
   "e": 6.179,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 6.179,
   "e": 6.259,
   "line": "ask"
  },
  {
   "w": "store",
   "s": 6.259,
   "e": 6.479,
   "line": "ask"
  },
  {
   "w": "the",
   "s": 6.479,
   "e": 6.599,
   "line": "ask"
  },
  {
   "w": "messages?",
   "s": 6.599,
   "e": 6.899,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 7.543,
   "e": 7.663,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 7.663,
   "e": 7.903,
   "line": "you"
  },
  {
   "w": "copy",
   "s": 8.163,
   "e": 8.423,
   "line": "you"
  },
  {
   "w": "the",
   "s": 8.423,
   "e": 8.583,
   "line": "you"
  },
  {
   "w": "old",
   "s": 8.583,
   "e": 8.723,
   "line": "you"
  },
  {
   "w": "table,",
   "s": 8.723,
   "e": 9.083,
   "line": "you"
  },
  {
   "w": "with",
   "s": 9.463,
   "e": 9.603,
   "line": "you"
  },
  {
   "w": "an",
   "s": 9.603,
   "e": 9.703,
   "line": "you"
  },
  {
   "w": "index",
   "s": 9.703,
   "e": 9.923,
   "line": "you"
  },
  {
   "w": "on",
   "s": 9.923,
   "e": 10.163,
   "line": "you"
  },
  {
   "w": "channel",
   "s": 10.163,
   "e": 10.503,
   "line": "you"
  },
  {
   "w": "and",
   "s": 10.503,
   "e": 10.743,
   "line": "you"
  },
  {
   "w": "created",
   "s": 10.743,
   "e": 11.043,
   "line": "you"
  },
  {
   "w": "at.",
   "s": 11.043,
   "e": 11.303,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 11.786,
   "e": 12.026,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 12.026,
   "e": 12.306,
   "line": "slip"
  },
  {
   "w": "Here's",
   "s": 12.626,
   "e": 12.926,
   "line": "slip"
  },
  {
   "w": "where",
   "s": 12.926,
   "e": 13.026,
   "line": "slip"
  },
  {
   "w": "the",
   "s": 13.026,
   "e": 13.106,
   "line": "slip"
  },
  {
   "w": "round",
   "s": 13.106,
   "e": 13.346,
   "line": "slip"
  },
  {
   "w": "slips",
   "s": 13.346,
   "e": 13.686,
   "line": "slip"
  },
  {
   "w": "away.",
   "s": 13.686,
   "e": 14.006,
   "line": "slip"
  },
  {
   "w": "But",
   "s": 14.577,
   "e": 14.677,
   "line": "keys"
  },
  {
   "w": "this",
   "s": 14.677,
   "e": 14.897,
   "line": "keys"
  },
  {
   "w": "is",
   "s": 14.897,
   "e": 15.057,
   "line": "keys"
  },
  {
   "w": "Cassandra.",
   "s": 15.057,
   "e": 15.597,
   "line": "keys"
  },
  {
   "w": "The",
   "s": 16.057,
   "e": 16.157,
   "line": "keys"
  },
  {
   "w": "partition",
   "s": 16.157,
   "e": 16.477,
   "line": "keys"
  },
  {
   "w": "key",
   "s": 16.477,
   "e": 16.817,
   "line": "keys"
  },
  {
   "w": "picks",
   "s": 16.817,
   "e": 17.057,
   "line": "keys"
  },
  {
   "w": "the",
   "s": 17.057,
   "e": 17.257,
   "line": "keys"
  },
  {
   "w": "node.",
   "s": 17.257,
   "e": 17.497,
   "line": "keys"
  },
  {
   "w": "The",
   "s": 17.997,
   "e": 18.117,
   "line": "keys"
  },
  {
   "w": "clustering",
   "s": 18.117,
   "e": 18.457,
   "line": "keys"
  },
  {
   "w": "key",
   "s": 18.457,
   "e": 18.797,
   "line": "keys"
  },
  {
   "w": "sorts",
   "s": 18.797,
   "e": 19.057,
   "line": "keys"
  },
  {
   "w": "rows",
   "s": 19.057,
   "e": 19.437,
   "line": "keys"
  },
  {
   "w": "inside",
   "s": 19.437,
   "e": 19.897,
   "line": "keys"
  },
  {
   "w": "it.",
   "s": 19.897,
   "e": 20.137,
   "line": "keys"
  },
  {
   "w": "Created",
   "s": 20.569,
   "e": 21.009,
   "line": "tie"
  },
  {
   "w": "at",
   "s": 21.009,
   "e": 21.109,
   "line": "tie"
  },
  {
   "w": "can't",
   "s": 21.109,
   "e": 21.449,
   "line": "tie"
  },
  {
   "w": "be",
   "s": 21.449,
   "e": 21.549,
   "line": "tie"
  },
  {
   "w": "that",
   "s": 21.549,
   "e": 21.769,
   "line": "tie"
  },
  {
   "w": "sort",
   "s": 21.769,
   "e": 21.929,
   "line": "tie"
  },
  {
   "w": "key:",
   "s": 21.929,
   "e": 22.189,
   "line": "tie"
  },
  {
   "w": "two",
   "s": 22.629,
   "e": 22.829,
   "line": "tie"
  },
  {
   "w": "messages",
   "s": 22.829,
   "e": 23.209,
   "line": "tie"
  },
  {
   "w": "can",
   "s": 23.209,
   "e": 23.569,
   "line": "tie"
  },
  {
   "w": "share",
   "s": 23.569,
   "e": 23.829,
   "line": "tie"
  },
  {
   "w": "a",
   "s": 23.829,
   "e": 23.929,
   "line": "tie"
  },
  {
   "w": "creation",
   "s": 23.929,
   "e": 24.249,
   "line": "tie"
  },
  {
   "w": "time.",
   "s": 24.249,
   "e": 24.649,
   "line": "tie"
  },
  {
   "w": "And",
   "s": 25.178,
   "e": 25.278,
   "line": "grow"
  },
  {
   "w": "partitions",
   "s": 25.278,
   "e": 25.798,
   "line": "grow"
  },
  {
   "w": "by",
   "s": 25.798,
   "e": 26.058,
   "line": "grow"
  },
  {
   "w": "channel",
   "s": 26.058,
   "e": 26.458,
   "line": "grow"
  },
  {
   "w": "grow",
   "s": 26.458,
   "e": 26.878,
   "line": "grow"
  },
  {
   "w": "forever.",
   "s": 26.878,
   "e": 27.278,
   "line": "grow"
  },
  {
   "w": "Discord's",
   "s": 27.798,
   "e": 28.458,
   "line": "grow"
  },
  {
   "w": "imports",
   "s": 28.458,
   "e": 28.718,
   "line": "grow"
  },
  {
   "w": "warned",
   "s": 28.718,
   "e": 29.298,
   "line": "grow"
  },
  {
   "w": "of",
   "s": 29.298,
   "e": 29.458,
   "line": "grow"
  },
  {
   "w": "partitions",
   "s": 29.458,
   "e": 30.018,
   "line": "grow"
  },
  {
   "w": "over",
   "s": 30.018,
   "e": 30.338,
   "line": "grow"
  },
  {
   "w": "100",
   "s": 30.338,
   "e": 30.698,
   "line": "grow"
  },
  {
   "w": "megabytes.",
   "s": 30.698,
   "e": 31.338,
   "line": "grow"
  },
  {
   "w": "So",
   "s": 31.918,
   "e": 32.058,
   "line": "name"
  },
  {
   "w": "start",
   "s": 32.058,
   "e": 32.338,
   "line": "name"
  },
  {
   "w": "from",
   "s": 32.338,
   "e": 32.538,
   "line": "name"
  },
  {
   "w": "the",
   "s": 32.538,
   "e": 32.638,
   "line": "name"
  },
  {
   "w": "questions,",
   "s": 32.638,
   "e": 33.058,
   "line": "name"
  },
  {
   "w": "not",
   "s": 33.458,
   "e": 33.618,
   "line": "name"
  },
  {
   "w": "the",
   "s": 33.618,
   "e": 33.778,
   "line": "name"
  },
  {
   "w": "tables.",
   "s": 33.778,
   "e": 34.118,
   "line": "name"
  },
  {
   "w": "This",
   "s": 34.778,
   "e": 34.938,
   "line": "name"
  },
  {
   "w": "is",
   "s": 34.938,
   "e": 35.098,
   "line": "name"
  },
  {
   "w": "data",
   "s": 35.098,
   "e": 35.378,
   "line": "name"
  },
  {
   "w": "modelling",
   "s": 35.378,
   "e": 35.938,
   "line": "name"
  },
  {
   "w": "around",
   "s": 35.938,
   "e": 36.238,
   "line": "name"
  },
  {
   "w": "access",
   "s": 36.238,
   "e": 36.698,
   "line": "name"
  },
  {
   "w": "patterns.",
   "s": 36.698,
   "e": 37.098,
   "line": "name"
  },
  {
   "w": "Discord's",
   "s": 37.857,
   "e": 38.357,
   "line": "chan"
  },
  {
   "w": "queries",
   "s": 38.357,
   "e": 38.697,
   "line": "chan"
  },
  {
   "w": "all",
   "s": 38.697,
   "e": 39.037,
   "line": "chan"
  },
  {
   "w": "work",
   "s": 39.037,
   "e": 39.317,
   "line": "chan"
  },
  {
   "w": "on",
   "s": 39.317,
   "e": 39.477,
   "line": "chan"
  },
  {
   "w": "one",
   "s": 39.477,
   "e": 39.677,
   "line": "chan"
  },
  {
   "w": "channel,",
   "s": 39.677,
   "e": 40.097,
   "line": "chan"
  },
  {
   "w": "so",
   "s": 40.377,
   "e": 40.597,
   "line": "chan"
  },
  {
   "w": "the",
   "s": 40.597,
   "e": 40.717,
   "line": "chan"
  },
  {
   "w": "channel",
   "s": 40.717,
   "e": 41.017,
   "line": "chan"
  },
  {
   "w": "is",
   "s": 41.017,
   "e": 41.277,
   "line": "chan"
  },
  {
   "w": "the",
   "s": 41.277,
   "e": 41.397,
   "line": "chan"
  },
  {
   "w": "partition",
   "s": 41.397,
   "e": 41.737,
   "line": "chan"
  },
  {
   "w": "key.",
   "s": 41.737,
   "e": 42.037,
   "line": "chan"
  },
  {
   "w": "Rows",
   "s": 42.485,
   "e": 42.745,
   "line": "sort"
  },
  {
   "w": "sort",
   "s": 42.745,
   "e": 42.925,
   "line": "sort"
  },
  {
   "w": "by",
   "s": 42.925,
   "e": 43.105,
   "line": "sort"
  },
  {
   "w": "message",
   "s": 43.105,
   "e": 43.405,
   "line": "sort"
  },
  {
   "w": "ID:",
   "s": 43.405,
   "e": 43.825,
   "line": "sort"
  },
  {
   "w": "unique,",
   "s": 44.205,
   "e": 44.545,
   "line": "sort"
  },
  {
   "w": "and",
   "s": 44.845,
   "e": 44.925,
   "line": "sort"
  },
  {
   "w": "in",
   "s": 44.925,
   "e": 45.025,
   "line": "sort"
  },
  {
   "w": "time",
   "s": 45.025,
   "e": 45.265,
   "line": "sort"
  },
  {
   "w": "order.",
   "s": 45.265,
   "e": 45.525,
   "line": "sort"
  },
  {
   "w": "A",
   "s": 46.045,
   "e": 46.185,
   "line": "sort"
  },
  {
   "w": "channel",
   "s": 46.185,
   "e": 46.505,
   "line": "sort"
  },
  {
   "w": "loads",
   "s": 46.505,
   "e": 46.865,
   "line": "sort"
  },
  {
   "w": "with",
   "s": 46.865,
   "e": 47.125,
   "line": "sort"
  },
  {
   "w": "one",
   "s": 47.125,
   "e": 47.365,
   "line": "sort"
  },
  {
   "w": "range",
   "s": 47.365,
   "e": 47.605,
   "line": "sort"
  },
  {
   "w": "scan.",
   "s": 47.605,
   "e": 47.985,
   "line": "sort"
  },
  {
   "w": "Then",
   "s": 48.536,
   "e": 48.636,
   "line": "bucket"
  },
  {
   "w": "a",
   "s": 48.636,
   "e": 48.736,
   "line": "bucket"
  },
  {
   "w": "time",
   "s": 48.736,
   "e": 49.036,
   "line": "bucket"
  },
  {
   "w": "bucket",
   "s": 49.036,
   "e": 49.316,
   "line": "bucket"
  },
  {
   "w": "joins",
   "s": 49.316,
   "e": 49.816,
   "line": "bucket"
  },
  {
   "w": "the",
   "s": 49.816,
   "e": 50.076,
   "line": "bucket"
  },
  {
   "w": "partition",
   "s": 50.076,
   "e": 50.396,
   "line": "bucket"
  },
  {
   "w": "key.",
   "s": 50.396,
   "e": 50.696,
   "line": "bucket"
  },
  {
   "w": "About",
   "s": 51.115,
   "e": 51.295,
   "line": "days"
  },
  {
   "w": "ten",
   "s": 51.295,
   "e": 51.655,
   "line": "days"
  },
  {
   "w": "days",
   "s": 51.655,
   "e": 51.915,
   "line": "days"
  },
  {
   "w": "per",
   "s": 51.915,
   "e": 52.095,
   "line": "days"
  },
  {
   "w": "bucket",
   "s": 52.095,
   "e": 52.435,
   "line": "days"
  },
  {
   "w": "kept",
   "s": 52.435,
   "e": 52.995,
   "line": "days"
  },
  {
   "w": "even",
   "s": 52.995,
   "e": 53.275,
   "line": "days"
  },
  {
   "w": "the",
   "s": 53.275,
   "e": 53.455,
   "line": "days"
  },
  {
   "w": "largest",
   "s": 53.455,
   "e": 53.755,
   "line": "days"
  },
  {
   "w": "channels",
   "s": 53.755,
   "e": 54.315,
   "line": "days"
  },
  {
   "w": "under",
   "s": 54.315,
   "e": 54.635,
   "line": "days"
  },
  {
   "w": "100",
   "s": 54.635,
   "e": 54.995,
   "line": "days"
  },
  {
   "w": "megabytes.",
   "s": 54.995,
   "e": 55.615,
   "line": "days"
  },
  {
   "w": "And",
   "s": 56.147,
   "e": 56.247,
   "line": "nulls"
  },
  {
   "w": "the",
   "s": 56.247,
   "e": 56.327,
   "line": "nulls"
  },
  {
   "w": "average",
   "s": 56.327,
   "e": 56.667,
   "line": "nulls"
  },
  {
   "w": "message",
   "s": 56.667,
   "e": 57.087,
   "line": "nulls"
  },
  {
   "w": "fills",
   "s": 57.087,
   "e": 57.447,
   "line": "nulls"
  },
  {
   "w": "4",
   "s": 57.447,
   "e": 57.827,
   "line": "nulls"
  },
  {
   "w": "of",
   "s": 57.827,
   "e": 57.927,
   "line": "nulls"
  },
  {
   "w": "16",
   "s": 57.927,
   "e": 58.267,
   "line": "nulls"
  },
  {
   "w": "columns.",
   "s": 58.267,
   "e": 58.747,
   "line": "nulls"
  },
  {
   "w": "They",
   "s": 59.407,
   "e": 59.547,
   "line": "nulls"
  },
  {
   "w": "stopped",
   "s": 59.547,
   "e": 59.787,
   "line": "nulls"
  },
  {
   "w": "writing",
   "s": 59.787,
   "e": 60.127,
   "line": "nulls"
  },
  {
   "w": "nulls,",
   "s": 60.127,
   "e": 60.747,
   "line": "nulls"
  },
  {
   "w": "which",
   "s": 60.887,
   "e": 61.007,
   "line": "nulls"
  },
  {
   "w": "become",
   "s": 61.007,
   "e": 61.367,
   "line": "nulls"
  },
  {
   "w": "tombstones.",
   "s": 61.367,
   "e": 62.007,
   "line": "nulls"
  },
  {
   "w": "The",
   "s": 62.695,
   "e": 62.775,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 62.775,
   "e": 63.115,
   "line": "cost"
  },
  {
   "w": "quiet",
   "s": 63.335,
   "e": 63.555,
   "line": "cost"
  },
  {
   "w": "channels",
   "s": 63.555,
   "e": 63.995,
   "line": "cost"
  },
  {
   "w": "must",
   "s": 63.995,
   "e": 64.295,
   "line": "cost"
  },
  {
   "w": "query",
   "s": 64.295,
   "e": 64.615,
   "line": "cost"
  },
  {
   "w": "several",
   "s": 64.615,
   "e": 64.995,
   "line": "cost"
  },
  {
   "w": "buckets.",
   "s": 64.995,
   "e": 65.335,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 65.995,
   "e": 66.095,
   "line": "cost"
  },
  {
   "w": "buckets",
   "s": 66.095,
   "e": 66.355,
   "line": "cost"
  },
  {
   "w": "fix",
   "s": 66.355,
   "e": 66.675,
   "line": "cost"
  },
  {
   "w": "size,",
   "s": 66.675,
   "e": 67.155,
   "line": "cost"
  },
  {
   "w": "not",
   "s": 67.475,
   "e": 67.595,
   "line": "cost"
  },
  {
   "w": "popularity.",
   "s": 67.595,
   "e": 68.035,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 68.841,
   "e": 68.961,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 68.961,
   "e": 69.061,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 69.061,
   "e": 69.441,
   "line": "tips"
  },
  {
   "w": "list",
   "s": 69.761,
   "e": 69.921,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 69.921,
   "e": 70.121,
   "line": "tips"
  },
  {
   "w": "top",
   "s": 70.121,
   "e": 70.321,
   "line": "tips"
  },
  {
   "w": "queries",
   "s": 70.321,
   "e": 70.701,
   "line": "tips"
  },
  {
   "w": "first.",
   "s": 70.701,
   "e": 71.061,
   "line": "tips"
  },
  {
   "w": "Choose",
   "s": 71.581,
   "e": 71.841,
   "line": "tips"
  },
  {
   "w": "keys",
   "s": 71.841,
   "e": 72.101,
   "line": "tips"
  },
  {
   "w": "that",
   "s": 72.101,
   "e": 72.421,
   "line": "tips"
  },
  {
   "w": "serve",
   "s": 72.421,
   "e": 72.721,
   "line": "tips"
  },
  {
   "w": "them.",
   "s": 72.721,
   "e": 72.961,
   "line": "tips"
  },
  {
   "w": "Say",
   "s": 73.261,
   "e": 73.481,
   "line": "tips"
  },
  {
   "w": "how",
   "s": 73.481,
   "e": 73.661,
   "line": "tips"
  },
  {
   "w": "partitions",
   "s": 73.661,
   "e": 74.141,
   "line": "tips"
  },
  {
   "w": "stop",
   "s": 74.141,
   "e": 74.461,
   "line": "tips"
  },
  {
   "w": "growing.",
   "s": 74.461,
   "e": 74.781,
   "line": "tips"
  },
  {
   "w": "Your",
   "s": 75.395,
   "e": 75.515,
   "line": "twist"
  },
  {
   "w": "turn:",
   "s": 75.515,
   "e": 75.875,
   "line": "twist"
  },
  {
   "w": "a",
   "s": 75.875,
   "e": 76.135,
   "line": "twist"
  },
  {
   "w": "new",
   "s": 76.135,
   "e": 76.295,
   "line": "twist"
  },
  {
   "w": "query.",
   "s": 76.295,
   "e": 76.655,
   "line": "twist"
  },
  {
   "w": "One",
   "s": 77.195,
   "e": 77.375,
   "line": "twist"
  },
  {
   "w": "user's",
   "s": 77.375,
   "e": 77.795,
   "line": "twist"
  },
  {
   "w": "messages,",
   "s": 77.795,
   "e": 78.195,
   "line": "twist"
  },
  {
   "w": "across",
   "s": 78.415,
   "e": 78.575,
   "line": "twist"
  },
  {
   "w": "all",
   "s": 78.575,
   "e": 78.915,
   "line": "twist"
  },
  {
   "w": "channels.",
   "s": 78.915,
   "e": 79.315,
   "line": "twist"
  },
  {
   "w": "Does",
   "s": 79.835,
   "e": 79.955,
   "line": "twist"
  },
  {
   "w": "this",
   "s": 79.955,
   "e": 80.175,
   "line": "twist"
  },
  {
   "w": "table",
   "s": 80.175,
   "e": 80.475,
   "line": "twist"
  },
  {
   "w": "still",
   "s": 80.475,
   "e": 80.775,
   "line": "twist"
  },
  {
   "w": "work?",
   "s": 80.775,
   "e": 81.055,
   "line": "twist"
  },
  {
   "w": "Tell",
   "s": 81.395,
   "e": 81.535,
   "line": "twist"
  },
  {
   "w": "me",
   "s": 81.535,
   "e": 81.675,
   "line": "twist"
  },
  {
   "w": "in",
   "s": 81.675,
   "e": 81.775,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 81.775,
   "e": 81.855,
   "line": "twist"
  },
  {
   "w": "comments.",
   "s": 81.855,
   "e": 82.115,
   "line": "twist"
  }
 ]
};
