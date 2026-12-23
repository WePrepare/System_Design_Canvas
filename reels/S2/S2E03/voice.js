window.VOICE = {
 "total": 80.608,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 5.165,
   "text": "You're logged in. Your taps land on different servers. None asks you to log in again."
  },
  {
   "id": "ask",
   "start": 5.465,
   "end": 8.081,
   "text": "Your interviewer asks: how do you scale the app tier?"
  },
  {
   "id": "you",
   "start": 8.331,
   "end": 12.721,
   "text": "You say: keep each session in one server's memory, and send the user back there."
  },
  {
   "id": "slip",
   "start": 13.021,
   "end": 18.017,
   "text": "Sticky sessions. Sounds fine, until that server dies. Everyone on it is logged out."
  },
  {
   "id": "glue",
   "start": 18.317,
   "end": 21.044,
   "text": "Users glued to servers? Load can't even out."
  },
  {
   "id": "name",
   "start": 21.394,
   "end": 23.261,
   "text": "The fix: keep the state somewhere else."
  },
  {
   "id": "store",
   "start": 23.511,
   "end": 29.484,
   "text": "Servers keep nothing about you between requests. Sessions go to a shared store. Any server can answer."
  },
  {
   "id": "ig",
   "start": 29.834,
   "end": 34.733,
   "text": "Instagram, 2011: its app servers grew from just a few to over 25."
  },
  {
   "id": "easy",
   "start": 34.983,
   "end": 38.777,
   "text": "Easy, the post says, because they're stateless. Sessions lived in Redis."
  },
  {
   "id": "come",
   "start": 39.127,
   "end": 42.123,
   "text": "But in the cloud, servers come and go. Who keeps track?"
  },
  {
   "id": "eureka",
   "start": 42.423,
   "end": 47.857,
   "text": "Netflix's Eureka: each service registers, then sends a heartbeat every 30 seconds."
  },
  {
   "id": "gone",
   "start": 48.107,
   "end": 51.106,
   "text": "Stop renewing, and it's removed in about 90 seconds."
  },
  {
   "id": "cache",
   "start": 51.406,
   "end": 56.324,
   "text": "Clients cache the list, so they work reasonably well even with every Eureka server down."
  },
  {
   "id": "cost",
   "start": 56.724,
   "end": 63.551,
   "text": "The cost? An extra hop to Redis. And Redis becomes critical: Instagram ran it in master-replica pairs."
  },
  {
   "id": "stale",
   "start": 63.851,
   "end": 66.556,
   "text": "Clients may also briefly try a server that's gone."
  },
  {
   "id": "intv",
   "start": 66.956,
   "end": 73.496,
   "text": "In your interview: stateless servers, sessions in Redis or signed tokens, health checks, and how servers are found."
  },
  {
   "id": "turn",
   "start": 73.896,
   "end": 79.208,
   "text": "Put the session in a signed token instead. Now how do you log someone out? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "You're",
   "s": 0.4,
   "e": 0.56,
   "line": "hook"
  },
  {
   "w": "logged",
   "s": 0.56,
   "e": 0.84,
   "line": "hook"
  },
  {
   "w": "in.",
   "s": 0.84,
   "e": 1.1,
   "line": "hook"
  },
  {
   "w": "Your",
   "s": 1.44,
   "e": 1.54,
   "line": "hook"
  },
  {
   "w": "taps",
   "s": 1.54,
   "e": 1.88,
   "line": "hook"
  },
  {
   "w": "land",
   "s": 1.88,
   "e": 2.14,
   "line": "hook"
  },
  {
   "w": "on",
   "s": 2.14,
   "e": 2.3,
   "line": "hook"
  },
  {
   "w": "different",
   "s": 2.3,
   "e": 2.52,
   "line": "hook"
  },
  {
   "w": "servers.",
   "s": 2.52,
   "e": 2.94,
   "line": "hook"
  },
  {
   "w": "None",
   "s": 3.5,
   "e": 3.72,
   "line": "hook"
  },
  {
   "w": "asks",
   "s": 3.72,
   "e": 4.06,
   "line": "hook"
  },
  {
   "w": "you",
   "s": 4.06,
   "e": 4.24,
   "line": "hook"
  },
  {
   "w": "to",
   "s": 4.24,
   "e": 4.32,
   "line": "hook"
  },
  {
   "w": "log",
   "s": 4.32,
   "e": 4.56,
   "line": "hook"
  },
  {
   "w": "in",
   "s": 4.56,
   "e": 4.74,
   "line": "hook"
  },
  {
   "w": "again.",
   "s": 4.74,
   "e": 4.94,
   "line": "hook"
  },
  {
   "w": "Your",
   "s": 5.465,
   "e": 5.605,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 5.605,
   "e": 6.085,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 6.085,
   "e": 6.385,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 6.385,
   "e": 6.865,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 6.865,
   "e": 6.985,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 6.985,
   "e": 7.065,
   "line": "ask"
  },
  {
   "w": "scale",
   "s": 7.065,
   "e": 7.265,
   "line": "ask"
  },
  {
   "w": "the",
   "s": 7.265,
   "e": 7.445,
   "line": "ask"
  },
  {
   "w": "app",
   "s": 7.445,
   "e": 7.665,
   "line": "ask"
  },
  {
   "w": "tier?",
   "s": 7.665,
   "e": 7.825,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 8.331,
   "e": 8.431,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 8.431,
   "e": 8.671,
   "line": "you"
  },
  {
   "w": "keep",
   "s": 8.671,
   "e": 9.091,
   "line": "you"
  },
  {
   "w": "each",
   "s": 9.091,
   "e": 9.371,
   "line": "you"
  },
  {
   "w": "session",
   "s": 9.371,
   "e": 9.711,
   "line": "you"
  },
  {
   "w": "in",
   "s": 9.711,
   "e": 9.931,
   "line": "you"
  },
  {
   "w": "one",
   "s": 9.931,
   "e": 10.111,
   "line": "you"
  },
  {
   "w": "server's",
   "s": 10.111,
   "e": 10.611,
   "line": "you"
  },
  {
   "w": "memory,",
   "s": 10.611,
   "e": 10.931,
   "line": "you"
  },
  {
   "w": "and",
   "s": 11.251,
   "e": 11.451,
   "line": "you"
  },
  {
   "w": "send",
   "s": 11.451,
   "e": 11.671,
   "line": "you"
  },
  {
   "w": "the",
   "s": 11.671,
   "e": 11.811,
   "line": "you"
  },
  {
   "w": "user",
   "s": 11.811,
   "e": 11.991,
   "line": "you"
  },
  {
   "w": "back",
   "s": 11.991,
   "e": 12.311,
   "line": "you"
  },
  {
   "w": "there.",
   "s": 12.311,
   "e": 12.571,
   "line": "you"
  },
  {
   "w": "Sticky",
   "s": 13.021,
   "e": 13.301,
   "line": "slip"
  },
  {
   "w": "sessions.",
   "s": 13.301,
   "e": 13.641,
   "line": "slip"
  },
  {
   "w": "Sounds",
   "s": 14.121,
   "e": 14.401,
   "line": "slip"
  },
  {
   "w": "fine,",
   "s": 14.401,
   "e": 14.781,
   "line": "slip"
  },
  {
   "w": "until",
   "s": 14.941,
   "e": 15.101,
   "line": "slip"
  },
  {
   "w": "that",
   "s": 15.101,
   "e": 15.341,
   "line": "slip"
  },
  {
   "w": "server",
   "s": 15.341,
   "e": 15.621,
   "line": "slip"
  },
  {
   "w": "dies.",
   "s": 15.621,
   "e": 16.001,
   "line": "slip"
  },
  {
   "w": "Everyone",
   "s": 16.421,
   "e": 16.821,
   "line": "slip"
  },
  {
   "w": "on",
   "s": 16.821,
   "e": 17.141,
   "line": "slip"
  },
  {
   "w": "it",
   "s": 17.141,
   "e": 17.241,
   "line": "slip"
  },
  {
   "w": "is",
   "s": 17.241,
   "e": 17.341,
   "line": "slip"
  },
  {
   "w": "logged",
   "s": 17.341,
   "e": 17.581,
   "line": "slip"
  },
  {
   "w": "out.",
   "s": 17.581,
   "e": 17.821,
   "line": "slip"
  },
  {
   "w": "Users",
   "s": 18.317,
   "e": 18.577,
   "line": "glue"
  },
  {
   "w": "glued",
   "s": 18.577,
   "e": 18.897,
   "line": "glue"
  },
  {
   "w": "to",
   "s": 18.897,
   "e": 19.097,
   "line": "glue"
  },
  {
   "w": "servers?",
   "s": 19.097,
   "e": 19.477,
   "line": "glue"
  },
  {
   "w": "Load",
   "s": 19.957,
   "e": 20.097,
   "line": "glue"
  },
  {
   "w": "can't",
   "s": 20.097,
   "e": 20.477,
   "line": "glue"
  },
  {
   "w": "even",
   "s": 20.477,
   "e": 20.577,
   "line": "glue"
  },
  {
   "w": "out.",
   "s": 20.577,
   "e": 20.837,
   "line": "glue"
  },
  {
   "w": "The",
   "s": 21.394,
   "e": 21.494,
   "line": "name"
  },
  {
   "w": "fix:",
   "s": 21.494,
   "e": 21.754,
   "line": "name"
  },
  {
   "w": "keep",
   "s": 21.994,
   "e": 22.134,
   "line": "name"
  },
  {
   "w": "the",
   "s": 22.134,
   "e": 22.274,
   "line": "name"
  },
  {
   "w": "state",
   "s": 22.274,
   "e": 22.494,
   "line": "name"
  },
  {
   "w": "somewhere",
   "s": 22.494,
   "e": 22.794,
   "line": "name"
  },
  {
   "w": "else.",
   "s": 22.794,
   "e": 23.034,
   "line": "name"
  },
  {
   "w": "Servers",
   "s": 23.511,
   "e": 23.891,
   "line": "store"
  },
  {
   "w": "keep",
   "s": 23.891,
   "e": 24.131,
   "line": "store"
  },
  {
   "w": "nothing",
   "s": 24.131,
   "e": 24.411,
   "line": "store"
  },
  {
   "w": "about",
   "s": 24.411,
   "e": 24.711,
   "line": "store"
  },
  {
   "w": "you",
   "s": 24.711,
   "e": 24.911,
   "line": "store"
  },
  {
   "w": "between",
   "s": 24.911,
   "e": 25.151,
   "line": "store"
  },
  {
   "w": "requests.",
   "s": 25.151,
   "e": 25.591,
   "line": "store"
  },
  {
   "w": "Sessions",
   "s": 26.191,
   "e": 26.751,
   "line": "store"
  },
  {
   "w": "go",
   "s": 26.751,
   "e": 27.031,
   "line": "store"
  },
  {
   "w": "to",
   "s": 27.031,
   "e": 27.171,
   "line": "store"
  },
  {
   "w": "a",
   "s": 27.171,
   "e": 27.291,
   "line": "store"
  },
  {
   "w": "shared",
   "s": 27.291,
   "e": 27.531,
   "line": "store"
  },
  {
   "w": "store.",
   "s": 27.531,
   "e": 27.851,
   "line": "store"
  },
  {
   "w": "Any",
   "s": 28.231,
   "e": 28.411,
   "line": "store"
  },
  {
   "w": "server",
   "s": 28.411,
   "e": 28.731,
   "line": "store"
  },
  {
   "w": "can",
   "s": 28.731,
   "e": 28.951,
   "line": "store"
  },
  {
   "w": "answer.",
   "s": 28.951,
   "e": 29.231,
   "line": "store"
  },
  {
   "w": "Instagram,",
   "s": 29.834,
   "e": 30.274,
   "line": "ig"
  },
  {
   "w": "2011:",
   "s": 30.614,
   "e": 31.154,
   "line": "ig"
  },
  {
   "w": "its",
   "s": 31.874,
   "e": 31.954,
   "line": "ig"
  },
  {
   "w": "app",
   "s": 31.954,
   "e": 32.174,
   "line": "ig"
  },
  {
   "w": "servers",
   "s": 32.174,
   "e": 32.514,
   "line": "ig"
  },
  {
   "w": "grew",
   "s": 32.514,
   "e": 32.834,
   "line": "ig"
  },
  {
   "w": "from",
   "s": 32.834,
   "e": 33.054,
   "line": "ig"
  },
  {
   "w": "just",
   "s": 33.054,
   "e": 33.214,
   "line": "ig"
  },
  {
   "w": "a",
   "s": 33.214,
   "e": 33.354,
   "line": "ig"
  },
  {
   "w": "few",
   "s": 33.354,
   "e": 33.554,
   "line": "ig"
  },
  {
   "w": "to",
   "s": 33.554,
   "e": 33.734,
   "line": "ig"
  },
  {
   "w": "over",
   "s": 33.734,
   "e": 33.934,
   "line": "ig"
  },
  {
   "w": "25.",
   "s": 33.934,
   "e": 34.294,
   "line": "ig"
  },
  {
   "w": "Easy,",
   "s": 34.983,
   "e": 35.163,
   "line": "easy"
  },
  {
   "w": "the",
   "s": 35.163,
   "e": 35.383,
   "line": "easy"
  },
  {
   "w": "post",
   "s": 35.383,
   "e": 35.603,
   "line": "easy"
  },
  {
   "w": "says,",
   "s": 35.603,
   "e": 35.903,
   "line": "easy"
  },
  {
   "w": "because",
   "s": 36.023,
   "e": 36.163,
   "line": "easy"
  },
  {
   "w": "they're",
   "s": 36.163,
   "e": 36.403,
   "line": "easy"
  },
  {
   "w": "stateless.",
   "s": 36.403,
   "e": 36.903,
   "line": "easy"
  },
  {
   "w": "Sessions",
   "s": 37.323,
   "e": 37.783,
   "line": "easy"
  },
  {
   "w": "lived",
   "s": 37.783,
   "e": 38.063,
   "line": "easy"
  },
  {
   "w": "in",
   "s": 38.063,
   "e": 38.263,
   "line": "easy"
  },
  {
   "w": "Redis.",
   "s": 38.263,
   "e": 38.623,
   "line": "easy"
  },
  {
   "w": "But",
   "s": 39.127,
   "e": 39.227,
   "line": "come"
  },
  {
   "w": "in",
   "s": 39.227,
   "e": 39.307,
   "line": "come"
  },
  {
   "w": "the",
   "s": 39.307,
   "e": 39.387,
   "line": "come"
  },
  {
   "w": "cloud,",
   "s": 39.387,
   "e": 39.747,
   "line": "come"
  },
  {
   "w": "servers",
   "s": 39.927,
   "e": 40.187,
   "line": "come"
  },
  {
   "w": "come",
   "s": 40.187,
   "e": 40.467,
   "line": "come"
  },
  {
   "w": "and",
   "s": 40.467,
   "e": 40.567,
   "line": "come"
  },
  {
   "w": "go.",
   "s": 40.567,
   "e": 40.807,
   "line": "come"
  },
  {
   "w": "Who",
   "s": 41.267,
   "e": 41.347,
   "line": "come"
  },
  {
   "w": "keeps",
   "s": 41.347,
   "e": 41.527,
   "line": "come"
  },
  {
   "w": "track?",
   "s": 41.527,
   "e": 41.887,
   "line": "come"
  },
  {
   "w": "Netflix's",
   "s": 42.423,
   "e": 43.063,
   "line": "eureka"
  },
  {
   "w": "Eureka:",
   "s": 43.063,
   "e": 43.543,
   "line": "eureka"
  },
  {
   "w": "each",
   "s": 44.063,
   "e": 44.243,
   "line": "eureka"
  },
  {
   "w": "service",
   "s": 44.243,
   "e": 44.563,
   "line": "eureka"
  },
  {
   "w": "registers,",
   "s": 44.563,
   "e": 44.963,
   "line": "eureka"
  },
  {
   "w": "then",
   "s": 44.963,
   "e": 45.763,
   "line": "eureka"
  },
  {
   "w": "sends",
   "s": 45.763,
   "e": 45.963,
   "line": "eureka"
  },
  {
   "w": "a",
   "s": 45.963,
   "e": 46.103,
   "line": "eureka"
  },
  {
   "w": "heartbeat",
   "s": 46.103,
   "e": 46.443,
   "line": "eureka"
  },
  {
   "w": "every",
   "s": 46.443,
   "e": 46.863,
   "line": "eureka"
  },
  {
   "w": "30",
   "s": 46.863,
   "e": 47.223,
   "line": "eureka"
  },
  {
   "w": "seconds.",
   "s": 47.223,
   "e": 47.563,
   "line": "eureka"
  },
  {
   "w": "Stop",
   "s": 48.107,
   "e": 48.367,
   "line": "gone"
  },
  {
   "w": "renewing,",
   "s": 48.367,
   "e": 49.027,
   "line": "gone"
  },
  {
   "w": "and",
   "s": 49.227,
   "e": 49.327,
   "line": "gone"
  },
  {
   "w": "it's",
   "s": 49.327,
   "e": 49.487,
   "line": "gone"
  },
  {
   "w": "removed",
   "s": 49.487,
   "e": 49.807,
   "line": "gone"
  },
  {
   "w": "in",
   "s": 49.807,
   "e": 50.027,
   "line": "gone"
  },
  {
   "w": "about",
   "s": 50.027,
   "e": 50.167,
   "line": "gone"
  },
  {
   "w": "90",
   "s": 50.167,
   "e": 50.467,
   "line": "gone"
  },
  {
   "w": "seconds.",
   "s": 50.467,
   "e": 50.827,
   "line": "gone"
  },
  {
   "w": "Clients",
   "s": 51.406,
   "e": 51.766,
   "line": "cache"
  },
  {
   "w": "cache",
   "s": 51.766,
   "e": 52.006,
   "line": "cache"
  },
  {
   "w": "the",
   "s": 52.006,
   "e": 52.246,
   "line": "cache"
  },
  {
   "w": "list,",
   "s": 52.246,
   "e": 52.506,
   "line": "cache"
  },
  {
   "w": "so",
   "s": 52.886,
   "e": 53.026,
   "line": "cache"
  },
  {
   "w": "they",
   "s": 53.026,
   "e": 53.146,
   "line": "cache"
  },
  {
   "w": "work",
   "s": 53.146,
   "e": 53.326,
   "line": "cache"
  },
  {
   "w": "reasonably",
   "s": 53.326,
   "e": 53.766,
   "line": "cache"
  },
  {
   "w": "well",
   "s": 53.766,
   "e": 54.146,
   "line": "cache"
  },
  {
   "w": "even",
   "s": 54.146,
   "e": 54.526,
   "line": "cache"
  },
  {
   "w": "with",
   "s": 54.526,
   "e": 54.786,
   "line": "cache"
  },
  {
   "w": "every",
   "s": 54.786,
   "e": 55.046,
   "line": "cache"
  },
  {
   "w": "Eureka",
   "s": 55.046,
   "e": 55.506,
   "line": "cache"
  },
  {
   "w": "server",
   "s": 55.506,
   "e": 55.786,
   "line": "cache"
  },
  {
   "w": "down.",
   "s": 55.786,
   "e": 56.106,
   "line": "cache"
  },
  {
   "w": "The",
   "s": 56.724,
   "e": 56.824,
   "line": "cost"
  },
  {
   "w": "cost?",
   "s": 56.824,
   "e": 57.204,
   "line": "cost"
  },
  {
   "w": "An",
   "s": 57.424,
   "e": 57.474,
   "line": "cost"
  },
  {
   "w": "extra",
   "s": 57.464,
   "e": 57.844,
   "line": "cost"
  },
  {
   "w": "hop",
   "s": 57.844,
   "e": 58.104,
   "line": "cost"
  },
  {
   "w": "to",
   "s": 58.104,
   "e": 58.304,
   "line": "cost"
  },
  {
   "w": "Redis.",
   "s": 58.304,
   "e": 58.684,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 59.024,
   "e": 59.244,
   "line": "cost"
  },
  {
   "w": "Redis",
   "s": 59.244,
   "e": 59.624,
   "line": "cost"
  },
  {
   "w": "becomes",
   "s": 59.624,
   "e": 59.884,
   "line": "cost"
  },
  {
   "w": "critical:",
   "s": 59.884,
   "e": 60.324,
   "line": "cost"
  },
  {
   "w": "Instagram",
   "s": 60.784,
   "e": 61.224,
   "line": "cost"
  },
  {
   "w": "ran",
   "s": 61.224,
   "e": 61.684,
   "line": "cost"
  },
  {
   "w": "it",
   "s": 61.684,
   "e": 61.964,
   "line": "cost"
  },
  {
   "w": "in",
   "s": 61.964,
   "e": 62.204,
   "line": "cost"
  },
  {
   "w": "master-replica",
   "s": 62.204,
   "e": 62.964,
   "line": "cost"
  },
  {
   "w": "pairs.",
   "s": 62.964,
   "e": 63.204,
   "line": "cost"
  },
  {
   "w": "Clients",
   "s": 63.851,
   "e": 64.231,
   "line": "stale"
  },
  {
   "w": "may",
   "s": 64.231,
   "e": 64.391,
   "line": "stale"
  },
  {
   "w": "also",
   "s": 64.391,
   "e": 64.611,
   "line": "stale"
  },
  {
   "w": "briefly",
   "s": 64.611,
   "e": 64.931,
   "line": "stale"
  },
  {
   "w": "try",
   "s": 64.931,
   "e": 65.371,
   "line": "stale"
  },
  {
   "w": "a",
   "s": 65.371,
   "e": 65.471,
   "line": "stale"
  },
  {
   "w": "server",
   "s": 65.471,
   "e": 65.751,
   "line": "stale"
  },
  {
   "w": "that's",
   "s": 65.751,
   "e": 66.111,
   "line": "stale"
  },
  {
   "w": "gone.",
   "s": 66.111,
   "e": 66.331,
   "line": "stale"
  },
  {
   "w": "In",
   "s": 66.956,
   "e": 67.056,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 67.056,
   "e": 67.156,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 67.156,
   "e": 67.496,
   "line": "intv"
  },
  {
   "w": "stateless",
   "s": 67.936,
   "e": 68.396,
   "line": "intv"
  },
  {
   "w": "servers,",
   "s": 68.396,
   "e": 68.756,
   "line": "intv"
  },
  {
   "w": "sessions",
   "s": 69.176,
   "e": 69.456,
   "line": "intv"
  },
  {
   "w": "in",
   "s": 69.456,
   "e": 69.776,
   "line": "intv"
  },
  {
   "w": "Redis",
   "s": 69.776,
   "e": 70.176,
   "line": "intv"
  },
  {
   "w": "or",
   "s": 70.176,
   "e": 70.356,
   "line": "intv"
  },
  {
   "w": "signed",
   "s": 70.356,
   "e": 70.616,
   "line": "intv"
  },
  {
   "w": "tokens,",
   "s": 70.616,
   "e": 71.216,
   "line": "intv"
  },
  {
   "w": "health",
   "s": 71.396,
   "e": 71.556,
   "line": "intv"
  },
  {
   "w": "checks,",
   "s": 71.556,
   "e": 71.896,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 72.196,
   "e": 72.256,
   "line": "intv"
  },
  {
   "w": "how",
   "s": 72.256,
   "e": 72.436,
   "line": "intv"
  },
  {
   "w": "servers",
   "s": 72.436,
   "e": 72.816,
   "line": "intv"
  },
  {
   "w": "are",
   "s": 72.816,
   "e": 73.036,
   "line": "intv"
  },
  {
   "w": "found.",
   "s": 73.036,
   "e": 73.296,
   "line": "intv"
  },
  {
   "w": "Put",
   "s": 73.896,
   "e": 73.996,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 73.996,
   "e": 74.136,
   "line": "turn"
  },
  {
   "w": "session",
   "s": 74.136,
   "e": 74.436,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 74.436,
   "e": 74.616,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 74.616,
   "e": 74.736,
   "line": "turn"
  },
  {
   "w": "signed",
   "s": 74.736,
   "e": 74.976,
   "line": "turn"
  },
  {
   "w": "token",
   "s": 74.976,
   "e": 75.496,
   "line": "turn"
  },
  {
   "w": "instead.",
   "s": 75.496,
   "e": 75.836,
   "line": "turn"
  },
  {
   "w": "Now",
   "s": 76.376,
   "e": 76.636,
   "line": "turn"
  },
  {
   "w": "how",
   "s": 76.636,
   "e": 76.856,
   "line": "turn"
  },
  {
   "w": "do",
   "s": 76.856,
   "e": 76.976,
   "line": "turn"
  },
  {
   "w": "you",
   "s": 76.976,
   "e": 77.076,
   "line": "turn"
  },
  {
   "w": "log",
   "s": 77.076,
   "e": 77.296,
   "line": "turn"
  },
  {
   "w": "someone",
   "s": 77.296,
   "e": 77.576,
   "line": "turn"
  },
  {
   "w": "out?",
   "s": 77.576,
   "e": 77.776,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 78.116,
   "e": 78.276,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 78.276,
   "e": 78.416,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 78.416,
   "e": 78.516,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 78.516,
   "e": 78.576,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 78.576,
   "e": 78.856,
   "line": "turn"
  }
 ]
};
