window.VOICE = {
 "total": 84.051,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 3.583,
   "text": "A guest taps Book. The connection drops. They tap again."
  },
  {
   "id": "hook2",
   "start": 3.883,
   "end": 9.137,
   "text": "Behind it: booking, payments, a card processor, a payout to the host. Any can time out."
  },
  {
   "id": "ask",
   "start": 9.487,
   "end": 13.152,
   "text": "The interviewer asks: design the charge. At most once per booking."
  },
  {
   "id": "you",
   "start": 13.402,
   "end": 18.071,
   "text": "You say: call the processor, retry if it fails. Sounds right. Here's where it slips."
  },
  {
   "id": "fail",
   "start": 18.421,
   "end": 25.005,
   "text": "It can fail before the call. During it: a timeout. Did it charge? After it, before the reply. Or a double tap."
  },
  {
   "id": "blind",
   "start": 25.255,
   "end": 27.809,
   "text": "Retry blindly, and the guest pays twice."
  },
  {
   "id": "key",
   "start": 28.209,
   "end": 32.609,
   "text": "First piece: an idempotency key per booking, reused on every retry."
  },
  {
   "id": "table",
   "start": 32.859,
   "end": 36.871,
   "text": "Two: store each key with its result. A repeat gets the stored result."
  },
  {
   "id": "retry",
   "start": 37.121,
   "end": 42.52,
   "text": "Three: retry network errors and 5xx, never 4xx. Back off, with jitter."
  },
  {
   "id": "airbnb",
   "start": 42.92,
   "end": 49.359,
   "text": "Airbnb's Orpheus library splits each request in three: record it, make the call, record the result."
  },
  {
   "id": "nodb",
   "start": 49.559,
   "end": 51.394,
   "text": "No database work during the call."
  },
  {
   "id": "lease",
   "start": 51.694,
   "end": 55.746,
   "text": "A double click waits: the key's row is locked, on a lease that expires."
  },
  {
   "id": "stress",
   "start": 56.146,
   "end": 62.529,
   "text": "Now the processor times out. When the lease expires, retry with the same key. The processor gets it too."
  },
  {
   "id": "trap",
   "start": 62.929,
   "end": 67.96,
   "text": "Mislabel an error and it bites: a request fails forever, or the guest can pay twice."
  },
  {
   "id": "intv",
   "start": 68.36,
   "end": 75.95,
   "text": "In your interview: key every money movement. Record intent and result apart from the call. Retry only retryable errors."
  },
  {
   "id": "turn",
   "start": 76.3,
   "end": 82.451,
   "text": "Your turn: the idempotency database is down. Refuse the charge, or risk it? Tell me in the comments."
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
   "w": "guest",
   "s": 0.5,
   "e": 0.64,
   "line": "hook1"
  },
  {
   "w": "taps",
   "s": 0.64,
   "e": 1.04,
   "line": "hook1"
  },
  {
   "w": "Book.",
   "s": 1.04,
   "e": 1.28,
   "line": "hook1"
  },
  {
   "w": "The",
   "s": 1.66,
   "e": 1.76,
   "line": "hook1"
  },
  {
   "w": "connection",
   "s": 1.76,
   "e": 2.12,
   "line": "hook1"
  },
  {
   "w": "drops.",
   "s": 2.12,
   "e": 2.54,
   "line": "hook1"
  },
  {
   "w": "They",
   "s": 2.82,
   "e": 2.9,
   "line": "hook1"
  },
  {
   "w": "tap",
   "s": 2.9,
   "e": 3.16,
   "line": "hook1"
  },
  {
   "w": "again.",
   "s": 3.16,
   "e": 3.34,
   "line": "hook1"
  },
  {
   "w": "Behind",
   "s": 3.883,
   "e": 4.123,
   "line": "hook2"
  },
  {
   "w": "it:",
   "s": 4.123,
   "e": 4.403,
   "line": "hook2"
  },
  {
   "w": "booking,",
   "s": 4.623,
   "e": 4.863,
   "line": "hook2"
  },
  {
   "w": "payments,",
   "s": 5.063,
   "e": 5.343,
   "line": "hook2"
  },
  {
   "w": "a",
   "s": 5.643,
   "e": 5.693,
   "line": "hook2"
  },
  {
   "w": "card",
   "s": 5.683,
   "e": 5.923,
   "line": "hook2"
  },
  {
   "w": "processor,",
   "s": 5.923,
   "e": 6.403,
   "line": "hook2"
  },
  {
   "w": "a",
   "s": 6.683,
   "e": 6.733,
   "line": "hook2"
  },
  {
   "w": "payout",
   "s": 6.683,
   "e": 7.123,
   "line": "hook2"
  },
  {
   "w": "to",
   "s": 7.123,
   "e": 7.263,
   "line": "hook2"
  },
  {
   "w": "the",
   "s": 7.263,
   "e": 7.363,
   "line": "hook2"
  },
  {
   "w": "host.",
   "s": 7.363,
   "e": 7.623,
   "line": "hook2"
  },
  {
   "w": "Any",
   "s": 8.143,
   "e": 8.303,
   "line": "hook2"
  },
  {
   "w": "can",
   "s": 8.303,
   "e": 8.483,
   "line": "hook2"
  },
  {
   "w": "time",
   "s": 8.483,
   "e": 8.743,
   "line": "hook2"
  },
  {
   "w": "out.",
   "s": 8.743,
   "e": 8.963,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 9.487,
   "e": 9.587,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 9.587,
   "e": 10.067,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 10.067,
   "e": 10.347,
   "line": "ask"
  },
  {
   "w": "design",
   "s": 10.347,
   "e": 10.807,
   "line": "ask"
  },
  {
   "w": "the",
   "s": 10.807,
   "e": 11.087,
   "line": "ask"
  },
  {
   "w": "charge.",
   "s": 11.087,
   "e": 11.447,
   "line": "ask"
  },
  {
   "w": "At",
   "s": 11.847,
   "e": 12.027,
   "line": "ask"
  },
  {
   "w": "most",
   "s": 12.027,
   "e": 12.207,
   "line": "ask"
  },
  {
   "w": "once",
   "s": 12.207,
   "e": 12.427,
   "line": "ask"
  },
  {
   "w": "per",
   "s": 12.427,
   "e": 12.627,
   "line": "ask"
  },
  {
   "w": "booking.",
   "s": 12.627,
   "e": 12.867,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 13.402,
   "e": 13.502,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 13.502,
   "e": 13.722,
   "line": "you"
  },
  {
   "w": "call",
   "s": 13.722,
   "e": 14.002,
   "line": "you"
  },
  {
   "w": "the",
   "s": 14.002,
   "e": 14.142,
   "line": "you"
  },
  {
   "w": "processor,",
   "s": 14.142,
   "e": 14.602,
   "line": "you"
  },
  {
   "w": "retry",
   "s": 14.822,
   "e": 15.162,
   "line": "you"
  },
  {
   "w": "if",
   "s": 15.162,
   "e": 15.302,
   "line": "you"
  },
  {
   "w": "it",
   "s": 15.302,
   "e": 15.382,
   "line": "you"
  },
  {
   "w": "fails.",
   "s": 15.382,
   "e": 15.662,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 16.062,
   "e": 16.442,
   "line": "you"
  },
  {
   "w": "right.",
   "s": 16.442,
   "e": 16.682,
   "line": "you"
  },
  {
   "w": "Here's",
   "s": 17.042,
   "e": 17.362,
   "line": "you"
  },
  {
   "w": "where",
   "s": 17.362,
   "e": 17.482,
   "line": "you"
  },
  {
   "w": "it",
   "s": 17.482,
   "e": 17.562,
   "line": "you"
  },
  {
   "w": "slips.",
   "s": 17.562,
   "e": 17.702,
   "line": "you"
  },
  {
   "w": "It",
   "s": 18.421,
   "e": 18.521,
   "line": "fail"
  },
  {
   "w": "can",
   "s": 18.521,
   "e": 18.661,
   "line": "fail"
  },
  {
   "w": "fail",
   "s": 18.661,
   "e": 18.921,
   "line": "fail"
  },
  {
   "w": "before",
   "s": 18.921,
   "e": 19.161,
   "line": "fail"
  },
  {
   "w": "the",
   "s": 19.161,
   "e": 19.341,
   "line": "fail"
  },
  {
   "w": "call.",
   "s": 19.341,
   "e": 19.581,
   "line": "fail"
  },
  {
   "w": "During",
   "s": 19.961,
   "e": 20.301,
   "line": "fail"
  },
  {
   "w": "it:",
   "s": 20.301,
   "e": 20.561,
   "line": "fail"
  },
  {
   "w": "a",
   "s": 20.781,
   "e": 20.831,
   "line": "fail"
  },
  {
   "w": "timeout.",
   "s": 20.821,
   "e": 21.261,
   "line": "fail"
  },
  {
   "w": "Did",
   "s": 21.521,
   "e": 21.601,
   "line": "fail"
  },
  {
   "w": "it",
   "s": 21.601,
   "e": 21.701,
   "line": "fail"
  },
  {
   "w": "charge?",
   "s": 21.701,
   "e": 21.981,
   "line": "fail"
  },
  {
   "w": "After",
   "s": 22.421,
   "e": 22.801,
   "line": "fail"
  },
  {
   "w": "it,",
   "s": 22.801,
   "e": 23.001,
   "line": "fail"
  },
  {
   "w": "before",
   "s": 23.081,
   "e": 23.221,
   "line": "fail"
  },
  {
   "w": "the",
   "s": 23.221,
   "e": 23.381,
   "line": "fail"
  },
  {
   "w": "reply.",
   "s": 23.381,
   "e": 23.721,
   "line": "fail"
  },
  {
   "w": "Or",
   "s": 23.941,
   "e": 24.121,
   "line": "fail"
  },
  {
   "w": "a",
   "s": 24.121,
   "e": 24.261,
   "line": "fail"
  },
  {
   "w": "double",
   "s": 24.261,
   "e": 24.461,
   "line": "fail"
  },
  {
   "w": "tap.",
   "s": 24.461,
   "e": 24.861,
   "line": "fail"
  },
  {
   "w": "Retry",
   "s": 25.255,
   "e": 25.575,
   "line": "blind"
  },
  {
   "w": "blindly,",
   "s": 25.575,
   "e": 26.095,
   "line": "blind"
  },
  {
   "w": "and",
   "s": 26.475,
   "e": 26.575,
   "line": "blind"
  },
  {
   "w": "the",
   "s": 26.575,
   "e": 26.675,
   "line": "blind"
  },
  {
   "w": "guest",
   "s": 26.675,
   "e": 26.895,
   "line": "blind"
  },
  {
   "w": "pays",
   "s": 26.895,
   "e": 27.135,
   "line": "blind"
  },
  {
   "w": "twice.",
   "s": 27.135,
   "e": 27.635,
   "line": "blind"
  },
  {
   "w": "First",
   "s": 28.209,
   "e": 28.409,
   "line": "key"
  },
  {
   "w": "piece:",
   "s": 28.409,
   "e": 28.729,
   "line": "key"
  },
  {
   "w": "an",
   "s": 29.189,
   "e": 29.289,
   "line": "key"
  },
  {
   "w": "idempotency",
   "s": 29.289,
   "e": 29.949,
   "line": "key"
  },
  {
   "w": "key",
   "s": 29.949,
   "e": 30.209,
   "line": "key"
  },
  {
   "w": "per",
   "s": 30.209,
   "e": 30.389,
   "line": "key"
  },
  {
   "w": "booking,",
   "s": 30.389,
   "e": 30.709,
   "line": "key"
  },
  {
   "w": "reused",
   "s": 31.049,
   "e": 31.469,
   "line": "key"
  },
  {
   "w": "on",
   "s": 31.469,
   "e": 31.669,
   "line": "key"
  },
  {
   "w": "every",
   "s": 31.669,
   "e": 31.969,
   "line": "key"
  },
  {
   "w": "retry.",
   "s": 31.969,
   "e": 32.409,
   "line": "key"
  },
  {
   "w": "Two:",
   "s": 32.859,
   "e": 33.059,
   "line": "table"
  },
  {
   "w": "store",
   "s": 33.059,
   "e": 33.539,
   "line": "table"
  },
  {
   "w": "each",
   "s": 33.539,
   "e": 33.799,
   "line": "table"
  },
  {
   "w": "key",
   "s": 33.799,
   "e": 34.099,
   "line": "table"
  },
  {
   "w": "with",
   "s": 34.099,
   "e": 34.239,
   "line": "table"
  },
  {
   "w": "its",
   "s": 34.239,
   "e": 34.359,
   "line": "table"
  },
  {
   "w": "result.",
   "s": 34.359,
   "e": 34.659,
   "line": "table"
  },
  {
   "w": "A",
   "s": 35.139,
   "e": 35.259,
   "line": "table"
  },
  {
   "w": "repeat",
   "s": 35.259,
   "e": 35.539,
   "line": "table"
  },
  {
   "w": "gets",
   "s": 35.539,
   "e": 35.839,
   "line": "table"
  },
  {
   "w": "the",
   "s": 35.839,
   "e": 36.059,
   "line": "table"
  },
  {
   "w": "stored",
   "s": 36.059,
   "e": 36.319,
   "line": "table"
  },
  {
   "w": "result.",
   "s": 36.319,
   "e": 36.599,
   "line": "table"
  },
  {
   "w": "Three:",
   "s": 37.121,
   "e": 37.341,
   "line": "retry"
  },
  {
   "w": "retry",
   "s": 37.601,
   "e": 37.881,
   "line": "retry"
  },
  {
   "w": "network",
   "s": 37.881,
   "e": 38.181,
   "line": "retry"
  },
  {
   "w": "errors",
   "s": 38.181,
   "e": 38.541,
   "line": "retry"
  },
  {
   "w": "and",
   "s": 38.541,
   "e": 38.781,
   "line": "retry"
  },
  {
   "w": "5xx,",
   "s": 38.781,
   "e": 39.361,
   "line": "retry"
  },
  {
   "w": "never",
   "s": 39.841,
   "e": 39.981,
   "line": "retry"
  },
  {
   "w": "4xx.",
   "s": 39.981,
   "e": 40.581,
   "line": "retry"
  },
  {
   "w": "Back",
   "s": 41.341,
   "e": 41.541,
   "line": "retry"
  },
  {
   "w": "off,",
   "s": 41.541,
   "e": 41.821,
   "line": "retry"
  },
  {
   "w": "with",
   "s": 41.901,
   "e": 42.041,
   "line": "retry"
  },
  {
   "w": "jitter.",
   "s": 42.041,
   "e": 42.321,
   "line": "retry"
  },
  {
   "w": "Airbnb's",
   "s": 42.92,
   "e": 43.82,
   "line": "airbnb"
  },
  {
   "w": "Orpheus",
   "s": 43.82,
   "e": 44.26,
   "line": "airbnb"
  },
  {
   "w": "library",
   "s": 44.26,
   "e": 44.7,
   "line": "airbnb"
  },
  {
   "w": "splits",
   "s": 44.7,
   "e": 45.1,
   "line": "airbnb"
  },
  {
   "w": "each",
   "s": 45.1,
   "e": 45.38,
   "line": "airbnb"
  },
  {
   "w": "request",
   "s": 45.38,
   "e": 45.68,
   "line": "airbnb"
  },
  {
   "w": "in",
   "s": 45.68,
   "e": 45.88,
   "line": "airbnb"
  },
  {
   "w": "three:",
   "s": 45.88,
   "e": 46.18,
   "line": "airbnb"
  },
  {
   "w": "record",
   "s": 46.64,
   "e": 46.96,
   "line": "airbnb"
  },
  {
   "w": "it,",
   "s": 46.96,
   "e": 47.18,
   "line": "airbnb"
  },
  {
   "w": "make",
   "s": 47.46,
   "e": 47.64,
   "line": "airbnb"
  },
  {
   "w": "the",
   "s": 47.64,
   "e": 47.8,
   "line": "airbnb"
  },
  {
   "w": "call,",
   "s": 47.8,
   "e": 48.06,
   "line": "airbnb"
  },
  {
   "w": "record",
   "s": 48.32,
   "e": 48.6,
   "line": "airbnb"
  },
  {
   "w": "the",
   "s": 48.6,
   "e": 48.8,
   "line": "airbnb"
  },
  {
   "w": "result.",
   "s": 48.8,
   "e": 49.1,
   "line": "airbnb"
  },
  {
   "w": "No",
   "s": 49.559,
   "e": 49.739,
   "line": "nodb"
  },
  {
   "w": "database",
   "s": 49.739,
   "e": 50.159,
   "line": "nodb"
  },
  {
   "w": "work",
   "s": 50.159,
   "e": 50.599,
   "line": "nodb"
  },
  {
   "w": "during",
   "s": 50.599,
   "e": 50.859,
   "line": "nodb"
  },
  {
   "w": "the",
   "s": 50.859,
   "e": 50.999,
   "line": "nodb"
  },
  {
   "w": "call.",
   "s": 50.999,
   "e": 51.199,
   "line": "nodb"
  },
  {
   "w": "A",
   "s": 51.694,
   "e": 51.794,
   "line": "lease"
  },
  {
   "w": "double",
   "s": 51.794,
   "e": 52.014,
   "line": "lease"
  },
  {
   "w": "click",
   "s": 52.014,
   "e": 52.294,
   "line": "lease"
  },
  {
   "w": "waits:",
   "s": 52.294,
   "e": 52.92,
   "line": "lease"
  },
  {
   "w": "the",
   "s": 52.92,
   "e": 53.234,
   "line": "lease"
  },
  {
   "w": "key's",
   "s": 53.234,
   "e": 53.534,
   "line": "lease"
  },
  {
   "w": "row",
   "s": 53.534,
   "e": 53.694,
   "line": "lease"
  },
  {
   "w": "is",
   "s": 53.694,
   "e": 53.874,
   "line": "lease"
  },
  {
   "w": "locked,",
   "s": 53.874,
   "e": 54.194,
   "line": "lease"
  },
  {
   "w": "on",
   "s": 54.434,
   "e": 54.534,
   "line": "lease"
  },
  {
   "w": "a",
   "s": 54.534,
   "e": 54.614,
   "line": "lease"
  },
  {
   "w": "lease",
   "s": 54.614,
   "e": 54.774,
   "line": "lease"
  },
  {
   "w": "that",
   "s": 54.774,
   "e": 54.974,
   "line": "lease"
  },
  {
   "w": "expires.",
   "s": 54.974,
   "e": 55.534,
   "line": "lease"
  },
  {
   "w": "Now",
   "s": 56.146,
   "e": 56.346,
   "line": "stress"
  },
  {
   "w": "the",
   "s": 56.346,
   "e": 56.506,
   "line": "stress"
  },
  {
   "w": "processor",
   "s": 56.506,
   "e": 56.926,
   "line": "stress"
  },
  {
   "w": "times",
   "s": 56.926,
   "e": 57.366,
   "line": "stress"
  },
  {
   "w": "out.",
   "s": 57.366,
   "e": 57.626,
   "line": "stress"
  },
  {
   "w": "When",
   "s": 58.066,
   "e": 58.166,
   "line": "stress"
  },
  {
   "w": "the",
   "s": 58.166,
   "e": 58.246,
   "line": "stress"
  },
  {
   "w": "lease",
   "s": 58.246,
   "e": 58.446,
   "line": "stress"
  },
  {
   "w": "expires,",
   "s": 58.446,
   "e": 59.106,
   "line": "stress"
  },
  {
   "w": "retry",
   "s": 59.326,
   "e": 59.746,
   "line": "stress"
  },
  {
   "w": "with",
   "s": 59.746,
   "e": 59.946,
   "line": "stress"
  },
  {
   "w": "the",
   "s": 59.946,
   "e": 60.086,
   "line": "stress"
  },
  {
   "w": "same",
   "s": 60.086,
   "e": 60.306,
   "line": "stress"
  },
  {
   "w": "key.",
   "s": 60.306,
   "e": 60.586,
   "line": "stress"
  },
  {
   "w": "The",
   "s": 61.146,
   "e": 61.226,
   "line": "stress"
  },
  {
   "w": "processor",
   "s": 61.226,
   "e": 61.586,
   "line": "stress"
  },
  {
   "w": "gets",
   "s": 61.586,
   "e": 61.906,
   "line": "stress"
  },
  {
   "w": "it",
   "s": 61.906,
   "e": 62.086,
   "line": "stress"
  },
  {
   "w": "too.",
   "s": 62.086,
   "e": 62.306,
   "line": "stress"
  },
  {
   "w": "Mislabel",
   "s": 62.929,
   "e": 63.409,
   "line": "trap"
  },
  {
   "w": "an",
   "s": 63.409,
   "e": 63.569,
   "line": "trap"
  },
  {
   "w": "error",
   "s": 63.569,
   "e": 63.829,
   "line": "trap"
  },
  {
   "w": "and",
   "s": 63.829,
   "e": 64.069,
   "line": "trap"
  },
  {
   "w": "it",
   "s": 64.069,
   "e": 64.149,
   "line": "trap"
  },
  {
   "w": "bites:",
   "s": 64.149,
   "e": 64.409,
   "line": "trap"
  },
  {
   "w": "a",
   "s": 65.029,
   "e": 65.109,
   "line": "trap"
  },
  {
   "w": "request",
   "s": 65.109,
   "e": 65.369,
   "line": "trap"
  },
  {
   "w": "fails",
   "s": 65.369,
   "e": 65.809,
   "line": "trap"
  },
  {
   "w": "forever,",
   "s": 65.809,
   "e": 66.149,
   "line": "trap"
  },
  {
   "w": "or",
   "s": 66.429,
   "e": 66.589,
   "line": "trap"
  },
  {
   "w": "the",
   "s": 66.589,
   "e": 66.689,
   "line": "trap"
  },
  {
   "w": "guest",
   "s": 66.689,
   "e": 66.929,
   "line": "trap"
  },
  {
   "w": "can",
   "s": 66.929,
   "e": 67.109,
   "line": "trap"
  },
  {
   "w": "pay",
   "s": 67.109,
   "e": 67.309,
   "line": "trap"
  },
  {
   "w": "twice.",
   "s": 67.309,
   "e": 67.749,
   "line": "trap"
  },
  {
   "w": "In",
   "s": 68.36,
   "e": 68.48,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 68.48,
   "e": 68.58,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 68.58,
   "e": 68.96,
   "line": "intv"
  },
  {
   "w": "key",
   "s": 69.26,
   "e": 69.4,
   "line": "intv"
  },
  {
   "w": "every",
   "s": 69.4,
   "e": 69.74,
   "line": "intv"
  },
  {
   "w": "money",
   "s": 69.74,
   "e": 69.98,
   "line": "intv"
  },
  {
   "w": "movement.",
   "s": 69.98,
   "e": 70.36,
   "line": "intv"
  },
  {
   "w": "Record",
   "s": 70.92,
   "e": 71.22,
   "line": "intv"
  },
  {
   "w": "intent",
   "s": 71.22,
   "e": 71.72,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 71.72,
   "e": 72.04,
   "line": "intv"
  },
  {
   "w": "result",
   "s": 72.04,
   "e": 72.36,
   "line": "intv"
  },
  {
   "w": "apart",
   "s": 72.36,
   "e": 72.7,
   "line": "intv"
  },
  {
   "w": "from",
   "s": 72.7,
   "e": 73.02,
   "line": "intv"
  },
  {
   "w": "the",
   "s": 73.02,
   "e": 73.12,
   "line": "intv"
  },
  {
   "w": "call.",
   "s": 73.12,
   "e": 73.36,
   "line": "intv"
  },
  {
   "w": "Retry",
   "s": 73.76,
   "e": 74.16,
   "line": "intv"
  },
  {
   "w": "only",
   "s": 74.16,
   "e": 74.66,
   "line": "intv"
  },
  {
   "w": "retryable",
   "s": 74.66,
   "e": 75.34,
   "line": "intv"
  },
  {
   "w": "errors.",
   "s": 75.34,
   "e": 75.6,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 76.3,
   "e": 76.42,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 76.42,
   "e": 76.8,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 77.0,
   "e": 77.08,
   "line": "turn"
  },
  {
   "w": "idempotency",
   "s": 77.08,
   "e": 77.76,
   "line": "turn"
  },
  {
   "w": "database",
   "s": 77.76,
   "e": 78.2,
   "line": "turn"
  },
  {
   "w": "is",
   "s": 78.2,
   "e": 78.52,
   "line": "turn"
  },
  {
   "w": "down.",
   "s": 78.52,
   "e": 78.8,
   "line": "turn"
  },
  {
   "w": "Refuse",
   "s": 79.22,
   "e": 79.7,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 79.7,
   "e": 79.88,
   "line": "turn"
  },
  {
   "w": "charge,",
   "s": 79.88,
   "e": 80.2,
   "line": "turn"
  },
  {
   "w": "or",
   "s": 80.42,
   "e": 80.52,
   "line": "turn"
  },
  {
   "w": "risk",
   "s": 80.52,
   "e": 80.76,
   "line": "turn"
  },
  {
   "w": "it?",
   "s": 80.76,
   "e": 80.96,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 81.3,
   "e": 81.5,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 81.5,
   "e": 81.66,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 81.66,
   "e": 81.76,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 81.76,
   "e": 81.84,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 81.84,
   "e": 82.1,
   "line": "turn"
  }
 ]
};
