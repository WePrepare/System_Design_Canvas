window.VOICE = {
 "total": 83.745,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 5.436,
   "text": "You ask a library for a book it never had. The librarian checks every shelf. Not here."
  },
  {
   "id": "ask",
   "start": 5.786,
   "end": 10.755,
   "text": "Your interviewer asks: a row might be in any of several files on disk. How do you find it?"
  },
  {
   "id": "you",
   "start": 11.055,
   "end": 13.312,
   "text": "You say: check every file that could hold it."
  },
  {
   "id": "stat",
   "start": 13.662,
   "end": 19.518,
   "text": "Google built Bigtable for petabytes, on thousands of servers. More than sixty Google products used it."
  },
  {
   "id": "brk1",
   "start": 19.868,
   "end": 25.532,
   "text": "The paper says a read must check all those files. Not in memory? That may mean many disk accesses."
  },
  {
   "id": "brk2",
   "start": 25.832,
   "end": 30.143,
   "text": "Worst case: a row that doesn't exist. Every file opened, nothing found."
  },
  {
   "id": "name",
   "start": 30.543,
   "end": 36.143,
   "text": "The fix: a Bloom filter. A small bit array in memory that says definitely not, or maybe."
  },
  {
   "id": "how1",
   "start": 36.493,
   "end": 41.205,
   "text": "Start with bits, all zero. To add a key, a few hash functions each set one bit."
  },
  {
   "id": "how2",
   "start": 41.505,
   "end": 46.868,
   "text": "To check a key, look at its bits. Any zero? Definitely not. All ones? Maybe. Go and look."
  },
  {
   "id": "fp",
   "start": 47.218,
   "end": 49.392,
   "text": "A maybe can be wrong. A no never is."
  },
  {
   "id": "bt1",
   "start": 49.792,
   "end": 56.474,
   "text": "In Bigtable, the files are called SSTables. Clients can ask for a Bloom filter on each, held in memory."
  },
  {
   "id": "bt2",
   "start": 56.774,
   "end": 63.62,
   "text": "A lookup opens only files that say maybe. The paper says most lookups for missing rows don't need to touch disk."
  },
  {
   "id": "cost",
   "start": 64.02,
   "end": 68.522,
   "text": "The cost: memory on every server. And a wrong maybe still costs a disk read."
  },
  {
   "id": "tips",
   "start": 68.922,
   "end": 75.148,
   "text": "In your interview: put the filter before the expensive check. Say what a wrong maybe costs, and how you rebuild it."
  },
  {
   "id": "twist",
   "start": 75.548,
   "end": 82.145,
   "text": "Your turn: a web crawler must skip URLs it already visited. Where would a Bloom filter help? Tell me in the comments."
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
   "w": "ask",
   "s": 0.5,
   "e": 0.7,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 0.7,
   "e": 0.84,
   "line": "hook"
  },
  {
   "w": "library",
   "s": 0.84,
   "e": 1.16,
   "line": "hook"
  },
  {
   "w": "for",
   "s": 1.16,
   "e": 1.56,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 1.56,
   "e": 1.66,
   "line": "hook"
  },
  {
   "w": "book",
   "s": 1.66,
   "e": 1.8,
   "line": "hook"
  },
  {
   "w": "it",
   "s": 1.8,
   "e": 1.88,
   "line": "hook"
  },
  {
   "w": "never",
   "s": 1.88,
   "e": 2.06,
   "line": "hook"
  },
  {
   "w": "had.",
   "s": 2.06,
   "e": 2.38,
   "line": "hook"
  },
  {
   "w": "The",
   "s": 2.82,
   "e": 2.94,
   "line": "hook"
  },
  {
   "w": "librarian",
   "s": 2.94,
   "e": 3.4,
   "line": "hook"
  },
  {
   "w": "checks",
   "s": 3.4,
   "e": 3.78,
   "line": "hook"
  },
  {
   "w": "every",
   "s": 3.78,
   "e": 4.14,
   "line": "hook"
  },
  {
   "w": "shelf.",
   "s": 4.14,
   "e": 4.5,
   "line": "hook"
  },
  {
   "w": "Not",
   "s": 4.82,
   "e": 5.02,
   "line": "hook"
  },
  {
   "w": "here.",
   "s": 5.02,
   "e": 5.26,
   "line": "hook"
  },
  {
   "w": "Your",
   "s": 5.786,
   "e": 5.906,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 5.906,
   "e": 6.426,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 6.426,
   "e": 6.726,
   "line": "ask"
  },
  {
   "w": "a",
   "s": 6.726,
   "e": 7.226,
   "line": "ask"
  },
  {
   "w": "row",
   "s": 7.226,
   "e": 7.446,
   "line": "ask"
  },
  {
   "w": "might",
   "s": 7.446,
   "e": 7.666,
   "line": "ask"
  },
  {
   "w": "be",
   "s": 7.666,
   "e": 7.826,
   "line": "ask"
  },
  {
   "w": "in",
   "s": 7.826,
   "e": 7.926,
   "line": "ask"
  },
  {
   "w": "any",
   "s": 7.926,
   "e": 8.106,
   "line": "ask"
  },
  {
   "w": "of",
   "s": 8.106,
   "e": 8.246,
   "line": "ask"
  },
  {
   "w": "several",
   "s": 8.246,
   "e": 8.566,
   "line": "ask"
  },
  {
   "w": "files",
   "s": 8.566,
   "e": 8.966,
   "line": "ask"
  },
  {
   "w": "on",
   "s": 8.966,
   "e": 9.166,
   "line": "ask"
  },
  {
   "w": "disk.",
   "s": 9.166,
   "e": 9.506,
   "line": "ask"
  },
  {
   "w": "How",
   "s": 9.906,
   "e": 10.046,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 10.046,
   "e": 10.166,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 10.166,
   "e": 10.266,
   "line": "ask"
  },
  {
   "w": "find",
   "s": 10.266,
   "e": 10.526,
   "line": "ask"
  },
  {
   "w": "it?",
   "s": 10.526,
   "e": 10.686,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 11.055,
   "e": 11.175,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 11.175,
   "e": 11.395,
   "line": "you"
  },
  {
   "w": "check",
   "s": 11.615,
   "e": 11.855,
   "line": "you"
  },
  {
   "w": "every",
   "s": 11.855,
   "e": 12.135,
   "line": "you"
  },
  {
   "w": "file",
   "s": 12.135,
   "e": 12.455,
   "line": "you"
  },
  {
   "w": "that",
   "s": 12.455,
   "e": 12.675,
   "line": "you"
  },
  {
   "w": "could",
   "s": 12.675,
   "e": 12.755,
   "line": "you"
  },
  {
   "w": "hold",
   "s": 12.755,
   "e": 13.015,
   "line": "you"
  },
  {
   "w": "it.",
   "s": 13.015,
   "e": 13.155,
   "line": "you"
  },
  {
   "w": "Google",
   "s": 13.662,
   "e": 13.882,
   "line": "stat"
  },
  {
   "w": "built",
   "s": 13.882,
   "e": 14.242,
   "line": "stat"
  },
  {
   "w": "Bigtable",
   "s": 14.242,
   "e": 14.722,
   "line": "stat"
  },
  {
   "w": "for",
   "s": 14.722,
   "e": 14.962,
   "line": "stat"
  },
  {
   "w": "petabytes,",
   "s": 14.962,
   "e": 15.442,
   "line": "stat"
  },
  {
   "w": "on",
   "s": 15.802,
   "e": 15.962,
   "line": "stat"
  },
  {
   "w": "thousands",
   "s": 15.962,
   "e": 16.482,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 16.482,
   "e": 16.602,
   "line": "stat"
  },
  {
   "w": "servers.",
   "s": 16.602,
   "e": 16.922,
   "line": "stat"
  },
  {
   "w": "More",
   "s": 17.602,
   "e": 17.762,
   "line": "stat"
  },
  {
   "w": "than",
   "s": 17.762,
   "e": 17.922,
   "line": "stat"
  },
  {
   "w": "sixty",
   "s": 17.922,
   "e": 18.202,
   "line": "stat"
  },
  {
   "w": "Google",
   "s": 18.202,
   "e": 18.522,
   "line": "stat"
  },
  {
   "w": "products",
   "s": 18.522,
   "e": 18.882,
   "line": "stat"
  },
  {
   "w": "used",
   "s": 18.882,
   "e": 19.262,
   "line": "stat"
  },
  {
   "w": "it.",
   "s": 19.262,
   "e": 19.422,
   "line": "stat"
  },
  {
   "w": "The",
   "s": 19.868,
   "e": 19.948,
   "line": "brk1"
  },
  {
   "w": "paper",
   "s": 19.948,
   "e": 20.228,
   "line": "brk1"
  },
  {
   "w": "says",
   "s": 20.228,
   "e": 20.468,
   "line": "brk1"
  },
  {
   "w": "a",
   "s": 20.468,
   "e": 20.668,
   "line": "brk1"
  },
  {
   "w": "read",
   "s": 20.668,
   "e": 20.808,
   "line": "brk1"
  },
  {
   "w": "must",
   "s": 20.808,
   "e": 21.028,
   "line": "brk1"
  },
  {
   "w": "check",
   "s": 21.028,
   "e": 21.348,
   "line": "brk1"
  },
  {
   "w": "all",
   "s": 21.348,
   "e": 21.568,
   "line": "brk1"
  },
  {
   "w": "those",
   "s": 21.568,
   "e": 21.808,
   "line": "brk1"
  },
  {
   "w": "files.",
   "s": 21.808,
   "e": 22.108,
   "line": "brk1"
  },
  {
   "w": "Not",
   "s": 22.568,
   "e": 22.868,
   "line": "brk1"
  },
  {
   "w": "in",
   "s": 22.868,
   "e": 23.008,
   "line": "brk1"
  },
  {
   "w": "memory?",
   "s": 23.008,
   "e": 23.248,
   "line": "brk1"
  },
  {
   "w": "That",
   "s": 23.788,
   "e": 23.948,
   "line": "brk1"
  },
  {
   "w": "may",
   "s": 23.948,
   "e": 24.068,
   "line": "brk1"
  },
  {
   "w": "mean",
   "s": 24.068,
   "e": 24.228,
   "line": "brk1"
  },
  {
   "w": "many",
   "s": 24.228,
   "e": 24.428,
   "line": "brk1"
  },
  {
   "w": "disk",
   "s": 24.428,
   "e": 24.708,
   "line": "brk1"
  },
  {
   "w": "accesses.",
   "s": 24.708,
   "e": 25.388,
   "line": "brk1"
  },
  {
   "w": "Worst",
   "s": 25.832,
   "e": 26.052,
   "line": "brk2"
  },
  {
   "w": "case:",
   "s": 26.052,
   "e": 26.272,
   "line": "brk2"
  },
  {
   "w": "a",
   "s": 26.552,
   "e": 26.652,
   "line": "brk2"
  },
  {
   "w": "row",
   "s": 26.652,
   "e": 26.832,
   "line": "brk2"
  },
  {
   "w": "that",
   "s": 26.832,
   "e": 26.992,
   "line": "brk2"
  },
  {
   "w": "doesn't",
   "s": 26.992,
   "e": 27.252,
   "line": "brk2"
  },
  {
   "w": "exist.",
   "s": 27.252,
   "e": 27.592,
   "line": "brk2"
  },
  {
   "w": "Every",
   "s": 28.072,
   "e": 28.352,
   "line": "brk2"
  },
  {
   "w": "file",
   "s": 28.352,
   "e": 28.672,
   "line": "brk2"
  },
  {
   "w": "opened,",
   "s": 28.672,
   "e": 29.172,
   "line": "brk2"
  },
  {
   "w": "nothing",
   "s": 29.332,
   "e": 29.512,
   "line": "brk2"
  },
  {
   "w": "found.",
   "s": 29.512,
   "e": 29.872,
   "line": "brk2"
  },
  {
   "w": "The",
   "s": 30.543,
   "e": 30.643,
   "line": "name"
  },
  {
   "w": "fix:",
   "s": 30.643,
   "e": 30.903,
   "line": "name"
  },
  {
   "w": "a",
   "s": 31.163,
   "e": 31.263,
   "line": "name"
  },
  {
   "w": "Bloom",
   "s": 31.263,
   "e": 31.503,
   "line": "name"
  },
  {
   "w": "filter.",
   "s": 31.503,
   "e": 31.903,
   "line": "name"
  },
  {
   "w": "A",
   "s": 32.523,
   "e": 32.643,
   "line": "name"
  },
  {
   "w": "small",
   "s": 32.643,
   "e": 32.923,
   "line": "name"
  },
  {
   "w": "bit",
   "s": 32.923,
   "e": 33.123,
   "line": "name"
  },
  {
   "w": "array",
   "s": 33.123,
   "e": 33.383,
   "line": "name"
  },
  {
   "w": "in",
   "s": 33.383,
   "e": 33.563,
   "line": "name"
  },
  {
   "w": "memory",
   "s": 33.563,
   "e": 33.843,
   "line": "name"
  },
  {
   "w": "that",
   "s": 33.843,
   "e": 34.123,
   "line": "name"
  },
  {
   "w": "says",
   "s": 34.123,
   "e": 34.323,
   "line": "name"
  },
  {
   "w": "definitely",
   "s": 34.323,
   "e": 34.843,
   "line": "name"
  },
  {
   "w": "not,",
   "s": 34.843,
   "e": 35.203,
   "line": "name"
  },
  {
   "w": "or",
   "s": 35.523,
   "e": 35.603,
   "line": "name"
  },
  {
   "w": "maybe.",
   "s": 35.603,
   "e": 35.883,
   "line": "name"
  },
  {
   "w": "Start",
   "s": 36.493,
   "e": 36.693,
   "line": "how1"
  },
  {
   "w": "with",
   "s": 36.693,
   "e": 36.893,
   "line": "how1"
  },
  {
   "w": "bits,",
   "s": 36.893,
   "e": 37.093,
   "line": "how1"
  },
  {
   "w": "all",
   "s": 37.173,
   "e": 37.353,
   "line": "how1"
  },
  {
   "w": "zero.",
   "s": 37.353,
   "e": 37.673,
   "line": "how1"
  },
  {
   "w": "To",
   "s": 38.153,
   "e": 38.413,
   "line": "how1"
  },
  {
   "w": "add",
   "s": 38.413,
   "e": 38.633,
   "line": "how1"
  },
  {
   "w": "a",
   "s": 38.633,
   "e": 38.713,
   "line": "how1"
  },
  {
   "w": "key,",
   "s": 38.713,
   "e": 38.933,
   "line": "how1"
  },
  {
   "w": "a",
   "s": 39.173,
   "e": 39.293,
   "line": "how1"
  },
  {
   "w": "few",
   "s": 39.293,
   "e": 39.473,
   "line": "how1"
  },
  {
   "w": "hash",
   "s": 39.473,
   "e": 39.693,
   "line": "how1"
  },
  {
   "w": "functions",
   "s": 39.693,
   "e": 40.113,
   "line": "how1"
  },
  {
   "w": "each",
   "s": 40.113,
   "e": 40.413,
   "line": "how1"
  },
  {
   "w": "set",
   "s": 40.413,
   "e": 40.613,
   "line": "how1"
  },
  {
   "w": "one",
   "s": 40.613,
   "e": 40.813,
   "line": "how1"
  },
  {
   "w": "bit.",
   "s": 40.813,
   "e": 40.993,
   "line": "how1"
  },
  {
   "w": "To",
   "s": 41.505,
   "e": 41.605,
   "line": "how2"
  },
  {
   "w": "check",
   "s": 41.605,
   "e": 41.785,
   "line": "how2"
  },
  {
   "w": "a",
   "s": 41.785,
   "e": 41.885,
   "line": "how2"
  },
  {
   "w": "key,",
   "s": 41.885,
   "e": 42.085,
   "line": "how2"
  },
  {
   "w": "look",
   "s": 42.205,
   "e": 42.325,
   "line": "how2"
  },
  {
   "w": "at",
   "s": 42.325,
   "e": 42.445,
   "line": "how2"
  },
  {
   "w": "its",
   "s": 42.445,
   "e": 42.565,
   "line": "how2"
  },
  {
   "w": "bits.",
   "s": 42.565,
   "e": 42.825,
   "line": "how2"
  },
  {
   "w": "Any",
   "s": 43.265,
   "e": 43.405,
   "line": "how2"
  },
  {
   "w": "zero?",
   "s": 43.405,
   "e": 43.785,
   "line": "how2"
  },
  {
   "w": "Definitely",
   "s": 44.145,
   "e": 44.485,
   "line": "how2"
  },
  {
   "w": "not.",
   "s": 44.485,
   "e": 44.845,
   "line": "how2"
  },
  {
   "w": "All",
   "s": 45.125,
   "e": 45.305,
   "line": "how2"
  },
  {
   "w": "ones?",
   "s": 45.305,
   "e": 45.545,
   "line": "how2"
  },
  {
   "w": "Maybe.",
   "s": 45.745,
   "e": 45.905,
   "line": "how2"
  },
  {
   "w": "Go",
   "s": 46.205,
   "e": 46.305,
   "line": "how2"
  },
  {
   "w": "and",
   "s": 46.305,
   "e": 46.465,
   "line": "how2"
  },
  {
   "w": "look.",
   "s": 46.465,
   "e": 46.645,
   "line": "how2"
  },
  {
   "w": "A",
   "s": 47.218,
   "e": 47.318,
   "line": "fp"
  },
  {
   "w": "maybe",
   "s": 47.318,
   "e": 47.518,
   "line": "fp"
  },
  {
   "w": "can",
   "s": 47.518,
   "e": 47.738,
   "line": "fp"
  },
  {
   "w": "be",
   "s": 47.738,
   "e": 47.858,
   "line": "fp"
  },
  {
   "w": "wrong.",
   "s": 47.858,
   "e": 48.098,
   "line": "fp"
  },
  {
   "w": "A",
   "s": 48.378,
   "e": 48.518,
   "line": "fp"
  },
  {
   "w": "no",
   "s": 48.518,
   "e": 48.658,
   "line": "fp"
  },
  {
   "w": "never",
   "s": 48.658,
   "e": 48.918,
   "line": "fp"
  },
  {
   "w": "is.",
   "s": 48.918,
   "e": 49.178,
   "line": "fp"
  },
  {
   "w": "In",
   "s": 49.792,
   "e": 49.912,
   "line": "bt1"
  },
  {
   "w": "Bigtable,",
   "s": 49.912,
   "e": 50.432,
   "line": "bt1"
  },
  {
   "w": "the",
   "s": 50.732,
   "e": 50.832,
   "line": "bt1"
  },
  {
   "w": "files",
   "s": 50.832,
   "e": 51.112,
   "line": "bt1"
  },
  {
   "w": "are",
   "s": 51.112,
   "e": 51.292,
   "line": "bt1"
  },
  {
   "w": "called",
   "s": 51.292,
   "e": 51.532,
   "line": "bt1"
  },
  {
   "w": "SSTables.",
   "s": 51.532,
   "e": 52.472,
   "line": "bt1"
  },
  {
   "w": "Clients",
   "s": 53.012,
   "e": 53.492,
   "line": "bt1"
  },
  {
   "w": "can",
   "s": 53.492,
   "e": 53.672,
   "line": "bt1"
  },
  {
   "w": "ask",
   "s": 53.672,
   "e": 53.972,
   "line": "bt1"
  },
  {
   "w": "for",
   "s": 53.972,
   "e": 54.152,
   "line": "bt1"
  },
  {
   "w": "a",
   "s": 54.152,
   "e": 54.252,
   "line": "bt1"
  },
  {
   "w": "Bloom",
   "s": 54.252,
   "e": 54.432,
   "line": "bt1"
  },
  {
   "w": "filter",
   "s": 54.432,
   "e": 54.852,
   "line": "bt1"
  },
  {
   "w": "on",
   "s": 54.852,
   "e": 55.072,
   "line": "bt1"
  },
  {
   "w": "each,",
   "s": 55.072,
   "e": 55.392,
   "line": "bt1"
  },
  {
   "w": "held",
   "s": 55.612,
   "e": 55.832,
   "line": "bt1"
  },
  {
   "w": "in",
   "s": 55.832,
   "e": 55.972,
   "line": "bt1"
  },
  {
   "w": "memory.",
   "s": 55.972,
   "e": 56.212,
   "line": "bt1"
  },
  {
   "w": "A",
   "s": 56.774,
   "e": 56.874,
   "line": "bt2"
  },
  {
   "w": "lookup",
   "s": 56.874,
   "e": 57.214,
   "line": "bt2"
  },
  {
   "w": "opens",
   "s": 57.214,
   "e": 57.554,
   "line": "bt2"
  },
  {
   "w": "only",
   "s": 57.554,
   "e": 57.914,
   "line": "bt2"
  },
  {
   "w": "files",
   "s": 57.914,
   "e": 58.334,
   "line": "bt2"
  },
  {
   "w": "that",
   "s": 58.334,
   "e": 58.634,
   "line": "bt2"
  },
  {
   "w": "say",
   "s": 58.634,
   "e": 58.854,
   "line": "bt2"
  },
  {
   "w": "maybe.",
   "s": 58.854,
   "e": 59.154,
   "line": "bt2"
  },
  {
   "w": "The",
   "s": 59.694,
   "e": 59.854,
   "line": "bt2"
  },
  {
   "w": "paper",
   "s": 59.854,
   "e": 60.114,
   "line": "bt2"
  },
  {
   "w": "says",
   "s": 60.114,
   "e": 60.394,
   "line": "bt2"
  },
  {
   "w": "most",
   "s": 60.394,
   "e": 60.634,
   "line": "bt2"
  },
  {
   "w": "lookups",
   "s": 60.634,
   "e": 61.094,
   "line": "bt2"
  },
  {
   "w": "for",
   "s": 61.094,
   "e": 61.294,
   "line": "bt2"
  },
  {
   "w": "missing",
   "s": 61.294,
   "e": 61.554,
   "line": "bt2"
  },
  {
   "w": "rows",
   "s": 61.554,
   "e": 61.914,
   "line": "bt2"
  },
  {
   "w": "don't",
   "s": 61.914,
   "e": 62.534,
   "line": "bt2"
  },
  {
   "w": "need",
   "s": 62.534,
   "e": 62.694,
   "line": "bt2"
  },
  {
   "w": "to",
   "s": 62.694,
   "e": 62.854,
   "line": "bt2"
  },
  {
   "w": "touch",
   "s": 62.854,
   "e": 63.114,
   "line": "bt2"
  },
  {
   "w": "disk.",
   "s": 63.114,
   "e": 63.374,
   "line": "bt2"
  },
  {
   "w": "The",
   "s": 64.02,
   "e": 64.12,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 64.12,
   "e": 64.46,
   "line": "cost"
  },
  {
   "w": "memory",
   "s": 64.76,
   "e": 64.98,
   "line": "cost"
  },
  {
   "w": "on",
   "s": 64.98,
   "e": 65.28,
   "line": "cost"
  },
  {
   "w": "every",
   "s": 65.28,
   "e": 65.52,
   "line": "cost"
  },
  {
   "w": "server.",
   "s": 65.52,
   "e": 65.9,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 66.32,
   "e": 66.5,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 66.5,
   "e": 66.6,
   "line": "cost"
  },
  {
   "w": "wrong",
   "s": 66.6,
   "e": 66.78,
   "line": "cost"
  },
  {
   "w": "maybe",
   "s": 66.78,
   "e": 67.08,
   "line": "cost"
  },
  {
   "w": "still",
   "s": 67.08,
   "e": 67.4,
   "line": "cost"
  },
  {
   "w": "costs",
   "s": 67.4,
   "e": 67.74,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 67.74,
   "e": 67.9,
   "line": "cost"
  },
  {
   "w": "disk",
   "s": 67.9,
   "e": 68.1,
   "line": "cost"
  },
  {
   "w": "read.",
   "s": 68.1,
   "e": 68.32,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 68.922,
   "e": 69.042,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 69.042,
   "e": 69.142,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 69.142,
   "e": 69.522,
   "line": "tips"
  },
  {
   "w": "put",
   "s": 69.902,
   "e": 70.022,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 70.022,
   "e": 70.142,
   "line": "tips"
  },
  {
   "w": "filter",
   "s": 70.142,
   "e": 70.462,
   "line": "tips"
  },
  {
   "w": "before",
   "s": 70.462,
   "e": 70.782,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 70.782,
   "e": 70.982,
   "line": "tips"
  },
  {
   "w": "expensive",
   "s": 70.982,
   "e": 71.442,
   "line": "tips"
  },
  {
   "w": "check.",
   "s": 71.442,
   "e": 71.862,
   "line": "tips"
  },
  {
   "w": "Say",
   "s": 72.382,
   "e": 72.582,
   "line": "tips"
  },
  {
   "w": "what",
   "s": 72.582,
   "e": 72.722,
   "line": "tips"
  },
  {
   "w": "a",
   "s": 72.722,
   "e": 72.822,
   "line": "tips"
  },
  {
   "w": "wrong",
   "s": 72.822,
   "e": 73.082,
   "line": "tips"
  },
  {
   "w": "maybe",
   "s": 73.082,
   "e": 73.362,
   "line": "tips"
  },
  {
   "w": "costs,",
   "s": 73.362,
   "e": 73.722,
   "line": "tips"
  },
  {
   "w": "and",
   "s": 74.042,
   "e": 74.142,
   "line": "tips"
  },
  {
   "w": "how",
   "s": 74.142,
   "e": 74.342,
   "line": "tips"
  },
  {
   "w": "you",
   "s": 74.342,
   "e": 74.502,
   "line": "tips"
  },
  {
   "w": "rebuild",
   "s": 74.502,
   "e": 74.762,
   "line": "tips"
  },
  {
   "w": "it.",
   "s": 74.762,
   "e": 75.022,
   "line": "tips"
  },
  {
   "w": "Your",
   "s": 75.548,
   "e": 75.668,
   "line": "twist"
  },
  {
   "w": "turn:",
   "s": 75.668,
   "e": 76.068,
   "line": "twist"
  },
  {
   "w": "a",
   "s": 76.268,
   "e": 76.368,
   "line": "twist"
  },
  {
   "w": "web",
   "s": 76.368,
   "e": 76.568,
   "line": "twist"
  },
  {
   "w": "crawler",
   "s": 76.568,
   "e": 76.968,
   "line": "twist"
  },
  {
   "w": "must",
   "s": 76.968,
   "e": 77.168,
   "line": "twist"
  },
  {
   "w": "skip",
   "s": 77.168,
   "e": 77.468,
   "line": "twist"
  },
  {
   "w": "URLs",
   "s": 77.468,
   "e": 77.888,
   "line": "twist"
  },
  {
   "w": "it",
   "s": 77.888,
   "e": 78.228,
   "line": "twist"
  },
  {
   "w": "already",
   "s": 78.228,
   "e": 78.428,
   "line": "twist"
  },
  {
   "w": "visited.",
   "s": 78.428,
   "e": 78.828,
   "line": "twist"
  },
  {
   "w": "Where",
   "s": 79.388,
   "e": 79.548,
   "line": "twist"
  },
  {
   "w": "would",
   "s": 79.548,
   "e": 79.708,
   "line": "twist"
  },
  {
   "w": "a",
   "s": 79.708,
   "e": 79.788,
   "line": "twist"
  },
  {
   "w": "Bloom",
   "s": 79.788,
   "e": 79.968,
   "line": "twist"
  },
  {
   "w": "filter",
   "s": 79.968,
   "e": 80.328,
   "line": "twist"
  },
  {
   "w": "help?",
   "s": 80.328,
   "e": 80.668,
   "line": "twist"
  },
  {
   "w": "Tell",
   "s": 81.048,
   "e": 81.208,
   "line": "twist"
  },
  {
   "w": "me",
   "s": 81.208,
   "e": 81.348,
   "line": "twist"
  },
  {
   "w": "in",
   "s": 81.348,
   "e": 81.448,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 81.448,
   "e": 81.528,
   "line": "twist"
  },
  {
   "w": "comments.",
   "s": 81.528,
   "e": 81.788,
   "line": "twist"
  }
 ]
};
