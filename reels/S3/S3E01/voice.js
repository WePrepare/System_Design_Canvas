window.VOICE = {
 "total": 86.122,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 4.181,
   "text": "Your fridge is full. A friend brings a cake. Something has to come out."
  },
  {
   "id": "hook2",
   "start": 4.481,
   "end": 8.722,
   "text": "The oldest leftovers? Whatever nobody touched in a week? A random shelf?"
  },
  {
   "id": "ask",
   "start": 9.122,
   "end": 11.838,
   "text": "Your interviewer asks: your cache is full. What goes?"
  },
  {
   "id": "you",
   "start": 12.138,
   "end": 15.061,
   "text": "You say: give it more memory. Or refuse new items."
  },
  {
   "id": "slip",
   "start": 15.361,
   "end": 17.882,
   "text": "Sounds safe. But memory always runs out."
  },
  {
   "id": "break",
   "start": 18.232,
   "end": 25.358,
   "text": "Refuse new items, and fresh popular data never gets in. Drop the wrong ones, and every miss lands on the database."
  },
  {
   "id": "stat",
   "start": 25.758,
   "end": 32.898,
   "text": "Twitter's Twemcache, a heavily modified fork of memcached 1.4.4, has five eviction settings."
  },
  {
   "id": "stat2",
   "start": 33.148,
   "end": 36.371,
   "text": "One of them is: no eviction at all. The default? Random."
  },
  {
   "id": "name",
   "start": 36.771,
   "end": 38.984,
   "text": "First: eviction is not invalidation."
  },
  {
   "id": "inval",
   "start": 39.284,
   "end": 43.889,
   "text": "Invalidation: the data changed, so the copy is wrong. Sour milk goes out."
  },
  {
   "id": "evict",
   "start": 44.189,
   "end": 48.758,
   "text": "Eviction: the data is fine, you just need room. The pickles make way for the cake."
  },
  {
   "id": "rules",
   "start": 49.158,
   "end": 53.42,
   "text": "Common rules: least recently used, least frequently used, or random."
  },
  {
   "id": "slabs",
   "start": 53.82,
   "end": 58.21,
   "text": "Twemcache keeps memory in slabs. Each slab holds items of one size."
  },
  {
   "id": "random",
   "start": 58.51,
   "end": 62.467,
   "text": "By default, when it's full, it empties one whole slab, picked at random."
  },
  {
   "id": "cost",
   "start": 62.817,
   "end": 67.956,
   "text": "That frees room for any item size. But a cleared slab throws out popular items too."
  },
  {
   "id": "guess",
   "start": 68.306,
   "end": 72.028,
   "text": "Every rule is a guess about the future, so Twemcache lets you choose."
  },
  {
   "id": "tips",
   "start": 72.428,
   "end": 77.54,
   "text": "In your interview: say how items leave, name the eviction rule and why, and what a miss costs."
  },
  {
   "id": "turn",
   "start": 77.94,
   "end": 84.722,
   "text": "Your turn: news articles are hot for a day, then rarely read. LRU, or LFU? Tell me in the comments."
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
   "w": "fridge",
   "s": 0.52,
   "e": 0.8,
   "line": "hook1"
  },
  {
   "w": "is",
   "s": 0.8,
   "e": 1.04,
   "line": "hook1"
  },
  {
   "w": "full.",
   "s": 1.04,
   "e": 1.28,
   "line": "hook1"
  },
  {
   "w": "A",
   "s": 1.7,
   "e": 1.8,
   "line": "hook1"
  },
  {
   "w": "friend",
   "s": 1.8,
   "e": 2.02,
   "line": "hook1"
  },
  {
   "w": "brings",
   "s": 2.02,
   "e": 2.34,
   "line": "hook1"
  },
  {
   "w": "a",
   "s": 2.34,
   "e": 2.46,
   "line": "hook1"
  },
  {
   "w": "cake.",
   "s": 2.46,
   "e": 2.74,
   "line": "hook1"
  },
  {
   "w": "Something",
   "s": 2.98,
   "e": 3.22,
   "line": "hook1"
  },
  {
   "w": "has",
   "s": 3.22,
   "e": 3.54,
   "line": "hook1"
  },
  {
   "w": "to",
   "s": 3.54,
   "e": 3.68,
   "line": "hook1"
  },
  {
   "w": "come",
   "s": 3.68,
   "e": 3.82,
   "line": "hook1"
  },
  {
   "w": "out.",
   "s": 3.82,
   "e": 4.0,
   "line": "hook1"
  },
  {
   "w": "The",
   "s": 4.481,
   "e": 4.581,
   "line": "hook2"
  },
  {
   "w": "oldest",
   "s": 4.581,
   "e": 4.841,
   "line": "hook2"
  },
  {
   "w": "leftovers?",
   "s": 4.841,
   "e": 5.421,
   "line": "hook2"
  },
  {
   "w": "Whatever",
   "s": 5.881,
   "e": 6.121,
   "line": "hook2"
  },
  {
   "w": "nobody",
   "s": 6.121,
   "e": 6.401,
   "line": "hook2"
  },
  {
   "w": "touched",
   "s": 6.401,
   "e": 6.921,
   "line": "hook2"
  },
  {
   "w": "in",
   "s": 6.921,
   "e": 7.061,
   "line": "hook2"
  },
  {
   "w": "a",
   "s": 7.061,
   "e": 7.141,
   "line": "hook2"
  },
  {
   "w": "week?",
   "s": 7.141,
   "e": 7.301,
   "line": "hook2"
  },
  {
   "w": "A",
   "s": 7.701,
   "e": 7.761,
   "line": "hook2"
  },
  {
   "w": "random",
   "s": 7.761,
   "e": 8.081,
   "line": "hook2"
  },
  {
   "w": "shelf?",
   "s": 8.081,
   "e": 8.441,
   "line": "hook2"
  },
  {
   "w": "Your",
   "s": 9.122,
   "e": 9.242,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 9.242,
   "e": 9.662,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 9.662,
   "e": 9.942,
   "line": "ask"
  },
  {
   "w": "your",
   "s": 10.142,
   "e": 10.202,
   "line": "ask"
  },
  {
   "w": "cache",
   "s": 10.202,
   "e": 10.462,
   "line": "ask"
  },
  {
   "w": "is",
   "s": 10.462,
   "e": 10.602,
   "line": "ask"
  },
  {
   "w": "full.",
   "s": 10.602,
   "e": 10.822,
   "line": "ask"
  },
  {
   "w": "What",
   "s": 11.162,
   "e": 11.282,
   "line": "ask"
  },
  {
   "w": "goes?",
   "s": 11.282,
   "e": 11.482,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 12.138,
   "e": 12.238,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 12.238,
   "e": 12.498,
   "line": "you"
  },
  {
   "w": "give",
   "s": 12.498,
   "e": 12.758,
   "line": "you"
  },
  {
   "w": "it",
   "s": 12.758,
   "e": 12.858,
   "line": "you"
  },
  {
   "w": "more",
   "s": 12.858,
   "e": 12.978,
   "line": "you"
  },
  {
   "w": "memory.",
   "s": 12.978,
   "e": 13.318,
   "line": "you"
  },
  {
   "w": "Or",
   "s": 13.578,
   "e": 13.858,
   "line": "you"
  },
  {
   "w": "refuse",
   "s": 13.858,
   "e": 14.178,
   "line": "you"
  },
  {
   "w": "new",
   "s": 14.178,
   "e": 14.418,
   "line": "you"
  },
  {
   "w": "items.",
   "s": 14.418,
   "e": 14.738,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 15.361,
   "e": 15.581,
   "line": "slip"
  },
  {
   "w": "safe.",
   "s": 15.581,
   "e": 15.981,
   "line": "slip"
  },
  {
   "w": "But",
   "s": 16.321,
   "e": 16.381,
   "line": "slip"
  },
  {
   "w": "memory",
   "s": 16.381,
   "e": 16.681,
   "line": "slip"
  },
  {
   "w": "always",
   "s": 16.681,
   "e": 17.101,
   "line": "slip"
  },
  {
   "w": "runs",
   "s": 17.101,
   "e": 17.421,
   "line": "slip"
  },
  {
   "w": "out.",
   "s": 17.421,
   "e": 17.681,
   "line": "slip"
  },
  {
   "w": "Refuse",
   "s": 18.232,
   "e": 18.632,
   "line": "break"
  },
  {
   "w": "new",
   "s": 18.632,
   "e": 18.792,
   "line": "break"
  },
  {
   "w": "items,",
   "s": 18.792,
   "e": 19.172,
   "line": "break"
  },
  {
   "w": "and",
   "s": 19.492,
   "e": 19.572,
   "line": "break"
  },
  {
   "w": "fresh",
   "s": 19.572,
   "e": 19.892,
   "line": "break"
  },
  {
   "w": "popular",
   "s": 19.892,
   "e": 20.292,
   "line": "break"
  },
  {
   "w": "data",
   "s": 20.292,
   "e": 20.652,
   "line": "break"
  },
  {
   "w": "never",
   "s": 20.652,
   "e": 20.932,
   "line": "break"
  },
  {
   "w": "gets",
   "s": 20.932,
   "e": 21.192,
   "line": "break"
  },
  {
   "w": "in.",
   "s": 21.192,
   "e": 21.472,
   "line": "break"
  },
  {
   "w": "Drop",
   "s": 21.972,
   "e": 22.252,
   "line": "break"
  },
  {
   "w": "the",
   "s": 22.252,
   "e": 22.472,
   "line": "break"
  },
  {
   "w": "wrong",
   "s": 22.472,
   "e": 22.712,
   "line": "break"
  },
  {
   "w": "ones,",
   "s": 22.712,
   "e": 23.072,
   "line": "break"
  },
  {
   "w": "and",
   "s": 23.332,
   "e": 23.432,
   "line": "break"
  },
  {
   "w": "every",
   "s": 23.432,
   "e": 23.752,
   "line": "break"
  },
  {
   "w": "miss",
   "s": 23.752,
   "e": 23.972,
   "line": "break"
  },
  {
   "w": "lands",
   "s": 23.972,
   "e": 24.312,
   "line": "break"
  },
  {
   "w": "on",
   "s": 24.312,
   "e": 24.532,
   "line": "break"
  },
  {
   "w": "the",
   "s": 24.532,
   "e": 24.632,
   "line": "break"
  },
  {
   "w": "database.",
   "s": 24.632,
   "e": 24.952,
   "line": "break"
  },
  {
   "w": "Twitter's",
   "s": 25.758,
   "e": 26.118,
   "line": "stat"
  },
  {
   "w": "Twemcache,",
   "s": 26.118,
   "e": 26.738,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 27.018,
   "e": 27.138,
   "line": "stat"
  },
  {
   "w": "heavily",
   "s": 27.138,
   "e": 27.398,
   "line": "stat"
  },
  {
   "w": "modified",
   "s": 27.398,
   "e": 27.918,
   "line": "stat"
  },
  {
   "w": "fork",
   "s": 27.918,
   "e": 28.338,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 28.338,
   "e": 28.538,
   "line": "stat"
  },
  {
   "w": "memcached",
   "s": 28.538,
   "e": 29.178,
   "line": "stat"
  },
  {
   "w": "1.4.4,",
   "s": 29.178,
   "e": 31.378,
   "line": "stat"
  },
  {
   "w": "has",
   "s": 31.378,
   "e": 31.578,
   "line": "stat"
  },
  {
   "w": "five",
   "s": 31.578,
   "e": 31.878,
   "line": "stat"
  },
  {
   "w": "eviction",
   "s": 31.878,
   "e": 32.258,
   "line": "stat"
  },
  {
   "w": "settings.",
   "s": 32.258,
   "e": 32.558,
   "line": "stat"
  },
  {
   "w": "One",
   "s": 33.148,
   "e": 33.268,
   "line": "stat2"
  },
  {
   "w": "of",
   "s": 33.268,
   "e": 33.348,
   "line": "stat2"
  },
  {
   "w": "them",
   "s": 33.348,
   "e": 33.528,
   "line": "stat2"
  },
  {
   "w": "is:",
   "s": 33.528,
   "e": 33.708,
   "line": "stat2"
  },
  {
   "w": "no",
   "s": 33.708,
   "e": 34.008,
   "line": "stat2"
  },
  {
   "w": "eviction",
   "s": 34.008,
   "e": 34.368,
   "line": "stat2"
  },
  {
   "w": "at",
   "s": 34.368,
   "e": 34.488,
   "line": "stat2"
  },
  {
   "w": "all.",
   "s": 34.488,
   "e": 34.708,
   "line": "stat2"
  },
  {
   "w": "The",
   "s": 35.048,
   "e": 35.108,
   "line": "stat2"
  },
  {
   "w": "default?",
   "s": 35.108,
   "e": 35.428,
   "line": "stat2"
  },
  {
   "w": "Random.",
   "s": 35.748,
   "e": 36.068,
   "line": "stat2"
  },
  {
   "w": "First:",
   "s": 36.771,
   "e": 37.011,
   "line": "name"
  },
  {
   "w": "eviction",
   "s": 37.311,
   "e": 37.671,
   "line": "name"
  },
  {
   "w": "is",
   "s": 37.671,
   "e": 37.851,
   "line": "name"
  },
  {
   "w": "not",
   "s": 37.851,
   "e": 38.051,
   "line": "name"
  },
  {
   "w": "invalidation.",
   "s": 38.051,
   "e": 38.791,
   "line": "name"
  },
  {
   "w": "Invalidation:",
   "s": 39.284,
   "e": 40.044,
   "line": "inval"
  },
  {
   "w": "the",
   "s": 40.364,
   "e": 40.464,
   "line": "inval"
  },
  {
   "w": "data",
   "s": 40.464,
   "e": 40.684,
   "line": "inval"
  },
  {
   "w": "changed,",
   "s": 40.684,
   "e": 41.124,
   "line": "inval"
  },
  {
   "w": "so",
   "s": 41.284,
   "e": 41.384,
   "line": "inval"
  },
  {
   "w": "the",
   "s": 41.384,
   "e": 41.484,
   "line": "inval"
  },
  {
   "w": "copy",
   "s": 41.484,
   "e": 41.764,
   "line": "inval"
  },
  {
   "w": "is",
   "s": 41.764,
   "e": 41.964,
   "line": "inval"
  },
  {
   "w": "wrong.",
   "s": 41.964,
   "e": 42.204,
   "line": "inval"
  },
  {
   "w": "Sour",
   "s": 42.724,
   "e": 42.964,
   "line": "inval"
  },
  {
   "w": "milk",
   "s": 42.964,
   "e": 43.184,
   "line": "inval"
  },
  {
   "w": "goes",
   "s": 43.184,
   "e": 43.444,
   "line": "inval"
  },
  {
   "w": "out.",
   "s": 43.444,
   "e": 43.684,
   "line": "inval"
  },
  {
   "w": "Eviction:",
   "s": 44.189,
   "e": 44.589,
   "line": "evict"
  },
  {
   "w": "the",
   "s": 44.829,
   "e": 44.909,
   "line": "evict"
  },
  {
   "w": "data",
   "s": 44.909,
   "e": 45.109,
   "line": "evict"
  },
  {
   "w": "is",
   "s": 45.109,
   "e": 45.369,
   "line": "evict"
  },
  {
   "w": "fine,",
   "s": 45.369,
   "e": 45.649,
   "line": "evict"
  },
  {
   "w": "you",
   "s": 45.949,
   "e": 46.009,
   "line": "evict"
  },
  {
   "w": "just",
   "s": 46.009,
   "e": 46.189,
   "line": "evict"
  },
  {
   "w": "need",
   "s": 46.189,
   "e": 46.389,
   "line": "evict"
  },
  {
   "w": "room.",
   "s": 46.389,
   "e": 46.669,
   "line": "evict"
  },
  {
   "w": "The",
   "s": 47.189,
   "e": 47.249,
   "line": "evict"
  },
  {
   "w": "pickles",
   "s": 47.249,
   "e": 47.489,
   "line": "evict"
  },
  {
   "w": "make",
   "s": 47.489,
   "e": 47.829,
   "line": "evict"
  },
  {
   "w": "way",
   "s": 47.829,
   "e": 48.049,
   "line": "evict"
  },
  {
   "w": "for",
   "s": 48.049,
   "e": 48.229,
   "line": "evict"
  },
  {
   "w": "the",
   "s": 48.229,
   "e": 48.329,
   "line": "evict"
  },
  {
   "w": "cake.",
   "s": 48.329,
   "e": 48.509,
   "line": "evict"
  },
  {
   "w": "Common",
   "s": 49.158,
   "e": 49.418,
   "line": "rules"
  },
  {
   "w": "rules:",
   "s": 49.418,
   "e": 49.718,
   "line": "rules"
  },
  {
   "w": "least",
   "s": 50.218,
   "e": 50.458,
   "line": "rules"
  },
  {
   "w": "recently",
   "s": 50.458,
   "e": 50.818,
   "line": "rules"
  },
  {
   "w": "used,",
   "s": 50.818,
   "e": 51.258,
   "line": "rules"
  },
  {
   "w": "least",
   "s": 51.558,
   "e": 51.778,
   "line": "rules"
  },
  {
   "w": "frequently",
   "s": 51.778,
   "e": 52.158,
   "line": "rules"
  },
  {
   "w": "used,",
   "s": 52.158,
   "e": 52.618,
   "line": "rules"
  },
  {
   "w": "or",
   "s": 52.758,
   "e": 52.838,
   "line": "rules"
  },
  {
   "w": "random.",
   "s": 52.838,
   "e": 53.158,
   "line": "rules"
  },
  {
   "w": "Twemcache",
   "s": 53.82,
   "e": 54.34,
   "line": "slabs"
  },
  {
   "w": "keeps",
   "s": 54.34,
   "e": 54.6,
   "line": "slabs"
  },
  {
   "w": "memory",
   "s": 54.6,
   "e": 54.92,
   "line": "slabs"
  },
  {
   "w": "in",
   "s": 54.92,
   "e": 55.18,
   "line": "slabs"
  },
  {
   "w": "slabs.",
   "s": 55.18,
   "e": 55.64,
   "line": "slabs"
  },
  {
   "w": "Each",
   "s": 56.1,
   "e": 56.28,
   "line": "slabs"
  },
  {
   "w": "slab",
   "s": 56.28,
   "e": 56.6,
   "line": "slabs"
  },
  {
   "w": "holds",
   "s": 56.6,
   "e": 56.96,
   "line": "slabs"
  },
  {
   "w": "items",
   "s": 56.96,
   "e": 57.28,
   "line": "slabs"
  },
  {
   "w": "of",
   "s": 57.28,
   "e": 57.46,
   "line": "slabs"
  },
  {
   "w": "one",
   "s": 57.46,
   "e": 57.62,
   "line": "slabs"
  },
  {
   "w": "size.",
   "s": 57.62,
   "e": 57.9,
   "line": "slabs"
  },
  {
   "w": "By",
   "s": 58.51,
   "e": 58.63,
   "line": "random"
  },
  {
   "w": "default,",
   "s": 58.63,
   "e": 58.99,
   "line": "random"
  },
  {
   "w": "when",
   "s": 59.19,
   "e": 59.27,
   "line": "random"
  },
  {
   "w": "it's",
   "s": 59.27,
   "e": 59.45,
   "line": "random"
  },
  {
   "w": "full,",
   "s": 59.45,
   "e": 59.69,
   "line": "random"
  },
  {
   "w": "it",
   "s": 60.13,
   "e": 60.19,
   "line": "random"
  },
  {
   "w": "empties",
   "s": 60.19,
   "e": 60.59,
   "line": "random"
  },
  {
   "w": "one",
   "s": 60.59,
   "e": 60.77,
   "line": "random"
  },
  {
   "w": "whole",
   "s": 60.77,
   "e": 60.97,
   "line": "random"
  },
  {
   "w": "slab,",
   "s": 60.97,
   "e": 61.35,
   "line": "random"
  },
  {
   "w": "picked",
   "s": 61.61,
   "e": 61.77,
   "line": "random"
  },
  {
   "w": "at",
   "s": 61.77,
   "e": 61.91,
   "line": "random"
  },
  {
   "w": "random.",
   "s": 61.91,
   "e": 62.17,
   "line": "random"
  },
  {
   "w": "That",
   "s": 62.817,
   "e": 62.957,
   "line": "cost"
  },
  {
   "w": "frees",
   "s": 62.957,
   "e": 63.337,
   "line": "cost"
  },
  {
   "w": "room",
   "s": 63.337,
   "e": 63.577,
   "line": "cost"
  },
  {
   "w": "for",
   "s": 63.577,
   "e": 63.777,
   "line": "cost"
  },
  {
   "w": "any",
   "s": 63.777,
   "e": 63.917,
   "line": "cost"
  },
  {
   "w": "item",
   "s": 63.917,
   "e": 64.217,
   "line": "cost"
  },
  {
   "w": "size.",
   "s": 64.217,
   "e": 64.577,
   "line": "cost"
  },
  {
   "w": "But",
   "s": 64.997,
   "e": 65.257,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 65.257,
   "e": 65.377,
   "line": "cost"
  },
  {
   "w": "cleared",
   "s": 65.377,
   "e": 65.617,
   "line": "cost"
  },
  {
   "w": "slab",
   "s": 65.617,
   "e": 65.937,
   "line": "cost"
  },
  {
   "w": "throws",
   "s": 65.937,
   "e": 66.477,
   "line": "cost"
  },
  {
   "w": "out",
   "s": 66.477,
   "e": 66.677,
   "line": "cost"
  },
  {
   "w": "popular",
   "s": 66.677,
   "e": 67.017,
   "line": "cost"
  },
  {
   "w": "items",
   "s": 67.017,
   "e": 67.417,
   "line": "cost"
  },
  {
   "w": "too.",
   "s": 67.417,
   "e": 67.717,
   "line": "cost"
  },
  {
   "w": "Every",
   "s": 68.306,
   "e": 68.506,
   "line": "guess"
  },
  {
   "w": "rule",
   "s": 68.506,
   "e": 68.786,
   "line": "guess"
  },
  {
   "w": "is",
   "s": 68.786,
   "e": 69.006,
   "line": "guess"
  },
  {
   "w": "a",
   "s": 69.006,
   "e": 69.106,
   "line": "guess"
  },
  {
   "w": "guess",
   "s": 69.106,
   "e": 69.226,
   "line": "guess"
  },
  {
   "w": "about",
   "s": 69.226,
   "e": 69.426,
   "line": "guess"
  },
  {
   "w": "the",
   "s": 69.426,
   "e": 69.566,
   "line": "guess"
  },
  {
   "w": "future,",
   "s": 69.566,
   "e": 69.886,
   "line": "guess"
  },
  {
   "w": "so",
   "s": 70.186,
   "e": 70.466,
   "line": "guess"
  },
  {
   "w": "Twemcache",
   "s": 70.466,
   "e": 71.166,
   "line": "guess"
  },
  {
   "w": "lets",
   "s": 71.166,
   "e": 71.366,
   "line": "guess"
  },
  {
   "w": "you",
   "s": 71.366,
   "e": 71.506,
   "line": "guess"
  },
  {
   "w": "choose.",
   "s": 71.506,
   "e": 71.746,
   "line": "guess"
  },
  {
   "w": "In",
   "s": 72.428,
   "e": 72.528,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 72.528,
   "e": 72.628,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 72.628,
   "e": 72.988,
   "line": "tips"
  },
  {
   "w": "say",
   "s": 73.428,
   "e": 73.668,
   "line": "tips"
  },
  {
   "w": "how",
   "s": 73.668,
   "e": 73.868,
   "line": "tips"
  },
  {
   "w": "items",
   "s": 73.868,
   "e": 74.228,
   "line": "tips"
  },
  {
   "w": "leave,",
   "s": 74.228,
   "e": 74.568,
   "line": "tips"
  },
  {
   "w": "name",
   "s": 74.828,
   "e": 75.008,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 75.008,
   "e": 75.168,
   "line": "tips"
  },
  {
   "w": "eviction",
   "s": 75.168,
   "e": 75.468,
   "line": "tips"
  },
  {
   "w": "rule",
   "s": 75.468,
   "e": 75.768,
   "line": "tips"
  },
  {
   "w": "and",
   "s": 75.768,
   "e": 75.968,
   "line": "tips"
  },
  {
   "w": "why,",
   "s": 75.968,
   "e": 76.228,
   "line": "tips"
  },
  {
   "w": "and",
   "s": 76.508,
   "e": 76.608,
   "line": "tips"
  },
  {
   "w": "what",
   "s": 76.608,
   "e": 76.748,
   "line": "tips"
  },
  {
   "w": "a",
   "s": 76.748,
   "e": 76.828,
   "line": "tips"
  },
  {
   "w": "miss",
   "s": 76.828,
   "e": 76.948,
   "line": "tips"
  },
  {
   "w": "costs.",
   "s": 76.948,
   "e": 77.208,
   "line": "tips"
  },
  {
   "w": "Your",
   "s": 77.94,
   "e": 78.06,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 78.06,
   "e": 78.42,
   "line": "turn"
  },
  {
   "w": "news",
   "s": 78.66,
   "e": 78.84,
   "line": "turn"
  },
  {
   "w": "articles",
   "s": 78.84,
   "e": 79.24,
   "line": "turn"
  },
  {
   "w": "are",
   "s": 79.24,
   "e": 79.5,
   "line": "turn"
  },
  {
   "w": "hot",
   "s": 79.5,
   "e": 79.74,
   "line": "turn"
  },
  {
   "w": "for",
   "s": 79.74,
   "e": 79.94,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 79.94,
   "e": 80.04,
   "line": "turn"
  },
  {
   "w": "day,",
   "s": 80.04,
   "e": 80.24,
   "line": "turn"
  },
  {
   "w": "then",
   "s": 80.3,
   "e": 80.5,
   "line": "turn"
  },
  {
   "w": "rarely",
   "s": 80.5,
   "e": 80.82,
   "line": "turn"
  },
  {
   "w": "read.",
   "s": 80.82,
   "e": 81.2,
   "line": "turn"
  },
  {
   "w": "LRU,",
   "s": 81.94,
   "e": 82.42,
   "line": "turn"
  },
  {
   "w": "or",
   "s": 82.42,
   "e": 82.68,
   "line": "turn"
  },
  {
   "w": "LFU?",
   "s": 82.68,
   "e": 83.3,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 83.62,
   "e": 83.8,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 83.8,
   "e": 83.94,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 83.94,
   "e": 84.04,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 84.04,
   "e": 84.12,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 84.12,
   "e": 84.38,
   "line": "turn"
  }
 ]
};
