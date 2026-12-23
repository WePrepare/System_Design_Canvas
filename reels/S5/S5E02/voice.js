window.VOICE = {
 "total": 89.139,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 4.094,
   "text": "A server slows down. Calls fail. Every client tries again."
  },
  {
   "id": "hook2",
   "start": 4.344,
   "end": 8.977,
   "text": "Now it gets its normal load plus every retry, all at once. It falls over."
  },
  {
   "id": "ask",
   "start": 9.327,
   "end": 12.831,
   "text": "The interviewer asks: a call to another service fails. Now what?"
  },
  {
   "id": "you",
   "start": 13.081,
   "end": 18.934,
   "text": "You say: retry at once, and wait as long as it takes. Sounds right. Here's where the round slips away."
  },
  {
   "id": "stack",
   "start": 19.284,
   "end": 23.713,
   "text": "Amazon's Builders' Library: five layers, each retrying three times."
  },
  {
   "id": "mult",
   "start": 23.913,
   "end": 30.369,
   "text": "The database starts failing, and its load goes up 243 times. Unlikely to ever recover."
  },
  {
   "id": "waves",
   "start": 30.669,
   "end": 34.751,
   "text": "And when clients all retry at the same moment, the retries come in waves."
  },
  {
   "id": "name",
   "start": 35.051,
   "end": 38.634,
   "text": "Amazon's fix: timeouts, retries, and backoff with jitter."
  },
  {
   "id": "tmo",
   "start": 38.934,
   "end": 45.001,
   "text": "Give every remote call a timeout, picked from latency: say, 0.1% false timeouts."
  },
  {
   "id": "one",
   "start": 45.301,
   "end": 50.603,
   "text": "Retry at one layer, not all five. Back off: wait longer after each failure, up to a cap."
  },
  {
   "id": "sim",
   "start": 50.903,
   "end": 56.202,
   "text": "AWS simulated it. Backoff alone helped a little. Calls still came in clusters."
  },
  {
   "id": "jit",
   "start": 56.452,
   "end": 61.294,
   "text": "Add jitter, a random part of each wait, and spikes spread to a nearly constant rate."
  },
  {
   "id": "res",
   "start": 61.594,
   "end": 65.83,
   "text": "For 100 clients updating one row, jitter cut calls by more than half."
  },
  {
   "id": "cost1",
   "start": 66.18,
   "end": 69.644,
   "text": "The cost: some calls succeed later. And timeouts are a guess."
  },
  {
   "id": "cost2",
   "start": 69.844,
   "end": 73.897,
   "text": "Too low, and small backend latency can turn into a complete outage."
  },
  {
   "id": "iyi",
   "start": 74.247,
   "end": 80.187,
   "text": "In your interview: time out every call. Retry idempotent calls at one layer. Back off, with jitter."
  },
  {
   "id": "turn1",
   "start": 80.537,
   "end": 84.845,
   "text": "Your turn. Every server runs a cleanup job at midnight. No retries."
  },
  {
   "id": "turn2",
   "start": 85.145,
   "end": 87.539,
   "text": "Does it still need jitter? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "A",
   "s": 0.4,
   "e": 0.5,
   "line": "hook1"
  },
  {
   "w": "server",
   "s": 0.5,
   "e": 0.76,
   "line": "hook1"
  },
  {
   "w": "slows",
   "s": 0.76,
   "e": 1.08,
   "line": "hook1"
  },
  {
   "w": "down.",
   "s": 1.08,
   "e": 1.5,
   "line": "hook1"
  },
  {
   "w": "Calls",
   "s": 1.9,
   "e": 2.2,
   "line": "hook1"
  },
  {
   "w": "fail.",
   "s": 2.2,
   "e": 2.38,
   "line": "hook1"
  },
  {
   "w": "Every",
   "s": 2.74,
   "e": 2.96,
   "line": "hook1"
  },
  {
   "w": "client",
   "s": 2.96,
   "e": 3.32,
   "line": "hook1"
  },
  {
   "w": "tries",
   "s": 3.32,
   "e": 3.58,
   "line": "hook1"
  },
  {
   "w": "again.",
   "s": 3.58,
   "e": 3.88,
   "line": "hook1"
  },
  {
   "w": "Now",
   "s": 4.344,
   "e": 4.544,
   "line": "hook2"
  },
  {
   "w": "it",
   "s": 4.544,
   "e": 4.724,
   "line": "hook2"
  },
  {
   "w": "gets",
   "s": 4.724,
   "e": 4.924,
   "line": "hook2"
  },
  {
   "w": "its",
   "s": 4.924,
   "e": 5.104,
   "line": "hook2"
  },
  {
   "w": "normal",
   "s": 5.104,
   "e": 5.424,
   "line": "hook2"
  },
  {
   "w": "load",
   "s": 5.424,
   "e": 5.784,
   "line": "hook2"
  },
  {
   "w": "plus",
   "s": 5.784,
   "e": 6.024,
   "line": "hook2"
  },
  {
   "w": "every",
   "s": 6.024,
   "e": 6.384,
   "line": "hook2"
  },
  {
   "w": "retry,",
   "s": 6.384,
   "e": 6.884,
   "line": "hook2"
  },
  {
   "w": "all",
   "s": 7.044,
   "e": 7.224,
   "line": "hook2"
  },
  {
   "w": "at",
   "s": 7.224,
   "e": 7.364,
   "line": "hook2"
  },
  {
   "w": "once.",
   "s": 7.364,
   "e": 7.604,
   "line": "hook2"
  },
  {
   "w": "It",
   "s": 8.124,
   "e": 8.244,
   "line": "hook2"
  },
  {
   "w": "falls",
   "s": 8.244,
   "e": 8.464,
   "line": "hook2"
  },
  {
   "w": "over.",
   "s": 8.464,
   "e": 8.744,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 9.327,
   "e": 9.427,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 9.427,
   "e": 9.907,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 9.907,
   "e": 10.187,
   "line": "ask"
  },
  {
   "w": "a",
   "s": 10.187,
   "e": 10.527,
   "line": "ask"
  },
  {
   "w": "call",
   "s": 10.527,
   "e": 10.747,
   "line": "ask"
  },
  {
   "w": "to",
   "s": 10.747,
   "e": 10.887,
   "line": "ask"
  },
  {
   "w": "another",
   "s": 10.887,
   "e": 11.107,
   "line": "ask"
  },
  {
   "w": "service",
   "s": 11.107,
   "e": 11.467,
   "line": "ask"
  },
  {
   "w": "fails.",
   "s": 11.467,
   "e": 11.827,
   "line": "ask"
  },
  {
   "w": "Now",
   "s": 12.187,
   "e": 12.467,
   "line": "ask"
  },
  {
   "w": "what?",
   "s": 12.467,
   "e": 12.687,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 13.081,
   "e": 13.201,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 13.201,
   "e": 13.421,
   "line": "you"
  },
  {
   "w": "retry",
   "s": 13.421,
   "e": 14.001,
   "line": "you"
  },
  {
   "w": "at",
   "s": 14.001,
   "e": 14.161,
   "line": "you"
  },
  {
   "w": "once,",
   "s": 14.161,
   "e": 14.421,
   "line": "you"
  },
  {
   "w": "and",
   "s": 14.601,
   "e": 14.661,
   "line": "you"
  },
  {
   "w": "wait",
   "s": 14.661,
   "e": 14.881,
   "line": "you"
  },
  {
   "w": "as",
   "s": 14.881,
   "e": 15.081,
   "line": "you"
  },
  {
   "w": "long",
   "s": 15.081,
   "e": 15.281,
   "line": "you"
  },
  {
   "w": "as",
   "s": 15.281,
   "e": 15.421,
   "line": "you"
  },
  {
   "w": "it",
   "s": 15.421,
   "e": 15.541,
   "line": "you"
  },
  {
   "w": "takes.",
   "s": 15.541,
   "e": 15.881,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 16.261,
   "e": 16.601,
   "line": "you"
  },
  {
   "w": "right.",
   "s": 16.601,
   "e": 16.861,
   "line": "you"
  },
  {
   "w": "Here's",
   "s": 17.261,
   "e": 17.601,
   "line": "you"
  },
  {
   "w": "where",
   "s": 17.601,
   "e": 17.701,
   "line": "you"
  },
  {
   "w": "the",
   "s": 17.701,
   "e": 17.781,
   "line": "you"
  },
  {
   "w": "round",
   "s": 17.781,
   "e": 18.041,
   "line": "you"
  },
  {
   "w": "slips",
   "s": 18.041,
   "e": 18.381,
   "line": "you"
  },
  {
   "w": "away.",
   "s": 18.381,
   "e": 18.661,
   "line": "you"
  },
  {
   "w": "Amazon's",
   "s": 19.284,
   "e": 19.924,
   "line": "stack"
  },
  {
   "w": "Builders'",
   "s": 19.924,
   "e": 20.284,
   "line": "stack"
  },
  {
   "w": "Library:",
   "s": 20.384,
   "e": 20.684,
   "line": "stack"
  },
  {
   "w": "five",
   "s": 21.124,
   "e": 21.404,
   "line": "stack"
  },
  {
   "w": "layers,",
   "s": 21.404,
   "e": 21.824,
   "line": "stack"
  },
  {
   "w": "each",
   "s": 22.124,
   "e": 22.344,
   "line": "stack"
  },
  {
   "w": "retrying",
   "s": 22.344,
   "e": 22.804,
   "line": "stack"
  },
  {
   "w": "three",
   "s": 22.804,
   "e": 23.124,
   "line": "stack"
  },
  {
   "w": "times.",
   "s": 23.124,
   "e": 23.524,
   "line": "stack"
  },
  {
   "w": "The",
   "s": 23.913,
   "e": 23.993,
   "line": "mult"
  },
  {
   "w": "database",
   "s": 23.993,
   "e": 24.353,
   "line": "mult"
  },
  {
   "w": "starts",
   "s": 24.353,
   "e": 24.793,
   "line": "mult"
  },
  {
   "w": "failing,",
   "s": 24.793,
   "e": 25.213,
   "line": "mult"
  },
  {
   "w": "and",
   "s": 25.493,
   "e": 25.733,
   "line": "mult"
  },
  {
   "w": "its",
   "s": 25.733,
   "e": 25.873,
   "line": "mult"
  },
  {
   "w": "load",
   "s": 25.873,
   "e": 26.133,
   "line": "mult"
  },
  {
   "w": "goes",
   "s": 26.133,
   "e": 26.373,
   "line": "mult"
  },
  {
   "w": "up",
   "s": 26.373,
   "e": 26.533,
   "line": "mult"
  },
  {
   "w": "243",
   "s": 26.533,
   "e": 27.713,
   "line": "mult"
  },
  {
   "w": "times.",
   "s": 27.713,
   "e": 28.213,
   "line": "mult"
  },
  {
   "w": "Unlikely",
   "s": 28.813,
   "e": 29.353,
   "line": "mult"
  },
  {
   "w": "to",
   "s": 29.353,
   "e": 29.513,
   "line": "mult"
  },
  {
   "w": "ever",
   "s": 29.513,
   "e": 29.713,
   "line": "mult"
  },
  {
   "w": "recover.",
   "s": 29.713,
   "e": 30.093,
   "line": "mult"
  },
  {
   "w": "And",
   "s": 30.669,
   "e": 30.769,
   "line": "waves"
  },
  {
   "w": "when",
   "s": 30.769,
   "e": 30.889,
   "line": "waves"
  },
  {
   "w": "clients",
   "s": 30.889,
   "e": 31.309,
   "line": "waves"
  },
  {
   "w": "all",
   "s": 31.309,
   "e": 31.569,
   "line": "waves"
  },
  {
   "w": "retry",
   "s": 31.569,
   "e": 32.029,
   "line": "waves"
  },
  {
   "w": "at",
   "s": 32.029,
   "e": 32.169,
   "line": "waves"
  },
  {
   "w": "the",
   "s": 32.169,
   "e": 32.269,
   "line": "waves"
  },
  {
   "w": "same",
   "s": 32.269,
   "e": 32.469,
   "line": "waves"
  },
  {
   "w": "moment,",
   "s": 32.469,
   "e": 32.769,
   "line": "waves"
  },
  {
   "w": "the",
   "s": 33.149,
   "e": 33.289,
   "line": "waves"
  },
  {
   "w": "retries",
   "s": 33.289,
   "e": 33.729,
   "line": "waves"
  },
  {
   "w": "come",
   "s": 33.729,
   "e": 34.009,
   "line": "waves"
  },
  {
   "w": "in",
   "s": 34.009,
   "e": 34.129,
   "line": "waves"
  },
  {
   "w": "waves.",
   "s": 34.129,
   "e": 34.409,
   "line": "waves"
  },
  {
   "w": "Amazon's",
   "s": 35.051,
   "e": 35.691,
   "line": "name"
  },
  {
   "w": "fix:",
   "s": 35.691,
   "e": 35.891,
   "line": "name"
  },
  {
   "w": "timeouts,",
   "s": 36.331,
   "e": 36.811,
   "line": "name"
  },
  {
   "w": "retries,",
   "s": 36.951,
   "e": 37.351,
   "line": "name"
  },
  {
   "w": "and",
   "s": 37.531,
   "e": 37.581,
   "line": "name"
  },
  {
   "w": "backoff",
   "s": 37.551,
   "e": 37.971,
   "line": "name"
  },
  {
   "w": "with",
   "s": 37.971,
   "e": 38.151,
   "line": "name"
  },
  {
   "w": "jitter.",
   "s": 38.151,
   "e": 38.431,
   "line": "name"
  },
  {
   "w": "Give",
   "s": 38.934,
   "e": 39.034,
   "line": "tmo"
  },
  {
   "w": "every",
   "s": 39.034,
   "e": 39.354,
   "line": "tmo"
  },
  {
   "w": "remote",
   "s": 39.354,
   "e": 39.714,
   "line": "tmo"
  },
  {
   "w": "call",
   "s": 39.714,
   "e": 40.014,
   "line": "tmo"
  },
  {
   "w": "a",
   "s": 40.014,
   "e": 40.154,
   "line": "tmo"
  },
  {
   "w": "timeout,",
   "s": 40.154,
   "e": 40.614,
   "line": "tmo"
  },
  {
   "w": "picked",
   "s": 40.854,
   "e": 41.054,
   "line": "tmo"
  },
  {
   "w": "from",
   "s": 41.054,
   "e": 41.254,
   "line": "tmo"
  },
  {
   "w": "latency:",
   "s": 41.254,
   "e": 41.714,
   "line": "tmo"
  },
  {
   "w": "say,",
   "s": 42.254,
   "e": 42.514,
   "line": "tmo"
  },
  {
   "w": "0.1%",
   "s": 42.514,
   "e": 43.994,
   "line": "tmo"
  },
  {
   "w": "false",
   "s": 43.994,
   "e": 44.234,
   "line": "tmo"
  },
  {
   "w": "timeouts.",
   "s": 44.234,
   "e": 44.814,
   "line": "tmo"
  },
  {
   "w": "Retry",
   "s": 45.301,
   "e": 45.601,
   "line": "one"
  },
  {
   "w": "at",
   "s": 45.601,
   "e": 45.841,
   "line": "one"
  },
  {
   "w": "one",
   "s": 45.841,
   "e": 46.001,
   "line": "one"
  },
  {
   "w": "layer,",
   "s": 46.001,
   "e": 46.241,
   "line": "one"
  },
  {
   "w": "not",
   "s": 46.421,
   "e": 46.541,
   "line": "one"
  },
  {
   "w": "all",
   "s": 46.541,
   "e": 46.701,
   "line": "one"
  },
  {
   "w": "five.",
   "s": 46.701,
   "e": 47.001,
   "line": "one"
  },
  {
   "w": "Back",
   "s": 47.441,
   "e": 47.721,
   "line": "one"
  },
  {
   "w": "off:",
   "s": 47.721,
   "e": 48.021,
   "line": "one"
  },
  {
   "w": "wait",
   "s": 48.361,
   "e": 48.561,
   "line": "one"
  },
  {
   "w": "longer",
   "s": 48.561,
   "e": 48.881,
   "line": "one"
  },
  {
   "w": "after",
   "s": 48.881,
   "e": 49.221,
   "line": "one"
  },
  {
   "w": "each",
   "s": 49.221,
   "e": 49.441,
   "line": "one"
  },
  {
   "w": "failure,",
   "s": 49.441,
   "e": 49.821,
   "line": "one"
  },
  {
   "w": "up",
   "s": 49.921,
   "e": 50.021,
   "line": "one"
  },
  {
   "w": "to",
   "s": 50.021,
   "e": 50.181,
   "line": "one"
  },
  {
   "w": "a",
   "s": 50.181,
   "e": 50.241,
   "line": "one"
  },
  {
   "w": "cap.",
   "s": 50.241,
   "e": 50.401,
   "line": "one"
  },
  {
   "w": "AWS",
   "s": 50.903,
   "e": 51.363,
   "line": "sim"
  },
  {
   "w": "simulated",
   "s": 51.363,
   "e": 52.043,
   "line": "sim"
  },
  {
   "w": "it.",
   "s": 52.043,
   "e": 52.403,
   "line": "sim"
  },
  {
   "w": "Backoff",
   "s": 52.783,
   "e": 53.183,
   "line": "sim"
  },
  {
   "w": "alone",
   "s": 53.183,
   "e": 53.463,
   "line": "sim"
  },
  {
   "w": "helped",
   "s": 53.463,
   "e": 53.843,
   "line": "sim"
  },
  {
   "w": "a",
   "s": 53.843,
   "e": 53.983,
   "line": "sim"
  },
  {
   "w": "little.",
   "s": 53.983,
   "e": 54.123,
   "line": "sim"
  },
  {
   "w": "Calls",
   "s": 54.603,
   "e": 54.983,
   "line": "sim"
  },
  {
   "w": "still",
   "s": 54.983,
   "e": 55.143,
   "line": "sim"
  },
  {
   "w": "came",
   "s": 55.143,
   "e": 55.363,
   "line": "sim"
  },
  {
   "w": "in",
   "s": 55.363,
   "e": 55.483,
   "line": "sim"
  },
  {
   "w": "clusters.",
   "s": 55.483,
   "e": 55.783,
   "line": "sim"
  },
  {
   "w": "Add",
   "s": 56.452,
   "e": 56.652,
   "line": "jit"
  },
  {
   "w": "jitter,",
   "s": 56.652,
   "e": 56.972,
   "line": "jit"
  },
  {
   "w": "a",
   "s": 57.292,
   "e": 57.392,
   "line": "jit"
  },
  {
   "w": "random",
   "s": 57.392,
   "e": 57.712,
   "line": "jit"
  },
  {
   "w": "part",
   "s": 57.712,
   "e": 58.012,
   "line": "jit"
  },
  {
   "w": "of",
   "s": 58.012,
   "e": 58.152,
   "line": "jit"
  },
  {
   "w": "each",
   "s": 58.152,
   "e": 58.352,
   "line": "jit"
  },
  {
   "w": "wait,",
   "s": 58.352,
   "e": 58.572,
   "line": "jit"
  },
  {
   "w": "and",
   "s": 58.912,
   "e": 59.112,
   "line": "jit"
  },
  {
   "w": "spikes",
   "s": 59.112,
   "e": 59.412,
   "line": "jit"
  },
  {
   "w": "spread",
   "s": 59.412,
   "e": 59.892,
   "line": "jit"
  },
  {
   "w": "to",
   "s": 59.892,
   "e": 60.072,
   "line": "jit"
  },
  {
   "w": "a",
   "s": 60.072,
   "e": 60.172,
   "line": "jit"
  },
  {
   "w": "nearly",
   "s": 60.172,
   "e": 60.332,
   "line": "jit"
  },
  {
   "w": "constant",
   "s": 60.332,
   "e": 60.792,
   "line": "jit"
  },
  {
   "w": "rate.",
   "s": 60.792,
   "e": 61.092,
   "line": "jit"
  },
  {
   "w": "For",
   "s": 61.594,
   "e": 61.694,
   "line": "res"
  },
  {
   "w": "100",
   "s": 61.694,
   "e": 62.034,
   "line": "res"
  },
  {
   "w": "clients",
   "s": 62.034,
   "e": 62.434,
   "line": "res"
  },
  {
   "w": "updating",
   "s": 62.434,
   "e": 62.894,
   "line": "res"
  },
  {
   "w": "one",
   "s": 62.894,
   "e": 63.234,
   "line": "res"
  },
  {
   "w": "row,",
   "s": 63.234,
   "e": 63.534,
   "line": "res"
  },
  {
   "w": "jitter",
   "s": 64.014,
   "e": 64.214,
   "line": "res"
  },
  {
   "w": "cut",
   "s": 64.214,
   "e": 64.434,
   "line": "res"
  },
  {
   "w": "calls",
   "s": 64.434,
   "e": 64.814,
   "line": "res"
  },
  {
   "w": "by",
   "s": 64.814,
   "e": 65.074,
   "line": "res"
  },
  {
   "w": "more",
   "s": 65.074,
   "e": 65.214,
   "line": "res"
  },
  {
   "w": "than",
   "s": 65.214,
   "e": 65.394,
   "line": "res"
  },
  {
   "w": "half.",
   "s": 65.394,
   "e": 65.574,
   "line": "res"
  },
  {
   "w": "The",
   "s": 66.18,
   "e": 66.26,
   "line": "cost1"
  },
  {
   "w": "cost:",
   "s": 66.26,
   "e": 66.56,
   "line": "cost1"
  },
  {
   "w": "some",
   "s": 66.8,
   "e": 66.94,
   "line": "cost1"
  },
  {
   "w": "calls",
   "s": 66.94,
   "e": 67.26,
   "line": "cost1"
  },
  {
   "w": "succeed",
   "s": 67.26,
   "e": 67.58,
   "line": "cost1"
  },
  {
   "w": "later.",
   "s": 67.58,
   "e": 67.96,
   "line": "cost1"
  },
  {
   "w": "And",
   "s": 68.4,
   "e": 68.48,
   "line": "cost1"
  },
  {
   "w": "timeouts",
   "s": 68.48,
   "e": 68.94,
   "line": "cost1"
  },
  {
   "w": "are",
   "s": 68.94,
   "e": 69.1,
   "line": "cost1"
  },
  {
   "w": "a",
   "s": 69.1,
   "e": 69.16,
   "line": "cost1"
  },
  {
   "w": "guess.",
   "s": 69.16,
   "e": 69.34,
   "line": "cost1"
  },
  {
   "w": "Too",
   "s": 69.844,
   "e": 69.984,
   "line": "cost2"
  },
  {
   "w": "low,",
   "s": 69.984,
   "e": 70.324,
   "line": "cost2"
  },
  {
   "w": "and",
   "s": 70.604,
   "e": 70.664,
   "line": "cost2"
  },
  {
   "w": "small",
   "s": 70.664,
   "e": 70.964,
   "line": "cost2"
  },
  {
   "w": "backend",
   "s": 70.964,
   "e": 71.224,
   "line": "cost2"
  },
  {
   "w": "latency",
   "s": 71.224,
   "e": 71.844,
   "line": "cost2"
  },
  {
   "w": "can",
   "s": 71.844,
   "e": 72.324,
   "line": "cost2"
  },
  {
   "w": "turn",
   "s": 72.324,
   "e": 72.584,
   "line": "cost2"
  },
  {
   "w": "into",
   "s": 72.584,
   "e": 72.784,
   "line": "cost2"
  },
  {
   "w": "a",
   "s": 72.784,
   "e": 72.924,
   "line": "cost2"
  },
  {
   "w": "complete",
   "s": 72.924,
   "e": 73.244,
   "line": "cost2"
  },
  {
   "w": "outage.",
   "s": 73.244,
   "e": 73.724,
   "line": "cost2"
  },
  {
   "w": "In",
   "s": 74.247,
   "e": 74.347,
   "line": "iyi"
  },
  {
   "w": "your",
   "s": 74.347,
   "e": 74.447,
   "line": "iyi"
  },
  {
   "w": "interview:",
   "s": 74.447,
   "e": 74.807,
   "line": "iyi"
  },
  {
   "w": "time",
   "s": 75.027,
   "e": 75.227,
   "line": "iyi"
  },
  {
   "w": "out",
   "s": 75.227,
   "e": 75.427,
   "line": "iyi"
  },
  {
   "w": "every",
   "s": 75.427,
   "e": 75.667,
   "line": "iyi"
  },
  {
   "w": "call.",
   "s": 75.667,
   "e": 75.987,
   "line": "iyi"
  },
  {
   "w": "Retry",
   "s": 76.487,
   "e": 76.847,
   "line": "iyi"
  },
  {
   "w": "idempotent",
   "s": 76.847,
   "e": 77.587,
   "line": "iyi"
  },
  {
   "w": "calls",
   "s": 77.587,
   "e": 77.907,
   "line": "iyi"
  },
  {
   "w": "at",
   "s": 77.907,
   "e": 78.127,
   "line": "iyi"
  },
  {
   "w": "one",
   "s": 78.127,
   "e": 78.307,
   "line": "iyi"
  },
  {
   "w": "layer.",
   "s": 78.307,
   "e": 78.607,
   "line": "iyi"
  },
  {
   "w": "Back",
   "s": 78.987,
   "e": 79.187,
   "line": "iyi"
  },
  {
   "w": "off,",
   "s": 79.187,
   "e": 79.507,
   "line": "iyi"
  },
  {
   "w": "with",
   "s": 79.567,
   "e": 79.707,
   "line": "iyi"
  },
  {
   "w": "jitter.",
   "s": 79.707,
   "e": 79.967,
   "line": "iyi"
  },
  {
   "w": "Your",
   "s": 80.537,
   "e": 80.637,
   "line": "turn1"
  },
  {
   "w": "turn.",
   "s": 80.637,
   "e": 81.017,
   "line": "turn1"
  },
  {
   "w": "Every",
   "s": 81.377,
   "e": 81.617,
   "line": "turn1"
  },
  {
   "w": "server",
   "s": 81.617,
   "e": 81.937,
   "line": "turn1"
  },
  {
   "w": "runs",
   "s": 81.937,
   "e": 82.217,
   "line": "turn1"
  },
  {
   "w": "a",
   "s": 82.217,
   "e": 82.357,
   "line": "turn1"
  },
  {
   "w": "cleanup",
   "s": 82.357,
   "e": 82.557,
   "line": "turn1"
  },
  {
   "w": "job",
   "s": 82.557,
   "e": 82.877,
   "line": "turn1"
  },
  {
   "w": "at",
   "s": 82.877,
   "e": 83.057,
   "line": "turn1"
  },
  {
   "w": "midnight.",
   "s": 83.057,
   "e": 83.377,
   "line": "turn1"
  },
  {
   "w": "No",
   "s": 83.817,
   "e": 84.057,
   "line": "turn1"
  },
  {
   "w": "retries.",
   "s": 84.057,
   "e": 84.537,
   "line": "turn1"
  },
  {
   "w": "Does",
   "s": 85.145,
   "e": 85.265,
   "line": "turn2"
  },
  {
   "w": "it",
   "s": 85.265,
   "e": 85.365,
   "line": "turn2"
  },
  {
   "w": "still",
   "s": 85.365,
   "e": 85.565,
   "line": "turn2"
  },
  {
   "w": "need",
   "s": 85.565,
   "e": 85.805,
   "line": "turn2"
  },
  {
   "w": "jitter?",
   "s": 85.805,
   "e": 86.185,
   "line": "turn2"
  },
  {
   "w": "Tell",
   "s": 86.445,
   "e": 86.625,
   "line": "turn2"
  },
  {
   "w": "me",
   "s": 86.625,
   "e": 86.765,
   "line": "turn2"
  },
  {
   "w": "in",
   "s": 86.765,
   "e": 86.865,
   "line": "turn2"
  },
  {
   "w": "the",
   "s": 86.865,
   "e": 86.925,
   "line": "turn2"
  },
  {
   "w": "comments.",
   "s": 86.925,
   "e": 87.185,
   "line": "turn2"
  }
 ]
};
