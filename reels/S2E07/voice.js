window.VOICE = {
 "total": 81.997,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 3.668,
   "text": "What's 47 times 23? Your friend works it out."
  },
  {
   "id": "hook2",
   "start": 3.968,
   "end": 7.426,
   "text": "Ask again. 1,081. Straight from memory."
  },
  {
   "id": "ask",
   "start": 7.826,
   "end": 11.499,
   "text": "Your interviewer asks: how do you serve the same post, over and over?"
  },
  {
   "id": "you",
   "start": 11.799,
   "end": 13.718,
   "text": "You say: read it from the database."
  },
  {
   "id": "slip",
   "start": 14.018,
   "end": 15.732,
   "text": "Then the follow-up: every time?"
  },
  {
   "id": "stat",
   "start": 16.132,
   "end": 22.328,
   "text": "As of 2013, Facebook's cache handled over a billion requests a second, and held trillions of items."
  },
  {
   "id": "break",
   "start": 22.628,
   "end": 27.135,
   "text": "Most reads ask for data you just fetched. The database slows everything down."
  },
  {
   "id": "name",
   "start": 27.535,
   "end": 30.188,
   "text": "Give the app a notebook. That's a look-aside cache."
  },
  {
   "id": "read",
   "start": 30.538,
   "end": 35.502,
   "text": "Check it first. No post? That's a miss. Fetch it from the database, and cache a copy."
  },
  {
   "id": "write",
   "start": 35.802,
   "end": 41.614,
   "text": "Edit the post? Update the database. Then delete the post's cache key. Deleting twice is harmless."
  },
  {
   "id": "herd",
   "start": 42.014,
   "end": 49.12,
   "text": "Delete a popular post's cached copy. Thousands of requests miss at once, and hit the database. That's a thundering herd."
  },
  {
   "id": "lease",
   "start": 49.52,
   "end": 54.354,
   "text": "Facebook used leases. On a miss, one client gets a token to cache that post."
  },
  {
   "id": "wait",
   "start": 54.654,
   "end": 59.737,
   "text": "By default, one token per key every ten seconds. Others wait briefly, and retry."
  },
  {
   "id": "result",
   "start": 60.087,
   "end": 65.356,
   "text": "On those keys, peak database queries fell from 17,000 a second to 1,300."
  },
  {
   "id": "cost",
   "start": 65.756,
   "end": 69.287,
   "text": "Some requests wait. Some apps accept slightly outdated data."
  },
  {
   "id": "tips",
   "start": 69.687,
   "end": 73.498,
   "text": "In your interview: cache on a miss, delete on an edit, and watch for a herd."
  },
  {
   "id": "twist",
   "start": 73.898,
   "end": 80.597,
   "text": "Two servers race to cache a post. The slower one writes old data last. What stops it? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "What's",
   "s": 0.4,
   "e": 0.62,
   "line": "hook1"
  },
  {
   "w": "47",
   "s": 0.62,
   "e": 1.0,
   "line": "hook1"
  },
  {
   "w": "times",
   "s": 1.0,
   "e": 1.5,
   "line": "hook1"
  },
  {
   "w": "23?",
   "s": 1.5,
   "e": 1.94,
   "line": "hook1"
  },
  {
   "w": "Your",
   "s": 2.52,
   "e": 2.58,
   "line": "hook1"
  },
  {
   "w": "friend",
   "s": 2.58,
   "e": 2.84,
   "line": "hook1"
  },
  {
   "w": "works",
   "s": 2.84,
   "e": 3.12,
   "line": "hook1"
  },
  {
   "w": "it",
   "s": 3.12,
   "e": 3.28,
   "line": "hook1"
  },
  {
   "w": "out.",
   "s": 3.28,
   "e": 3.46,
   "line": "hook1"
  },
  {
   "w": "Ask",
   "s": 3.968,
   "e": 4.168,
   "line": "hook2"
  },
  {
   "w": "again.",
   "s": 4.168,
   "e": 4.468,
   "line": "hook2"
  },
  {
   "w": "1,081.",
   "s": 4.468,
   "e": 6.328,
   "line": "hook2"
  },
  {
   "w": "Straight",
   "s": 6.328,
   "e": 6.628,
   "line": "hook2"
  },
  {
   "w": "from",
   "s": 6.628,
   "e": 6.888,
   "line": "hook2"
  },
  {
   "w": "memory.",
   "s": 6.888,
   "e": 7.128,
   "line": "hook2"
  },
  {
   "w": "Your",
   "s": 7.826,
   "e": 7.946,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 7.946,
   "e": 8.486,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 8.486,
   "e": 8.786,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 9.166,
   "e": 9.326,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 9.326,
   "e": 9.426,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 9.426,
   "e": 9.526,
   "line": "ask"
  },
  {
   "w": "serve",
   "s": 9.526,
   "e": 9.726,
   "line": "ask"
  },
  {
   "w": "the",
   "s": 9.726,
   "e": 9.886,
   "line": "ask"
  },
  {
   "w": "same",
   "s": 9.886,
   "e": 10.066,
   "line": "ask"
  },
  {
   "w": "post,",
   "s": 10.066,
   "e": 10.446,
   "line": "ask"
  },
  {
   "w": "over",
   "s": 10.626,
   "e": 10.886,
   "line": "ask"
  },
  {
   "w": "and",
   "s": 10.886,
   "e": 11.066,
   "line": "ask"
  },
  {
   "w": "over?",
   "s": 11.066,
   "e": 11.266,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 11.799,
   "e": 11.899,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 11.899,
   "e": 12.139,
   "line": "you"
  },
  {
   "w": "read",
   "s": 12.339,
   "e": 12.579,
   "line": "you"
  },
  {
   "w": "it",
   "s": 12.579,
   "e": 12.699,
   "line": "you"
  },
  {
   "w": "from",
   "s": 12.699,
   "e": 12.859,
   "line": "you"
  },
  {
   "w": "the",
   "s": 12.859,
   "e": 12.979,
   "line": "you"
  },
  {
   "w": "database.",
   "s": 12.979,
   "e": 13.319,
   "line": "you"
  },
  {
   "w": "Then",
   "s": 14.018,
   "e": 14.138,
   "line": "slip"
  },
  {
   "w": "the",
   "s": 14.138,
   "e": 14.238,
   "line": "slip"
  },
  {
   "w": "follow-up:",
   "s": 14.238,
   "e": 14.778,
   "line": "slip"
  },
  {
   "w": "every",
   "s": 14.778,
   "e": 15.158,
   "line": "slip"
  },
  {
   "w": "time?",
   "s": 15.158,
   "e": 15.458,
   "line": "slip"
  },
  {
   "w": "As",
   "s": 16.132,
   "e": 16.292,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 16.292,
   "e": 16.392,
   "line": "stat"
  },
  {
   "w": "2013,",
   "s": 16.392,
   "e": 16.932,
   "line": "stat"
  },
  {
   "w": "Facebook's",
   "s": 17.432,
   "e": 17.992,
   "line": "stat"
  },
  {
   "w": "cache",
   "s": 17.992,
   "e": 18.272,
   "line": "stat"
  },
  {
   "w": "handled",
   "s": 18.272,
   "e": 18.732,
   "line": "stat"
  },
  {
   "w": "over",
   "s": 18.732,
   "e": 18.952,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 18.952,
   "e": 19.072,
   "line": "stat"
  },
  {
   "w": "billion",
   "s": 19.072,
   "e": 19.312,
   "line": "stat"
  },
  {
   "w": "requests",
   "s": 19.312,
   "e": 19.692,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 19.692,
   "e": 19.952,
   "line": "stat"
  },
  {
   "w": "second,",
   "s": 19.952,
   "e": 20.252,
   "line": "stat"
  },
  {
   "w": "and",
   "s": 20.652,
   "e": 20.832,
   "line": "stat"
  },
  {
   "w": "held",
   "s": 20.832,
   "e": 21.012,
   "line": "stat"
  },
  {
   "w": "trillions",
   "s": 21.012,
   "e": 21.512,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 21.512,
   "e": 21.732,
   "line": "stat"
  },
  {
   "w": "items.",
   "s": 21.732,
   "e": 22.032,
   "line": "stat"
  },
  {
   "w": "Most",
   "s": 22.628,
   "e": 22.828,
   "line": "break"
  },
  {
   "w": "reads",
   "s": 22.828,
   "e": 23.108,
   "line": "break"
  },
  {
   "w": "ask",
   "s": 23.108,
   "e": 23.428,
   "line": "break"
  },
  {
   "w": "for",
   "s": 23.428,
   "e": 23.608,
   "line": "break"
  },
  {
   "w": "data",
   "s": 23.608,
   "e": 23.828,
   "line": "break"
  },
  {
   "w": "you",
   "s": 23.828,
   "e": 24.048,
   "line": "break"
  },
  {
   "w": "just",
   "s": 24.048,
   "e": 24.248,
   "line": "break"
  },
  {
   "w": "fetched.",
   "s": 24.248,
   "e": 24.768,
   "line": "break"
  },
  {
   "w": "The",
   "s": 25.128,
   "e": 25.208,
   "line": "break"
  },
  {
   "w": "database",
   "s": 25.208,
   "e": 25.528,
   "line": "break"
  },
  {
   "w": "slows",
   "s": 25.528,
   "e": 26.048,
   "line": "break"
  },
  {
   "w": "everything",
   "s": 26.048,
   "e": 26.548,
   "line": "break"
  },
  {
   "w": "down.",
   "s": 26.548,
   "e": 26.908,
   "line": "break"
  },
  {
   "w": "Give",
   "s": 27.535,
   "e": 27.655,
   "line": "name"
  },
  {
   "w": "the",
   "s": 27.655,
   "e": 27.815,
   "line": "name"
  },
  {
   "w": "app",
   "s": 27.815,
   "e": 28.015,
   "line": "name"
  },
  {
   "w": "a",
   "s": 28.015,
   "e": 28.095,
   "line": "name"
  },
  {
   "w": "notebook.",
   "s": 28.095,
   "e": 28.435,
   "line": "name"
  },
  {
   "w": "That's",
   "s": 28.815,
   "e": 29.075,
   "line": "name"
  },
  {
   "w": "a",
   "s": 29.075,
   "e": 29.125,
   "line": "name"
  },
  {
   "w": "look-aside",
   "s": 29.095,
   "e": 29.615,
   "line": "name"
  },
  {
   "w": "cache.",
   "s": 29.615,
   "e": 29.875,
   "line": "name"
  },
  {
   "w": "Check",
   "s": 30.538,
   "e": 30.718,
   "line": "read"
  },
  {
   "w": "it",
   "s": 30.718,
   "e": 30.858,
   "line": "read"
  },
  {
   "w": "first.",
   "s": 30.858,
   "e": 31.078,
   "line": "read"
  },
  {
   "w": "No",
   "s": 31.598,
   "e": 31.738,
   "line": "read"
  },
  {
   "w": "post?",
   "s": 31.738,
   "e": 32.018,
   "line": "read"
  },
  {
   "w": "That's",
   "s": 32.398,
   "e": 32.618,
   "line": "read"
  },
  {
   "w": "a",
   "s": 32.618,
   "e": 32.668,
   "line": "read"
  },
  {
   "w": "miss.",
   "s": 32.638,
   "e": 32.838,
   "line": "read"
  },
  {
   "w": "Fetch",
   "s": 33.278,
   "e": 33.538,
   "line": "read"
  },
  {
   "w": "it",
   "s": 33.538,
   "e": 33.618,
   "line": "read"
  },
  {
   "w": "from",
   "s": 33.618,
   "e": 33.738,
   "line": "read"
  },
  {
   "w": "the",
   "s": 33.738,
   "e": 33.838,
   "line": "read"
  },
  {
   "w": "database,",
   "s": 33.838,
   "e": 34.258,
   "line": "read"
  },
  {
   "w": "and",
   "s": 34.478,
   "e": 34.598,
   "line": "read"
  },
  {
   "w": "cache",
   "s": 34.598,
   "e": 34.858,
   "line": "read"
  },
  {
   "w": "a",
   "s": 34.858,
   "e": 34.958,
   "line": "read"
  },
  {
   "w": "copy.",
   "s": 34.958,
   "e": 35.258,
   "line": "read"
  },
  {
   "w": "Edit",
   "s": 35.802,
   "e": 35.942,
   "line": "write"
  },
  {
   "w": "the",
   "s": 35.942,
   "e": 36.122,
   "line": "write"
  },
  {
   "w": "post?",
   "s": 36.122,
   "e": 36.362,
   "line": "write"
  },
  {
   "w": "Update",
   "s": 36.702,
   "e": 36.922,
   "line": "write"
  },
  {
   "w": "the",
   "s": 36.922,
   "e": 37.142,
   "line": "write"
  },
  {
   "w": "database.",
   "s": 37.142,
   "e": 37.522,
   "line": "write"
  },
  {
   "w": "Then",
   "s": 37.982,
   "e": 38.342,
   "line": "write"
  },
  {
   "w": "delete",
   "s": 38.342,
   "e": 38.562,
   "line": "write"
  },
  {
   "w": "the",
   "s": 38.562,
   "e": 38.742,
   "line": "write"
  },
  {
   "w": "post's",
   "s": 38.742,
   "e": 39.142,
   "line": "write"
  },
  {
   "w": "cache",
   "s": 39.142,
   "e": 39.362,
   "line": "write"
  },
  {
   "w": "key.",
   "s": 39.362,
   "e": 39.682,
   "line": "write"
  },
  {
   "w": "Deleting",
   "s": 40.002,
   "e": 40.342,
   "line": "write"
  },
  {
   "w": "twice",
   "s": 40.342,
   "e": 40.822,
   "line": "write"
  },
  {
   "w": "is",
   "s": 40.822,
   "e": 40.942,
   "line": "write"
  },
  {
   "w": "harmless.",
   "s": 40.942,
   "e": 41.262,
   "line": "write"
  },
  {
   "w": "Delete",
   "s": 42.014,
   "e": 42.254,
   "line": "herd"
  },
  {
   "w": "a",
   "s": 42.254,
   "e": 42.434,
   "line": "herd"
  },
  {
   "w": "popular",
   "s": 42.434,
   "e": 42.814,
   "line": "herd"
  },
  {
   "w": "post's",
   "s": 42.814,
   "e": 43.374,
   "line": "herd"
  },
  {
   "w": "cached",
   "s": 43.374,
   "e": 43.754,
   "line": "herd"
  },
  {
   "w": "copy.",
   "s": 43.754,
   "e": 44.094,
   "line": "herd"
  },
  {
   "w": "Thousands",
   "s": 44.714,
   "e": 45.034,
   "line": "herd"
  },
  {
   "w": "of",
   "s": 45.034,
   "e": 45.254,
   "line": "herd"
  },
  {
   "w": "requests",
   "s": 45.254,
   "e": 45.594,
   "line": "herd"
  },
  {
   "w": "miss",
   "s": 45.594,
   "e": 45.914,
   "line": "herd"
  },
  {
   "w": "at",
   "s": 45.914,
   "e": 46.054,
   "line": "herd"
  },
  {
   "w": "once,",
   "s": 46.054,
   "e": 46.314,
   "line": "herd"
  },
  {
   "w": "and",
   "s": 46.554,
   "e": 46.634,
   "line": "herd"
  },
  {
   "w": "hit",
   "s": 46.634,
   "e": 46.814,
   "line": "herd"
  },
  {
   "w": "the",
   "s": 46.814,
   "e": 46.974,
   "line": "herd"
  },
  {
   "w": "database.",
   "s": 46.974,
   "e": 47.334,
   "line": "herd"
  },
  {
   "w": "That's",
   "s": 47.894,
   "e": 48.254,
   "line": "herd"
  },
  {
   "w": "a",
   "s": 48.254,
   "e": 48.304,
   "line": "herd"
  },
  {
   "w": "thundering",
   "s": 48.294,
   "e": 48.694,
   "line": "herd"
  },
  {
   "w": "herd.",
   "s": 48.694,
   "e": 48.894,
   "line": "herd"
  },
  {
   "w": "Facebook",
   "s": 49.52,
   "e": 49.86,
   "line": "lease"
  },
  {
   "w": "used",
   "s": 49.86,
   "e": 50.22,
   "line": "lease"
  },
  {
   "w": "leases.",
   "s": 50.22,
   "e": 50.58,
   "line": "lease"
  },
  {
   "w": "On",
   "s": 51.14,
   "e": 51.3,
   "line": "lease"
  },
  {
   "w": "a",
   "s": 51.3,
   "e": 51.4,
   "line": "lease"
  },
  {
   "w": "miss,",
   "s": 51.4,
   "e": 51.6,
   "line": "lease"
  },
  {
   "w": "one",
   "s": 51.9,
   "e": 52.08,
   "line": "lease"
  },
  {
   "w": "client",
   "s": 52.08,
   "e": 52.4,
   "line": "lease"
  },
  {
   "w": "gets",
   "s": 52.4,
   "e": 52.62,
   "line": "lease"
  },
  {
   "w": "a",
   "s": 52.62,
   "e": 52.76,
   "line": "lease"
  },
  {
   "w": "token",
   "s": 52.76,
   "e": 53.08,
   "line": "lease"
  },
  {
   "w": "to",
   "s": 53.08,
   "e": 53.26,
   "line": "lease"
  },
  {
   "w": "cache",
   "s": 53.26,
   "e": 53.58,
   "line": "lease"
  },
  {
   "w": "that",
   "s": 53.58,
   "e": 53.8,
   "line": "lease"
  },
  {
   "w": "post.",
   "s": 53.8,
   "e": 54.04,
   "line": "lease"
  },
  {
   "w": "By",
   "s": 54.654,
   "e": 54.754,
   "line": "wait"
  },
  {
   "w": "default,",
   "s": 54.754,
   "e": 55.114,
   "line": "wait"
  },
  {
   "w": "one",
   "s": 55.354,
   "e": 55.554,
   "line": "wait"
  },
  {
   "w": "token",
   "s": 55.554,
   "e": 55.834,
   "line": "wait"
  },
  {
   "w": "per",
   "s": 55.834,
   "e": 56.054,
   "line": "wait"
  },
  {
   "w": "key",
   "s": 56.054,
   "e": 56.294,
   "line": "wait"
  },
  {
   "w": "every",
   "s": 56.294,
   "e": 56.574,
   "line": "wait"
  },
  {
   "w": "ten",
   "s": 56.574,
   "e": 56.834,
   "line": "wait"
  },
  {
   "w": "seconds.",
   "s": 56.834,
   "e": 57.274,
   "line": "wait"
  },
  {
   "w": "Others",
   "s": 57.814,
   "e": 58.034,
   "line": "wait"
  },
  {
   "w": "wait",
   "s": 58.034,
   "e": 58.354,
   "line": "wait"
  },
  {
   "w": "briefly,",
   "s": 58.354,
   "e": 58.734,
   "line": "wait"
  },
  {
   "w": "and",
   "s": 59.054,
   "e": 59.114,
   "line": "wait"
  },
  {
   "w": "retry.",
   "s": 59.114,
   "e": 59.534,
   "line": "wait"
  },
  {
   "w": "On",
   "s": 60.087,
   "e": 60.207,
   "line": "result"
  },
  {
   "w": "those",
   "s": 60.207,
   "e": 60.407,
   "line": "result"
  },
  {
   "w": "keys,",
   "s": 60.407,
   "e": 60.707,
   "line": "result"
  },
  {
   "w": "peak",
   "s": 61.147,
   "e": 61.367,
   "line": "result"
  },
  {
   "w": "database",
   "s": 61.367,
   "e": 61.767,
   "line": "result"
  },
  {
   "w": "queries",
   "s": 61.767,
   "e": 62.307,
   "line": "result"
  },
  {
   "w": "fell",
   "s": 62.307,
   "e": 62.587,
   "line": "result"
  },
  {
   "w": "from",
   "s": 62.587,
   "e": 62.787,
   "line": "result"
  },
  {
   "w": "17,000",
   "s": 62.787,
   "e": 63.667,
   "line": "result"
  },
  {
   "w": "a",
   "s": 63.667,
   "e": 63.827,
   "line": "result"
  },
  {
   "w": "second",
   "s": 63.827,
   "e": 64.047,
   "line": "result"
  },
  {
   "w": "to",
   "s": 64.047,
   "e": 64.467,
   "line": "result"
  },
  {
   "w": "1,300.",
   "s": 64.467,
   "e": 65.356,
   "line": "result"
  },
  {
   "w": "Some",
   "s": 65.756,
   "e": 65.936,
   "line": "cost"
  },
  {
   "w": "requests",
   "s": 65.936,
   "e": 66.236,
   "line": "cost"
  },
  {
   "w": "wait.",
   "s": 66.236,
   "e": 66.576,
   "line": "cost"
  },
  {
   "w": "Some",
   "s": 67.016,
   "e": 67.196,
   "line": "cost"
  },
  {
   "w": "apps",
   "s": 67.196,
   "e": 67.476,
   "line": "cost"
  },
  {
   "w": "accept",
   "s": 67.476,
   "e": 67.836,
   "line": "cost"
  },
  {
   "w": "slightly",
   "s": 67.836,
   "e": 68.236,
   "line": "cost"
  },
  {
   "w": "outdated",
   "s": 68.236,
   "e": 68.696,
   "line": "cost"
  },
  {
   "w": "data.",
   "s": 68.696,
   "e": 69.036,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 69.687,
   "e": 69.787,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 69.787,
   "e": 69.887,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 69.887,
   "e": 70.227,
   "line": "tips"
  },
  {
   "w": "cache",
   "s": 70.587,
   "e": 70.887,
   "line": "tips"
  },
  {
   "w": "on",
   "s": 70.887,
   "e": 71.047,
   "line": "tips"
  },
  {
   "w": "a",
   "s": 71.047,
   "e": 71.147,
   "line": "tips"
  },
  {
   "w": "miss,",
   "s": 71.147,
   "e": 71.347,
   "line": "tips"
  },
  {
   "w": "delete",
   "s": 71.587,
   "e": 71.747,
   "line": "tips"
  },
  {
   "w": "on",
   "s": 71.747,
   "e": 71.967,
   "line": "tips"
  },
  {
   "w": "an",
   "s": 71.967,
   "e": 72.067,
   "line": "tips"
  },
  {
   "w": "edit,",
   "s": 72.067,
   "e": 72.267,
   "line": "tips"
  },
  {
   "w": "and",
   "s": 72.507,
   "e": 72.567,
   "line": "tips"
  },
  {
   "w": "watch",
   "s": 72.567,
   "e": 72.827,
   "line": "tips"
  },
  {
   "w": "for",
   "s": 72.827,
   "e": 73.047,
   "line": "tips"
  },
  {
   "w": "a",
   "s": 73.047,
   "e": 73.147,
   "line": "tips"
  },
  {
   "w": "herd.",
   "s": 73.147,
   "e": 73.307,
   "line": "tips"
  },
  {
   "w": "Two",
   "s": 73.898,
   "e": 74.058,
   "line": "twist"
  },
  {
   "w": "servers",
   "s": 74.058,
   "e": 74.498,
   "line": "twist"
  },
  {
   "w": "race",
   "s": 74.498,
   "e": 74.778,
   "line": "twist"
  },
  {
   "w": "to",
   "s": 74.778,
   "e": 75.018,
   "line": "twist"
  },
  {
   "w": "cache",
   "s": 75.018,
   "e": 75.258,
   "line": "twist"
  },
  {
   "w": "a",
   "s": 75.258,
   "e": 75.358,
   "line": "twist"
  },
  {
   "w": "post.",
   "s": 75.358,
   "e": 75.678,
   "line": "twist"
  },
  {
   "w": "The",
   "s": 76.058,
   "e": 76.258,
   "line": "twist"
  },
  {
   "w": "slower",
   "s": 76.258,
   "e": 76.558,
   "line": "twist"
  },
  {
   "w": "one",
   "s": 76.558,
   "e": 76.818,
   "line": "twist"
  },
  {
   "w": "writes",
   "s": 76.818,
   "e": 77.098,
   "line": "twist"
  },
  {
   "w": "old",
   "s": 77.098,
   "e": 77.418,
   "line": "twist"
  },
  {
   "w": "data",
   "s": 77.418,
   "e": 77.658,
   "line": "twist"
  },
  {
   "w": "last.",
   "s": 77.658,
   "e": 78.138,
   "line": "twist"
  },
  {
   "w": "What",
   "s": 78.478,
   "e": 78.638,
   "line": "twist"
  },
  {
   "w": "stops",
   "s": 78.638,
   "e": 78.938,
   "line": "twist"
  },
  {
   "w": "it?",
   "s": 78.938,
   "e": 79.238,
   "line": "twist"
  },
  {
   "w": "Tell",
   "s": 79.518,
   "e": 79.698,
   "line": "twist"
  },
  {
   "w": "me",
   "s": 79.698,
   "e": 79.838,
   "line": "twist"
  },
  {
   "w": "in",
   "s": 79.838,
   "e": 79.938,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 79.938,
   "e": 79.998,
   "line": "twist"
  },
  {
   "w": "comments.",
   "s": 79.998,
   "e": 80.258,
   "line": "twist"
  }
 ]
};
