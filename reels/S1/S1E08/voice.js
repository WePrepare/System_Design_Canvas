window.VOICE = {
 "total": 86.437,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 3.185,
   "text": "Design round, first ten minutes. A blank board."
  },
  {
   "id": "v0",
   "start": 3.435,
   "end": 8.245,
   "text": "Draw version 0: the smallest system that works, and survives one machine dying."
  },
  {
   "id": "ask",
   "start": 8.595,
   "end": 11.397,
   "text": "Your interviewer says: build a broker's reports app."
  },
  {
   "id": "brief",
   "start": 11.597,
   "end": 16.307,
   "text": "Customers check trades after hours. Every night, a big trade file must load."
  },
  {
   "id": "givens",
   "start": 16.657,
   "end": 24.187,
   "text": "Practice numbers: two million customers. One in ten opens a report each evening, five requests each, over four hours."
  },
  {
   "id": "rows",
   "start": 24.387,
   "end": 27.715,
   "text": "Plus 20 million trade rows a night, loaded in two hours."
  },
  {
   "id": "est",
   "start": 28.065,
   "end": 33.942,
   "text": "Estimate first: a million requests an evening. About 70 a second. Maybe 200 at peak."
  },
  {
   "id": "load",
   "start": 34.192,
   "end": 39.23,
   "text": "The nightly load: about 2,800 rows a second, while almost nobody reads."
  },
  {
   "id": "point",
   "start": 39.48,
   "end": 44.116,
   "text": "Reads and writes come at different times, so one primary database can take both."
  },
  {
   "id": "draw",
   "start": 44.466,
   "end": 50.081,
   "text": "Now draw one request's journey: DNS, a load balancer, two app servers, so one can fail."
  },
  {
   "id": "db",
   "start": 50.331,
   "end": 56.6,
   "text": "REST over HTTPS. A primary takes every write. A replica follows, ready to take over."
  },
  {
   "id": "night",
   "start": 56.85,
   "end": 60.957,
   "text": "A worker loads the nightly file. Snapshots go to object storage."
  },
  {
   "id": "zer",
   "start": 61.307,
   "end": 68.501,
   "text": "At Zerodha, the real version 0 ran for years on two machines: a primary and a replica, plus disk snapshots."
  },
  {
   "id": "break",
   "start": 68.851,
   "end": 72.166,
   "text": "Now break it: a bad delete. The replica copies it too."
  },
  {
   "id": "save",
   "start": 72.416,
   "end": 74.694,
   "text": "The snapshot saves you, not the replica."
  },
  {
   "id": "intv",
   "start": 75.044,
   "end": 78.747,
   "text": "In your interview: estimate first, draw small, and name what fails."
  },
  {
   "id": "turn",
   "start": 79.047,
   "end": 85.037,
   "text": "Your primary dies at 9 PM. What happens to reports, and what might you lose? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Design",
   "s": 0.4,
   "e": 0.64,
   "line": "hook"
  },
  {
   "w": "round,",
   "s": 0.64,
   "e": 1.02,
   "line": "hook"
  },
  {
   "w": "first",
   "s": 1.24,
   "e": 1.38,
   "line": "hook"
  },
  {
   "w": "ten",
   "s": 1.38,
   "e": 1.66,
   "line": "hook"
  },
  {
   "w": "minutes.",
   "s": 1.66,
   "e": 1.92,
   "line": "hook"
  },
  {
   "w": "A",
   "s": 2.36,
   "e": 2.46,
   "line": "hook"
  },
  {
   "w": "blank",
   "s": 2.46,
   "e": 2.64,
   "line": "hook"
  },
  {
   "w": "board.",
   "s": 2.64,
   "e": 2.98,
   "line": "hook"
  },
  {
   "w": "Draw",
   "s": 3.435,
   "e": 3.615,
   "line": "v0"
  },
  {
   "w": "version",
   "s": 3.615,
   "e": 3.935,
   "line": "v0"
  },
  {
   "w": "0:",
   "s": 3.935,
   "e": 4.335,
   "line": "v0"
  },
  {
   "w": "the",
   "s": 4.935,
   "e": 5.035,
   "line": "v0"
  },
  {
   "w": "smallest",
   "s": 5.035,
   "e": 5.415,
   "line": "v0"
  },
  {
   "w": "system",
   "s": 5.415,
   "e": 5.795,
   "line": "v0"
  },
  {
   "w": "that",
   "s": 5.795,
   "e": 5.975,
   "line": "v0"
  },
  {
   "w": "works,",
   "s": 5.975,
   "e": 6.275,
   "line": "v0"
  },
  {
   "w": "and",
   "s": 6.555,
   "e": 6.615,
   "line": "v0"
  },
  {
   "w": "survives",
   "s": 6.615,
   "e": 6.975,
   "line": "v0"
  },
  {
   "w": "one",
   "s": 6.975,
   "e": 7.315,
   "line": "v0"
  },
  {
   "w": "machine",
   "s": 7.315,
   "e": 7.655,
   "line": "v0"
  },
  {
   "w": "dying.",
   "s": 7.655,
   "e": 7.995,
   "line": "v0"
  },
  {
   "w": "Your",
   "s": 8.595,
   "e": 8.715,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 8.715,
   "e": 9.235,
   "line": "ask"
  },
  {
   "w": "says:",
   "s": 9.235,
   "e": 9.455,
   "line": "ask"
  },
  {
   "w": "build",
   "s": 9.455,
   "e": 10.055,
   "line": "ask"
  },
  {
   "w": "a",
   "s": 10.055,
   "e": 10.195,
   "line": "ask"
  },
  {
   "w": "broker's",
   "s": 10.195,
   "e": 10.615,
   "line": "ask"
  },
  {
   "w": "reports",
   "s": 10.615,
   "e": 10.895,
   "line": "ask"
  },
  {
   "w": "app.",
   "s": 10.895,
   "e": 11.195,
   "line": "ask"
  },
  {
   "w": "Customers",
   "s": 11.597,
   "e": 12.117,
   "line": "brief"
  },
  {
   "w": "check",
   "s": 12.117,
   "e": 12.317,
   "line": "brief"
  },
  {
   "w": "trades",
   "s": 12.317,
   "e": 12.737,
   "line": "brief"
  },
  {
   "w": "after",
   "s": 12.737,
   "e": 12.957,
   "line": "brief"
  },
  {
   "w": "hours.",
   "s": 12.957,
   "e": 13.317,
   "line": "brief"
  },
  {
   "w": "Every",
   "s": 13.877,
   "e": 14.117,
   "line": "brief"
  },
  {
   "w": "night,",
   "s": 14.117,
   "e": 14.397,
   "line": "brief"
  },
  {
   "w": "a",
   "s": 14.617,
   "e": 14.717,
   "line": "brief"
  },
  {
   "w": "big",
   "s": 14.717,
   "e": 14.917,
   "line": "brief"
  },
  {
   "w": "trade",
   "s": 14.917,
   "e": 15.277,
   "line": "brief"
  },
  {
   "w": "file",
   "s": 15.277,
   "e": 15.497,
   "line": "brief"
  },
  {
   "w": "must",
   "s": 15.497,
   "e": 15.777,
   "line": "brief"
  },
  {
   "w": "load.",
   "s": 15.777,
   "e": 16.077,
   "line": "brief"
  },
  {
   "w": "Practice",
   "s": 16.657,
   "e": 16.917,
   "line": "givens"
  },
  {
   "w": "numbers:",
   "s": 16.917,
   "e": 17.277,
   "line": "givens"
  },
  {
   "w": "two",
   "s": 17.277,
   "e": 17.957,
   "line": "givens"
  },
  {
   "w": "million",
   "s": 17.957,
   "e": 18.297,
   "line": "givens"
  },
  {
   "w": "customers.",
   "s": 18.297,
   "e": 18.877,
   "line": "givens"
  },
  {
   "w": "One",
   "s": 19.657,
   "e": 19.757,
   "line": "givens"
  },
  {
   "w": "in",
   "s": 19.757,
   "e": 19.897,
   "line": "givens"
  },
  {
   "w": "ten",
   "s": 19.897,
   "e": 20.157,
   "line": "givens"
  },
  {
   "w": "opens",
   "s": 20.157,
   "e": 20.537,
   "line": "givens"
  },
  {
   "w": "a",
   "s": 20.537,
   "e": 20.697,
   "line": "givens"
  },
  {
   "w": "report",
   "s": 20.697,
   "e": 21.037,
   "line": "givens"
  },
  {
   "w": "each",
   "s": 21.037,
   "e": 21.257,
   "line": "givens"
  },
  {
   "w": "evening,",
   "s": 21.257,
   "e": 21.617,
   "line": "givens"
  },
  {
   "w": "five",
   "s": 22.017,
   "e": 22.197,
   "line": "givens"
  },
  {
   "w": "requests",
   "s": 22.197,
   "e": 22.657,
   "line": "givens"
  },
  {
   "w": "each,",
   "s": 22.657,
   "e": 22.977,
   "line": "givens"
  },
  {
   "w": "over",
   "s": 23.157,
   "e": 23.317,
   "line": "givens"
  },
  {
   "w": "four",
   "s": 23.317,
   "e": 23.577,
   "line": "givens"
  },
  {
   "w": "hours.",
   "s": 23.577,
   "e": 23.877,
   "line": "givens"
  },
  {
   "w": "Plus",
   "s": 24.387,
   "e": 24.527,
   "line": "rows"
  },
  {
   "w": "20",
   "s": 24.527,
   "e": 24.887,
   "line": "rows"
  },
  {
   "w": "million",
   "s": 24.887,
   "e": 25.087,
   "line": "rows"
  },
  {
   "w": "trade",
   "s": 25.087,
   "e": 25.567,
   "line": "rows"
  },
  {
   "w": "rows",
   "s": 25.567,
   "e": 25.767,
   "line": "rows"
  },
  {
   "w": "a",
   "s": 25.767,
   "e": 25.927,
   "line": "rows"
  },
  {
   "w": "night,",
   "s": 25.927,
   "e": 26.167,
   "line": "rows"
  },
  {
   "w": "loaded",
   "s": 26.467,
   "e": 26.767,
   "line": "rows"
  },
  {
   "w": "in",
   "s": 26.767,
   "e": 27.007,
   "line": "rows"
  },
  {
   "w": "two",
   "s": 27.007,
   "e": 27.187,
   "line": "rows"
  },
  {
   "w": "hours.",
   "s": 27.187,
   "e": 27.447,
   "line": "rows"
  },
  {
   "w": "Estimate",
   "s": 28.065,
   "e": 28.405,
   "line": "est"
  },
  {
   "w": "first:",
   "s": 28.405,
   "e": 28.725,
   "line": "est"
  },
  {
   "w": "a",
   "s": 29.125,
   "e": 29.225,
   "line": "est"
  },
  {
   "w": "million",
   "s": 29.225,
   "e": 29.505,
   "line": "est"
  },
  {
   "w": "requests",
   "s": 29.505,
   "e": 29.945,
   "line": "est"
  },
  {
   "w": "an",
   "s": 29.945,
   "e": 30.165,
   "line": "est"
  },
  {
   "w": "evening.",
   "s": 30.165,
   "e": 30.505,
   "line": "est"
  },
  {
   "w": "About",
   "s": 31.005,
   "e": 31.185,
   "line": "est"
  },
  {
   "w": "70",
   "s": 31.185,
   "e": 31.685,
   "line": "est"
  },
  {
   "w": "a",
   "s": 31.685,
   "e": 31.825,
   "line": "est"
  },
  {
   "w": "second.",
   "s": 31.825,
   "e": 32.105,
   "line": "est"
  },
  {
   "w": "Maybe",
   "s": 32.485,
   "e": 32.705,
   "line": "est"
  },
  {
   "w": "200",
   "s": 32.705,
   "e": 33.245,
   "line": "est"
  },
  {
   "w": "at",
   "s": 33.245,
   "e": 33.485,
   "line": "est"
  },
  {
   "w": "peak.",
   "s": 33.485,
   "e": 33.705,
   "line": "est"
  },
  {
   "w": "The",
   "s": 34.192,
   "e": 34.272,
   "line": "load"
  },
  {
   "w": "nightly",
   "s": 34.272,
   "e": 34.652,
   "line": "load"
  },
  {
   "w": "load:",
   "s": 34.652,
   "e": 34.892,
   "line": "load"
  },
  {
   "w": "about",
   "s": 35.352,
   "e": 35.592,
   "line": "load"
  },
  {
   "w": "2,800",
   "s": 35.592,
   "e": 36.392,
   "line": "load"
  },
  {
   "w": "rows",
   "s": 36.392,
   "e": 36.872,
   "line": "load"
  },
  {
   "w": "a",
   "s": 36.872,
   "e": 37.072,
   "line": "load"
  },
  {
   "w": "second,",
   "s": 37.072,
   "e": 37.392,
   "line": "load"
  },
  {
   "w": "while",
   "s": 37.632,
   "e": 37.792,
   "line": "load"
  },
  {
   "w": "almost",
   "s": 37.792,
   "e": 38.132,
   "line": "load"
  },
  {
   "w": "nobody",
   "s": 38.132,
   "e": 38.512,
   "line": "load"
  },
  {
   "w": "reads.",
   "s": 38.512,
   "e": 38.892,
   "line": "load"
  },
  {
   "w": "Reads",
   "s": 39.48,
   "e": 39.9,
   "line": "point"
  },
  {
   "w": "and",
   "s": 39.9,
   "e": 40.04,
   "line": "point"
  },
  {
   "w": "writes",
   "s": 40.04,
   "e": 40.28,
   "line": "point"
  },
  {
   "w": "come",
   "s": 40.28,
   "e": 40.58,
   "line": "point"
  },
  {
   "w": "at",
   "s": 40.58,
   "e": 40.72,
   "line": "point"
  },
  {
   "w": "different",
   "s": 40.72,
   "e": 40.92,
   "line": "point"
  },
  {
   "w": "times,",
   "s": 40.92,
   "e": 41.48,
   "line": "point"
  },
  {
   "w": "so",
   "s": 41.7,
   "e": 41.98,
   "line": "point"
  },
  {
   "w": "one",
   "s": 41.98,
   "e": 42.24,
   "line": "point"
  },
  {
   "w": "primary",
   "s": 42.24,
   "e": 42.62,
   "line": "point"
  },
  {
   "w": "database",
   "s": 42.62,
   "e": 43.1,
   "line": "point"
  },
  {
   "w": "can",
   "s": 43.1,
   "e": 43.38,
   "line": "point"
  },
  {
   "w": "take",
   "s": 43.38,
   "e": 43.66,
   "line": "point"
  },
  {
   "w": "both.",
   "s": 43.66,
   "e": 43.86,
   "line": "point"
  },
  {
   "w": "Now",
   "s": 44.466,
   "e": 44.626,
   "line": "draw"
  },
  {
   "w": "draw",
   "s": 44.626,
   "e": 44.906,
   "line": "draw"
  },
  {
   "w": "one",
   "s": 44.906,
   "e": 45.126,
   "line": "draw"
  },
  {
   "w": "request's",
   "s": 45.126,
   "e": 45.626,
   "line": "draw"
  },
  {
   "w": "journey:",
   "s": 45.626,
   "e": 45.866,
   "line": "draw"
  },
  {
   "w": "DNS,",
   "s": 46.266,
   "e": 46.686,
   "line": "draw"
  },
  {
   "w": "a",
   "s": 47.206,
   "e": 47.256,
   "line": "draw"
  },
  {
   "w": "load",
   "s": 47.246,
   "e": 47.446,
   "line": "draw"
  },
  {
   "w": "balancer,",
   "s": 47.446,
   "e": 47.946,
   "line": "draw"
  },
  {
   "w": "two",
   "s": 47.946,
   "e": 48.406,
   "line": "draw"
  },
  {
   "w": "app",
   "s": 48.406,
   "e": 48.646,
   "line": "draw"
  },
  {
   "w": "servers,",
   "s": 48.646,
   "e": 48.986,
   "line": "draw"
  },
  {
   "w": "so",
   "s": 49.186,
   "e": 49.326,
   "line": "draw"
  },
  {
   "w": "one",
   "s": 49.326,
   "e": 49.466,
   "line": "draw"
  },
  {
   "w": "can",
   "s": 49.466,
   "e": 49.606,
   "line": "draw"
  },
  {
   "w": "fail.",
   "s": 49.606,
   "e": 49.866,
   "line": "draw"
  },
  {
   "w": "REST",
   "s": 50.331,
   "e": 50.591,
   "line": "db"
  },
  {
   "w": "over",
   "s": 50.591,
   "e": 50.791,
   "line": "db"
  },
  {
   "w": "HTTPS.",
   "s": 50.791,
   "e": 51.911,
   "line": "db"
  },
  {
   "w": "A",
   "s": 52.491,
   "e": 52.651,
   "line": "db"
  },
  {
   "w": "primary",
   "s": 52.651,
   "e": 52.911,
   "line": "db"
  },
  {
   "w": "takes",
   "s": 52.911,
   "e": 53.391,
   "line": "db"
  },
  {
   "w": "every",
   "s": 53.391,
   "e": 53.651,
   "line": "db"
  },
  {
   "w": "write.",
   "s": 53.651,
   "e": 53.951,
   "line": "db"
  },
  {
   "w": "A",
   "s": 54.411,
   "e": 54.511,
   "line": "db"
  },
  {
   "w": "replica",
   "s": 54.511,
   "e": 54.791,
   "line": "db"
  },
  {
   "w": "follows,",
   "s": 54.791,
   "e": 55.271,
   "line": "db"
  },
  {
   "w": "ready",
   "s": 55.611,
   "e": 55.771,
   "line": "db"
  },
  {
   "w": "to",
   "s": 55.771,
   "e": 55.951,
   "line": "db"
  },
  {
   "w": "take",
   "s": 55.951,
   "e": 56.151,
   "line": "db"
  },
  {
   "w": "over.",
   "s": 56.151,
   "e": 56.371,
   "line": "db"
  },
  {
   "w": "A",
   "s": 56.85,
   "e": 56.93,
   "line": "night"
  },
  {
   "w": "worker",
   "s": 56.93,
   "e": 57.19,
   "line": "night"
  },
  {
   "w": "loads",
   "s": 57.19,
   "e": 57.53,
   "line": "night"
  },
  {
   "w": "the",
   "s": 57.53,
   "e": 57.83,
   "line": "night"
  },
  {
   "w": "nightly",
   "s": 57.83,
   "e": 58.19,
   "line": "night"
  },
  {
   "w": "file.",
   "s": 58.19,
   "e": 58.45,
   "line": "night"
  },
  {
   "w": "Snapshots",
   "s": 58.93,
   "e": 59.53,
   "line": "night"
  },
  {
   "w": "go",
   "s": 59.53,
   "e": 59.73,
   "line": "night"
  },
  {
   "w": "to",
   "s": 59.73,
   "e": 59.91,
   "line": "night"
  },
  {
   "w": "object",
   "s": 59.91,
   "e": 60.19,
   "line": "night"
  },
  {
   "w": "storage.",
   "s": 60.19,
   "e": 60.59,
   "line": "night"
  },
  {
   "w": "At",
   "s": 61.307,
   "e": 61.427,
   "line": "zer"
  },
  {
   "w": "Zerodha,",
   "s": 61.427,
   "e": 62.007,
   "line": "zer"
  },
  {
   "w": "the",
   "s": 62.267,
   "e": 62.327,
   "line": "zer"
  },
  {
   "w": "real",
   "s": 62.327,
   "e": 62.587,
   "line": "zer"
  },
  {
   "w": "version",
   "s": 62.587,
   "e": 62.927,
   "line": "zer"
  },
  {
   "w": "0",
   "s": 62.927,
   "e": 63.307,
   "line": "zer"
  },
  {
   "w": "ran",
   "s": 63.307,
   "e": 63.687,
   "line": "zer"
  },
  {
   "w": "for",
   "s": 63.687,
   "e": 63.907,
   "line": "zer"
  },
  {
   "w": "years",
   "s": 63.907,
   "e": 64.127,
   "line": "zer"
  },
  {
   "w": "on",
   "s": 64.127,
   "e": 64.347,
   "line": "zer"
  },
  {
   "w": "two",
   "s": 64.347,
   "e": 64.527,
   "line": "zer"
  },
  {
   "w": "machines:",
   "s": 64.527,
   "e": 64.827,
   "line": "zer"
  },
  {
   "w": "a",
   "s": 65.527,
   "e": 65.667,
   "line": "zer"
  },
  {
   "w": "primary",
   "s": 65.667,
   "e": 66.007,
   "line": "zer"
  },
  {
   "w": "and",
   "s": 66.007,
   "e": 66.327,
   "line": "zer"
  },
  {
   "w": "a",
   "s": 66.327,
   "e": 66.427,
   "line": "zer"
  },
  {
   "w": "replica,",
   "s": 66.427,
   "e": 66.747,
   "line": "zer"
  },
  {
   "w": "plus",
   "s": 67.127,
   "e": 67.327,
   "line": "zer"
  },
  {
   "w": "disk",
   "s": 67.327,
   "e": 67.667,
   "line": "zer"
  },
  {
   "w": "snapshots.",
   "s": 67.667,
   "e": 68.287,
   "line": "zer"
  },
  {
   "w": "Now",
   "s": 68.851,
   "e": 69.031,
   "line": "break"
  },
  {
   "w": "break",
   "s": 69.031,
   "e": 69.311,
   "line": "break"
  },
  {
   "w": "it:",
   "s": 69.311,
   "e": 69.491,
   "line": "break"
  },
  {
   "w": "a",
   "s": 69.491,
   "e": 69.691,
   "line": "break"
  },
  {
   "w": "bad",
   "s": 69.691,
   "e": 69.911,
   "line": "break"
  },
  {
   "w": "delete.",
   "s": 69.911,
   "e": 70.271,
   "line": "break"
  },
  {
   "w": "The",
   "s": 70.671,
   "e": 70.771,
   "line": "break"
  },
  {
   "w": "replica",
   "s": 70.771,
   "e": 71.111,
   "line": "break"
  },
  {
   "w": "copies",
   "s": 71.111,
   "e": 71.531,
   "line": "break"
  },
  {
   "w": "it",
   "s": 71.531,
   "e": 71.731,
   "line": "break"
  },
  {
   "w": "too.",
   "s": 71.731,
   "e": 71.951,
   "line": "break"
  },
  {
   "w": "The",
   "s": 72.416,
   "e": 72.496,
   "line": "save"
  },
  {
   "w": "snapshot",
   "s": 72.496,
   "e": 72.916,
   "line": "save"
  },
  {
   "w": "saves",
   "s": 72.916,
   "e": 73.316,
   "line": "save"
  },
  {
   "w": "you,",
   "s": 73.316,
   "e": 73.596,
   "line": "save"
  },
  {
   "w": "not",
   "s": 73.876,
   "e": 73.956,
   "line": "save"
  },
  {
   "w": "the",
   "s": 73.956,
   "e": 74.096,
   "line": "save"
  },
  {
   "w": "replica.",
   "s": 74.096,
   "e": 74.356,
   "line": "save"
  },
  {
   "w": "In",
   "s": 75.044,
   "e": 75.144,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 75.144,
   "e": 75.244,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 75.244,
   "e": 75.584,
   "line": "intv"
  },
  {
   "w": "estimate",
   "s": 75.964,
   "e": 76.304,
   "line": "intv"
  },
  {
   "w": "first,",
   "s": 76.304,
   "e": 76.704,
   "line": "intv"
  },
  {
   "w": "draw",
   "s": 76.964,
   "e": 77.124,
   "line": "intv"
  },
  {
   "w": "small,",
   "s": 77.124,
   "e": 77.404,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 77.724,
   "e": 77.774,
   "line": "intv"
  },
  {
   "w": "name",
   "s": 77.744,
   "e": 77.984,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 77.984,
   "e": 78.144,
   "line": "intv"
  },
  {
   "w": "fails.",
   "s": 78.144,
   "e": 78.424,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 79.047,
   "e": 79.147,
   "line": "turn"
  },
  {
   "w": "primary",
   "s": 79.147,
   "e": 79.487,
   "line": "turn"
  },
  {
   "w": "dies",
   "s": 79.487,
   "e": 79.907,
   "line": "turn"
  },
  {
   "w": "at",
   "s": 79.907,
   "e": 80.187,
   "line": "turn"
  },
  {
   "w": "9",
   "s": 80.187,
   "e": 80.487,
   "line": "turn"
  },
  {
   "w": "PM.",
   "s": 80.487,
   "e": 80.887,
   "line": "turn"
  },
  {
   "w": "What",
   "s": 81.447,
   "e": 81.627,
   "line": "turn"
  },
  {
   "w": "happens",
   "s": 81.627,
   "e": 81.907,
   "line": "turn"
  },
  {
   "w": "to",
   "s": 81.907,
   "e": 82.127,
   "line": "turn"
  },
  {
   "w": "reports,",
   "s": 82.127,
   "e": 82.487,
   "line": "turn"
  },
  {
   "w": "and",
   "s": 82.727,
   "e": 82.807,
   "line": "turn"
  },
  {
   "w": "what",
   "s": 82.807,
   "e": 82.967,
   "line": "turn"
  },
  {
   "w": "might",
   "s": 82.967,
   "e": 83.127,
   "line": "turn"
  },
  {
   "w": "you",
   "s": 83.127,
   "e": 83.267,
   "line": "turn"
  },
  {
   "w": "lose?",
   "s": 83.267,
   "e": 83.507,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 83.907,
   "e": 84.107,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 84.107,
   "e": 84.267,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 84.267,
   "e": 84.367,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 84.367,
   "e": 84.427,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 84.427,
   "e": 84.707,
   "line": "turn"
  }
 ]
};
