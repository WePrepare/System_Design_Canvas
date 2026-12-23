window.VOICE = {
 "total": 81.817,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 4.806,
   "text": "You drop a photo into a shared folder. Seconds later, it's on your friend's phone."
  },
  {
   "id": "hook2",
   "start": 5.106,
   "end": 9.077,
   "text": "Hard drives fail every day. So where does that photo actually live?"
  },
  {
   "id": "ask",
   "start": 9.477,
   "end": 12.382,
   "text": "Your interviewer asks: where do a billion files live?"
  },
  {
   "id": "you",
   "start": 12.682,
   "end": 15.786,
   "text": "You say: one big file server. Back it up every night."
  },
  {
   "id": "break1",
   "start": 16.085,
   "end": 21.619,
   "text": "Sounds fine. But one server holds only so many disks. At scale, disks fail constantly."
  },
  {
   "id": "break2",
   "start": 21.919,
   "end": 25.854,
   "text": "A nightly backup can lose a day of uploads. And one building can flood."
  },
  {
   "id": "stat",
   "start": 26.255,
   "end": 31.149,
   "text": "Dropbox built Magic Pocket. It grew to multiple exabytes in about six months."
  },
  {
   "id": "name",
   "start": 31.549,
   "end": 36.408,
   "text": "The idea is object storage: blocks, one index, and copies in many places."
  },
  {
   "id": "blocks",
   "start": 36.758,
   "end": 41.236,
   "text": "Files are split into blocks of up to 4 MB. A block never changes."
  },
  {
   "id": "hash",
   "start": 41.536,
   "end": 45.829,
   "text": "Each one is named by a hash of its contents, usually SHA-256."
  },
  {
   "id": "index",
   "start": 46.179,
   "end": 51.166,
   "text": "A Block Index maps each hash to its place: a giant sharded MySQL cluster."
  },
  {
   "id": "zones",
   "start": 51.516,
   "end": 56.173,
   "text": "Each block lives in at least two zones, copied to another zone within one second."
  },
  {
   "id": "ec",
   "start": 56.523,
   "end": 63.266,
   "text": "Later, they're erasure coded: pieces plus parity. Lost pieces can be rebuilt, with less space than whole copies."
  },
  {
   "id": "cost",
   "start": 63.666,
   "end": 68.487,
   "text": "The cost? One Master per storage cell caps each cell at around a hundred petabytes."
  },
  {
   "id": "tips",
   "start": 68.887,
   "end": 74.45,
   "text": "In your interview: immutable blobs named by hash, a database index, copies across zones."
  },
  {
   "id": "twist",
   "start": 74.85,
   "end": 80.416,
   "text": "That Master watches the disks. It goes down. Can you still open your photo? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "You",
   "s": 0.4,
   "e": 0.48,
   "line": "hook1"
  },
  {
   "w": "drop",
   "s": 0.48,
   "e": 0.7,
   "line": "hook1"
  },
  {
   "w": "a",
   "s": 0.7,
   "e": 0.84,
   "line": "hook1"
  },
  {
   "w": "photo",
   "s": 0.84,
   "e": 1.1,
   "line": "hook1"
  },
  {
   "w": "into",
   "s": 1.1,
   "e": 1.4,
   "line": "hook1"
  },
  {
   "w": "a",
   "s": 1.4,
   "e": 1.58,
   "line": "hook1"
  },
  {
   "w": "shared",
   "s": 1.58,
   "e": 1.82,
   "line": "hook1"
  },
  {
   "w": "folder.",
   "s": 1.82,
   "e": 2.24,
   "line": "hook1"
  },
  {
   "w": "Seconds",
   "s": 2.68,
   "e": 3.12,
   "line": "hook1"
  },
  {
   "w": "later,",
   "s": 3.12,
   "e": 3.28,
   "line": "hook1"
  },
  {
   "w": "it's",
   "s": 3.64,
   "e": 3.8,
   "line": "hook1"
  },
  {
   "w": "on",
   "s": 3.8,
   "e": 3.9,
   "line": "hook1"
  },
  {
   "w": "your",
   "s": 3.9,
   "e": 4.0,
   "line": "hook1"
  },
  {
   "w": "friend's",
   "s": 4.0,
   "e": 4.36,
   "line": "hook1"
  },
  {
   "w": "phone.",
   "s": 4.36,
   "e": 4.58,
   "line": "hook1"
  },
  {
   "w": "Hard",
   "s": 5.106,
   "e": 5.326,
   "line": "hook2"
  },
  {
   "w": "drives",
   "s": 5.326,
   "e": 5.706,
   "line": "hook2"
  },
  {
   "w": "fail",
   "s": 5.706,
   "e": 6.026,
   "line": "hook2"
  },
  {
   "w": "every",
   "s": 6.026,
   "e": 6.346,
   "line": "hook2"
  },
  {
   "w": "day.",
   "s": 6.346,
   "e": 6.646,
   "line": "hook2"
  },
  {
   "w": "So",
   "s": 7.086,
   "e": 7.246,
   "line": "hook2"
  },
  {
   "w": "where",
   "s": 7.246,
   "e": 7.366,
   "line": "hook2"
  },
  {
   "w": "does",
   "s": 7.366,
   "e": 7.506,
   "line": "hook2"
  },
  {
   "w": "that",
   "s": 7.506,
   "e": 7.686,
   "line": "hook2"
  },
  {
   "w": "photo",
   "s": 7.686,
   "e": 7.986,
   "line": "hook2"
  },
  {
   "w": "actually",
   "s": 7.986,
   "e": 8.506,
   "line": "hook2"
  },
  {
   "w": "live?",
   "s": 8.506,
   "e": 8.806,
   "line": "hook2"
  },
  {
   "w": "Your",
   "s": 9.477,
   "e": 9.597,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 9.597,
   "e": 10.137,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 10.137,
   "e": 10.437,
   "line": "ask"
  },
  {
   "w": "where",
   "s": 10.437,
   "e": 10.897,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 10.897,
   "e": 11.037,
   "line": "ask"
  },
  {
   "w": "a",
   "s": 11.037,
   "e": 11.117,
   "line": "ask"
  },
  {
   "w": "billion",
   "s": 11.117,
   "e": 11.397,
   "line": "ask"
  },
  {
   "w": "files",
   "s": 11.397,
   "e": 11.797,
   "line": "ask"
  },
  {
   "w": "live?",
   "s": 11.797,
   "e": 12.157,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 12.682,
   "e": 12.782,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 12.782,
   "e": 13.002,
   "line": "you"
  },
  {
   "w": "one",
   "s": 13.002,
   "e": 13.282,
   "line": "you"
  },
  {
   "w": "big",
   "s": 13.282,
   "e": 13.502,
   "line": "you"
  },
  {
   "w": "file",
   "s": 13.502,
   "e": 13.762,
   "line": "you"
  },
  {
   "w": "server.",
   "s": 13.762,
   "e": 14.142,
   "line": "you"
  },
  {
   "w": "Back",
   "s": 14.482,
   "e": 14.742,
   "line": "you"
  },
  {
   "w": "it",
   "s": 14.742,
   "e": 14.922,
   "line": "you"
  },
  {
   "w": "up",
   "s": 14.922,
   "e": 15.042,
   "line": "you"
  },
  {
   "w": "every",
   "s": 15.042,
   "e": 15.302,
   "line": "you"
  },
  {
   "w": "night.",
   "s": 15.302,
   "e": 15.542,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 16.086,
   "e": 16.346,
   "line": "break1"
  },
  {
   "w": "fine.",
   "s": 16.346,
   "e": 16.706,
   "line": "break1"
  },
  {
   "w": "But",
   "s": 17.106,
   "e": 17.266,
   "line": "break1"
  },
  {
   "w": "one",
   "s": 17.266,
   "e": 17.466,
   "line": "break1"
  },
  {
   "w": "server",
   "s": 17.466,
   "e": 17.766,
   "line": "break1"
  },
  {
   "w": "holds",
   "s": 17.766,
   "e": 18.126,
   "line": "break1"
  },
  {
   "w": "only",
   "s": 18.126,
   "e": 18.406,
   "line": "break1"
  },
  {
   "w": "so",
   "s": 18.406,
   "e": 18.626,
   "line": "break1"
  },
  {
   "w": "many",
   "s": 18.626,
   "e": 18.806,
   "line": "break1"
  },
  {
   "w": "disks.",
   "s": 18.806,
   "e": 19.146,
   "line": "break1"
  },
  {
   "w": "At",
   "s": 19.606,
   "e": 19.766,
   "line": "break1"
  },
  {
   "w": "scale,",
   "s": 19.766,
   "e": 20.086,
   "line": "break1"
  },
  {
   "w": "disks",
   "s": 20.325,
   "e": 20.546,
   "line": "break1"
  },
  {
   "w": "fail",
   "s": 20.546,
   "e": 20.825,
   "line": "break1"
  },
  {
   "w": "constantly.",
   "s": 20.825,
   "e": 21.246,
   "line": "break1"
  },
  {
   "w": "A",
   "s": 21.919,
   "e": 22.019,
   "line": "break2"
  },
  {
   "w": "nightly",
   "s": 22.019,
   "e": 22.419,
   "line": "break2"
  },
  {
   "w": "backup",
   "s": 22.419,
   "e": 22.759,
   "line": "break2"
  },
  {
   "w": "can",
   "s": 22.759,
   "e": 23.019,
   "line": "break2"
  },
  {
   "w": "lose",
   "s": 23.019,
   "e": 23.239,
   "line": "break2"
  },
  {
   "w": "a",
   "s": 23.239,
   "e": 23.379,
   "line": "break2"
  },
  {
   "w": "day",
   "s": 23.379,
   "e": 23.519,
   "line": "break2"
  },
  {
   "w": "of",
   "s": 23.519,
   "e": 23.639,
   "line": "break2"
  },
  {
   "w": "uploads.",
   "s": 23.639,
   "e": 24.039,
   "line": "break2"
  },
  {
   "w": "And",
   "s": 24.439,
   "e": 24.619,
   "line": "break2"
  },
  {
   "w": "one",
   "s": 24.619,
   "e": 24.799,
   "line": "break2"
  },
  {
   "w": "building",
   "s": 24.799,
   "e": 25.099,
   "line": "break2"
  },
  {
   "w": "can",
   "s": 25.099,
   "e": 25.379,
   "line": "break2"
  },
  {
   "w": "flood.",
   "s": 25.379,
   "e": 25.639,
   "line": "break2"
  },
  {
   "w": "Dropbox",
   "s": 26.254,
   "e": 26.834,
   "line": "stat"
  },
  {
   "w": "built",
   "s": 26.834,
   "e": 27.114,
   "line": "stat"
  },
  {
   "w": "Magic",
   "s": 27.114,
   "e": 27.514,
   "line": "stat"
  },
  {
   "w": "Pocket.",
   "s": 27.514,
   "e": 27.934,
   "line": "stat"
  },
  {
   "w": "It",
   "s": 28.434,
   "e": 28.594,
   "line": "stat"
  },
  {
   "w": "grew",
   "s": 28.594,
   "e": 28.774,
   "line": "stat"
  },
  {
   "w": "to",
   "s": 28.774,
   "e": 28.894,
   "line": "stat"
  },
  {
   "w": "multiple",
   "s": 28.894,
   "e": 29.294,
   "line": "stat"
  },
  {
   "w": "exabytes",
   "s": 29.294,
   "e": 29.874,
   "line": "stat"
  },
  {
   "w": "in",
   "s": 29.874,
   "e": 30.114,
   "line": "stat"
  },
  {
   "w": "about",
   "s": 30.114,
   "e": 30.294,
   "line": "stat"
  },
  {
   "w": "six",
   "s": 30.294,
   "e": 30.594,
   "line": "stat"
  },
  {
   "w": "months.",
   "s": 30.594,
   "e": 30.854,
   "line": "stat"
  },
  {
   "w": "The",
   "s": 31.549,
   "e": 31.649,
   "line": "name"
  },
  {
   "w": "idea",
   "s": 31.649,
   "e": 32.009,
   "line": "name"
  },
  {
   "w": "is",
   "s": 32.009,
   "e": 32.249,
   "line": "name"
  },
  {
   "w": "object",
   "s": 32.249,
   "e": 32.569,
   "line": "name"
  },
  {
   "w": "storage:",
   "s": 32.569,
   "e": 33.009,
   "line": "name"
  },
  {
   "w": "blocks,",
   "s": 33.469,
   "e": 33.929,
   "line": "name"
  },
  {
   "w": "one",
   "s": 34.229,
   "e": 34.349,
   "line": "name"
  },
  {
   "w": "index,",
   "s": 34.349,
   "e": 34.609,
   "line": "name"
  },
  {
   "w": "and",
   "s": 34.869,
   "e": 34.949,
   "line": "name"
  },
  {
   "w": "copies",
   "s": 34.949,
   "e": 35.289,
   "line": "name"
  },
  {
   "w": "in",
   "s": 35.289,
   "e": 35.549,
   "line": "name"
  },
  {
   "w": "many",
   "s": 35.549,
   "e": 35.749,
   "line": "name"
  },
  {
   "w": "places.",
   "s": 35.749,
   "e": 36.089,
   "line": "name"
  },
  {
   "w": "Files",
   "s": 36.758,
   "e": 37.158,
   "line": "blocks"
  },
  {
   "w": "are",
   "s": 37.158,
   "e": 37.298,
   "line": "blocks"
  },
  {
   "w": "split",
   "s": 37.298,
   "e": 37.578,
   "line": "blocks"
  },
  {
   "w": "into",
   "s": 37.578,
   "e": 37.778,
   "line": "blocks"
  },
  {
   "w": "blocks",
   "s": 37.778,
   "e": 38.098,
   "line": "blocks"
  },
  {
   "w": "of",
   "s": 38.098,
   "e": 38.298,
   "line": "blocks"
  },
  {
   "w": "up",
   "s": 38.298,
   "e": 38.418,
   "line": "blocks"
  },
  {
   "w": "to",
   "s": 38.418,
   "e": 38.538,
   "line": "blocks"
  },
  {
   "w": "4",
   "s": 38.538,
   "e": 38.798,
   "line": "blocks"
  },
  {
   "w": "MB.",
   "s": 38.798,
   "e": 39.018,
   "line": "blocks"
  },
  {
   "w": "A",
   "s": 39.758,
   "e": 39.898,
   "line": "blocks"
  },
  {
   "w": "block",
   "s": 39.898,
   "e": 40.118,
   "line": "blocks"
  },
  {
   "w": "never",
   "s": 40.118,
   "e": 40.438,
   "line": "blocks"
  },
  {
   "w": "changes.",
   "s": 40.438,
   "e": 40.878,
   "line": "blocks"
  },
  {
   "w": "Each",
   "s": 41.536,
   "e": 41.696,
   "line": "hash"
  },
  {
   "w": "one",
   "s": 41.696,
   "e": 41.896,
   "line": "hash"
  },
  {
   "w": "is",
   "s": 41.896,
   "e": 42.016,
   "line": "hash"
  },
  {
   "w": "named",
   "s": 42.016,
   "e": 42.256,
   "line": "hash"
  },
  {
   "w": "by",
   "s": 42.256,
   "e": 42.516,
   "line": "hash"
  },
  {
   "w": "a",
   "s": 42.516,
   "e": 42.656,
   "line": "hash"
  },
  {
   "w": "hash",
   "s": 42.656,
   "e": 42.936,
   "line": "hash"
  },
  {
   "w": "of",
   "s": 42.936,
   "e": 43.056,
   "line": "hash"
  },
  {
   "w": "its",
   "s": 43.056,
   "e": 43.156,
   "line": "hash"
  },
  {
   "w": "contents,",
   "s": 43.156,
   "e": 43.636,
   "line": "hash"
  },
  {
   "w": "usually",
   "s": 44.056,
   "e": 44.456,
   "line": "hash"
  },
  {
   "w": "SHA-256.",
   "s": 44.756,
   "e": 45.516,
   "line": "hash"
  },
  {
   "w": "A",
   "s": 46.179,
   "e": 46.259,
   "line": "index"
  },
  {
   "w": "Block",
   "s": 46.259,
   "e": 46.439,
   "line": "index"
  },
  {
   "w": "Index",
   "s": 46.439,
   "e": 46.739,
   "line": "index"
  },
  {
   "w": "maps",
   "s": 46.739,
   "e": 47.119,
   "line": "index"
  },
  {
   "w": "each",
   "s": 47.119,
   "e": 47.439,
   "line": "index"
  },
  {
   "w": "hash",
   "s": 47.439,
   "e": 47.679,
   "line": "index"
  },
  {
   "w": "to",
   "s": 47.679,
   "e": 47.899,
   "line": "index"
  },
  {
   "w": "its",
   "s": 47.899,
   "e": 48.039,
   "line": "index"
  },
  {
   "w": "place:",
   "s": 48.039,
   "e": 48.279,
   "line": "index"
  },
  {
   "w": "a",
   "s": 48.839,
   "e": 48.959,
   "line": "index"
  },
  {
   "w": "giant",
   "s": 48.959,
   "e": 49.299,
   "line": "index"
  },
  {
   "w": "sharded",
   "s": 49.299,
   "e": 49.699,
   "line": "index"
  },
  {
   "w": "MySQL",
   "s": 49.699,
   "e": 50.279,
   "line": "index"
  },
  {
   "w": "cluster.",
   "s": 50.279,
   "e": 50.859,
   "line": "index"
  },
  {
   "w": "Each",
   "s": 51.516,
   "e": 51.696,
   "line": "zones"
  },
  {
   "w": "block",
   "s": 51.696,
   "e": 51.996,
   "line": "zones"
  },
  {
   "w": "lives",
   "s": 51.996,
   "e": 52.396,
   "line": "zones"
  },
  {
   "w": "in",
   "s": 52.396,
   "e": 52.636,
   "line": "zones"
  },
  {
   "w": "at",
   "s": 52.636,
   "e": 52.736,
   "line": "zones"
  },
  {
   "w": "least",
   "s": 52.736,
   "e": 52.896,
   "line": "zones"
  },
  {
   "w": "two",
   "s": 52.896,
   "e": 53.136,
   "line": "zones"
  },
  {
   "w": "zones,",
   "s": 53.136,
   "e": 53.516,
   "line": "zones"
  },
  {
   "w": "copied",
   "s": 53.816,
   "e": 54.196,
   "line": "zones"
  },
  {
   "w": "to",
   "s": 54.196,
   "e": 54.456,
   "line": "zones"
  },
  {
   "w": "another",
   "s": 54.456,
   "e": 54.736,
   "line": "zones"
  },
  {
   "w": "zone",
   "s": 54.736,
   "e": 55.096,
   "line": "zones"
  },
  {
   "w": "within",
   "s": 55.096,
   "e": 55.336,
   "line": "zones"
  },
  {
   "w": "one",
   "s": 55.336,
   "e": 55.616,
   "line": "zones"
  },
  {
   "w": "second.",
   "s": 55.616,
   "e": 55.916,
   "line": "zones"
  },
  {
   "w": "Later,",
   "s": 56.523,
   "e": 56.743,
   "line": "ec"
  },
  {
   "w": "they're",
   "s": 56.923,
   "e": 57.123,
   "line": "ec"
  },
  {
   "w": "erasure",
   "s": 57.123,
   "e": 57.523,
   "line": "ec"
  },
  {
   "w": "coded:",
   "s": 57.523,
   "e": 57.883,
   "line": "ec"
  },
  {
   "w": "pieces",
   "s": 58.323,
   "e": 58.623,
   "line": "ec"
  },
  {
   "w": "plus",
   "s": 58.623,
   "e": 58.943,
   "line": "ec"
  },
  {
   "w": "parity.",
   "s": 58.943,
   "e": 59.363,
   "line": "ec"
  },
  {
   "w": "Lost",
   "s": 59.903,
   "e": 60.203,
   "line": "ec"
  },
  {
   "w": "pieces",
   "s": 60.203,
   "e": 60.583,
   "line": "ec"
  },
  {
   "w": "can",
   "s": 60.583,
   "e": 60.843,
   "line": "ec"
  },
  {
   "w": "be",
   "s": 60.843,
   "e": 60.963,
   "line": "ec"
  },
  {
   "w": "rebuilt,",
   "s": 60.963,
   "e": 61.223,
   "line": "ec"
  },
  {
   "w": "with",
   "s": 61.583,
   "e": 61.703,
   "line": "ec"
  },
  {
   "w": "less",
   "s": 61.703,
   "e": 61.923,
   "line": "ec"
  },
  {
   "w": "space",
   "s": 61.923,
   "e": 62.143,
   "line": "ec"
  },
  {
   "w": "than",
   "s": 62.143,
   "e": 62.403,
   "line": "ec"
  },
  {
   "w": "whole",
   "s": 62.403,
   "e": 62.583,
   "line": "ec"
  },
  {
   "w": "copies.",
   "s": 62.583,
   "e": 62.943,
   "line": "ec"
  },
  {
   "w": "The",
   "s": 63.666,
   "e": 63.746,
   "line": "cost"
  },
  {
   "w": "cost?",
   "s": 63.746,
   "e": 64.146,
   "line": "cost"
  },
  {
   "w": "One",
   "s": 64.586,
   "e": 64.706,
   "line": "cost"
  },
  {
   "w": "Master",
   "s": 64.706,
   "e": 65.066,
   "line": "cost"
  },
  {
   "w": "per",
   "s": 65.066,
   "e": 65.266,
   "line": "cost"
  },
  {
   "w": "storage",
   "s": 65.266,
   "e": 65.586,
   "line": "cost"
  },
  {
   "w": "cell",
   "s": 65.586,
   "e": 65.986,
   "line": "cost"
  },
  {
   "w": "caps",
   "s": 65.986,
   "e": 66.326,
   "line": "cost"
  },
  {
   "w": "each",
   "s": 66.326,
   "e": 66.566,
   "line": "cost"
  },
  {
   "w": "cell",
   "s": 66.566,
   "e": 66.906,
   "line": "cost"
  },
  {
   "w": "at",
   "s": 66.906,
   "e": 67.226,
   "line": "cost"
  },
  {
   "w": "around",
   "s": 67.226,
   "e": 67.406,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 67.406,
   "e": 67.566,
   "line": "cost"
  },
  {
   "w": "hundred",
   "s": 67.566,
   "e": 67.746,
   "line": "cost"
  },
  {
   "w": "petabytes.",
   "s": 67.746,
   "e": 68.246,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 68.887,
   "e": 69.007,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 69.007,
   "e": 69.107,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 69.107,
   "e": 69.527,
   "line": "tips"
  },
  {
   "w": "immutable",
   "s": 69.987,
   "e": 70.387,
   "line": "tips"
  },
  {
   "w": "blobs",
   "s": 70.387,
   "e": 70.867,
   "line": "tips"
  },
  {
   "w": "named",
   "s": 70.867,
   "e": 71.087,
   "line": "tips"
  },
  {
   "w": "by",
   "s": 71.087,
   "e": 71.327,
   "line": "tips"
  },
  {
   "w": "hash,",
   "s": 71.327,
   "e": 71.727,
   "line": "tips"
  },
  {
   "w": "a",
   "s": 71.947,
   "e": 72.027,
   "line": "tips"
  },
  {
   "w": "database",
   "s": 72.027,
   "e": 72.427,
   "line": "tips"
  },
  {
   "w": "index,",
   "s": 72.427,
   "e": 72.847,
   "line": "tips"
  },
  {
   "w": "copies",
   "s": 73.167,
   "e": 73.427,
   "line": "tips"
  },
  {
   "w": "across",
   "s": 73.427,
   "e": 73.747,
   "line": "tips"
  },
  {
   "w": "zones.",
   "s": 73.747,
   "e": 74.187,
   "line": "tips"
  },
  {
   "w": "That",
   "s": 74.85,
   "e": 74.99,
   "line": "twist"
  },
  {
   "w": "Master",
   "s": 74.99,
   "e": 75.31,
   "line": "twist"
  },
  {
   "w": "watches",
   "s": 75.31,
   "e": 75.63,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 75.63,
   "e": 75.91,
   "line": "twist"
  },
  {
   "w": "disks.",
   "s": 75.91,
   "e": 76.21,
   "line": "twist"
  },
  {
   "w": "It",
   "s": 76.69,
   "e": 76.79,
   "line": "twist"
  },
  {
   "w": "goes",
   "s": 76.79,
   "e": 77.01,
   "line": "twist"
  },
  {
   "w": "down.",
   "s": 77.01,
   "e": 77.35,
   "line": "twist"
  },
  {
   "w": "Can",
   "s": 77.77,
   "e": 77.93,
   "line": "twist"
  },
  {
   "w": "you",
   "s": 77.93,
   "e": 78.03,
   "line": "twist"
  },
  {
   "w": "still",
   "s": 78.03,
   "e": 78.23,
   "line": "twist"
  },
  {
   "w": "open",
   "s": 78.23,
   "e": 78.57,
   "line": "twist"
  },
  {
   "w": "your",
   "s": 78.57,
   "e": 78.71,
   "line": "twist"
  },
  {
   "w": "photo?",
   "s": 78.71,
   "e": 79.01,
   "line": "twist"
  },
  {
   "w": "Tell",
   "s": 79.41,
   "e": 79.49,
   "line": "twist"
  },
  {
   "w": "me",
   "s": 79.49,
   "e": 79.65,
   "line": "twist"
  },
  {
   "w": "in",
   "s": 79.65,
   "e": 79.75,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 79.75,
   "e": 79.81,
   "line": "twist"
  },
  {
   "w": "comments.",
   "s": 79.81,
   "e": 80.09,
   "line": "twist"
  }
 ]
};
