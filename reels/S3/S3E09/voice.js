window.VOICE = {
 "total": 88.535,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 4.408,
   "text": "You open a pull request. A comment your teammate deleted is still there."
  },
  {
   "id": "hook2",
   "start": 4.708,
   "end": 7.649,
   "text": "You refresh, and it's gone. Refresh again: it's back."
  },
  {
   "id": "ask",
   "start": 8.099,
   "end": 11.812,
   "text": "The interviewer asks: design the database for a site like GitHub."
  },
  {
   "id": "you",
   "start": 12.062,
   "end": 14.853,
   "text": "You say: one big server, for every read and write."
  },
  {
   "id": "brk",
   "start": 15.153,
   "end": 19.309,
   "text": "But reads crowd out the writes. And if that box dies, everything stops."
  },
  {
   "id": "stat",
   "start": 19.759,
   "end": 27.191,
   "text": "GitHub, 2018: MySQL clusters of up to nearly five terabytes, each with up to dozens of read replicas."
  },
  {
   "id": "name",
   "start": 27.691,
   "end": 31.607,
   "text": "This is replication. One primary takes every write, and logs it."
  },
  {
   "id": "copy",
   "start": 31.807,
   "end": 35.772,
   "text": "Replicas copy that log, usually a little behind, and serve the reads."
  },
  {
   "id": "gh",
   "start": 36.072,
   "end": 41.128,
   "text": "GitHub sent writes to each cluster's primary, and most reads to a subset of replicas."
  },
  {
   "id": "lag",
   "start": 41.528,
   "end": 46.888,
   "text": "The catch is lag. In one 2018 incident, dozens of replicas fell hours behind."
  },
  {
   "id": "stale",
   "start": 47.138,
   "end": 53.162,
   "text": "Each request had a good chance of hitting one. Users saw inconsistent data, like your ghost comment."
  },
  {
   "id": "catch",
   "start": 53.562,
   "end": 58.35,
   "text": "Catching up was slower than predicted, until they added replicas to cut each one's load."
  },
  {
   "id": "cost",
   "start": 58.8,
   "end": 65.883,
   "text": "The cost? Copies can disagree. 954 writes on one busy cluster never reached the other coast."
  },
  {
   "id": "backup",
   "start": 66.183,
   "end": 70.806,
   "text": "And a replica isn't a backup. GitHub kept separate backups, every four hours."
  },
  {
   "id": "intv",
   "start": 71.256,
   "end": 78.245,
   "text": "In your interview: writes to the primary, reads to replicas. Say what lag means, and read your own writes from the primary."
  },
  {
   "id": "turn",
   "start": 78.645,
   "end": 86.735,
   "text": "Your turn. Replicas spread the reads, but every write still hits one primary. When writes are the bottleneck, then what? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "You",
   "s": 0.4,
   "e": 0.5,
   "line": "hook1"
  },
  {
   "w": "open",
   "s": 0.5,
   "e": 0.82,
   "line": "hook1"
  },
  {
   "w": "a",
   "s": 0.82,
   "e": 1.0,
   "line": "hook1"
  },
  {
   "w": "pull",
   "s": 1.0,
   "e": 1.18,
   "line": "hook1"
  },
  {
   "w": "request.",
   "s": 1.18,
   "e": 1.66,
   "line": "hook1"
  },
  {
   "w": "A",
   "s": 2.2,
   "e": 2.28,
   "line": "hook1"
  },
  {
   "w": "comment",
   "s": 2.28,
   "e": 2.56,
   "line": "hook1"
  },
  {
   "w": "your",
   "s": 2.56,
   "e": 2.74,
   "line": "hook1"
  },
  {
   "w": "teammate",
   "s": 2.74,
   "e": 3.12,
   "line": "hook1"
  },
  {
   "w": "deleted",
   "s": 3.12,
   "e": 3.44,
   "line": "hook1"
  },
  {
   "w": "is",
   "s": 3.44,
   "e": 3.74,
   "line": "hook1"
  },
  {
   "w": "still",
   "s": 3.74,
   "e": 3.96,
   "line": "hook1"
  },
  {
   "w": "there.",
   "s": 3.96,
   "e": 4.22,
   "line": "hook1"
  },
  {
   "w": "You",
   "s": 4.708,
   "e": 4.808,
   "line": "hook2"
  },
  {
   "w": "refresh,",
   "s": 4.808,
   "e": 5.128,
   "line": "hook2"
  },
  {
   "w": "and",
   "s": 5.368,
   "e": 5.418,
   "line": "hook2"
  },
  {
   "w": "it's",
   "s": 5.388,
   "e": 5.568,
   "line": "hook2"
  },
  {
   "w": "gone.",
   "s": 5.568,
   "e": 5.788,
   "line": "hook2"
  },
  {
   "w": "Refresh",
   "s": 6.228,
   "e": 6.588,
   "line": "hook2"
  },
  {
   "w": "again:",
   "s": 6.588,
   "e": 6.848,
   "line": "hook2"
  },
  {
   "w": "it's",
   "s": 7.068,
   "e": 7.228,
   "line": "hook2"
  },
  {
   "w": "back.",
   "s": 7.228,
   "e": 7.408,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 8.099,
   "e": 8.199,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 8.199,
   "e": 8.679,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 8.679,
   "e": 8.999,
   "line": "ask"
  },
  {
   "w": "design",
   "s": 8.999,
   "e": 9.619,
   "line": "ask"
  },
  {
   "w": "the",
   "s": 9.619,
   "e": 9.899,
   "line": "ask"
  },
  {
   "w": "database",
   "s": 9.899,
   "e": 10.259,
   "line": "ask"
  },
  {
   "w": "for",
   "s": 10.259,
   "e": 10.579,
   "line": "ask"
  },
  {
   "w": "a",
   "s": 10.579,
   "e": 10.719,
   "line": "ask"
  },
  {
   "w": "site",
   "s": 10.719,
   "e": 10.939,
   "line": "ask"
  },
  {
   "w": "like",
   "s": 10.939,
   "e": 11.219,
   "line": "ask"
  },
  {
   "w": "GitHub.",
   "s": 11.219,
   "e": 11.479,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 12.062,
   "e": 12.162,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 12.162,
   "e": 12.422,
   "line": "you"
  },
  {
   "w": "one",
   "s": 12.602,
   "e": 12.802,
   "line": "you"
  },
  {
   "w": "big",
   "s": 12.802,
   "e": 13.022,
   "line": "you"
  },
  {
   "w": "server,",
   "s": 13.022,
   "e": 13.402,
   "line": "you"
  },
  {
   "w": "for",
   "s": 13.682,
   "e": 13.782,
   "line": "you"
  },
  {
   "w": "every",
   "s": 13.782,
   "e": 14.042,
   "line": "you"
  },
  {
   "w": "read",
   "s": 14.042,
   "e": 14.302,
   "line": "you"
  },
  {
   "w": "and",
   "s": 14.302,
   "e": 14.442,
   "line": "you"
  },
  {
   "w": "write.",
   "s": 14.442,
   "e": 14.642,
   "line": "you"
  },
  {
   "w": "But",
   "s": 15.153,
   "e": 15.253,
   "line": "brk"
  },
  {
   "w": "reads",
   "s": 15.253,
   "e": 15.553,
   "line": "brk"
  },
  {
   "w": "crowd",
   "s": 15.553,
   "e": 15.893,
   "line": "brk"
  },
  {
   "w": "out",
   "s": 15.893,
   "e": 16.073,
   "line": "brk"
  },
  {
   "w": "the",
   "s": 16.073,
   "e": 16.193,
   "line": "brk"
  },
  {
   "w": "writes.",
   "s": 16.193,
   "e": 16.453,
   "line": "brk"
  },
  {
   "w": "And",
   "s": 16.833,
   "e": 17.073,
   "line": "brk"
  },
  {
   "w": "if",
   "s": 17.073,
   "e": 17.173,
   "line": "brk"
  },
  {
   "w": "that",
   "s": 17.173,
   "e": 17.373,
   "line": "brk"
  },
  {
   "w": "box",
   "s": 17.373,
   "e": 17.633,
   "line": "brk"
  },
  {
   "w": "dies,",
   "s": 17.633,
   "e": 18.013,
   "line": "brk"
  },
  {
   "w": "everything",
   "s": 18.333,
   "e": 18.593,
   "line": "brk"
  },
  {
   "w": "stops.",
   "s": 18.593,
   "e": 18.973,
   "line": "brk"
  },
  {
   "w": "GitHub,",
   "s": 19.759,
   "e": 20.079,
   "line": "stat"
  },
  {
   "w": "2018:",
   "s": 20.359,
   "e": 20.919,
   "line": "stat"
  },
  {
   "w": "MySQL",
   "s": 21.519,
   "e": 22.119,
   "line": "stat"
  },
  {
   "w": "clusters",
   "s": 22.119,
   "e": 22.699,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 22.699,
   "e": 23.019,
   "line": "stat"
  },
  {
   "w": "up",
   "s": 23.019,
   "e": 23.139,
   "line": "stat"
  },
  {
   "w": "to",
   "s": 23.139,
   "e": 23.279,
   "line": "stat"
  },
  {
   "w": "nearly",
   "s": 23.279,
   "e": 23.459,
   "line": "stat"
  },
  {
   "w": "five",
   "s": 23.459,
   "e": 23.859,
   "line": "stat"
  },
  {
   "w": "terabytes,",
   "s": 23.859,
   "e": 24.439,
   "line": "stat"
  },
  {
   "w": "each",
   "s": 24.819,
   "e": 25.139,
   "line": "stat"
  },
  {
   "w": "with",
   "s": 25.139,
   "e": 25.339,
   "line": "stat"
  },
  {
   "w": "up",
   "s": 25.339,
   "e": 25.479,
   "line": "stat"
  },
  {
   "w": "to",
   "s": 25.479,
   "e": 25.639,
   "line": "stat"
  },
  {
   "w": "dozens",
   "s": 25.639,
   "e": 25.919,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 25.919,
   "e": 26.239,
   "line": "stat"
  },
  {
   "w": "read",
   "s": 26.239,
   "e": 26.439,
   "line": "stat"
  },
  {
   "w": "replicas.",
   "s": 26.439,
   "e": 26.939,
   "line": "stat"
  },
  {
   "w": "This",
   "s": 27.691,
   "e": 27.851,
   "line": "name"
  },
  {
   "w": "is",
   "s": 27.851,
   "e": 27.971,
   "line": "name"
  },
  {
   "w": "replication.",
   "s": 27.971,
   "e": 28.451,
   "line": "name"
  },
  {
   "w": "One",
   "s": 29.211,
   "e": 29.371,
   "line": "name"
  },
  {
   "w": "primary",
   "s": 29.371,
   "e": 29.691,
   "line": "name"
  },
  {
   "w": "takes",
   "s": 29.691,
   "e": 30.131,
   "line": "name"
  },
  {
   "w": "every",
   "s": 30.131,
   "e": 30.391,
   "line": "name"
  },
  {
   "w": "write,",
   "s": 30.391,
   "e": 30.691,
   "line": "name"
  },
  {
   "w": "and",
   "s": 30.891,
   "e": 30.971,
   "line": "name"
  },
  {
   "w": "logs",
   "s": 30.971,
   "e": 31.211,
   "line": "name"
  },
  {
   "w": "it.",
   "s": 31.211,
   "e": 31.451,
   "line": "name"
  },
  {
   "w": "Replicas",
   "s": 31.807,
   "e": 32.287,
   "line": "copy"
  },
  {
   "w": "copy",
   "s": 32.287,
   "e": 32.587,
   "line": "copy"
  },
  {
   "w": "that",
   "s": 32.587,
   "e": 32.847,
   "line": "copy"
  },
  {
   "w": "log,",
   "s": 32.847,
   "e": 33.127,
   "line": "copy"
  },
  {
   "w": "usually",
   "s": 33.447,
   "e": 33.787,
   "line": "copy"
  },
  {
   "w": "a",
   "s": 33.787,
   "e": 33.987,
   "line": "copy"
  },
  {
   "w": "little",
   "s": 33.987,
   "e": 34.067,
   "line": "copy"
  },
  {
   "w": "behind,",
   "s": 34.067,
   "e": 34.447,
   "line": "copy"
  },
  {
   "w": "and",
   "s": 34.707,
   "e": 34.787,
   "line": "copy"
  },
  {
   "w": "serve",
   "s": 34.787,
   "e": 35.027,
   "line": "copy"
  },
  {
   "w": "the",
   "s": 35.027,
   "e": 35.207,
   "line": "copy"
  },
  {
   "w": "reads.",
   "s": 35.207,
   "e": 35.467,
   "line": "copy"
  },
  {
   "w": "GitHub",
   "s": 36.072,
   "e": 36.292,
   "line": "gh"
  },
  {
   "w": "sent",
   "s": 36.292,
   "e": 36.732,
   "line": "gh"
  },
  {
   "w": "writes",
   "s": 36.732,
   "e": 37.072,
   "line": "gh"
  },
  {
   "w": "to",
   "s": 37.072,
   "e": 37.332,
   "line": "gh"
  },
  {
   "w": "each",
   "s": 37.332,
   "e": 37.552,
   "line": "gh"
  },
  {
   "w": "cluster's",
   "s": 37.552,
   "e": 38.092,
   "line": "gh"
  },
  {
   "w": "primary,",
   "s": 38.092,
   "e": 38.432,
   "line": "gh"
  },
  {
   "w": "and",
   "s": 38.772,
   "e": 39.052,
   "line": "gh"
  },
  {
   "w": "most",
   "s": 39.052,
   "e": 39.312,
   "line": "gh"
  },
  {
   "w": "reads",
   "s": 39.312,
   "e": 39.592,
   "line": "gh"
  },
  {
   "w": "to",
   "s": 39.592,
   "e": 39.812,
   "line": "gh"
  },
  {
   "w": "a",
   "s": 39.812,
   "e": 39.952,
   "line": "gh"
  },
  {
   "w": "subset",
   "s": 39.952,
   "e": 40.232,
   "line": "gh"
  },
  {
   "w": "of",
   "s": 40.232,
   "e": 40.452,
   "line": "gh"
  },
  {
   "w": "replicas.",
   "s": 40.452,
   "e": 40.892,
   "line": "gh"
  },
  {
   "w": "The",
   "s": 41.528,
   "e": 41.628,
   "line": "lag"
  },
  {
   "w": "catch",
   "s": 41.628,
   "e": 41.868,
   "line": "lag"
  },
  {
   "w": "is",
   "s": 41.868,
   "e": 42.048,
   "line": "lag"
  },
  {
   "w": "lag.",
   "s": 42.048,
   "e": 42.328,
   "line": "lag"
  },
  {
   "w": "In",
   "s": 42.888,
   "e": 43.028,
   "line": "lag"
  },
  {
   "w": "one",
   "s": 43.028,
   "e": 43.228,
   "line": "lag"
  },
  {
   "w": "2018",
   "s": 43.228,
   "e": 43.648,
   "line": "lag"
  },
  {
   "w": "incident,",
   "s": 43.648,
   "e": 44.248,
   "line": "lag"
  },
  {
   "w": "dozens",
   "s": 44.668,
   "e": 44.868,
   "line": "lag"
  },
  {
   "w": "of",
   "s": 44.868,
   "e": 45.088,
   "line": "lag"
  },
  {
   "w": "replicas",
   "s": 45.088,
   "e": 45.528,
   "line": "lag"
  },
  {
   "w": "fell",
   "s": 45.528,
   "e": 45.788,
   "line": "lag"
  },
  {
   "w": "hours",
   "s": 45.788,
   "e": 46.148,
   "line": "lag"
  },
  {
   "w": "behind.",
   "s": 46.148,
   "e": 46.528,
   "line": "lag"
  },
  {
   "w": "Each",
   "s": 47.138,
   "e": 47.318,
   "line": "stale"
  },
  {
   "w": "request",
   "s": 47.318,
   "e": 47.758,
   "line": "stale"
  },
  {
   "w": "had",
   "s": 47.758,
   "e": 48.038,
   "line": "stale"
  },
  {
   "w": "a",
   "s": 48.038,
   "e": 48.138,
   "line": "stale"
  },
  {
   "w": "good",
   "s": 48.138,
   "e": 48.298,
   "line": "stale"
  },
  {
   "w": "chance",
   "s": 48.298,
   "e": 48.578,
   "line": "stale"
  },
  {
   "w": "of",
   "s": 48.578,
   "e": 48.798,
   "line": "stale"
  },
  {
   "w": "hitting",
   "s": 48.798,
   "e": 48.958,
   "line": "stale"
  },
  {
   "w": "one.",
   "s": 48.958,
   "e": 49.258,
   "line": "stale"
  },
  {
   "w": "Users",
   "s": 49.938,
   "e": 50.178,
   "line": "stale"
  },
  {
   "w": "saw",
   "s": 50.178,
   "e": 50.618,
   "line": "stale"
  },
  {
   "w": "inconsistent",
   "s": 50.618,
   "e": 51.158,
   "line": "stale"
  },
  {
   "w": "data,",
   "s": 51.158,
   "e": 51.698,
   "line": "stale"
  },
  {
   "w": "like",
   "s": 52.018,
   "e": 52.198,
   "line": "stale"
  },
  {
   "w": "your",
   "s": 52.198,
   "e": 52.318,
   "line": "stale"
  },
  {
   "w": "ghost",
   "s": 52.318,
   "e": 52.538,
   "line": "stale"
  },
  {
   "w": "comment.",
   "s": 52.538,
   "e": 52.878,
   "line": "stale"
  },
  {
   "w": "Catching",
   "s": 53.562,
   "e": 53.962,
   "line": "catch"
  },
  {
   "w": "up",
   "s": 53.962,
   "e": 54.122,
   "line": "catch"
  },
  {
   "w": "was",
   "s": 54.122,
   "e": 54.282,
   "line": "catch"
  },
  {
   "w": "slower",
   "s": 54.282,
   "e": 54.602,
   "line": "catch"
  },
  {
   "w": "than",
   "s": 54.602,
   "e": 54.902,
   "line": "catch"
  },
  {
   "w": "predicted,",
   "s": 54.902,
   "e": 55.342,
   "line": "catch"
  },
  {
   "w": "until",
   "s": 55.842,
   "e": 56.022,
   "line": "catch"
  },
  {
   "w": "they",
   "s": 56.022,
   "e": 56.202,
   "line": "catch"
  },
  {
   "w": "added",
   "s": 56.202,
   "e": 56.502,
   "line": "catch"
  },
  {
   "w": "replicas",
   "s": 56.502,
   "e": 57.062,
   "line": "catch"
  },
  {
   "w": "to",
   "s": 57.062,
   "e": 57.242,
   "line": "catch"
  },
  {
   "w": "cut",
   "s": 57.242,
   "e": 57.442,
   "line": "catch"
  },
  {
   "w": "each",
   "s": 57.442,
   "e": 57.662,
   "line": "catch"
  },
  {
   "w": "one's",
   "s": 57.662,
   "e": 57.922,
   "line": "catch"
  },
  {
   "w": "load.",
   "s": 57.922,
   "e": 58.142,
   "line": "catch"
  },
  {
   "w": "The",
   "s": 58.8,
   "e": 58.88,
   "line": "cost"
  },
  {
   "w": "cost?",
   "s": 58.88,
   "e": 59.26,
   "line": "cost"
  },
  {
   "w": "Copies",
   "s": 59.58,
   "e": 60.04,
   "line": "cost"
  },
  {
   "w": "can",
   "s": 60.04,
   "e": 60.22,
   "line": "cost"
  },
  {
   "w": "disagree.",
   "s": 60.22,
   "e": 60.62,
   "line": "cost"
  },
  {
   "w": "954",
   "s": 62.04,
   "e": 62.68,
   "line": "cost"
  },
  {
   "w": "writes",
   "s": 62.68,
   "e": 63.04,
   "line": "cost"
  },
  {
   "w": "on",
   "s": 63.04,
   "e": 63.3,
   "line": "cost"
  },
  {
   "w": "one",
   "s": 63.3,
   "e": 63.52,
   "line": "cost"
  },
  {
   "w": "busy",
   "s": 63.52,
   "e": 63.78,
   "line": "cost"
  },
  {
   "w": "cluster",
   "s": 63.78,
   "e": 64.22,
   "line": "cost"
  },
  {
   "w": "never",
   "s": 64.22,
   "e": 64.72,
   "line": "cost"
  },
  {
   "w": "reached",
   "s": 64.72,
   "e": 65.04,
   "line": "cost"
  },
  {
   "w": "the",
   "s": 65.04,
   "e": 65.2,
   "line": "cost"
  },
  {
   "w": "other",
   "s": 65.2,
   "e": 65.34,
   "line": "cost"
  },
  {
   "w": "coast.",
   "s": 65.34,
   "e": 65.58,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 66.183,
   "e": 66.283,
   "line": "backup"
  },
  {
   "w": "a",
   "s": 66.283,
   "e": 66.363,
   "line": "backup"
  },
  {
   "w": "replica",
   "s": 66.363,
   "e": 66.683,
   "line": "backup"
  },
  {
   "w": "isn't",
   "s": 66.683,
   "e": 67.203,
   "line": "backup"
  },
  {
   "w": "a",
   "s": 67.203,
   "e": 67.253,
   "line": "backup"
  },
  {
   "w": "backup.",
   "s": 67.203,
   "e": 67.483,
   "line": "backup"
  },
  {
   "w": "GitHub",
   "s": 67.963,
   "e": 68.283,
   "line": "backup"
  },
  {
   "w": "kept",
   "s": 68.283,
   "e": 68.703,
   "line": "backup"
  },
  {
   "w": "separate",
   "s": 68.703,
   "e": 69.043,
   "line": "backup"
  },
  {
   "w": "backups,",
   "s": 69.043,
   "e": 69.483,
   "line": "backup"
  },
  {
   "w": "every",
   "s": 69.723,
   "e": 69.963,
   "line": "backup"
  },
  {
   "w": "four",
   "s": 69.963,
   "e": 70.223,
   "line": "backup"
  },
  {
   "w": "hours.",
   "s": 70.223,
   "e": 70.523,
   "line": "backup"
  },
  {
   "w": "In",
   "s": 71.256,
   "e": 71.376,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 71.376,
   "e": 71.496,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 71.496,
   "e": 71.916,
   "line": "intv"
  },
  {
   "w": "writes",
   "s": 72.256,
   "e": 72.496,
   "line": "intv"
  },
  {
   "w": "to",
   "s": 72.496,
   "e": 72.776,
   "line": "intv"
  },
  {
   "w": "the",
   "s": 72.776,
   "e": 72.856,
   "line": "intv"
  },
  {
   "w": "primary,",
   "s": 72.856,
   "e": 73.196,
   "line": "intv"
  },
  {
   "w": "reads",
   "s": 73.576,
   "e": 73.796,
   "line": "intv"
  },
  {
   "w": "to",
   "s": 73.796,
   "e": 74.036,
   "line": "intv"
  },
  {
   "w": "replicas.",
   "s": 74.036,
   "e": 74.516,
   "line": "intv"
  },
  {
   "w": "Say",
   "s": 75.136,
   "e": 75.356,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 75.356,
   "e": 75.556,
   "line": "intv"
  },
  {
   "w": "lag",
   "s": 75.556,
   "e": 75.816,
   "line": "intv"
  },
  {
   "w": "means,",
   "s": 75.816,
   "e": 76.196,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 76.436,
   "e": 76.536,
   "line": "intv"
  },
  {
   "w": "read",
   "s": 76.536,
   "e": 76.696,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 76.696,
   "e": 76.856,
   "line": "intv"
  },
  {
   "w": "own",
   "s": 76.856,
   "e": 77.036,
   "line": "intv"
  },
  {
   "w": "writes",
   "s": 77.036,
   "e": 77.316,
   "line": "intv"
  },
  {
   "w": "from",
   "s": 77.316,
   "e": 77.536,
   "line": "intv"
  },
  {
   "w": "the",
   "s": 77.536,
   "e": 77.656,
   "line": "intv"
  },
  {
   "w": "primary.",
   "s": 77.656,
   "e": 77.936,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 78.645,
   "e": 78.765,
   "line": "turn"
  },
  {
   "w": "turn.",
   "s": 78.765,
   "e": 79.145,
   "line": "turn"
  },
  {
   "w": "Replicas",
   "s": 79.565,
   "e": 80.045,
   "line": "turn"
  },
  {
   "w": "spread",
   "s": 80.045,
   "e": 80.285,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 80.285,
   "e": 80.445,
   "line": "turn"
  },
  {
   "w": "reads,",
   "s": 80.445,
   "e": 80.765,
   "line": "turn"
  },
  {
   "w": "but",
   "s": 81.005,
   "e": 81.085,
   "line": "turn"
  },
  {
   "w": "every",
   "s": 81.085,
   "e": 81.345,
   "line": "turn"
  },
  {
   "w": "write",
   "s": 81.345,
   "e": 81.565,
   "line": "turn"
  },
  {
   "w": "still",
   "s": 81.565,
   "e": 81.865,
   "line": "turn"
  },
  {
   "w": "hits",
   "s": 81.865,
   "e": 82.145,
   "line": "turn"
  },
  {
   "w": "one",
   "s": 82.145,
   "e": 82.385,
   "line": "turn"
  },
  {
   "w": "primary.",
   "s": 82.385,
   "e": 82.745,
   "line": "turn"
  },
  {
   "w": "When",
   "s": 83.485,
   "e": 83.625,
   "line": "turn"
  },
  {
   "w": "writes",
   "s": 83.625,
   "e": 83.945,
   "line": "turn"
  },
  {
   "w": "are",
   "s": 83.945,
   "e": 84.125,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 84.125,
   "e": 84.245,
   "line": "turn"
  },
  {
   "w": "bottleneck,",
   "s": 84.245,
   "e": 84.825,
   "line": "turn"
  },
  {
   "w": "then",
   "s": 84.865,
   "e": 84.965,
   "line": "turn"
  },
  {
   "w": "what?",
   "s": 84.965,
   "e": 85.145,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 85.665,
   "e": 85.785,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 85.785,
   "e": 85.965,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 85.965,
   "e": 86.045,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 86.045,
   "e": 86.125,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 86.125,
   "e": 86.385,
   "line": "turn"
  }
 ]
};
