window.VOICE = {
 "total": 89.807,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 4.021,
   "text": "Every like, view and message is a tiny write. Billions of them."
  },
  {
   "id": "ask",
   "start": 4.271,
   "end": 6.783,
   "text": "The interviewer asks: how do you store them fast?"
  },
  {
   "id": "you",
   "start": 6.983,
   "end": 10.367,
   "text": "You say: a sorted tree on disk. Update each key in place."
  },
  {
   "id": "stat",
   "start": 10.617,
   "end": 15.681,
   "text": "Sounds right. But Facebook had 1.2 billion people and hundreds of petabytes."
  },
  {
   "id": "brk",
   "start": 15.981,
   "end": 20.26,
   "text": "Each tiny update rewrites a whole page, at a scattered spot, every time."
  },
  {
   "id": "brk2",
   "start": 20.51,
   "end": 25.167,
   "text": "That's write amplification. On flash, extra writes also wear the device out."
  },
  {
   "id": "name",
   "start": 25.417,
   "end": 29.512,
   "text": "This is called a log-structured merge tree. Write now, tidy up later."
  },
  {
   "id": "how1",
   "start": 29.762,
   "end": 33.685,
   "text": "A write lands in a memory table, kept sorted, plus a log on disk."
  },
  {
   "id": "how2",
   "start": 33.935,
   "end": 38.41,
   "text": "When memory fills, it's flushed to disk: a sorted file that never changes."
  },
  {
   "id": "how3",
   "start": 38.66,
   "end": 43.789,
   "text": "In the background, compaction merges files: newest values stay, deleted keys go."
  },
  {
   "id": "read",
   "start": 44.089,
   "end": 49.019,
   "text": "Reads check memory, then the files. Bloom filters skip files that can't hold the key."
  },
  {
   "id": "fb1",
   "start": 49.319,
   "end": 53.01,
   "text": "Facebook built RocksDB this way, on Google's LevelDB."
  },
  {
   "id": "fb2",
   "start": 53.21,
   "end": 58.394,
   "text": "Next to updating in place, that can mean less write amplification, so flash lasts longer."
  },
  {
   "id": "fb3",
   "start": 58.694,
   "end": 65.197,
   "text": "LevelDB compacted on one thread, and Facebook saw write stalls. RocksDB compacts on many threads."
  },
  {
   "id": "fb4",
   "start": 65.397,
   "end": 68.903,
   "text": "In Facebook's tests, random writes ran ten times faster."
  },
  {
   "id": "cost",
   "start": 69.203,
   "end": 73.721,
   "text": "The catch: compaction never stops, and if it falls behind, reads slow down."
  },
  {
   "id": "intv",
   "start": 74.021,
   "end": 81.748,
   "text": "In your interview: write-heavy? Prefer an LSM store, and name compaction's cost. Read-heavy range queries? Maybe a B-tree."
  },
  {
   "id": "turn",
   "start": 82.048,
   "end": 88.207,
   "text": "Your turn: you delete a key, but an older file still holds it. When is it really gone? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Every",
   "s": 0.4,
   "e": 0.6,
   "line": "hook"
  },
  {
   "w": "like,",
   "s": 0.6,
   "e": 0.9,
   "line": "hook"
  },
  {
   "w": "view",
   "s": 1.16,
   "e": 1.26,
   "line": "hook"
  },
  {
   "w": "and",
   "s": 1.26,
   "e": 1.4,
   "line": "hook"
  },
  {
   "w": "message",
   "s": 1.4,
   "e": 1.74,
   "line": "hook"
  },
  {
   "w": "is",
   "s": 1.74,
   "e": 1.98,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 1.98,
   "e": 2.1,
   "line": "hook"
  },
  {
   "w": "tiny",
   "s": 2.1,
   "e": 2.32,
   "line": "hook"
  },
  {
   "w": "write.",
   "s": 2.32,
   "e": 2.58,
   "line": "hook"
  },
  {
   "w": "Billions",
   "s": 3.04,
   "e": 3.48,
   "line": "hook"
  },
  {
   "w": "of",
   "s": 3.48,
   "e": 3.68,
   "line": "hook"
  },
  {
   "w": "them.",
   "s": 3.68,
   "e": 3.86,
   "line": "hook"
  },
  {
   "w": "The",
   "s": 4.27,
   "e": 4.35,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 4.35,
   "e": 4.831,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 4.831,
   "e": 5.131,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 5.131,
   "e": 5.61,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 5.61,
   "e": 5.751,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 5.751,
   "e": 5.831,
   "line": "ask"
  },
  {
   "w": "store",
   "s": 5.831,
   "e": 6.03,
   "line": "ask"
  },
  {
   "w": "them",
   "s": 6.03,
   "e": 6.23,
   "line": "ask"
  },
  {
   "w": "fast?",
   "s": 6.23,
   "e": 6.47,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 6.983,
   "e": 7.103,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 7.103,
   "e": 7.303,
   "line": "you"
  },
  {
   "w": "a",
   "s": 7.303,
   "e": 7.543,
   "line": "you"
  },
  {
   "w": "sorted",
   "s": 7.543,
   "e": 7.783,
   "line": "you"
  },
  {
   "w": "tree",
   "s": 7.783,
   "e": 8.103,
   "line": "you"
  },
  {
   "w": "on",
   "s": 8.103,
   "e": 8.223,
   "line": "you"
  },
  {
   "w": "disk.",
   "s": 8.223,
   "e": 8.523,
   "line": "you"
  },
  {
   "w": "Update",
   "s": 8.883,
   "e": 9.163,
   "line": "you"
  },
  {
   "w": "each",
   "s": 9.163,
   "e": 9.523,
   "line": "you"
  },
  {
   "w": "key",
   "s": 9.523,
   "e": 9.763,
   "line": "you"
  },
  {
   "w": "in",
   "s": 9.763,
   "e": 9.883,
   "line": "you"
  },
  {
   "w": "place.",
   "s": 9.883,
   "e": 10.083,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 10.617,
   "e": 10.877,
   "line": "stat"
  },
  {
   "w": "right.",
   "s": 10.877,
   "e": 11.157,
   "line": "stat"
  },
  {
   "w": "But",
   "s": 11.657,
   "e": 11.797,
   "line": "stat"
  },
  {
   "w": "Facebook",
   "s": 11.797,
   "e": 12.177,
   "line": "stat"
  },
  {
   "w": "had",
   "s": 12.177,
   "e": 12.457,
   "line": "stat"
  },
  {
   "w": "1.2",
   "s": 12.457,
   "e": 13.337,
   "line": "stat"
  },
  {
   "w": "billion",
   "s": 13.337,
   "e": 13.617,
   "line": "stat"
  },
  {
   "w": "people",
   "s": 13.617,
   "e": 13.997,
   "line": "stat"
  },
  {
   "w": "and",
   "s": 13.997,
   "e": 14.417,
   "line": "stat"
  },
  {
   "w": "hundreds",
   "s": 14.417,
   "e": 14.737,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 14.737,
   "e": 14.957,
   "line": "stat"
  },
  {
   "w": "petabytes.",
   "s": 14.957,
   "e": 15.377,
   "line": "stat"
  },
  {
   "w": "Each",
   "s": 15.981,
   "e": 16.101,
   "line": "brk"
  },
  {
   "w": "tiny",
   "s": 16.101,
   "e": 16.521,
   "line": "brk"
  },
  {
   "w": "update",
   "s": 16.521,
   "e": 16.841,
   "line": "brk"
  },
  {
   "w": "rewrites",
   "s": 16.841,
   "e": 17.281,
   "line": "brk"
  },
  {
   "w": "a",
   "s": 17.281,
   "e": 17.421,
   "line": "brk"
  },
  {
   "w": "whole",
   "s": 17.421,
   "e": 17.561,
   "line": "brk"
  },
  {
   "w": "page,",
   "s": 17.561,
   "e": 17.921,
   "line": "brk"
  },
  {
   "w": "at",
   "s": 18.281,
   "e": 18.501,
   "line": "brk"
  },
  {
   "w": "a",
   "s": 18.501,
   "e": 18.601,
   "line": "brk"
  },
  {
   "w": "scattered",
   "s": 18.601,
   "e": 18.881,
   "line": "brk"
  },
  {
   "w": "spot,",
   "s": 18.881,
   "e": 19.281,
   "line": "brk"
  },
  {
   "w": "every",
   "s": 19.461,
   "e": 19.701,
   "line": "brk"
  },
  {
   "w": "time.",
   "s": 19.701,
   "e": 20.001,
   "line": "brk"
  },
  {
   "w": "That's",
   "s": 20.51,
   "e": 20.77,
   "line": "brk2"
  },
  {
   "w": "write",
   "s": 20.77,
   "e": 20.89,
   "line": "brk2"
  },
  {
   "w": "amplification.",
   "s": 20.89,
   "e": 21.55,
   "line": "brk2"
  },
  {
   "w": "On",
   "s": 22.11,
   "e": 22.27,
   "line": "brk2"
  },
  {
   "w": "flash,",
   "s": 22.27,
   "e": 22.59,
   "line": "brk2"
  },
  {
   "w": "extra",
   "s": 22.99,
   "e": 23.31,
   "line": "brk2"
  },
  {
   "w": "writes",
   "s": 23.31,
   "e": 23.63,
   "line": "brk2"
  },
  {
   "w": "also",
   "s": 23.63,
   "e": 23.99,
   "line": "brk2"
  },
  {
   "w": "wear",
   "s": 23.99,
   "e": 24.23,
   "line": "brk2"
  },
  {
   "w": "the",
   "s": 24.23,
   "e": 24.37,
   "line": "brk2"
  },
  {
   "w": "device",
   "s": 24.37,
   "e": 24.65,
   "line": "brk2"
  },
  {
   "w": "out.",
   "s": 24.65,
   "e": 24.97,
   "line": "brk2"
  },
  {
   "w": "This",
   "s": 25.417,
   "e": 25.557,
   "line": "name"
  },
  {
   "w": "is",
   "s": 25.557,
   "e": 25.697,
   "line": "name"
  },
  {
   "w": "called",
   "s": 25.697,
   "e": 25.957,
   "line": "name"
  },
  {
   "w": "a",
   "s": 25.957,
   "e": 26.157,
   "line": "name"
  },
  {
   "w": "log-structured",
   "s": 26.157,
   "e": 26.857,
   "line": "name"
  },
  {
   "w": "merge",
   "s": 26.857,
   "e": 27.097,
   "line": "name"
  },
  {
   "w": "tree.",
   "s": 27.097,
   "e": 27.477,
   "line": "name"
  },
  {
   "w": "Write",
   "s": 27.917,
   "e": 28.057,
   "line": "name"
  },
  {
   "w": "now,",
   "s": 28.057,
   "e": 28.297,
   "line": "name"
  },
  {
   "w": "tidy",
   "s": 28.597,
   "e": 28.817,
   "line": "name"
  },
  {
   "w": "up",
   "s": 28.817,
   "e": 29.077,
   "line": "name"
  },
  {
   "w": "later.",
   "s": 29.077,
   "e": 29.277,
   "line": "name"
  },
  {
   "w": "A",
   "s": 29.762,
   "e": 29.842,
   "line": "how1"
  },
  {
   "w": "write",
   "s": 29.842,
   "e": 30.042,
   "line": "how1"
  },
  {
   "w": "lands",
   "s": 30.042,
   "e": 30.382,
   "line": "how1"
  },
  {
   "w": "in",
   "s": 30.382,
   "e": 30.542,
   "line": "how1"
  },
  {
   "w": "a",
   "s": 30.542,
   "e": 30.592,
   "line": "how1"
  },
  {
   "w": "memory",
   "s": 30.582,
   "e": 30.822,
   "line": "how1"
  },
  {
   "w": "table,",
   "s": 30.822,
   "e": 31.302,
   "line": "how1"
  },
  {
   "w": "kept",
   "s": 31.562,
   "e": 31.742,
   "line": "how1"
  },
  {
   "w": "sorted,",
   "s": 31.742,
   "e": 32.102,
   "line": "how1"
  },
  {
   "w": "plus",
   "s": 32.442,
   "e": 32.622,
   "line": "how1"
  },
  {
   "w": "a",
   "s": 32.622,
   "e": 32.782,
   "line": "how1"
  },
  {
   "w": "log",
   "s": 32.782,
   "e": 33.002,
   "line": "how1"
  },
  {
   "w": "on",
   "s": 33.002,
   "e": 33.182,
   "line": "how1"
  },
  {
   "w": "disk.",
   "s": 33.182,
   "e": 33.502,
   "line": "how1"
  },
  {
   "w": "When",
   "s": 33.935,
   "e": 34.035,
   "line": "how2"
  },
  {
   "w": "memory",
   "s": 34.035,
   "e": 34.335,
   "line": "how2"
  },
  {
   "w": "fills,",
   "s": 34.335,
   "e": 34.755,
   "line": "how2"
  },
  {
   "w": "it's",
   "s": 35.035,
   "e": 35.215,
   "line": "how2"
  },
  {
   "w": "flushed",
   "s": 35.215,
   "e": 35.595,
   "line": "how2"
  },
  {
   "w": "to",
   "s": 35.595,
   "e": 35.675,
   "line": "how2"
  },
  {
   "w": "disk:",
   "s": 35.675,
   "e": 35.975,
   "line": "how2"
  },
  {
   "w": "a",
   "s": 36.435,
   "e": 36.535,
   "line": "how2"
  },
  {
   "w": "sorted",
   "s": 36.535,
   "e": 36.815,
   "line": "how2"
  },
  {
   "w": "file",
   "s": 36.815,
   "e": 37.195,
   "line": "how2"
  },
  {
   "w": "that",
   "s": 37.195,
   "e": 37.415,
   "line": "how2"
  },
  {
   "w": "never",
   "s": 37.415,
   "e": 37.615,
   "line": "how2"
  },
  {
   "w": "changes.",
   "s": 37.615,
   "e": 38.035,
   "line": "how2"
  },
  {
   "w": "In",
   "s": 38.66,
   "e": 38.76,
   "line": "how3"
  },
  {
   "w": "the",
   "s": 38.76,
   "e": 38.84,
   "line": "how3"
  },
  {
   "w": "background,",
   "s": 38.84,
   "e": 39.3,
   "line": "how3"
  },
  {
   "w": "compaction",
   "s": 39.54,
   "e": 39.96,
   "line": "how3"
  },
  {
   "w": "merges",
   "s": 39.96,
   "e": 40.38,
   "line": "how3"
  },
  {
   "w": "files:",
   "s": 40.38,
   "e": 40.7,
   "line": "how3"
  },
  {
   "w": "newest",
   "s": 41.3,
   "e": 41.6,
   "line": "how3"
  },
  {
   "w": "values",
   "s": 41.6,
   "e": 42.04,
   "line": "how3"
  },
  {
   "w": "stay,",
   "s": 42.04,
   "e": 42.44,
   "line": "how3"
  },
  {
   "w": "deleted",
   "s": 42.68,
   "e": 42.96,
   "line": "how3"
  },
  {
   "w": "keys",
   "s": 42.96,
   "e": 43.3,
   "line": "how3"
  },
  {
   "w": "go.",
   "s": 43.3,
   "e": 43.58,
   "line": "how3"
  },
  {
   "w": "Reads",
   "s": 44.089,
   "e": 44.429,
   "line": "read"
  },
  {
   "w": "check",
   "s": 44.429,
   "e": 44.649,
   "line": "read"
  },
  {
   "w": "memory,",
   "s": 44.649,
   "e": 44.929,
   "line": "read"
  },
  {
   "w": "then",
   "s": 44.929,
   "e": 45.469,
   "line": "read"
  },
  {
   "w": "the",
   "s": 45.469,
   "e": 45.569,
   "line": "read"
  },
  {
   "w": "files.",
   "s": 45.569,
   "e": 45.849,
   "line": "read"
  },
  {
   "w": "Bloom",
   "s": 46.369,
   "e": 46.689,
   "line": "read"
  },
  {
   "w": "filters",
   "s": 46.689,
   "e": 47.129,
   "line": "read"
  },
  {
   "w": "skip",
   "s": 47.129,
   "e": 47.409,
   "line": "read"
  },
  {
   "w": "files",
   "s": 47.409,
   "e": 47.769,
   "line": "read"
  },
  {
   "w": "that",
   "s": 47.769,
   "e": 48.029,
   "line": "read"
  },
  {
   "w": "can't",
   "s": 48.029,
   "e": 48.309,
   "line": "read"
  },
  {
   "w": "hold",
   "s": 48.309,
   "e": 48.449,
   "line": "read"
  },
  {
   "w": "the",
   "s": 48.449,
   "e": 48.629,
   "line": "read"
  },
  {
   "w": "key.",
   "s": 48.629,
   "e": 48.789,
   "line": "read"
  },
  {
   "w": "Facebook",
   "s": 49.319,
   "e": 49.599,
   "line": "fb1"
  },
  {
   "w": "built",
   "s": 49.599,
   "e": 49.999,
   "line": "fb1"
  },
  {
   "w": "RocksDB",
   "s": 49.999,
   "e": 50.739,
   "line": "fb1"
  },
  {
   "w": "this",
   "s": 50.739,
   "e": 51.019,
   "line": "fb1"
  },
  {
   "w": "way,",
   "s": 51.019,
   "e": 51.259,
   "line": "fb1"
  },
  {
   "w": "on",
   "s": 51.559,
   "e": 51.719,
   "line": "fb1"
  },
  {
   "w": "Google's",
   "s": 51.719,
   "e": 52.159,
   "line": "fb1"
  },
  {
   "w": "LevelDB.",
   "s": 52.159,
   "e": 52.659,
   "line": "fb1"
  },
  {
   "w": "Next",
   "s": 53.21,
   "e": 53.41,
   "line": "fb2"
  },
  {
   "w": "to",
   "s": 53.41,
   "e": 53.61,
   "line": "fb2"
  },
  {
   "w": "updating",
   "s": 53.61,
   "e": 53.95,
   "line": "fb2"
  },
  {
   "w": "in",
   "s": 53.95,
   "e": 54.15,
   "line": "fb2"
  },
  {
   "w": "place,",
   "s": 54.15,
   "e": 54.35,
   "line": "fb2"
  },
  {
   "w": "that",
   "s": 54.35,
   "e": 54.95,
   "line": "fb2"
  },
  {
   "w": "can",
   "s": 54.95,
   "e": 55.09,
   "line": "fb2"
  },
  {
   "w": "mean",
   "s": 55.09,
   "e": 55.23,
   "line": "fb2"
  },
  {
   "w": "less",
   "s": 55.23,
   "e": 55.51,
   "line": "fb2"
  },
  {
   "w": "write",
   "s": 55.51,
   "e": 55.79,
   "line": "fb2"
  },
  {
   "w": "amplification,",
   "s": 55.79,
   "e": 56.51,
   "line": "fb2"
  },
  {
   "w": "so",
   "s": 56.79,
   "e": 57.07,
   "line": "fb2"
  },
  {
   "w": "flash",
   "s": 57.07,
   "e": 57.39,
   "line": "fb2"
  },
  {
   "w": "lasts",
   "s": 57.39,
   "e": 57.81,
   "line": "fb2"
  },
  {
   "w": "longer.",
   "s": 57.81,
   "e": 58.13,
   "line": "fb2"
  },
  {
   "w": "LevelDB",
   "s": 58.694,
   "e": 59.274,
   "line": "fb3"
  },
  {
   "w": "compacted",
   "s": 59.274,
   "e": 60.014,
   "line": "fb3"
  },
  {
   "w": "on",
   "s": 60.014,
   "e": 60.114,
   "line": "fb3"
  },
  {
   "w": "one",
   "s": 60.114,
   "e": 60.294,
   "line": "fb3"
  },
  {
   "w": "thread,",
   "s": 60.294,
   "e": 60.634,
   "line": "fb3"
  },
  {
   "w": "and",
   "s": 60.874,
   "e": 61.014,
   "line": "fb3"
  },
  {
   "w": "Facebook",
   "s": 61.014,
   "e": 61.354,
   "line": "fb3"
  },
  {
   "w": "saw",
   "s": 61.354,
   "e": 61.694,
   "line": "fb3"
  },
  {
   "w": "write",
   "s": 61.694,
   "e": 61.934,
   "line": "fb3"
  },
  {
   "w": "stalls.",
   "s": 61.934,
   "e": 62.254,
   "line": "fb3"
  },
  {
   "w": "RocksDB",
   "s": 62.994,
   "e": 63.674,
   "line": "fb3"
  },
  {
   "w": "compacts",
   "s": 63.674,
   "e": 64.354,
   "line": "fb3"
  },
  {
   "w": "on",
   "s": 64.354,
   "e": 64.414,
   "line": "fb3"
  },
  {
   "w": "many",
   "s": 64.414,
   "e": 64.594,
   "line": "fb3"
  },
  {
   "w": "threads.",
   "s": 64.594,
   "e": 65.174,
   "line": "fb3"
  },
  {
   "w": "In",
   "s": 65.397,
   "e": 65.517,
   "line": "fb4"
  },
  {
   "w": "Facebook's",
   "s": 65.517,
   "e": 66.037,
   "line": "fb4"
  },
  {
   "w": "tests,",
   "s": 66.037,
   "e": 66.377,
   "line": "fb4"
  },
  {
   "w": "random",
   "s": 66.717,
   "e": 66.977,
   "line": "fb4"
  },
  {
   "w": "writes",
   "s": 66.977,
   "e": 67.337,
   "line": "fb4"
  },
  {
   "w": "ran",
   "s": 67.337,
   "e": 67.597,
   "line": "fb4"
  },
  {
   "w": "ten",
   "s": 67.597,
   "e": 67.877,
   "line": "fb4"
  },
  {
   "w": "times",
   "s": 67.877,
   "e": 68.237,
   "line": "fb4"
  },
  {
   "w": "faster.",
   "s": 68.237,
   "e": 68.637,
   "line": "fb4"
  },
  {
   "w": "The",
   "s": 69.203,
   "e": 69.283,
   "line": "cost"
  },
  {
   "w": "catch:",
   "s": 69.283,
   "e": 69.543,
   "line": "cost"
  },
  {
   "w": "compaction",
   "s": 69.783,
   "e": 70.263,
   "line": "cost"
  },
  {
   "w": "never",
   "s": 70.263,
   "e": 70.503,
   "line": "cost"
  },
  {
   "w": "stops,",
   "s": 70.503,
   "e": 70.943,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 71.363,
   "e": 71.503,
   "line": "cost"
  },
  {
   "w": "if",
   "s": 71.503,
   "e": 71.603,
   "line": "cost"
  },
  {
   "w": "it",
   "s": 71.603,
   "e": 71.703,
   "line": "cost"
  },
  {
   "w": "falls",
   "s": 71.703,
   "e": 71.903,
   "line": "cost"
  },
  {
   "w": "behind,",
   "s": 71.903,
   "e": 72.363,
   "line": "cost"
  },
  {
   "w": "reads",
   "s": 72.703,
   "e": 72.903,
   "line": "cost"
  },
  {
   "w": "slow",
   "s": 72.903,
   "e": 73.203,
   "line": "cost"
  },
  {
   "w": "down.",
   "s": 73.203,
   "e": 73.483,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 74.021,
   "e": 74.121,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 74.121,
   "e": 74.221,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 74.221,
   "e": 74.581,
   "line": "intv"
  },
  {
   "w": "write-heavy?",
   "s": 74.581,
   "e": 75.761,
   "line": "intv"
  },
  {
   "w": "Prefer",
   "s": 75.761,
   "e": 76.001,
   "line": "intv"
  },
  {
   "w": "an",
   "s": 76.001,
   "e": 76.261,
   "line": "intv"
  },
  {
   "w": "LSM",
   "s": 76.261,
   "e": 76.761,
   "line": "intv"
  },
  {
   "w": "store,",
   "s": 76.761,
   "e": 77.181,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 77.361,
   "e": 77.441,
   "line": "intv"
  },
  {
   "w": "name",
   "s": 77.441,
   "e": 77.661,
   "line": "intv"
  },
  {
   "w": "compaction's",
   "s": 77.661,
   "e": 78.361,
   "line": "intv"
  },
  {
   "w": "cost.",
   "s": 78.361,
   "e": 78.561,
   "line": "intv"
  },
  {
   "w": "Read-heavy",
   "s": 78.561,
   "e": 79.601,
   "line": "intv"
  },
  {
   "w": "range",
   "s": 79.601,
   "e": 79.921,
   "line": "intv"
  },
  {
   "w": "queries?",
   "s": 79.921,
   "e": 80.221,
   "line": "intv"
  },
  {
   "w": "Maybe",
   "s": 80.701,
   "e": 81.041,
   "line": "intv"
  },
  {
   "w": "a",
   "s": 81.041,
   "e": 81.221,
   "line": "intv"
  },
  {
   "w": "B-tree.",
   "s": 81.221,
   "e": 81.748,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 82.048,
   "e": 82.148,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 82.148,
   "e": 82.548,
   "line": "turn"
  },
  {
   "w": "you",
   "s": 82.688,
   "e": 82.768,
   "line": "turn"
  },
  {
   "w": "delete",
   "s": 82.768,
   "e": 83.068,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 83.068,
   "e": 83.208,
   "line": "turn"
  },
  {
   "w": "key,",
   "s": 83.208,
   "e": 83.468,
   "line": "turn"
  },
  {
   "w": "but",
   "s": 83.588,
   "e": 83.688,
   "line": "turn"
  },
  {
   "w": "an",
   "s": 83.688,
   "e": 83.788,
   "line": "turn"
  },
  {
   "w": "older",
   "s": 83.788,
   "e": 84.008,
   "line": "turn"
  },
  {
   "w": "file",
   "s": 84.008,
   "e": 84.368,
   "line": "turn"
  },
  {
   "w": "still",
   "s": 84.368,
   "e": 84.648,
   "line": "turn"
  },
  {
   "w": "holds",
   "s": 84.648,
   "e": 85.028,
   "line": "turn"
  },
  {
   "w": "it.",
   "s": 85.028,
   "e": 85.208,
   "line": "turn"
  },
  {
   "w": "When",
   "s": 85.628,
   "e": 85.828,
   "line": "turn"
  },
  {
   "w": "is",
   "s": 85.828,
   "e": 86.008,
   "line": "turn"
  },
  {
   "w": "it",
   "s": 86.008,
   "e": 86.128,
   "line": "turn"
  },
  {
   "w": "really",
   "s": 86.128,
   "e": 86.348,
   "line": "turn"
  },
  {
   "w": "gone?",
   "s": 86.348,
   "e": 86.648,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 87.068,
   "e": 87.268,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 87.268,
   "e": 87.428,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 87.428,
   "e": 87.508,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 87.508,
   "e": 87.588,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 87.588,
   "e": 87.848,
   "line": "turn"
  }
 ]
};
