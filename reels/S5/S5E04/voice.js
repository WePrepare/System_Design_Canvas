window.VOICE = {
 "total": 85.579,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 3.52,
   "text": "You tap Pay. The spinner turns. Then the network drops."
  },
  {
   "id": "hook2",
   "start": 3.82,
   "end": 6.942,
   "text": "Did it go through? Tap Pay again, and are you charged twice?"
  },
  {
   "id": "hook3",
   "start": 7.142,
   "end": 8.434,
   "text": "The app doesn't know either."
  },
  {
   "id": "ask",
   "start": 8.834,
   "end": 12.008,
   "text": "The interviewer asks: the payment call fails. Now what?"
  },
  {
   "id": "you",
   "start": 12.258,
   "end": 16.279,
   "text": "You say: just retry it. Sounds right. Here's where the round slips away."
  },
  {
   "id": "three",
   "start": 16.679,
   "end": 19.262,
   "text": "Stripe's blog lists three ways a call can fail."
  },
  {
   "id": "f1",
   "start": 19.512,
   "end": 22.876,
   "text": "One: it never connects. Nothing happened. Safe to retry."
  },
  {
   "id": "f2",
   "start": 23.076,
   "end": 25.811,
   "text": "Two: it fails midway, leaving the work in limbo."
  },
  {
   "id": "f3",
   "start": 26.011,
   "end": 29.654,
   "text": "Three: it succeeds, but the connection drops before the reply."
  },
  {
   "id": "dbl",
   "start": 29.954,
   "end": 36.666,
   "text": "Retry blindly after two or three, and the customer is double-charged. Which, the post says, is very bad."
  },
  {
   "id": "name",
   "start": 37.066,
   "end": 41.395,
   "text": "This is called idempotency. Call it any number of times; it happens once."
  },
  {
   "id": "token",
   "start": 41.645,
   "end": 46.639,
   "text": "Like a token at a counter. Show the same token twice: already paid, here's your receipt."
  },
  {
   "id": "key",
   "start": 46.939,
   "end": 52.96,
   "text": "Stripe uses an idempotency key: one unique ID per payment, and every retry reuses it."
  },
  {
   "id": "look",
   "start": 53.21,
   "end": 58.892,
   "text": "The server sees the key already succeeded and returns the saved result. Charged only once."
  },
  {
   "id": "backoff",
   "start": 59.192,
   "end": 64.682,
   "text": "And retry responsibly: back off exponentially, add random jitter, avoid a thundering herd."
  },
  {
   "id": "cost",
   "start": 65.032,
   "end": 72.373,
   "text": "The cost: the server stores every key and its result, one key must never cover two payments, and midway failures stay hard."
  },
  {
   "id": "intv",
   "start": 72.723,
   "end": 78.168,
   "text": "In your interview: say which calls need a key, store key to result, retry with backoff and jitter."
  },
  {
   "id": "turn",
   "start": 78.518,
   "end": 83.979,
   "text": "Your turn: PUT users/7, name Asha, sent twice. Does it need a key? Tell me in the comments."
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
   "w": "tap",
   "s": 0.5,
   "e": 0.76,
   "line": "hook1"
  },
  {
   "w": "Pay.",
   "s": 0.76,
   "e": 1.0,
   "line": "hook1"
  },
  {
   "w": "The",
   "s": 1.22,
   "e": 1.3,
   "line": "hook1"
  },
  {
   "w": "spinner",
   "s": 1.3,
   "e": 1.5,
   "line": "hook1"
  },
  {
   "w": "turns.",
   "s": 1.5,
   "e": 2.18,
   "line": "hook1"
  },
  {
   "w": "Then",
   "s": 2.3,
   "e": 2.44,
   "line": "hook1"
  },
  {
   "w": "the",
   "s": 2.44,
   "e": 2.54,
   "line": "hook1"
  },
  {
   "w": "network",
   "s": 2.54,
   "e": 2.82,
   "line": "hook1"
  },
  {
   "w": "drops.",
   "s": 2.82,
   "e": 3.14,
   "line": "hook1"
  },
  {
   "w": "Did",
   "s": 3.82,
   "e": 3.92,
   "line": "hook2"
  },
  {
   "w": "it",
   "s": 3.92,
   "e": 4.02,
   "line": "hook2"
  },
  {
   "w": "go",
   "s": 4.02,
   "e": 4.16,
   "line": "hook2"
  },
  {
   "w": "through?",
   "s": 4.16,
   "e": 4.42,
   "line": "hook2"
  },
  {
   "w": "Tap",
   "s": 4.86,
   "e": 5.0,
   "line": "hook2"
  },
  {
   "w": "Pay",
   "s": 5.0,
   "e": 5.24,
   "line": "hook2"
  },
  {
   "w": "again,",
   "s": 5.24,
   "e": 5.48,
   "line": "hook2"
  },
  {
   "w": "and",
   "s": 5.68,
   "e": 5.76,
   "line": "hook2"
  },
  {
   "w": "are",
   "s": 5.76,
   "e": 5.84,
   "line": "hook2"
  },
  {
   "w": "you",
   "s": 5.84,
   "e": 5.96,
   "line": "hook2"
  },
  {
   "w": "charged",
   "s": 5.96,
   "e": 6.18,
   "line": "hook2"
  },
  {
   "w": "twice?",
   "s": 6.18,
   "e": 6.76,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 7.142,
   "e": 7.222,
   "line": "hook3"
  },
  {
   "w": "app",
   "s": 7.222,
   "e": 7.442,
   "line": "hook3"
  },
  {
   "w": "doesn't",
   "s": 7.442,
   "e": 7.782,
   "line": "hook3"
  },
  {
   "w": "know",
   "s": 7.782,
   "e": 7.942,
   "line": "hook3"
  },
  {
   "w": "either.",
   "s": 7.942,
   "e": 8.162,
   "line": "hook3"
  },
  {
   "w": "The",
   "s": 8.834,
   "e": 8.934,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 8.934,
   "e": 9.394,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 9.394,
   "e": 9.694,
   "line": "ask"
  },
  {
   "w": "the",
   "s": 9.694,
   "e": 10.054,
   "line": "ask"
  },
  {
   "w": "payment",
   "s": 10.054,
   "e": 10.314,
   "line": "ask"
  },
  {
   "w": "call",
   "s": 10.314,
   "e": 10.614,
   "line": "ask"
  },
  {
   "w": "fails.",
   "s": 10.614,
   "e": 11.034,
   "line": "ask"
  },
  {
   "w": "Now",
   "s": 11.374,
   "e": 11.594,
   "line": "ask"
  },
  {
   "w": "what?",
   "s": 11.594,
   "e": 11.814,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 12.258,
   "e": 12.378,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 12.378,
   "e": 12.578,
   "line": "you"
  },
  {
   "w": "just",
   "s": 12.578,
   "e": 12.838,
   "line": "you"
  },
  {
   "w": "retry",
   "s": 12.838,
   "e": 13.278,
   "line": "you"
  },
  {
   "w": "it.",
   "s": 13.278,
   "e": 13.458,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 13.658,
   "e": 13.978,
   "line": "you"
  },
  {
   "w": "right.",
   "s": 13.978,
   "e": 14.218,
   "line": "you"
  },
  {
   "w": "Here's",
   "s": 14.618,
   "e": 14.938,
   "line": "you"
  },
  {
   "w": "where",
   "s": 14.938,
   "e": 15.058,
   "line": "you"
  },
  {
   "w": "the",
   "s": 15.058,
   "e": 15.138,
   "line": "you"
  },
  {
   "w": "round",
   "s": 15.138,
   "e": 15.398,
   "line": "you"
  },
  {
   "w": "slips",
   "s": 15.398,
   "e": 15.718,
   "line": "you"
  },
  {
   "w": "away.",
   "s": 15.718,
   "e": 16.018,
   "line": "you"
  },
  {
   "w": "Stripe's",
   "s": 16.679,
   "e": 17.099,
   "line": "three"
  },
  {
   "w": "blog",
   "s": 17.099,
   "e": 17.359,
   "line": "three"
  },
  {
   "w": "lists",
   "s": 17.359,
   "e": 17.599,
   "line": "three"
  },
  {
   "w": "three",
   "s": 17.599,
   "e": 17.959,
   "line": "three"
  },
  {
   "w": "ways",
   "s": 17.959,
   "e": 18.179,
   "line": "three"
  },
  {
   "w": "a",
   "s": 18.179,
   "e": 18.379,
   "line": "three"
  },
  {
   "w": "call",
   "s": 18.379,
   "e": 18.559,
   "line": "three"
  },
  {
   "w": "can",
   "s": 18.559,
   "e": 18.759,
   "line": "three"
  },
  {
   "w": "fail.",
   "s": 18.759,
   "e": 19.059,
   "line": "three"
  },
  {
   "w": "One:",
   "s": 19.512,
   "e": 19.712,
   "line": "f1"
  },
  {
   "w": "it",
   "s": 19.712,
   "e": 19.932,
   "line": "f1"
  },
  {
   "w": "never",
   "s": 19.932,
   "e": 20.112,
   "line": "f1"
  },
  {
   "w": "connects.",
   "s": 20.112,
   "e": 20.532,
   "line": "f1"
  },
  {
   "w": "Nothing",
   "s": 20.872,
   "e": 21.112,
   "line": "f1"
  },
  {
   "w": "happened.",
   "s": 21.112,
   "e": 21.492,
   "line": "f1"
  },
  {
   "w": "Safe",
   "s": 21.832,
   "e": 22.072,
   "line": "f1"
  },
  {
   "w": "to",
   "s": 22.072,
   "e": 22.272,
   "line": "f1"
  },
  {
   "w": "retry.",
   "s": 22.272,
   "e": 22.672,
   "line": "f1"
  },
  {
   "w": "Two:",
   "s": 23.076,
   "e": 23.276,
   "line": "f2"
  },
  {
   "w": "it",
   "s": 23.516,
   "e": 23.616,
   "line": "f2"
  },
  {
   "w": "fails",
   "s": 23.616,
   "e": 23.876,
   "line": "f2"
  },
  {
   "w": "midway,",
   "s": 23.876,
   "e": 24.336,
   "line": "f2"
  },
  {
   "w": "leaving",
   "s": 24.616,
   "e": 24.796,
   "line": "f2"
  },
  {
   "w": "the",
   "s": 24.796,
   "e": 24.996,
   "line": "f2"
  },
  {
   "w": "work",
   "s": 24.996,
   "e": 25.216,
   "line": "f2"
  },
  {
   "w": "in",
   "s": 25.216,
   "e": 25.336,
   "line": "f2"
  },
  {
   "w": "limbo.",
   "s": 25.336,
   "e": 25.636,
   "line": "f2"
  },
  {
   "w": "Three:",
   "s": 26.011,
   "e": 26.251,
   "line": "f3"
  },
  {
   "w": "it",
   "s": 26.491,
   "e": 26.591,
   "line": "f3"
  },
  {
   "w": "succeeds,",
   "s": 26.591,
   "e": 26.971,
   "line": "f3"
  },
  {
   "w": "but",
   "s": 27.571,
   "e": 27.651,
   "line": "f3"
  },
  {
   "w": "the",
   "s": 27.651,
   "e": 27.771,
   "line": "f3"
  },
  {
   "w": "connection",
   "s": 27.771,
   "e": 28.131,
   "line": "f3"
  },
  {
   "w": "drops",
   "s": 28.131,
   "e": 28.551,
   "line": "f3"
  },
  {
   "w": "before",
   "s": 28.551,
   "e": 28.891,
   "line": "f3"
  },
  {
   "w": "the",
   "s": 28.891,
   "e": 29.071,
   "line": "f3"
  },
  {
   "w": "reply.",
   "s": 29.071,
   "e": 29.371,
   "line": "f3"
  },
  {
   "w": "Retry",
   "s": 29.954,
   "e": 30.274,
   "line": "dbl"
  },
  {
   "w": "blindly",
   "s": 30.274,
   "e": 30.834,
   "line": "dbl"
  },
  {
   "w": "after",
   "s": 30.834,
   "e": 31.214,
   "line": "dbl"
  },
  {
   "w": "two",
   "s": 31.214,
   "e": 31.494,
   "line": "dbl"
  },
  {
   "w": "or",
   "s": 31.494,
   "e": 31.614,
   "line": "dbl"
  },
  {
   "w": "three,",
   "s": 31.614,
   "e": 31.934,
   "line": "dbl"
  },
  {
   "w": "and",
   "s": 32.234,
   "e": 32.374,
   "line": "dbl"
  },
  {
   "w": "the",
   "s": 32.374,
   "e": 32.474,
   "line": "dbl"
  },
  {
   "w": "customer",
   "s": 32.474,
   "e": 32.854,
   "line": "dbl"
  },
  {
   "w": "is",
   "s": 32.854,
   "e": 33.114,
   "line": "dbl"
  },
  {
   "w": "double-charged.",
   "s": 33.114,
   "e": 34.434,
   "line": "dbl"
  },
  {
   "w": "Which,",
   "s": 34.434,
   "e": 34.694,
   "line": "dbl"
  },
  {
   "w": "the",
   "s": 34.854,
   "e": 35.054,
   "line": "dbl"
  },
  {
   "w": "post",
   "s": 35.054,
   "e": 35.254,
   "line": "dbl"
  },
  {
   "w": "says,",
   "s": 35.254,
   "e": 35.594,
   "line": "dbl"
  },
  {
   "w": "is",
   "s": 35.814,
   "e": 35.954,
   "line": "dbl"
  },
  {
   "w": "very",
   "s": 35.954,
   "e": 36.174,
   "line": "dbl"
  },
  {
   "w": "bad.",
   "s": 36.174,
   "e": 36.434,
   "line": "dbl"
  },
  {
   "w": "This",
   "s": 37.066,
   "e": 37.226,
   "line": "name"
  },
  {
   "w": "is",
   "s": 37.226,
   "e": 37.366,
   "line": "name"
  },
  {
   "w": "called",
   "s": 37.366,
   "e": 37.626,
   "line": "name"
  },
  {
   "w": "idempotency.",
   "s": 37.626,
   "e": 38.486,
   "line": "name"
  },
  {
   "w": "Call",
   "s": 38.906,
   "e": 39.186,
   "line": "name"
  },
  {
   "w": "it",
   "s": 39.186,
   "e": 39.346,
   "line": "name"
  },
  {
   "w": "any",
   "s": 39.346,
   "e": 39.466,
   "line": "name"
  },
  {
   "w": "number",
   "s": 39.466,
   "e": 39.666,
   "line": "name"
  },
  {
   "w": "of",
   "s": 39.666,
   "e": 39.786,
   "line": "name"
  },
  {
   "w": "times;",
   "s": 39.786,
   "e": 40.146,
   "line": "name"
  },
  {
   "w": "it",
   "s": 40.426,
   "e": 40.546,
   "line": "name"
  },
  {
   "w": "happens",
   "s": 40.546,
   "e": 40.806,
   "line": "name"
  },
  {
   "w": "once.",
   "s": 40.806,
   "e": 41.106,
   "line": "name"
  },
  {
   "w": "Like",
   "s": 41.646,
   "e": 41.765,
   "line": "token"
  },
  {
   "w": "a",
   "s": 41.765,
   "e": 41.866,
   "line": "token"
  },
  {
   "w": "token",
   "s": 41.866,
   "e": 42.226,
   "line": "token"
  },
  {
   "w": "at",
   "s": 42.226,
   "e": 42.386,
   "line": "token"
  },
  {
   "w": "a",
   "s": 42.386,
   "e": 42.466,
   "line": "token"
  },
  {
   "w": "counter.",
   "s": 42.466,
   "e": 42.826,
   "line": "token"
  },
  {
   "w": "Show",
   "s": 43.186,
   "e": 43.526,
   "line": "token"
  },
  {
   "w": "the",
   "s": 43.526,
   "e": 43.646,
   "line": "token"
  },
  {
   "w": "same",
   "s": 43.646,
   "e": 43.826,
   "line": "token"
  },
  {
   "w": "token",
   "s": 43.826,
   "e": 44.226,
   "line": "token"
  },
  {
   "w": "twice:",
   "s": 44.226,
   "e": 44.726,
   "line": "token"
  },
  {
   "w": "already",
   "s": 44.886,
   "e": 45.125,
   "line": "token"
  },
  {
   "w": "paid,",
   "s": 45.125,
   "e": 45.486,
   "line": "token"
  },
  {
   "w": "here's",
   "s": 45.706,
   "e": 45.966,
   "line": "token"
  },
  {
   "w": "your",
   "s": 45.966,
   "e": 46.066,
   "line": "token"
  },
  {
   "w": "receipt.",
   "s": 46.066,
   "e": 46.366,
   "line": "token"
  },
  {
   "w": "Stripe",
   "s": 46.939,
   "e": 47.359,
   "line": "key"
  },
  {
   "w": "uses",
   "s": 47.359,
   "e": 47.559,
   "line": "key"
  },
  {
   "w": "an",
   "s": 47.559,
   "e": 47.799,
   "line": "key"
  },
  {
   "w": "idempotency",
   "s": 47.799,
   "e": 48.499,
   "line": "key"
  },
  {
   "w": "key:",
   "s": 48.499,
   "e": 48.819,
   "line": "key"
  },
  {
   "w": "one",
   "s": 49.339,
   "e": 49.599,
   "line": "key"
  },
  {
   "w": "unique",
   "s": 49.599,
   "e": 49.919,
   "line": "key"
  },
  {
   "w": "ID",
   "s": 49.919,
   "e": 50.299,
   "line": "key"
  },
  {
   "w": "per",
   "s": 50.299,
   "e": 50.579,
   "line": "key"
  },
  {
   "w": "payment,",
   "s": 50.579,
   "e": 50.879,
   "line": "key"
  },
  {
   "w": "and",
   "s": 51.239,
   "e": 51.359,
   "line": "key"
  },
  {
   "w": "every",
   "s": 51.359,
   "e": 51.679,
   "line": "key"
  },
  {
   "w": "retry",
   "s": 51.679,
   "e": 52.119,
   "line": "key"
  },
  {
   "w": "reuses",
   "s": 52.119,
   "e": 52.579,
   "line": "key"
  },
  {
   "w": "it.",
   "s": 52.579,
   "e": 52.819,
   "line": "key"
  },
  {
   "w": "The",
   "s": 53.21,
   "e": 53.31,
   "line": "look"
  },
  {
   "w": "server",
   "s": 53.31,
   "e": 53.61,
   "line": "look"
  },
  {
   "w": "sees",
   "s": 53.61,
   "e": 53.93,
   "line": "look"
  },
  {
   "w": "the",
   "s": 53.93,
   "e": 54.17,
   "line": "look"
  },
  {
   "w": "key",
   "s": 54.17,
   "e": 54.41,
   "line": "look"
  },
  {
   "w": "already",
   "s": 54.41,
   "e": 54.77,
   "line": "look"
  },
  {
   "w": "succeeded",
   "s": 54.77,
   "e": 55.27,
   "line": "look"
  },
  {
   "w": "and",
   "s": 55.27,
   "e": 55.81,
   "line": "look"
  },
  {
   "w": "returns",
   "s": 55.81,
   "e": 56.09,
   "line": "look"
  },
  {
   "w": "the",
   "s": 56.09,
   "e": 56.43,
   "line": "look"
  },
  {
   "w": "saved",
   "s": 56.43,
   "e": 56.71,
   "line": "look"
  },
  {
   "w": "result.",
   "s": 56.71,
   "e": 57.11,
   "line": "look"
  },
  {
   "w": "Charged",
   "s": 57.57,
   "e": 58.07,
   "line": "look"
  },
  {
   "w": "only",
   "s": 58.07,
   "e": 58.33,
   "line": "look"
  },
  {
   "w": "once.",
   "s": 58.33,
   "e": 58.63,
   "line": "look"
  },
  {
   "w": "And",
   "s": 59.192,
   "e": 59.312,
   "line": "backoff"
  },
  {
   "w": "retry",
   "s": 59.312,
   "e": 59.732,
   "line": "backoff"
  },
  {
   "w": "responsibly:",
   "s": 59.732,
   "e": 60.432,
   "line": "backoff"
  },
  {
   "w": "back",
   "s": 60.972,
   "e": 61.112,
   "line": "backoff"
  },
  {
   "w": "off",
   "s": 61.112,
   "e": 61.332,
   "line": "backoff"
  },
  {
   "w": "exponentially,",
   "s": 61.332,
   "e": 61.772,
   "line": "backoff"
  },
  {
   "w": "add",
   "s": 62.372,
   "e": 62.592,
   "line": "backoff"
  },
  {
   "w": "random",
   "s": 62.592,
   "e": 62.932,
   "line": "backoff"
  },
  {
   "w": "jitter,",
   "s": 62.932,
   "e": 63.332,
   "line": "backoff"
  },
  {
   "w": "avoid",
   "s": 63.472,
   "e": 63.632,
   "line": "backoff"
  },
  {
   "w": "a",
   "s": 63.632,
   "e": 63.682,
   "line": "backoff"
  },
  {
   "w": "thundering",
   "s": 63.632,
   "e": 64.252,
   "line": "backoff"
  },
  {
   "w": "herd.",
   "s": 64.252,
   "e": 64.472,
   "line": "backoff"
  },
  {
   "w": "The",
   "s": 65.032,
   "e": 65.112,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 65.112,
   "e": 65.492,
   "line": "cost"
  },
  {
   "w": "the",
   "s": 65.832,
   "e": 65.932,
   "line": "cost"
  },
  {
   "w": "server",
   "s": 65.932,
   "e": 66.192,
   "line": "cost"
  },
  {
   "w": "stores",
   "s": 66.192,
   "e": 66.552,
   "line": "cost"
  },
  {
   "w": "every",
   "s": 66.552,
   "e": 66.892,
   "line": "cost"
  },
  {
   "w": "key",
   "s": 66.892,
   "e": 67.232,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 67.232,
   "e": 67.432,
   "line": "cost"
  },
  {
   "w": "its",
   "s": 67.432,
   "e": 67.552,
   "line": "cost"
  },
  {
   "w": "result,",
   "s": 67.552,
   "e": 67.912,
   "line": "cost"
  },
  {
   "w": "one",
   "s": 68.292,
   "e": 68.552,
   "line": "cost"
  },
  {
   "w": "key",
   "s": 68.552,
   "e": 68.812,
   "line": "cost"
  },
  {
   "w": "must",
   "s": 68.812,
   "e": 69.032,
   "line": "cost"
  },
  {
   "w": "never",
   "s": 69.032,
   "e": 69.292,
   "line": "cost"
  },
  {
   "w": "cover",
   "s": 69.292,
   "e": 69.592,
   "line": "cost"
  },
  {
   "w": "two",
   "s": 69.592,
   "e": 69.872,
   "line": "cost"
  },
  {
   "w": "payments,",
   "s": 69.872,
   "e": 70.192,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 70.692,
   "e": 70.832,
   "line": "cost"
  },
  {
   "w": "midway",
   "s": 70.832,
   "e": 71.172,
   "line": "cost"
  },
  {
   "w": "failures",
   "s": 71.172,
   "e": 71.592,
   "line": "cost"
  },
  {
   "w": "stay",
   "s": 71.592,
   "e": 71.852,
   "line": "cost"
  },
  {
   "w": "hard.",
   "s": 71.852,
   "e": 72.172,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 72.723,
   "e": 72.823,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 72.823,
   "e": 72.923,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 72.923,
   "e": 73.283,
   "line": "intv"
  },
  {
   "w": "say",
   "s": 73.703,
   "e": 73.903,
   "line": "intv"
  },
  {
   "w": "which",
   "s": 73.903,
   "e": 74.063,
   "line": "intv"
  },
  {
   "w": "calls",
   "s": 74.063,
   "e": 74.323,
   "line": "intv"
  },
  {
   "w": "need",
   "s": 74.323,
   "e": 74.543,
   "line": "intv"
  },
  {
   "w": "a",
   "s": 74.543,
   "e": 74.663,
   "line": "intv"
  },
  {
   "w": "key,",
   "s": 74.663,
   "e": 74.943,
   "line": "intv"
  },
  {
   "w": "store",
   "s": 75.223,
   "e": 75.443,
   "line": "intv"
  },
  {
   "w": "key",
   "s": 75.443,
   "e": 75.703,
   "line": "intv"
  },
  {
   "w": "to",
   "s": 75.703,
   "e": 75.823,
   "line": "intv"
  },
  {
   "w": "result,",
   "s": 75.823,
   "e": 76.163,
   "line": "intv"
  },
  {
   "w": "retry",
   "s": 76.463,
   "e": 76.863,
   "line": "intv"
  },
  {
   "w": "with",
   "s": 76.863,
   "e": 77.043,
   "line": "intv"
  },
  {
   "w": "backoff",
   "s": 77.043,
   "e": 77.523,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 77.523,
   "e": 77.703,
   "line": "intv"
  },
  {
   "w": "jitter.",
   "s": 77.703,
   "e": 77.963,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 78.518,
   "e": 78.618,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 78.618,
   "e": 79.018,
   "line": "turn"
  },
  {
   "w": "PUT",
   "s": 79.018,
   "e": 79.278,
   "line": "turn"
  },
  {
   "w": "users/7,",
   "s": 79.518,
   "e": 79.918,
   "line": "turn"
  },
  {
   "w": "name",
   "s": 80.078,
   "e": 80.258,
   "line": "turn"
  },
  {
   "w": "Asha,",
   "s": 80.258,
   "e": 80.638,
   "line": "turn"
  },
  {
   "w": "sent",
   "s": 80.718,
   "e": 80.918,
   "line": "turn"
  },
  {
   "w": "twice.",
   "s": 80.918,
   "e": 81.398,
   "line": "turn"
  },
  {
   "w": "Does",
   "s": 81.758,
   "e": 81.898,
   "line": "turn"
  },
  {
   "w": "it",
   "s": 81.898,
   "e": 81.998,
   "line": "turn"
  },
  {
   "w": "need",
   "s": 81.998,
   "e": 82.118,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 82.118,
   "e": 82.218,
   "line": "turn"
  },
  {
   "w": "key?",
   "s": 82.218,
   "e": 82.438,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 82.818,
   "e": 83.038,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 83.038,
   "e": 83.198,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 83.198,
   "e": 83.278,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 83.278,
   "e": 83.358,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 83.358,
   "e": 83.618,
   "line": "turn"
  }
 ]
};
