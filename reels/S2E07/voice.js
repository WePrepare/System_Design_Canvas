window.VOICE = {
 "total": 82.634,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 4.155,
   "text": "Ask a friend: what's 47 times 23? They work it out."
  },
  {
   "id": "hook2",
   "start": 4.455,
   "end": 8.154,
   "text": "Ask again, and they just say 1,081. They remembered."
  },
  {
   "id": "ask",
   "start": 8.554,
   "end": 12.769,
   "text": "Interviewer: the same post, requested again and again. How do you serve it?"
  },
  {
   "id": "you",
   "start": 13.069,
   "end": 15.253,
   "text": "You say: just read it from the database."
  },
  {
   "id": "slip",
   "start": 15.553,
   "end": 17.994,
   "text": "Sounds right. Here's where the round slips away."
  },
  {
   "id": "stat",
   "start": 18.394,
   "end": 23.661,
   "text": "Facebook, as of 2013: over a billion requests a second, and trillions of items."
  },
  {
   "id": "break",
   "start": 23.961,
   "end": 28.674,
   "text": "Most reads repeat something read a moment ago, so the database becomes the bottleneck."
  },
  {
   "id": "name",
   "start": 29.074,
   "end": 32.631,
   "text": "So keep a notebook beside it. This is called a look-aside cache."
  },
  {
   "id": "read",
   "start": 32.981,
   "end": 36.858,
   "text": "Read: check the cache. On a miss, read the database, then fill the cache."
  },
  {
   "id": "write",
   "start": 37.158,
   "end": 42.907,
   "text": "Write: update the database, then delete the key. Delete, not update: deleting twice is harmless."
  },
  {
   "id": "herd",
   "start": 43.307,
   "end": 48.88,
   "text": "Delete a hot key, and thousands of requests miss at once and hit the database. A thundering herd."
  },
  {
   "id": "lease",
   "start": 49.28,
   "end": 54.168,
   "text": "Facebook's fix: leases. On a miss, one client gets a token to refill the key."
  },
  {
   "id": "wait",
   "start": 54.468,
   "end": 60.218,
   "text": "By default, one token per key every ten seconds. Everyone else waits briefly, then retries."
  },
  {
   "id": "result",
   "start": 60.568,
   "end": 65.876,
   "text": "Peak database queries on those keys: 17,000 a second, down to 1,300."
  },
  {
   "id": "cost",
   "start": 66.276,
   "end": 70.223,
   "text": "The cost: some requests wait, and some apps accept slightly stale data."
  },
  {
   "id": "tips",
   "start": 70.623,
   "end": 74.61,
   "text": "In your interview: look-aside, fill on miss, delete on write, and name the herd."
  },
  {
   "id": "twist",
   "start": 75.01,
   "end": 81.234,
   "text": "Twist: two servers race, and the slower one writes old data last. What stops it? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Ask",
   "s": 0.4,
   "e": 0.6,
   "line": "hook1"
  },
  {
   "w": "a",
   "s": 0.6,
   "e": 0.72,
   "line": "hook1"
  },
  {
   "w": "friend:",
   "s": 0.72,
   "e": 0.94,
   "line": "hook1"
  },
  {
   "w": "what's",
   "s": 0.94,
   "e": 1.5,
   "line": "hook1"
  },
  {
   "w": "47",
   "s": 1.5,
   "e": 1.94,
   "line": "hook1"
  },
  {
   "w": "times",
   "s": 1.94,
   "e": 2.42,
   "line": "hook1"
  },
  {
   "w": "23?",
   "s": 2.42,
   "e": 2.86,
   "line": "hook1"
  },
  {
   "w": "They",
   "s": 3.34,
   "e": 3.44,
   "line": "hook1"
  },
  {
   "w": "work",
   "s": 3.44,
   "e": 3.62,
   "line": "hook1"
  },
  {
   "w": "it",
   "s": 3.62,
   "e": 3.76,
   "line": "hook1"
  },
  {
   "w": "out.",
   "s": 3.76,
   "e": 3.92,
   "line": "hook1"
  },
  {
   "w": "Ask",
   "s": 4.455,
   "e": 4.675,
   "line": "hook2"
  },
  {
   "w": "again,",
   "s": 4.675,
   "e": 4.975,
   "line": "hook2"
  },
  {
   "w": "and",
   "s": 5.135,
   "e": 5.215,
   "line": "hook2"
  },
  {
   "w": "they",
   "s": 5.215,
   "e": 5.315,
   "line": "hook2"
  },
  {
   "w": "just",
   "s": 5.315,
   "e": 5.475,
   "line": "hook2"
  },
  {
   "w": "say",
   "s": 5.475,
   "e": 5.675,
   "line": "hook2"
  },
  {
   "w": "1,081.",
   "s": 5.675,
   "e": 7.395,
   "line": "hook2"
  },
  {
   "w": "They",
   "s": 7.395,
   "e": 7.515,
   "line": "hook2"
  },
  {
   "w": "remembered.",
   "s": 7.515,
   "e": 7.835,
   "line": "hook2"
  },
  {
   "w": "Interviewer:",
   "s": 8.554,
   "e": 9.114,
   "line": "ask"
  },
  {
   "w": "the",
   "s": 9.274,
   "e": 9.374,
   "line": "ask"
  },
  {
   "w": "same",
   "s": 9.374,
   "e": 9.654,
   "line": "ask"
  },
  {
   "w": "post,",
   "s": 9.654,
   "e": 9.934,
   "line": "ask"
  },
  {
   "w": "requested",
   "s": 10.214,
   "e": 10.534,
   "line": "ask"
  },
  {
   "w": "again",
   "s": 10.534,
   "e": 10.914,
   "line": "ask"
  },
  {
   "w": "and",
   "s": 10.914,
   "e": 11.094,
   "line": "ask"
  },
  {
   "w": "again.",
   "s": 11.094,
   "e": 11.374,
   "line": "ask"
  },
  {
   "w": "How",
   "s": 11.854,
   "e": 11.994,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 11.994,
   "e": 12.094,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 12.094,
   "e": 12.214,
   "line": "ask"
  },
  {
   "w": "serve",
   "s": 12.214,
   "e": 12.454,
   "line": "ask"
  },
  {
   "w": "it?",
   "s": 12.454,
   "e": 12.634,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 13.069,
   "e": 13.189,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 13.189,
   "e": 13.449,
   "line": "you"
  },
  {
   "w": "just",
   "s": 13.669,
   "e": 13.889,
   "line": "you"
  },
  {
   "w": "read",
   "s": 13.889,
   "e": 14.149,
   "line": "you"
  },
  {
   "w": "it",
   "s": 14.149,
   "e": 14.269,
   "line": "you"
  },
  {
   "w": "from",
   "s": 14.269,
   "e": 14.409,
   "line": "you"
  },
  {
   "w": "the",
   "s": 14.409,
   "e": 14.529,
   "line": "you"
  },
  {
   "w": "database.",
   "s": 14.529,
   "e": 14.829,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 15.553,
   "e": 15.793,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 15.793,
   "e": 16.073,
   "line": "slip"
  },
  {
   "w": "Here's",
   "s": 16.393,
   "e": 16.693,
   "line": "slip"
  },
  {
   "w": "where",
   "s": 16.693,
   "e": 16.793,
   "line": "slip"
  },
  {
   "w": "the",
   "s": 16.793,
   "e": 16.873,
   "line": "slip"
  },
  {
   "w": "round",
   "s": 16.873,
   "e": 17.113,
   "line": "slip"
  },
  {
   "w": "slips",
   "s": 17.113,
   "e": 17.453,
   "line": "slip"
  },
  {
   "w": "away.",
   "s": 17.453,
   "e": 17.773,
   "line": "slip"
  },
  {
   "w": "Facebook,",
   "s": 18.394,
   "e": 18.734,
   "line": "stat"
  },
  {
   "w": "as",
   "s": 19.014,
   "e": 19.134,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 19.134,
   "e": 19.234,
   "line": "stat"
  },
  {
   "w": "2013:",
   "s": 19.234,
   "e": 19.794,
   "line": "stat"
  },
  {
   "w": "over",
   "s": 20.414,
   "e": 20.614,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 20.614,
   "e": 20.794,
   "line": "stat"
  },
  {
   "w": "billion",
   "s": 20.794,
   "e": 21.034,
   "line": "stat"
  },
  {
   "w": "requests",
   "s": 21.034,
   "e": 21.414,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 21.414,
   "e": 21.694,
   "line": "stat"
  },
  {
   "w": "second,",
   "s": 21.694,
   "e": 21.994,
   "line": "stat"
  },
  {
   "w": "and",
   "s": 22.334,
   "e": 22.394,
   "line": "stat"
  },
  {
   "w": "trillions",
   "s": 22.394,
   "e": 22.854,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 22.854,
   "e": 23.074,
   "line": "stat"
  },
  {
   "w": "items.",
   "s": 23.074,
   "e": 23.394,
   "line": "stat"
  },
  {
   "w": "Most",
   "s": 23.961,
   "e": 24.181,
   "line": "break"
  },
  {
   "w": "reads",
   "s": 24.181,
   "e": 24.541,
   "line": "break"
  },
  {
   "w": "repeat",
   "s": 24.541,
   "e": 24.921,
   "line": "break"
  },
  {
   "w": "something",
   "s": 24.921,
   "e": 25.221,
   "line": "break"
  },
  {
   "w": "read",
   "s": 25.221,
   "e": 25.581,
   "line": "break"
  },
  {
   "w": "a",
   "s": 25.581,
   "e": 25.681,
   "line": "break"
  },
  {
   "w": "moment",
   "s": 25.681,
   "e": 25.881,
   "line": "break"
  },
  {
   "w": "ago,",
   "s": 25.881,
   "e": 26.181,
   "line": "break"
  },
  {
   "w": "so",
   "s": 26.401,
   "e": 26.741,
   "line": "break"
  },
  {
   "w": "the",
   "s": 26.741,
   "e": 26.861,
   "line": "break"
  },
  {
   "w": "database",
   "s": 26.861,
   "e": 27.121,
   "line": "break"
  },
  {
   "w": "becomes",
   "s": 27.121,
   "e": 27.761,
   "line": "break"
  },
  {
   "w": "the",
   "s": 27.761,
   "e": 28.021,
   "line": "break"
  },
  {
   "w": "bottleneck.",
   "s": 28.021,
   "e": 28.621,
   "line": "break"
  },
  {
   "w": "So",
   "s": 29.074,
   "e": 29.214,
   "line": "name"
  },
  {
   "w": "keep",
   "s": 29.214,
   "e": 29.374,
   "line": "name"
  },
  {
   "w": "a",
   "s": 29.374,
   "e": 29.494,
   "line": "name"
  },
  {
   "w": "notebook",
   "s": 29.494,
   "e": 29.754,
   "line": "name"
  },
  {
   "w": "beside",
   "s": 29.754,
   "e": 30.174,
   "line": "name"
  },
  {
   "w": "it.",
   "s": 30.174,
   "e": 30.414,
   "line": "name"
  },
  {
   "w": "This",
   "s": 30.754,
   "e": 30.954,
   "line": "name"
  },
  {
   "w": "is",
   "s": 30.954,
   "e": 31.094,
   "line": "name"
  },
  {
   "w": "called",
   "s": 31.094,
   "e": 31.334,
   "line": "name"
  },
  {
   "w": "a",
   "s": 31.334,
   "e": 31.514,
   "line": "name"
  },
  {
   "w": "look-aside",
   "s": 31.514,
   "e": 32.074,
   "line": "name"
  },
  {
   "w": "cache.",
   "s": 32.074,
   "e": 32.314,
   "line": "name"
  },
  {
   "w": "Read:",
   "s": 32.981,
   "e": 33.201,
   "line": "read"
  },
  {
   "w": "check",
   "s": 33.421,
   "e": 33.521,
   "line": "read"
  },
  {
   "w": "the",
   "s": 33.521,
   "e": 33.681,
   "line": "read"
  },
  {
   "w": "cache.",
   "s": 33.681,
   "e": 33.941,
   "line": "read"
  },
  {
   "w": "On",
   "s": 34.501,
   "e": 34.581,
   "line": "read"
  },
  {
   "w": "a",
   "s": 34.581,
   "e": 34.661,
   "line": "read"
  },
  {
   "w": "miss,",
   "s": 34.661,
   "e": 34.841,
   "line": "read"
  },
  {
   "w": "read",
   "s": 35.021,
   "e": 35.121,
   "line": "read"
  },
  {
   "w": "the",
   "s": 35.121,
   "e": 35.261,
   "line": "read"
  },
  {
   "w": "database,",
   "s": 35.261,
   "e": 35.581,
   "line": "read"
  },
  {
   "w": "then",
   "s": 35.581,
   "e": 36.001,
   "line": "read"
  },
  {
   "w": "fill",
   "s": 36.001,
   "e": 36.201,
   "line": "read"
  },
  {
   "w": "the",
   "s": 36.201,
   "e": 36.361,
   "line": "read"
  },
  {
   "w": "cache.",
   "s": 36.361,
   "e": 36.561,
   "line": "read"
  },
  {
   "w": "Write:",
   "s": 37.158,
   "e": 37.438,
   "line": "write"
  },
  {
   "w": "update",
   "s": 37.578,
   "e": 37.818,
   "line": "write"
  },
  {
   "w": "the",
   "s": 37.818,
   "e": 38.018,
   "line": "write"
  },
  {
   "w": "database,",
   "s": 38.018,
   "e": 38.238,
   "line": "write"
  },
  {
   "w": "then",
   "s": 38.238,
   "e": 38.818,
   "line": "write"
  },
  {
   "w": "delete",
   "s": 38.818,
   "e": 39.058,
   "line": "write"
  },
  {
   "w": "the",
   "s": 39.058,
   "e": 39.238,
   "line": "write"
  },
  {
   "w": "key.",
   "s": 39.238,
   "e": 39.438,
   "line": "write"
  },
  {
   "w": "Delete,",
   "s": 39.818,
   "e": 40.278,
   "line": "write"
  },
  {
   "w": "not",
   "s": 40.458,
   "e": 40.598,
   "line": "write"
  },
  {
   "w": "update:",
   "s": 40.598,
   "e": 40.958,
   "line": "write"
  },
  {
   "w": "deleting",
   "s": 41.298,
   "e": 41.538,
   "line": "write"
  },
  {
   "w": "twice",
   "s": 41.538,
   "e": 42.078,
   "line": "write"
  },
  {
   "w": "is",
   "s": 42.078,
   "e": 42.198,
   "line": "write"
  },
  {
   "w": "harmless.",
   "s": 42.198,
   "e": 42.498,
   "line": "write"
  },
  {
   "w": "Delete",
   "s": 43.307,
   "e": 43.507,
   "line": "herd"
  },
  {
   "w": "a",
   "s": 43.507,
   "e": 43.687,
   "line": "herd"
  },
  {
   "w": "hot",
   "s": 43.687,
   "e": 43.887,
   "line": "herd"
  },
  {
   "w": "key,",
   "s": 43.887,
   "e": 44.167,
   "line": "herd"
  },
  {
   "w": "and",
   "s": 44.527,
   "e": 44.627,
   "line": "herd"
  },
  {
   "w": "thousands",
   "s": 44.627,
   "e": 45.107,
   "line": "herd"
  },
  {
   "w": "of",
   "s": 45.107,
   "e": 45.227,
   "line": "herd"
  },
  {
   "w": "requests",
   "s": 45.227,
   "e": 45.547,
   "line": "herd"
  },
  {
   "w": "miss",
   "s": 45.547,
   "e": 45.947,
   "line": "herd"
  },
  {
   "w": "at",
   "s": 45.947,
   "e": 46.067,
   "line": "herd"
  },
  {
   "w": "once",
   "s": 46.067,
   "e": 46.327,
   "line": "herd"
  },
  {
   "w": "and",
   "s": 46.327,
   "e": 46.567,
   "line": "herd"
  },
  {
   "w": "hit",
   "s": 46.567,
   "e": 46.727,
   "line": "herd"
  },
  {
   "w": "the",
   "s": 46.727,
   "e": 46.847,
   "line": "herd"
  },
  {
   "w": "database.",
   "s": 46.847,
   "e": 47.227,
   "line": "herd"
  },
  {
   "w": "A",
   "s": 47.947,
   "e": 48.067,
   "line": "herd"
  },
  {
   "w": "thundering",
   "s": 48.067,
   "e": 48.447,
   "line": "herd"
  },
  {
   "w": "herd.",
   "s": 48.447,
   "e": 48.667,
   "line": "herd"
  },
  {
   "w": "Facebook's",
   "s": 49.28,
   "e": 49.78,
   "line": "lease"
  },
  {
   "w": "fix:",
   "s": 49.78,
   "e": 49.98,
   "line": "lease"
  },
  {
   "w": "leases.",
   "s": 50.28,
   "e": 50.62,
   "line": "lease"
  },
  {
   "w": "On",
   "s": 51.18,
   "e": 51.36,
   "line": "lease"
  },
  {
   "w": "a",
   "s": 51.36,
   "e": 51.48,
   "line": "lease"
  },
  {
   "w": "miss,",
   "s": 51.48,
   "e": 51.64,
   "line": "lease"
  },
  {
   "w": "one",
   "s": 51.88,
   "e": 52.04,
   "line": "lease"
  },
  {
   "w": "client",
   "s": 52.04,
   "e": 52.38,
   "line": "lease"
  },
  {
   "w": "gets",
   "s": 52.38,
   "e": 52.6,
   "line": "lease"
  },
  {
   "w": "a",
   "s": 52.6,
   "e": 52.74,
   "line": "lease"
  },
  {
   "w": "token",
   "s": 52.74,
   "e": 53.08,
   "line": "lease"
  },
  {
   "w": "to",
   "s": 53.08,
   "e": 53.28,
   "line": "lease"
  },
  {
   "w": "refill",
   "s": 53.28,
   "e": 53.54,
   "line": "lease"
  },
  {
   "w": "the",
   "s": 53.54,
   "e": 53.74,
   "line": "lease"
  },
  {
   "w": "key.",
   "s": 53.74,
   "e": 53.96,
   "line": "lease"
  },
  {
   "w": "By",
   "s": 54.468,
   "e": 54.588,
   "line": "wait"
  },
  {
   "w": "default,",
   "s": 54.588,
   "e": 54.908,
   "line": "wait"
  },
  {
   "w": "one",
   "s": 55.108,
   "e": 55.288,
   "line": "wait"
  },
  {
   "w": "token",
   "s": 55.288,
   "e": 55.588,
   "line": "wait"
  },
  {
   "w": "per",
   "s": 55.588,
   "e": 55.808,
   "line": "wait"
  },
  {
   "w": "key",
   "s": 55.808,
   "e": 56.048,
   "line": "wait"
  },
  {
   "w": "every",
   "s": 56.048,
   "e": 56.368,
   "line": "wait"
  },
  {
   "w": "ten",
   "s": 56.368,
   "e": 56.628,
   "line": "wait"
  },
  {
   "w": "seconds.",
   "s": 56.628,
   "e": 57.048,
   "line": "wait"
  },
  {
   "w": "Everyone",
   "s": 57.508,
   "e": 57.888,
   "line": "wait"
  },
  {
   "w": "else",
   "s": 57.888,
   "e": 58.148,
   "line": "wait"
  },
  {
   "w": "waits",
   "s": 58.148,
   "e": 58.408,
   "line": "wait"
  },
  {
   "w": "briefly,",
   "s": 58.408,
   "e": 58.888,
   "line": "wait"
  },
  {
   "w": "then",
   "s": 59.268,
   "e": 59.428,
   "line": "wait"
  },
  {
   "w": "retries.",
   "s": 59.428,
   "e": 59.908,
   "line": "wait"
  },
  {
   "w": "Peak",
   "s": 60.568,
   "e": 60.748,
   "line": "result"
  },
  {
   "w": "database",
   "s": 60.748,
   "e": 61.168,
   "line": "result"
  },
  {
   "w": "queries",
   "s": 61.168,
   "e": 61.648,
   "line": "result"
  },
  {
   "w": "on",
   "s": 61.648,
   "e": 61.928,
   "line": "result"
  },
  {
   "w": "those",
   "s": 61.928,
   "e": 62.108,
   "line": "result"
  },
  {
   "w": "keys:",
   "s": 62.108,
   "e": 62.368,
   "line": "result"
  },
  {
   "w": "17,000",
   "s": 62.368,
   "e": 63.868,
   "line": "result"
  },
  {
   "w": "a",
   "s": 63.868,
   "e": 64.008,
   "line": "result"
  },
  {
   "w": "second,",
   "s": 64.008,
   "e": 64.328,
   "line": "result"
  },
  {
   "w": "down",
   "s": 64.628,
   "e": 64.828,
   "line": "result"
  },
  {
   "w": "to",
   "s": 64.828,
   "e": 64.988,
   "line": "result"
  },
  {
   "w": "1,300.",
   "s": 64.988,
   "e": 65.876,
   "line": "result"
  },
  {
   "w": "The",
   "s": 66.276,
   "e": 66.336,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 66.336,
   "e": 66.696,
   "line": "cost"
  },
  {
   "w": "some",
   "s": 67.016,
   "e": 67.116,
   "line": "cost"
  },
  {
   "w": "requests",
   "s": 67.116,
   "e": 67.376,
   "line": "cost"
  },
  {
   "w": "wait,",
   "s": 67.376,
   "e": 67.656,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 67.996,
   "e": 68.136,
   "line": "cost"
  },
  {
   "w": "some",
   "s": 68.136,
   "e": 68.256,
   "line": "cost"
  },
  {
   "w": "apps",
   "s": 68.256,
   "e": 68.516,
   "line": "cost"
  },
  {
   "w": "accept",
   "s": 68.516,
   "e": 68.856,
   "line": "cost"
  },
  {
   "w": "slightly",
   "s": 68.856,
   "e": 69.296,
   "line": "cost"
  },
  {
   "w": "stale",
   "s": 69.296,
   "e": 69.716,
   "line": "cost"
  },
  {
   "w": "data.",
   "s": 69.716,
   "e": 69.996,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 70.623,
   "e": 70.723,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 70.723,
   "e": 70.823,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 70.823,
   "e": 71.143,
   "line": "tips"
  },
  {
   "w": "look-aside,",
   "s": 71.143,
   "e": 72.403,
   "line": "tips"
  },
  {
   "w": "fill",
   "s": 72.403,
   "e": 72.503,
   "line": "tips"
  },
  {
   "w": "on",
   "s": 72.503,
   "e": 72.663,
   "line": "tips"
  },
  {
   "w": "miss,",
   "s": 72.663,
   "e": 72.823,
   "line": "tips"
  },
  {
   "w": "delete",
   "s": 73.063,
   "e": 73.243,
   "line": "tips"
  },
  {
   "w": "on",
   "s": 73.243,
   "e": 73.483,
   "line": "tips"
  },
  {
   "w": "write,",
   "s": 73.483,
   "e": 73.683,
   "line": "tips"
  },
  {
   "w": "and",
   "s": 73.903,
   "e": 73.953,
   "line": "tips"
  },
  {
   "w": "name",
   "s": 73.923,
   "e": 74.103,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 74.103,
   "e": 74.243,
   "line": "tips"
  },
  {
   "w": "herd.",
   "s": 74.243,
   "e": 74.423,
   "line": "tips"
  },
  {
   "w": "Twist:",
   "s": 75.01,
   "e": 75.19,
   "line": "twist"
  },
  {
   "w": "two",
   "s": 75.19,
   "e": 75.71,
   "line": "twist"
  },
  {
   "w": "servers",
   "s": 75.71,
   "e": 76.01,
   "line": "twist"
  },
  {
   "w": "race,",
   "s": 76.01,
   "e": 76.39,
   "line": "twist"
  },
  {
   "w": "and",
   "s": 76.61,
   "e": 76.71,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 76.71,
   "e": 76.79,
   "line": "twist"
  },
  {
   "w": "slower",
   "s": 76.79,
   "e": 77.09,
   "line": "twist"
  },
  {
   "w": "one",
   "s": 77.09,
   "e": 77.35,
   "line": "twist"
  },
  {
   "w": "writes",
   "s": 77.35,
   "e": 77.61,
   "line": "twist"
  },
  {
   "w": "old",
   "s": 77.61,
   "e": 77.89,
   "line": "twist"
  },
  {
   "w": "data",
   "s": 77.89,
   "e": 78.13,
   "line": "twist"
  },
  {
   "w": "last.",
   "s": 78.13,
   "e": 78.57,
   "line": "twist"
  },
  {
   "w": "What",
   "s": 79.07,
   "e": 79.27,
   "line": "twist"
  },
  {
   "w": "stops",
   "s": 79.27,
   "e": 79.53,
   "line": "twist"
  },
  {
   "w": "it?",
   "s": 79.53,
   "e": 79.85,
   "line": "twist"
  },
  {
   "w": "Tell",
   "s": 80.15,
   "e": 80.33,
   "line": "twist"
  },
  {
   "w": "me",
   "s": 80.33,
   "e": 80.47,
   "line": "twist"
  },
  {
   "w": "in",
   "s": 80.47,
   "e": 80.57,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 80.57,
   "e": 80.63,
   "line": "twist"
  },
  {
   "w": "comments.",
   "s": 80.63,
   "e": 80.89,
   "line": "twist"
  }
 ]
};
