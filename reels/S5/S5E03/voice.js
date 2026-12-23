window.VOICE = {
 "total": 87.24,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 4.012,
   "text": "You open a streaming app. Its home page calls thirty services."
  },
  {
   "id": "hook2",
   "start": 4.262,
   "end": 9.006,
   "text": "Ratings slows to a crawl. Seconds later, the whole page is down, for everyone."
  },
  {
   "id": "ask",
   "start": 9.406,
   "end": 12.622,
   "text": "The interviewer asks: how should that page call its services?"
  },
  {
   "id": "you",
   "start": 12.872,
   "end": 15.781,
   "text": "You say: call each directly, and wait. Sounds right."
  },
  {
   "id": "math",
   "start": 16.181,
   "end": 24.446,
   "text": "Netflix ran the numbers: thirty services at 99.99% each give you 99.7%, at best."
  },
  {
   "id": "fail",
   "start": 24.746,
   "end": 29.092,
   "text": "That's 3 million failures per billion requests. Over two hours down a month."
  },
  {
   "id": "slow",
   "start": 29.492,
   "end": 33.877,
   "text": "And slow is worse than down. Each request stuck on ratings holds a thread."
  },
  {
   "id": "out",
   "start": 34.127,
   "end": 38.005,
   "text": "Threads run out. Requests that never needed ratings can't run either."
  },
  {
   "id": "name",
   "start": 38.405,
   "end": 42.975,
   "text": "This is called a circuit breaker. Like a fuse: one room trips, the house stays lit."
  },
  {
   "id": "nflx",
   "start": 43.325,
   "end": 49.918,
   "text": "Netflix began Hystrix in 2011. Its wiki counts tens of billions of thread-isolated calls a day."
  },
  {
   "id": "open",
   "start": 50.218,
   "end": 54.227,
   "text": "Enough traffic, too many errors, and it trips open. Calls fail fast."
  },
  {
   "id": "half",
   "start": 54.477,
   "end": 59.36,
   "text": "After a sleep window, one trial call. Success closes it; failure reopens it."
  },
  {
   "id": "bulk",
   "start": 59.71,
   "end": 64.84,
   "text": "Plus bulkheads: each service gets its own small pool. Ratings fills only its own."
  },
  {
   "id": "fall",
   "start": 65.14,
   "end": 69.571,
   "text": "Whatever goes wrong, it serves a fallback. The page loads, minus ratings."
  },
  {
   "id": "cost",
   "start": 69.971,
   "end": 74.114,
   "text": "The cost: overhead on every call, and a fallback to design for each one."
  },
  {
   "id": "intv",
   "start": 74.514,
   "end": 79.92,
   "text": "In your interview: time out every call, isolate each dependency, and say what users see."
  },
  {
   "id": "turn",
   "start": 80.32,
   "end": 85.64,
   "text": "Your turn. Ratings can fall back to nothing. What if payments is down? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "You",
   "s": 0.4,
   "e": 0.52,
   "line": "hook1"
  },
  {
   "w": "open",
   "s": 0.52,
   "e": 0.78,
   "line": "hook1"
  },
  {
   "w": "a",
   "s": 0.78,
   "e": 0.94,
   "line": "hook1"
  },
  {
   "w": "streaming",
   "s": 0.94,
   "e": 1.18,
   "line": "hook1"
  },
  {
   "w": "app.",
   "s": 1.18,
   "e": 1.52,
   "line": "hook1"
  },
  {
   "w": "Its",
   "s": 1.92,
   "e": 2.0,
   "line": "hook1"
  },
  {
   "w": "home",
   "s": 2.0,
   "e": 2.26,
   "line": "hook1"
  },
  {
   "w": "page",
   "s": 2.26,
   "e": 2.54,
   "line": "hook1"
  },
  {
   "w": "calls",
   "s": 2.54,
   "e": 2.9,
   "line": "hook1"
  },
  {
   "w": "thirty",
   "s": 2.9,
   "e": 3.24,
   "line": "hook1"
  },
  {
   "w": "services.",
   "s": 3.24,
   "e": 3.64,
   "line": "hook1"
  },
  {
   "w": "Ratings",
   "s": 4.262,
   "e": 4.782,
   "line": "hook2"
  },
  {
   "w": "slows",
   "s": 4.782,
   "e": 4.962,
   "line": "hook2"
  },
  {
   "w": "to",
   "s": 4.962,
   "e": 5.262,
   "line": "hook2"
  },
  {
   "w": "a",
   "s": 5.262,
   "e": 5.362,
   "line": "hook2"
  },
  {
   "w": "crawl.",
   "s": 5.362,
   "e": 5.582,
   "line": "hook2"
  },
  {
   "w": "Seconds",
   "s": 6.042,
   "e": 6.542,
   "line": "hook2"
  },
  {
   "w": "later,",
   "s": 6.542,
   "e": 6.642,
   "line": "hook2"
  },
  {
   "w": "the",
   "s": 6.642,
   "e": 7.002,
   "line": "hook2"
  },
  {
   "w": "whole",
   "s": 7.002,
   "e": 7.202,
   "line": "hook2"
  },
  {
   "w": "page",
   "s": 7.202,
   "e": 7.482,
   "line": "hook2"
  },
  {
   "w": "is",
   "s": 7.482,
   "e": 7.742,
   "line": "hook2"
  },
  {
   "w": "down,",
   "s": 7.742,
   "e": 8.042,
   "line": "hook2"
  },
  {
   "w": "for",
   "s": 8.262,
   "e": 8.382,
   "line": "hook2"
  },
  {
   "w": "everyone.",
   "s": 8.382,
   "e": 8.722,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 9.406,
   "e": 9.506,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 9.506,
   "e": 10.006,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 10.006,
   "e": 10.326,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 10.666,
   "e": 10.846,
   "line": "ask"
  },
  {
   "w": "should",
   "s": 10.846,
   "e": 11.026,
   "line": "ask"
  },
  {
   "w": "that",
   "s": 11.026,
   "e": 11.166,
   "line": "ask"
  },
  {
   "w": "page",
   "s": 11.166,
   "e": 11.466,
   "line": "ask"
  },
  {
   "w": "call",
   "s": 11.466,
   "e": 11.766,
   "line": "ask"
  },
  {
   "w": "its",
   "s": 11.766,
   "e": 11.926,
   "line": "ask"
  },
  {
   "w": "services?",
   "s": 11.926,
   "e": 12.266,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 12.872,
   "e": 12.992,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 12.992,
   "e": 13.192,
   "line": "you"
  },
  {
   "w": "call",
   "s": 13.192,
   "e": 13.492,
   "line": "you"
  },
  {
   "w": "each",
   "s": 13.492,
   "e": 13.732,
   "line": "you"
  },
  {
   "w": "directly,",
   "s": 13.732,
   "e": 14.192,
   "line": "you"
  },
  {
   "w": "and",
   "s": 14.392,
   "e": 14.442,
   "line": "you"
  },
  {
   "w": "wait.",
   "s": 14.412,
   "e": 14.612,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 14.972,
   "e": 15.292,
   "line": "you"
  },
  {
   "w": "right.",
   "s": 15.292,
   "e": 15.552,
   "line": "you"
  },
  {
   "w": "Netflix",
   "s": 16.181,
   "e": 16.501,
   "line": "math"
  },
  {
   "w": "ran",
   "s": 16.501,
   "e": 16.901,
   "line": "math"
  },
  {
   "w": "the",
   "s": 16.901,
   "e": 17.041,
   "line": "math"
  },
  {
   "w": "numbers:",
   "s": 17.041,
   "e": 17.381,
   "line": "math"
  },
  {
   "w": "thirty",
   "s": 17.381,
   "e": 18.221,
   "line": "math"
  },
  {
   "w": "services",
   "s": 18.221,
   "e": 18.701,
   "line": "math"
  },
  {
   "w": "at",
   "s": 18.701,
   "e": 19.021,
   "line": "math"
  },
  {
   "w": "99.99%",
   "s": 19.021,
   "e": 20.861,
   "line": "math"
  },
  {
   "w": "each",
   "s": 20.861,
   "e": 21.401,
   "line": "math"
  },
  {
   "w": "give",
   "s": 21.401,
   "e": 21.601,
   "line": "math"
  },
  {
   "w": "you",
   "s": 21.601,
   "e": 21.721,
   "line": "math"
  },
  {
   "w": "99.7%,",
   "s": 21.721,
   "e": 23.541,
   "line": "math"
  },
  {
   "w": "at",
   "s": 23.541,
   "e": 23.901,
   "line": "math"
  },
  {
   "w": "best.",
   "s": 23.901,
   "e": 24.161,
   "line": "math"
  },
  {
   "w": "That's",
   "s": 24.746,
   "e": 25.006,
   "line": "fail"
  },
  {
   "w": "3",
   "s": 25.006,
   "e": 25.246,
   "line": "fail"
  },
  {
   "w": "million",
   "s": 25.246,
   "e": 25.566,
   "line": "fail"
  },
  {
   "w": "failures",
   "s": 25.566,
   "e": 26.046,
   "line": "fail"
  },
  {
   "w": "per",
   "s": 26.046,
   "e": 26.326,
   "line": "fail"
  },
  {
   "w": "billion",
   "s": 26.326,
   "e": 26.646,
   "line": "fail"
  },
  {
   "w": "requests.",
   "s": 26.646,
   "e": 27.166,
   "line": "fail"
  },
  {
   "w": "Over",
   "s": 27.606,
   "e": 27.886,
   "line": "fail"
  },
  {
   "w": "two",
   "s": 27.886,
   "e": 28.146,
   "line": "fail"
  },
  {
   "w": "hours",
   "s": 28.146,
   "e": 28.446,
   "line": "fail"
  },
  {
   "w": "down",
   "s": 28.446,
   "e": 28.706,
   "line": "fail"
  },
  {
   "w": "a",
   "s": 28.706,
   "e": 28.846,
   "line": "fail"
  },
  {
   "w": "month.",
   "s": 28.846,
   "e": 28.966,
   "line": "fail"
  },
  {
   "w": "And",
   "s": 29.492,
   "e": 29.592,
   "line": "slow"
  },
  {
   "w": "slow",
   "s": 29.592,
   "e": 29.872,
   "line": "slow"
  },
  {
   "w": "is",
   "s": 29.872,
   "e": 30.152,
   "line": "slow"
  },
  {
   "w": "worse",
   "s": 30.152,
   "e": 30.372,
   "line": "slow"
  },
  {
   "w": "than",
   "s": 30.372,
   "e": 30.632,
   "line": "slow"
  },
  {
   "w": "down.",
   "s": 30.632,
   "e": 30.872,
   "line": "slow"
  },
  {
   "w": "Each",
   "s": 31.312,
   "e": 31.632,
   "line": "slow"
  },
  {
   "w": "request",
   "s": 31.632,
   "e": 31.992,
   "line": "slow"
  },
  {
   "w": "stuck",
   "s": 31.992,
   "e": 32.412,
   "line": "slow"
  },
  {
   "w": "on",
   "s": 32.412,
   "e": 32.612,
   "line": "slow"
  },
  {
   "w": "ratings",
   "s": 32.612,
   "e": 32.872,
   "line": "slow"
  },
  {
   "w": "holds",
   "s": 32.872,
   "e": 33.292,
   "line": "slow"
  },
  {
   "w": "a",
   "s": 33.292,
   "e": 33.472,
   "line": "slow"
  },
  {
   "w": "thread.",
   "s": 33.472,
   "e": 33.712,
   "line": "slow"
  },
  {
   "w": "Threads",
   "s": 34.127,
   "e": 34.467,
   "line": "out"
  },
  {
   "w": "run",
   "s": 34.467,
   "e": 34.607,
   "line": "out"
  },
  {
   "w": "out.",
   "s": 34.607,
   "e": 34.847,
   "line": "out"
  },
  {
   "w": "Requests",
   "s": 35.247,
   "e": 35.707,
   "line": "out"
  },
  {
   "w": "that",
   "s": 35.707,
   "e": 35.887,
   "line": "out"
  },
  {
   "w": "never",
   "s": 35.887,
   "e": 36.127,
   "line": "out"
  },
  {
   "w": "needed",
   "s": 36.127,
   "e": 36.387,
   "line": "out"
  },
  {
   "w": "ratings",
   "s": 36.387,
   "e": 36.827,
   "line": "out"
  },
  {
   "w": "can't",
   "s": 36.827,
   "e": 37.347,
   "line": "out"
  },
  {
   "w": "run",
   "s": 37.347,
   "e": 37.487,
   "line": "out"
  },
  {
   "w": "either.",
   "s": 37.487,
   "e": 37.767,
   "line": "out"
  },
  {
   "w": "This",
   "s": 38.405,
   "e": 38.545,
   "line": "name"
  },
  {
   "w": "is",
   "s": 38.545,
   "e": 38.685,
   "line": "name"
  },
  {
   "w": "called",
   "s": 38.685,
   "e": 38.925,
   "line": "name"
  },
  {
   "w": "a",
   "s": 38.925,
   "e": 39.065,
   "line": "name"
  },
  {
   "w": "circuit",
   "s": 39.065,
   "e": 39.325,
   "line": "name"
  },
  {
   "w": "breaker.",
   "s": 39.325,
   "e": 39.685,
   "line": "name"
  },
  {
   "w": "Like",
   "s": 40.145,
   "e": 40.305,
   "line": "name"
  },
  {
   "w": "a",
   "s": 40.305,
   "e": 40.425,
   "line": "name"
  },
  {
   "w": "fuse:",
   "s": 40.425,
   "e": 40.665,
   "line": "name"
  },
  {
   "w": "one",
   "s": 41.165,
   "e": 41.325,
   "line": "name"
  },
  {
   "w": "room",
   "s": 41.325,
   "e": 41.545,
   "line": "name"
  },
  {
   "w": "trips,",
   "s": 41.545,
   "e": 41.925,
   "line": "name"
  },
  {
   "w": "the",
   "s": 41.985,
   "e": 42.065,
   "line": "name"
  },
  {
   "w": "house",
   "s": 42.065,
   "e": 42.245,
   "line": "name"
  },
  {
   "w": "stays",
   "s": 42.245,
   "e": 42.525,
   "line": "name"
  },
  {
   "w": "lit.",
   "s": 42.525,
   "e": 42.785,
   "line": "name"
  },
  {
   "w": "Netflix",
   "s": 43.325,
   "e": 43.645,
   "line": "nflx"
  },
  {
   "w": "began",
   "s": 43.645,
   "e": 44.145,
   "line": "nflx"
  },
  {
   "w": "Hystrix",
   "s": 44.145,
   "e": 44.665,
   "line": "nflx"
  },
  {
   "w": "in",
   "s": 44.665,
   "e": 45.005,
   "line": "nflx"
  },
  {
   "w": "2011.",
   "s": 45.005,
   "e": 45.585,
   "line": "nflx"
  },
  {
   "w": "Its",
   "s": 46.265,
   "e": 46.405,
   "line": "nflx"
  },
  {
   "w": "wiki",
   "s": 46.405,
   "e": 46.725,
   "line": "nflx"
  },
  {
   "w": "counts",
   "s": 46.725,
   "e": 47.025,
   "line": "nflx"
  },
  {
   "w": "tens",
   "s": 47.025,
   "e": 47.445,
   "line": "nflx"
  },
  {
   "w": "of",
   "s": 47.445,
   "e": 47.585,
   "line": "nflx"
  },
  {
   "w": "billions",
   "s": 47.585,
   "e": 47.865,
   "line": "nflx"
  },
  {
   "w": "of",
   "s": 47.865,
   "e": 48.205,
   "line": "nflx"
  },
  {
   "w": "thread-isolated",
   "s": 48.205,
   "e": 49.085,
   "line": "nflx"
  },
  {
   "w": "calls",
   "s": 49.085,
   "e": 49.385,
   "line": "nflx"
  },
  {
   "w": "a",
   "s": 49.385,
   "e": 49.545,
   "line": "nflx"
  },
  {
   "w": "day.",
   "s": 49.545,
   "e": 49.745,
   "line": "nflx"
  },
  {
   "w": "Enough",
   "s": 50.218,
   "e": 50.358,
   "line": "open"
  },
  {
   "w": "traffic,",
   "s": 50.358,
   "e": 50.938,
   "line": "open"
  },
  {
   "w": "too",
   "s": 51.078,
   "e": 51.198,
   "line": "open"
  },
  {
   "w": "many",
   "s": 51.198,
   "e": 51.358,
   "line": "open"
  },
  {
   "w": "errors,",
   "s": 51.358,
   "e": 51.658,
   "line": "open"
  },
  {
   "w": "and",
   "s": 51.878,
   "e": 51.938,
   "line": "open"
  },
  {
   "w": "it",
   "s": 51.938,
   "e": 52.038,
   "line": "open"
  },
  {
   "w": "trips",
   "s": 52.038,
   "e": 52.298,
   "line": "open"
  },
  {
   "w": "open.",
   "s": 52.298,
   "e": 52.558,
   "line": "open"
  },
  {
   "w": "Calls",
   "s": 53.078,
   "e": 53.418,
   "line": "open"
  },
  {
   "w": "fail",
   "s": 53.418,
   "e": 53.598,
   "line": "open"
  },
  {
   "w": "fast.",
   "s": 53.598,
   "e": 53.938,
   "line": "open"
  },
  {
   "w": "After",
   "s": 54.477,
   "e": 54.717,
   "line": "half"
  },
  {
   "w": "a",
   "s": 54.717,
   "e": 54.877,
   "line": "half"
  },
  {
   "w": "sleep",
   "s": 54.877,
   "e": 55.017,
   "line": "half"
  },
  {
   "w": "window,",
   "s": 55.017,
   "e": 55.357,
   "line": "half"
  },
  {
   "w": "one",
   "s": 55.597,
   "e": 55.697,
   "line": "half"
  },
  {
   "w": "trial",
   "s": 55.697,
   "e": 56.057,
   "line": "half"
  },
  {
   "w": "call.",
   "s": 56.057,
   "e": 56.377,
   "line": "half"
  },
  {
   "w": "Success",
   "s": 56.837,
   "e": 57.177,
   "line": "half"
  },
  {
   "w": "closes",
   "s": 57.177,
   "e": 57.677,
   "line": "half"
  },
  {
   "w": "it;",
   "s": 57.677,
   "e": 57.937,
   "line": "half"
  },
  {
   "w": "failure",
   "s": 58.237,
   "e": 58.517,
   "line": "half"
  },
  {
   "w": "reopens",
   "s": 58.517,
   "e": 59.077,
   "line": "half"
  },
  {
   "w": "it.",
   "s": 59.077,
   "e": 59.237,
   "line": "half"
  },
  {
   "w": "Plus",
   "s": 59.71,
   "e": 59.87,
   "line": "bulk"
  },
  {
   "w": "bulkheads:",
   "s": 59.87,
   "e": 60.47,
   "line": "bulk"
  },
  {
   "w": "each",
   "s": 60.81,
   "e": 60.99,
   "line": "bulk"
  },
  {
   "w": "service",
   "s": 60.99,
   "e": 61.31,
   "line": "bulk"
  },
  {
   "w": "gets",
   "s": 61.31,
   "e": 61.59,
   "line": "bulk"
  },
  {
   "w": "its",
   "s": 61.59,
   "e": 61.77,
   "line": "bulk"
  },
  {
   "w": "own",
   "s": 61.77,
   "e": 61.95,
   "line": "bulk"
  },
  {
   "w": "small",
   "s": 61.95,
   "e": 62.19,
   "line": "bulk"
  },
  {
   "w": "pool.",
   "s": 62.19,
   "e": 62.51,
   "line": "bulk"
  },
  {
   "w": "Ratings",
   "s": 63.13,
   "e": 63.61,
   "line": "bulk"
  },
  {
   "w": "fills",
   "s": 63.61,
   "e": 63.79,
   "line": "bulk"
  },
  {
   "w": "only",
   "s": 63.79,
   "e": 64.19,
   "line": "bulk"
  },
  {
   "w": "its",
   "s": 64.19,
   "e": 64.41,
   "line": "bulk"
  },
  {
   "w": "own.",
   "s": 64.41,
   "e": 64.65,
   "line": "bulk"
  },
  {
   "w": "Whatever",
   "s": 65.14,
   "e": 65.4,
   "line": "fall"
  },
  {
   "w": "goes",
   "s": 65.4,
   "e": 65.7,
   "line": "fall"
  },
  {
   "w": "wrong,",
   "s": 65.7,
   "e": 66.0,
   "line": "fall"
  },
  {
   "w": "it",
   "s": 66.24,
   "e": 66.3,
   "line": "fall"
  },
  {
   "w": "serves",
   "s": 66.3,
   "e": 66.56,
   "line": "fall"
  },
  {
   "w": "a",
   "s": 66.56,
   "e": 66.7,
   "line": "fall"
  },
  {
   "w": "fallback.",
   "s": 66.7,
   "e": 67.06,
   "line": "fall"
  },
  {
   "w": "The",
   "s": 67.62,
   "e": 67.67,
   "line": "fall"
  },
  {
   "w": "page",
   "s": 67.66,
   "e": 67.94,
   "line": "fall"
  },
  {
   "w": "loads,",
   "s": 67.94,
   "e": 68.34,
   "line": "fall"
  },
  {
   "w": "minus",
   "s": 68.62,
   "e": 68.82,
   "line": "fall"
  },
  {
   "w": "ratings.",
   "s": 68.82,
   "e": 69.2,
   "line": "fall"
  },
  {
   "w": "The",
   "s": 69.971,
   "e": 70.051,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 70.051,
   "e": 70.471,
   "line": "cost"
  },
  {
   "w": "overhead",
   "s": 70.751,
   "e": 71.151,
   "line": "cost"
  },
  {
   "w": "on",
   "s": 71.151,
   "e": 71.351,
   "line": "cost"
  },
  {
   "w": "every",
   "s": 71.351,
   "e": 71.591,
   "line": "cost"
  },
  {
   "w": "call,",
   "s": 71.591,
   "e": 71.891,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 72.251,
   "e": 72.351,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 72.351,
   "e": 72.431,
   "line": "cost"
  },
  {
   "w": "fallback",
   "s": 72.431,
   "e": 72.791,
   "line": "cost"
  },
  {
   "w": "to",
   "s": 72.791,
   "e": 72.951,
   "line": "cost"
  },
  {
   "w": "design",
   "s": 72.951,
   "e": 73.311,
   "line": "cost"
  },
  {
   "w": "for",
   "s": 73.311,
   "e": 73.531,
   "line": "cost"
  },
  {
   "w": "each",
   "s": 73.531,
   "e": 73.771,
   "line": "cost"
  },
  {
   "w": "one.",
   "s": 73.771,
   "e": 73.971,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 74.514,
   "e": 74.634,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 74.634,
   "e": 74.734,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 74.734,
   "e": 75.114,
   "line": "intv"
  },
  {
   "w": "time",
   "s": 75.534,
   "e": 75.794,
   "line": "intv"
  },
  {
   "w": "out",
   "s": 75.794,
   "e": 76.034,
   "line": "intv"
  },
  {
   "w": "every",
   "s": 76.034,
   "e": 76.294,
   "line": "intv"
  },
  {
   "w": "call,",
   "s": 76.294,
   "e": 76.614,
   "line": "intv"
  },
  {
   "w": "isolate",
   "s": 76.934,
   "e": 77.334,
   "line": "intv"
  },
  {
   "w": "each",
   "s": 77.334,
   "e": 77.634,
   "line": "intv"
  },
  {
   "w": "dependency,",
   "s": 77.634,
   "e": 78.154,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 78.554,
   "e": 78.734,
   "line": "intv"
  },
  {
   "w": "say",
   "s": 78.734,
   "e": 78.954,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 78.954,
   "e": 79.154,
   "line": "intv"
  },
  {
   "w": "users",
   "s": 79.154,
   "e": 79.414,
   "line": "intv"
  },
  {
   "w": "see.",
   "s": 79.414,
   "e": 79.774,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 80.32,
   "e": 80.44,
   "line": "turn"
  },
  {
   "w": "turn.",
   "s": 80.44,
   "e": 80.84,
   "line": "turn"
  },
  {
   "w": "Ratings",
   "s": 81.22,
   "e": 81.66,
   "line": "turn"
  },
  {
   "w": "can",
   "s": 81.66,
   "e": 81.76,
   "line": "turn"
  },
  {
   "w": "fall",
   "s": 81.76,
   "e": 82.02,
   "line": "turn"
  },
  {
   "w": "back",
   "s": 82.02,
   "e": 82.24,
   "line": "turn"
  },
  {
   "w": "to",
   "s": 82.24,
   "e": 82.44,
   "line": "turn"
  },
  {
   "w": "nothing.",
   "s": 82.44,
   "e": 82.66,
   "line": "turn"
  },
  {
   "w": "What",
   "s": 83.12,
   "e": 83.32,
   "line": "turn"
  },
  {
   "w": "if",
   "s": 83.32,
   "e": 83.42,
   "line": "turn"
  },
  {
   "w": "payments",
   "s": 83.42,
   "e": 83.72,
   "line": "turn"
  },
  {
   "w": "is",
   "s": 83.72,
   "e": 83.96,
   "line": "turn"
  },
  {
   "w": "down?",
   "s": 83.96,
   "e": 84.18,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 84.52,
   "e": 84.7,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 84.7,
   "e": 84.86,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 84.86,
   "e": 84.94,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 84.94,
   "e": 85.02,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 85.02,
   "e": 85.28,
   "line": "turn"
  }
 ]
};
