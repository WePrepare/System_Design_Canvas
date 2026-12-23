window.VOICE = {
 "total": 87.196,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 6.746,
   "text": "Your payments API serves thousands of businesses. One customer's script fires requests in a tight loop."
  },
  {
   "id": "hook2",
   "start": 7.046,
   "end": 10.049,
   "text": "Everyone else's card payments still have to go through."
  },
  {
   "id": "ask",
   "start": 10.449,
   "end": 13.77,
   "text": "The interviewer asks: how do you tell one caller to slow down?"
  },
  {
   "id": "you",
   "start": 14.02,
   "end": 18.349,
   "text": "You say: accept everything, and add servers as traffic grows. Sounds fair."
  },
  {
   "id": "break",
   "start": 18.698,
   "end": 25.02,
   "text": "But one caller's flood hits everyone. Slow calls get retried, piling load on what's already overloaded."
  },
  {
   "id": "stat",
   "start": 25.42,
   "end": 31.094,
   "text": "Stripe's blog describes four limiters. In one month, one of them rejected millions of requests."
  },
  {
   "id": "name",
   "start": 31.494,
   "end": 34.162,
   "text": "This is called rate limiting, with a token bucket."
  },
  {
   "id": "bucket",
   "start": 34.412,
   "end": 39.911,
   "text": "Each user gets a bucket. Every request costs a token. Tokens drip back at a steady rate."
  },
  {
   "id": "dry",
   "start": 40.211,
   "end": 45.102,
   "text": "Hammer the API and your bucket runs dry: you wait. Everyone else's stays full."
  },
  {
   "id": "four",
   "start": 45.502,
   "end": 52.008,
   "text": "Stripe's first: a set number of requests per second, per user. The second: only 20 in progress at once."
  },
  {
   "id": "shed",
   "start": 52.308,
   "end": 58.314,
   "text": "The other two are load shedders, watching the whole system. Test mode goes first, so charges keep flowing."
  },
  {
   "id": "built",
   "start": 58.714,
   "end": 63.548,
   "text": "The buckets live in Redis. If Redis breaks, they fail open: requests still go through."
  },
  {
   "id": "cost",
   "start": 63.948,
   "end": 69.601,
   "text": "The cost: some customers had to change their code. And someone decides whose requests matter less."
  },
  {
   "id": "intv",
   "start": 70.001,
   "end": 76.525,
   "text": "In your interview: a token bucket per user, a cap on expensive work, priority shedding, and what the client sees."
  },
  {
   "id": "turn",
   "start": 76.925,
   "end": 85.596,
   "text": "Your turn: a bucket of 10 tokens refills 1 a second. 15 requests hit at once. How many succeed immediately? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Your",
   "s": 0.4,
   "e": 0.5,
   "line": "hook1"
  },
  {
   "w": "payments",
   "s": 0.5,
   "e": 0.8,
   "line": "hook1"
  },
  {
   "w": "API",
   "s": 0.8,
   "e": 1.36,
   "line": "hook1"
  },
  {
   "w": "serves",
   "s": 1.36,
   "e": 1.98,
   "line": "hook1"
  },
  {
   "w": "thousands",
   "s": 1.98,
   "e": 2.58,
   "line": "hook1"
  },
  {
   "w": "of",
   "s": 2.58,
   "e": 2.72,
   "line": "hook1"
  },
  {
   "w": "businesses.",
   "s": 2.72,
   "e": 3.12,
   "line": "hook1"
  },
  {
   "w": "One",
   "s": 3.8,
   "e": 4.0,
   "line": "hook1"
  },
  {
   "w": "customer's",
   "s": 4.0,
   "e": 4.6,
   "line": "hook1"
  },
  {
   "w": "script",
   "s": 4.6,
   "e": 4.82,
   "line": "hook1"
  },
  {
   "w": "fires",
   "s": 4.82,
   "e": 5.22,
   "line": "hook1"
  },
  {
   "w": "requests",
   "s": 5.22,
   "e": 5.68,
   "line": "hook1"
  },
  {
   "w": "in",
   "s": 5.68,
   "e": 6.06,
   "line": "hook1"
  },
  {
   "w": "a",
   "s": 6.06,
   "e": 6.16,
   "line": "hook1"
  },
  {
   "w": "tight",
   "s": 6.16,
   "e": 6.34,
   "line": "hook1"
  },
  {
   "w": "loop.",
   "s": 6.34,
   "e": 6.54,
   "line": "hook1"
  },
  {
   "w": "Everyone",
   "s": 7.046,
   "e": 7.366,
   "line": "hook2"
  },
  {
   "w": "else's",
   "s": 7.366,
   "e": 7.886,
   "line": "hook2"
  },
  {
   "w": "card",
   "s": 7.886,
   "e": 8.126,
   "line": "hook2"
  },
  {
   "w": "payments",
   "s": 8.126,
   "e": 8.506,
   "line": "hook2"
  },
  {
   "w": "still",
   "s": 8.506,
   "e": 9.026,
   "line": "hook2"
  },
  {
   "w": "have",
   "s": 9.026,
   "e": 9.286,
   "line": "hook2"
  },
  {
   "w": "to",
   "s": 9.286,
   "e": 9.426,
   "line": "hook2"
  },
  {
   "w": "go",
   "s": 9.426,
   "e": 9.586,
   "line": "hook2"
  },
  {
   "w": "through.",
   "s": 9.586,
   "e": 9.826,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 10.449,
   "e": 10.549,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 10.549,
   "e": 11.069,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 11.069,
   "e": 11.349,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 11.709,
   "e": 11.869,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 11.869,
   "e": 11.989,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 11.989,
   "e": 12.089,
   "line": "ask"
  },
  {
   "w": "tell",
   "s": 12.089,
   "e": 12.289,
   "line": "ask"
  },
  {
   "w": "one",
   "s": 12.289,
   "e": 12.529,
   "line": "ask"
  },
  {
   "w": "caller",
   "s": 12.529,
   "e": 12.789,
   "line": "ask"
  },
  {
   "w": "to",
   "s": 12.789,
   "e": 13.029,
   "line": "ask"
  },
  {
   "w": "slow",
   "s": 13.029,
   "e": 13.209,
   "line": "ask"
  },
  {
   "w": "down?",
   "s": 13.209,
   "e": 13.529,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 14.02,
   "e": 14.14,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 14.14,
   "e": 14.38,
   "line": "you"
  },
  {
   "w": "accept",
   "s": 14.56,
   "e": 14.88,
   "line": "you"
  },
  {
   "w": "everything,",
   "s": 14.88,
   "e": 15.32,
   "line": "you"
  },
  {
   "w": "and",
   "s": 15.54,
   "e": 15.64,
   "line": "you"
  },
  {
   "w": "add",
   "s": 15.64,
   "e": 15.86,
   "line": "you"
  },
  {
   "w": "servers",
   "s": 15.86,
   "e": 16.18,
   "line": "you"
  },
  {
   "w": "as",
   "s": 16.18,
   "e": 16.44,
   "line": "you"
  },
  {
   "w": "traffic",
   "s": 16.44,
   "e": 16.82,
   "line": "you"
  },
  {
   "w": "grows.",
   "s": 16.82,
   "e": 17.08,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 17.52,
   "e": 17.8,
   "line": "you"
  },
  {
   "w": "fair.",
   "s": 17.8,
   "e": 18.12,
   "line": "you"
  },
  {
   "w": "But",
   "s": 18.698,
   "e": 18.798,
   "line": "break"
  },
  {
   "w": "one",
   "s": 18.798,
   "e": 18.978,
   "line": "break"
  },
  {
   "w": "caller's",
   "s": 18.978,
   "e": 19.458,
   "line": "break"
  },
  {
   "w": "flood",
   "s": 19.458,
   "e": 19.698,
   "line": "break"
  },
  {
   "w": "hits",
   "s": 19.698,
   "e": 19.998,
   "line": "break"
  },
  {
   "w": "everyone.",
   "s": 19.998,
   "e": 20.478,
   "line": "break"
  },
  {
   "w": "Slow",
   "s": 20.998,
   "e": 21.358,
   "line": "break"
  },
  {
   "w": "calls",
   "s": 21.358,
   "e": 21.738,
   "line": "break"
  },
  {
   "w": "get",
   "s": 21.738,
   "e": 21.978,
   "line": "break"
  },
  {
   "w": "retried,",
   "s": 21.978,
   "e": 22.498,
   "line": "break"
  },
  {
   "w": "piling",
   "s": 22.858,
   "e": 23.258,
   "line": "break"
  },
  {
   "w": "load",
   "s": 23.258,
   "e": 23.518,
   "line": "break"
  },
  {
   "w": "on",
   "s": 23.518,
   "e": 23.718,
   "line": "break"
  },
  {
   "w": "what's",
   "s": 23.718,
   "e": 23.958,
   "line": "break"
  },
  {
   "w": "already",
   "s": 23.958,
   "e": 24.238,
   "line": "break"
  },
  {
   "w": "overloaded.",
   "s": 24.238,
   "e": 24.938,
   "line": "break"
  },
  {
   "w": "Stripe's",
   "s": 25.42,
   "e": 25.86,
   "line": "stat"
  },
  {
   "w": "blog",
   "s": 25.86,
   "e": 26.1,
   "line": "stat"
  },
  {
   "w": "describes",
   "s": 26.1,
   "e": 26.58,
   "line": "stat"
  },
  {
   "w": "four",
   "s": 26.58,
   "e": 26.96,
   "line": "stat"
  },
  {
   "w": "limiters.",
   "s": 26.96,
   "e": 27.5,
   "line": "stat"
  },
  {
   "w": "In",
   "s": 27.96,
   "e": 28.12,
   "line": "stat"
  },
  {
   "w": "one",
   "s": 28.12,
   "e": 28.34,
   "line": "stat"
  },
  {
   "w": "month,",
   "s": 28.34,
   "e": 28.62,
   "line": "stat"
  },
  {
   "w": "one",
   "s": 28.86,
   "e": 29.02,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 29.02,
   "e": 29.12,
   "line": "stat"
  },
  {
   "w": "them",
   "s": 29.12,
   "e": 29.24,
   "line": "stat"
  },
  {
   "w": "rejected",
   "s": 29.24,
   "e": 29.6,
   "line": "stat"
  },
  {
   "w": "millions",
   "s": 29.6,
   "e": 30.14,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 30.14,
   "e": 30.38,
   "line": "stat"
  },
  {
   "w": "requests.",
   "s": 30.38,
   "e": 30.66,
   "line": "stat"
  },
  {
   "w": "This",
   "s": 31.494,
   "e": 31.654,
   "line": "name"
  },
  {
   "w": "is",
   "s": 31.654,
   "e": 31.774,
   "line": "name"
  },
  {
   "w": "called",
   "s": 31.774,
   "e": 32.034,
   "line": "name"
  },
  {
   "w": "rate",
   "s": 32.034,
   "e": 32.314,
   "line": "name"
  },
  {
   "w": "limiting,",
   "s": 32.314,
   "e": 32.714,
   "line": "name"
  },
  {
   "w": "with",
   "s": 33.074,
   "e": 33.194,
   "line": "name"
  },
  {
   "w": "a",
   "s": 33.194,
   "e": 33.314,
   "line": "name"
  },
  {
   "w": "token",
   "s": 33.314,
   "e": 33.574,
   "line": "name"
  },
  {
   "w": "bucket.",
   "s": 33.574,
   "e": 33.854,
   "line": "name"
  },
  {
   "w": "Each",
   "s": 34.412,
   "e": 34.592,
   "line": "bucket"
  },
  {
   "w": "user",
   "s": 34.592,
   "e": 34.872,
   "line": "bucket"
  },
  {
   "w": "gets",
   "s": 34.872,
   "e": 35.112,
   "line": "bucket"
  },
  {
   "w": "a",
   "s": 35.112,
   "e": 35.292,
   "line": "bucket"
  },
  {
   "w": "bucket.",
   "s": 35.292,
   "e": 35.512,
   "line": "bucket"
  },
  {
   "w": "Every",
   "s": 36.072,
   "e": 36.312,
   "line": "bucket"
  },
  {
   "w": "request",
   "s": 36.312,
   "e": 36.672,
   "line": "bucket"
  },
  {
   "w": "costs",
   "s": 36.672,
   "e": 37.132,
   "line": "bucket"
  },
  {
   "w": "a",
   "s": 37.132,
   "e": 37.292,
   "line": "bucket"
  },
  {
   "w": "token.",
   "s": 37.292,
   "e": 37.592,
   "line": "bucket"
  },
  {
   "w": "Tokens",
   "s": 38.072,
   "e": 38.532,
   "line": "bucket"
  },
  {
   "w": "drip",
   "s": 38.532,
   "e": 38.752,
   "line": "bucket"
  },
  {
   "w": "back",
   "s": 38.752,
   "e": 38.992,
   "line": "bucket"
  },
  {
   "w": "at",
   "s": 38.992,
   "e": 39.172,
   "line": "bucket"
  },
  {
   "w": "a",
   "s": 39.172,
   "e": 39.252,
   "line": "bucket"
  },
  {
   "w": "steady",
   "s": 39.252,
   "e": 39.432,
   "line": "bucket"
  },
  {
   "w": "rate.",
   "s": 39.432,
   "e": 39.712,
   "line": "bucket"
  },
  {
   "w": "Hammer",
   "s": 40.211,
   "e": 40.431,
   "line": "dry"
  },
  {
   "w": "the",
   "s": 40.431,
   "e": 40.651,
   "line": "dry"
  },
  {
   "w": "API",
   "s": 40.651,
   "e": 41.111,
   "line": "dry"
  },
  {
   "w": "and",
   "s": 41.111,
   "e": 41.471,
   "line": "dry"
  },
  {
   "w": "your",
   "s": 41.471,
   "e": 41.571,
   "line": "dry"
  },
  {
   "w": "bucket",
   "s": 41.571,
   "e": 41.831,
   "line": "dry"
  },
  {
   "w": "runs",
   "s": 41.831,
   "e": 42.151,
   "line": "dry"
  },
  {
   "w": "dry:",
   "s": 42.151,
   "e": 42.511,
   "line": "dry"
  },
  {
   "w": "you",
   "s": 42.871,
   "e": 42.991,
   "line": "dry"
  },
  {
   "w": "wait.",
   "s": 42.991,
   "e": 43.191,
   "line": "dry"
  },
  {
   "w": "Everyone",
   "s": 43.591,
   "e": 43.951,
   "line": "dry"
  },
  {
   "w": "else's",
   "s": 43.951,
   "e": 44.411,
   "line": "dry"
  },
  {
   "w": "stays",
   "s": 44.411,
   "e": 44.611,
   "line": "dry"
  },
  {
   "w": "full.",
   "s": 44.611,
   "e": 44.911,
   "line": "dry"
  },
  {
   "w": "Stripe's",
   "s": 45.502,
   "e": 45.942,
   "line": "four"
  },
  {
   "w": "first:",
   "s": 45.942,
   "e": 46.142,
   "line": "four"
  },
  {
   "w": "a",
   "s": 46.602,
   "e": 46.742,
   "line": "four"
  },
  {
   "w": "set",
   "s": 46.742,
   "e": 46.922,
   "line": "four"
  },
  {
   "w": "number",
   "s": 46.922,
   "e": 47.162,
   "line": "four"
  },
  {
   "w": "of",
   "s": 47.162,
   "e": 47.302,
   "line": "four"
  },
  {
   "w": "requests",
   "s": 47.302,
   "e": 47.622,
   "line": "four"
  },
  {
   "w": "per",
   "s": 47.622,
   "e": 47.902,
   "line": "four"
  },
  {
   "w": "second,",
   "s": 47.902,
   "e": 48.262,
   "line": "four"
  },
  {
   "w": "per",
   "s": 48.402,
   "e": 48.522,
   "line": "four"
  },
  {
   "w": "user.",
   "s": 48.522,
   "e": 48.782,
   "line": "four"
  },
  {
   "w": "The",
   "s": 49.382,
   "e": 49.522,
   "line": "four"
  },
  {
   "w": "second:",
   "s": 49.522,
   "e": 49.802,
   "line": "four"
  },
  {
   "w": "only",
   "s": 50.142,
   "e": 50.422,
   "line": "four"
  },
  {
   "w": "20",
   "s": 50.422,
   "e": 50.782,
   "line": "four"
  },
  {
   "w": "in",
   "s": 50.782,
   "e": 50.942,
   "line": "four"
  },
  {
   "w": "progress",
   "s": 50.942,
   "e": 51.242,
   "line": "four"
  },
  {
   "w": "at",
   "s": 51.242,
   "e": 51.522,
   "line": "four"
  },
  {
   "w": "once.",
   "s": 51.522,
   "e": 51.742,
   "line": "four"
  },
  {
   "w": "The",
   "s": 52.308,
   "e": 52.408,
   "line": "shed"
  },
  {
   "w": "other",
   "s": 52.408,
   "e": 52.568,
   "line": "shed"
  },
  {
   "w": "two",
   "s": 52.568,
   "e": 52.868,
   "line": "shed"
  },
  {
   "w": "are",
   "s": 52.868,
   "e": 53.048,
   "line": "shed"
  },
  {
   "w": "load",
   "s": 53.048,
   "e": 53.288,
   "line": "shed"
  },
  {
   "w": "shedders,",
   "s": 53.288,
   "e": 53.808,
   "line": "shed"
  },
  {
   "w": "watching",
   "s": 53.948,
   "e": 54.188,
   "line": "shed"
  },
  {
   "w": "the",
   "s": 54.188,
   "e": 54.428,
   "line": "shed"
  },
  {
   "w": "whole",
   "s": 54.428,
   "e": 54.588,
   "line": "shed"
  },
  {
   "w": "system.",
   "s": 54.588,
   "e": 54.948,
   "line": "shed"
  },
  {
   "w": "Test",
   "s": 55.568,
   "e": 55.748,
   "line": "shed"
  },
  {
   "w": "mode",
   "s": 55.748,
   "e": 56.028,
   "line": "shed"
  },
  {
   "w": "goes",
   "s": 56.028,
   "e": 56.308,
   "line": "shed"
  },
  {
   "w": "first,",
   "s": 56.308,
   "e": 56.668,
   "line": "shed"
  },
  {
   "w": "so",
   "s": 56.948,
   "e": 57.068,
   "line": "shed"
  },
  {
   "w": "charges",
   "s": 57.068,
   "e": 57.408,
   "line": "shed"
  },
  {
   "w": "keep",
   "s": 57.408,
   "e": 57.728,
   "line": "shed"
  },
  {
   "w": "flowing.",
   "s": 57.728,
   "e": 58.048,
   "line": "shed"
  },
  {
   "w": "The",
   "s": 58.714,
   "e": 58.794,
   "line": "built"
  },
  {
   "w": "buckets",
   "s": 58.794,
   "e": 59.054,
   "line": "built"
  },
  {
   "w": "live",
   "s": 59.054,
   "e": 59.374,
   "line": "built"
  },
  {
   "w": "in",
   "s": 59.374,
   "e": 59.514,
   "line": "built"
  },
  {
   "w": "Redis.",
   "s": 59.514,
   "e": 59.894,
   "line": "built"
  },
  {
   "w": "If",
   "s": 60.314,
   "e": 60.454,
   "line": "built"
  },
  {
   "w": "Redis",
   "s": 60.454,
   "e": 60.754,
   "line": "built"
  },
  {
   "w": "breaks,",
   "s": 60.754,
   "e": 60.974,
   "line": "built"
  },
  {
   "w": "they",
   "s": 60.974,
   "e": 61.234,
   "line": "built"
  },
  {
   "w": "fail",
   "s": 61.234,
   "e": 61.434,
   "line": "built"
  },
  {
   "w": "open:",
   "s": 61.434,
   "e": 61.774,
   "line": "built"
  },
  {
   "w": "requests",
   "s": 62.174,
   "e": 62.434,
   "line": "built"
  },
  {
   "w": "still",
   "s": 62.434,
   "e": 62.854,
   "line": "built"
  },
  {
   "w": "go",
   "s": 62.854,
   "e": 63.074,
   "line": "built"
  },
  {
   "w": "through.",
   "s": 63.074,
   "e": 63.294,
   "line": "built"
  },
  {
   "w": "The",
   "s": 63.948,
   "e": 64.028,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 64.028,
   "e": 64.428,
   "line": "cost"
  },
  {
   "w": "some",
   "s": 64.708,
   "e": 64.908,
   "line": "cost"
  },
  {
   "w": "customers",
   "s": 64.908,
   "e": 65.388,
   "line": "cost"
  },
  {
   "w": "had",
   "s": 65.388,
   "e": 65.628,
   "line": "cost"
  },
  {
   "w": "to",
   "s": 65.628,
   "e": 65.748,
   "line": "cost"
  },
  {
   "w": "change",
   "s": 65.748,
   "e": 65.988,
   "line": "cost"
  },
  {
   "w": "their",
   "s": 65.988,
   "e": 66.248,
   "line": "cost"
  },
  {
   "w": "code.",
   "s": 66.248,
   "e": 66.548,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 67.068,
   "e": 67.208,
   "line": "cost"
  },
  {
   "w": "someone",
   "s": 67.208,
   "e": 67.468,
   "line": "cost"
  },
  {
   "w": "decides",
   "s": 67.468,
   "e": 67.868,
   "line": "cost"
  },
  {
   "w": "whose",
   "s": 67.868,
   "e": 68.188,
   "line": "cost"
  },
  {
   "w": "requests",
   "s": 68.188,
   "e": 68.648,
   "line": "cost"
  },
  {
   "w": "matter",
   "s": 68.648,
   "e": 69.048,
   "line": "cost"
  },
  {
   "w": "less.",
   "s": 69.048,
   "e": 69.328,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 70.001,
   "e": 70.121,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 70.121,
   "e": 70.221,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 70.221,
   "e": 70.621,
   "line": "intv"
  },
  {
   "w": "a",
   "s": 71.141,
   "e": 71.281,
   "line": "intv"
  },
  {
   "w": "token",
   "s": 71.281,
   "e": 71.561,
   "line": "intv"
  },
  {
   "w": "bucket",
   "s": 71.561,
   "e": 71.861,
   "line": "intv"
  },
  {
   "w": "per",
   "s": 71.861,
   "e": 72.121,
   "line": "intv"
  },
  {
   "w": "user,",
   "s": 72.121,
   "e": 72.401,
   "line": "intv"
  },
  {
   "w": "a",
   "s": 72.801,
   "e": 72.851,
   "line": "intv"
  },
  {
   "w": "cap",
   "s": 72.841,
   "e": 73.041,
   "line": "intv"
  },
  {
   "w": "on",
   "s": 73.041,
   "e": 73.201,
   "line": "intv"
  },
  {
   "w": "expensive",
   "s": 73.201,
   "e": 73.601,
   "line": "intv"
  },
  {
   "w": "work,",
   "s": 73.601,
   "e": 74.021,
   "line": "intv"
  },
  {
   "w": "priority",
   "s": 74.241,
   "e": 74.621,
   "line": "intv"
  },
  {
   "w": "shedding,",
   "s": 74.621,
   "e": 75.001,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 75.301,
   "e": 75.401,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 75.401,
   "e": 75.561,
   "line": "intv"
  },
  {
   "w": "the",
   "s": 75.561,
   "e": 75.681,
   "line": "intv"
  },
  {
   "w": "client",
   "s": 75.681,
   "e": 75.921,
   "line": "intv"
  },
  {
   "w": "sees.",
   "s": 75.921,
   "e": 76.221,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 76.925,
   "e": 77.045,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 77.045,
   "e": 77.425,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 77.705,
   "e": 77.825,
   "line": "turn"
  },
  {
   "w": "bucket",
   "s": 77.825,
   "e": 78.105,
   "line": "turn"
  },
  {
   "w": "of",
   "s": 78.105,
   "e": 78.285,
   "line": "turn"
  },
  {
   "w": "10",
   "s": 78.285,
   "e": 78.545,
   "line": "turn"
  },
  {
   "w": "tokens",
   "s": 78.545,
   "e": 79.145,
   "line": "turn"
  },
  {
   "w": "refills",
   "s": 79.145,
   "e": 79.625,
   "line": "turn"
  },
  {
   "w": "1",
   "s": 79.625,
   "e": 79.845,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 79.845,
   "e": 79.945,
   "line": "turn"
  },
  {
   "w": "second.",
   "s": 79.945,
   "e": 80.225,
   "line": "turn"
  },
  {
   "w": "15",
   "s": 80.665,
   "e": 80.945,
   "line": "turn"
  },
  {
   "w": "requests",
   "s": 80.945,
   "e": 81.385,
   "line": "turn"
  },
  {
   "w": "hit",
   "s": 81.385,
   "e": 81.785,
   "line": "turn"
  },
  {
   "w": "at",
   "s": 81.785,
   "e": 81.905,
   "line": "turn"
  },
  {
   "w": "once.",
   "s": 81.905,
   "e": 82.145,
   "line": "turn"
  },
  {
   "w": "How",
   "s": 82.725,
   "e": 82.885,
   "line": "turn"
  },
  {
   "w": "many",
   "s": 82.885,
   "e": 83.045,
   "line": "turn"
  },
  {
   "w": "succeed",
   "s": 83.045,
   "e": 83.425,
   "line": "turn"
  },
  {
   "w": "immediately?",
   "s": 83.425,
   "e": 83.845,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 84.465,
   "e": 84.665,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 84.665,
   "e": 84.805,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 84.805,
   "e": 84.905,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 84.905,
   "e": 84.985,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 84.985,
   "e": 85.245,
   "line": "turn"
  }
 ]
};
