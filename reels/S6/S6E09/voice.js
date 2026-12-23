window.VOICE = {
 "total": 85.776,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 6.982,
   "text": "A story breaks. Your news app must rank it in seconds. Then the ranking code changes: recompute everything."
  },
  {
   "id": "ask",
   "start": 7.282,
   "end": 9.82,
   "text": "The interviewer asks: process it tonight, or now?"
  },
  {
   "id": "you",
   "start": 10.07,
   "end": 14.825,
   "text": "You say: let the events pile up all day. A nightly batch job crunches the pile."
  },
  {
   "id": "slip",
   "start": 15.075,
   "end": 16.781,
   "text": "Sounds right. Here's where it slips."
  },
  {
   "id": "brk",
   "start": 17.081,
   "end": 23.622,
   "text": "Batch results are always hours old. Stream it all and never look back? Then a bug fix can't reach past results."
  },
  {
   "id": "lambda",
   "start": 23.922,
   "end": 29.293,
   "text": "The Lambda architecture runs both. The same records feed a batch system and a stream system."
  },
  {
   "id": "twice",
   "start": 29.543,
   "end": 33.829,
   "text": "The logic is written twice, and the results are stitched together at query time."
  },
  {
   "id": "kreps",
   "start": 34.129,
   "end": 41.233,
   "text": "Jay Kreps helped build LinkedIn's real-time processing. He argues keeping both in step is painful, and not fixable."
  },
  {
   "id": "name",
   "start": 41.583,
   "end": 46.324,
   "text": "His alternative: stream only. He suggested calling it the Kappa architecture."
  },
  {
   "id": "keep",
   "start": 46.624,
   "end": 52.591,
   "text": "Keep the log in Kafka, say thirty days. A job rewinds by restarting from an earlier offset."
  },
  {
   "id": "replay",
   "start": 52.841,
   "end": 57.675,
   "text": "To reprocess, start a second job from the start of the log, writing to a new table."
  },
  {
   "id": "switch",
   "start": 57.925,
   "end": 61.4,
   "text": "Once it catches up, switch readers over, and stop the old job."
  },
  {
   "id": "cost",
   "start": 61.75,
   "end": 66.614,
   "text": "The cost: storage. LinkedIn kept more than a petabyte of Kafka storage online."
  },
  {
   "id": "cost2",
   "start": 66.864,
   "end": 71.911,
   "text": "Replays need extra capacity. And huge recomputations may still suit batch."
  },
  {
   "id": "intv",
   "start": 72.261,
   "end": 78.614,
   "text": "In your interview: ask how fresh results must be. Seconds? Stream and replay. Hours? Batch may be simpler."
  },
  {
   "id": "turn",
   "start": 78.964,
   "end": 84.176,
   "text": "Your turn: the bug is older than your log. How do you fix those results? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "A",
   "s": 0.4,
   "e": 0.5,
   "line": "hook"
  },
  {
   "w": "story",
   "s": 0.5,
   "e": 0.8,
   "line": "hook"
  },
  {
   "w": "breaks.",
   "s": 0.8,
   "e": 1.24,
   "line": "hook"
  },
  {
   "w": "Your",
   "s": 1.72,
   "e": 1.88,
   "line": "hook"
  },
  {
   "w": "news",
   "s": 1.88,
   "e": 2.12,
   "line": "hook"
  },
  {
   "w": "app",
   "s": 2.12,
   "e": 2.36,
   "line": "hook"
  },
  {
   "w": "must",
   "s": 2.36,
   "e": 2.6,
   "line": "hook"
  },
  {
   "w": "rank",
   "s": 2.6,
   "e": 2.94,
   "line": "hook"
  },
  {
   "w": "it",
   "s": 2.94,
   "e": 3.06,
   "line": "hook"
  },
  {
   "w": "in",
   "s": 3.06,
   "e": 3.16,
   "line": "hook"
  },
  {
   "w": "seconds.",
   "s": 3.16,
   "e": 3.48,
   "line": "hook"
  },
  {
   "w": "Then",
   "s": 3.96,
   "e": 4.2,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 4.2,
   "e": 4.32,
   "line": "hook"
  },
  {
   "w": "ranking",
   "s": 4.32,
   "e": 4.56,
   "line": "hook"
  },
  {
   "w": "code",
   "s": 4.56,
   "e": 4.88,
   "line": "hook"
  },
  {
   "w": "changes:",
   "s": 4.88,
   "e": 5.34,
   "line": "hook"
  },
  {
   "w": "recompute",
   "s": 5.78,
   "e": 6.34,
   "line": "hook"
  },
  {
   "w": "everything.",
   "s": 6.34,
   "e": 6.64,
   "line": "hook"
  },
  {
   "w": "The",
   "s": 7.282,
   "e": 7.362,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 7.362,
   "e": 7.842,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 7.842,
   "e": 8.122,
   "line": "ask"
  },
  {
   "w": "process",
   "s": 8.122,
   "e": 8.762,
   "line": "ask"
  },
  {
   "w": "it",
   "s": 8.762,
   "e": 9.002,
   "line": "ask"
  },
  {
   "w": "tonight,",
   "s": 9.002,
   "e": 9.302,
   "line": "ask"
  },
  {
   "w": "or",
   "s": 9.302,
   "e": 9.442,
   "line": "ask"
  },
  {
   "w": "now?",
   "s": 9.442,
   "e": 9.602,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 10.07,
   "e": 10.19,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 10.19,
   "e": 10.41,
   "line": "you"
  },
  {
   "w": "let",
   "s": 10.63,
   "e": 10.73,
   "line": "you"
  },
  {
   "w": "the",
   "s": 10.73,
   "e": 10.87,
   "line": "you"
  },
  {
   "w": "events",
   "s": 10.87,
   "e": 11.11,
   "line": "you"
  },
  {
   "w": "pile",
   "s": 11.11,
   "e": 11.47,
   "line": "you"
  },
  {
   "w": "up",
   "s": 11.47,
   "e": 11.69,
   "line": "you"
  },
  {
   "w": "all",
   "s": 11.69,
   "e": 11.89,
   "line": "you"
  },
  {
   "w": "day.",
   "s": 11.89,
   "e": 12.15,
   "line": "you"
  },
  {
   "w": "A",
   "s": 12.69,
   "e": 12.77,
   "line": "you"
  },
  {
   "w": "nightly",
   "s": 12.77,
   "e": 13.15,
   "line": "you"
  },
  {
   "w": "batch",
   "s": 13.15,
   "e": 13.39,
   "line": "you"
  },
  {
   "w": "job",
   "s": 13.39,
   "e": 13.73,
   "line": "you"
  },
  {
   "w": "crunches",
   "s": 13.73,
   "e": 14.25,
   "line": "you"
  },
  {
   "w": "the",
   "s": 14.25,
   "e": 14.37,
   "line": "you"
  },
  {
   "w": "pile.",
   "s": 14.37,
   "e": 14.61,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 15.075,
   "e": 15.295,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 15.295,
   "e": 15.575,
   "line": "slip"
  },
  {
   "w": "Here's",
   "s": 15.815,
   "e": 16.095,
   "line": "slip"
  },
  {
   "w": "where",
   "s": 16.095,
   "e": 16.196,
   "line": "slip"
  },
  {
   "w": "it",
   "s": 16.196,
   "e": 16.295,
   "line": "slip"
  },
  {
   "w": "slips.",
   "s": 16.295,
   "e": 16.435,
   "line": "slip"
  },
  {
   "w": "Batch",
   "s": 17.081,
   "e": 17.341,
   "line": "brk"
  },
  {
   "w": "results",
   "s": 17.341,
   "e": 17.621,
   "line": "brk"
  },
  {
   "w": "are",
   "s": 17.621,
   "e": 17.841,
   "line": "brk"
  },
  {
   "w": "always",
   "s": 17.841,
   "e": 18.181,
   "line": "brk"
  },
  {
   "w": "hours",
   "s": 18.181,
   "e": 18.441,
   "line": "brk"
  },
  {
   "w": "old.",
   "s": 18.441,
   "e": 18.781,
   "line": "brk"
  },
  {
   "w": "Stream",
   "s": 19.261,
   "e": 19.561,
   "line": "brk"
  },
  {
   "w": "it",
   "s": 19.561,
   "e": 19.721,
   "line": "brk"
  },
  {
   "w": "all",
   "s": 19.721,
   "e": 19.921,
   "line": "brk"
  },
  {
   "w": "and",
   "s": 19.921,
   "e": 20.121,
   "line": "brk"
  },
  {
   "w": "never",
   "s": 20.121,
   "e": 20.361,
   "line": "brk"
  },
  {
   "w": "look",
   "s": 20.361,
   "e": 20.581,
   "line": "brk"
  },
  {
   "w": "back?",
   "s": 20.581,
   "e": 20.861,
   "line": "brk"
  },
  {
   "w": "Then",
   "s": 21.281,
   "e": 21.421,
   "line": "brk"
  },
  {
   "w": "a",
   "s": 21.421,
   "e": 21.561,
   "line": "brk"
  },
  {
   "w": "bug",
   "s": 21.561,
   "e": 21.761,
   "line": "brk"
  },
  {
   "w": "fix",
   "s": 21.761,
   "e": 22.041,
   "line": "brk"
  },
  {
   "w": "can't",
   "s": 22.041,
   "e": 22.461,
   "line": "brk"
  },
  {
   "w": "reach",
   "s": 22.461,
   "e": 22.561,
   "line": "brk"
  },
  {
   "w": "past",
   "s": 22.561,
   "e": 22.901,
   "line": "brk"
  },
  {
   "w": "results.",
   "s": 22.901,
   "e": 23.321,
   "line": "brk"
  },
  {
   "w": "The",
   "s": 23.922,
   "e": 24.022,
   "line": "lambda"
  },
  {
   "w": "Lambda",
   "s": 24.022,
   "e": 24.302,
   "line": "lambda"
  },
  {
   "w": "architecture",
   "s": 24.302,
   "e": 24.942,
   "line": "lambda"
  },
  {
   "w": "runs",
   "s": 24.942,
   "e": 25.442,
   "line": "lambda"
  },
  {
   "w": "both.",
   "s": 25.442,
   "e": 25.742,
   "line": "lambda"
  },
  {
   "w": "The",
   "s": 26.322,
   "e": 26.462,
   "line": "lambda"
  },
  {
   "w": "same",
   "s": 26.462,
   "e": 26.722,
   "line": "lambda"
  },
  {
   "w": "records",
   "s": 26.722,
   "e": 27.102,
   "line": "lambda"
  },
  {
   "w": "feed",
   "s": 27.102,
   "e": 27.342,
   "line": "lambda"
  },
  {
   "w": "a",
   "s": 27.342,
   "e": 27.462,
   "line": "lambda"
  },
  {
   "w": "batch",
   "s": 27.462,
   "e": 27.682,
   "line": "lambda"
  },
  {
   "w": "system",
   "s": 27.682,
   "e": 28.062,
   "line": "lambda"
  },
  {
   "w": "and",
   "s": 28.062,
   "e": 28.362,
   "line": "lambda"
  },
  {
   "w": "a",
   "s": 28.362,
   "e": 28.462,
   "line": "lambda"
  },
  {
   "w": "stream",
   "s": 28.462,
   "e": 28.722,
   "line": "lambda"
  },
  {
   "w": "system.",
   "s": 28.722,
   "e": 29.042,
   "line": "lambda"
  },
  {
   "w": "The",
   "s": 29.543,
   "e": 29.623,
   "line": "twice"
  },
  {
   "w": "logic",
   "s": 29.623,
   "e": 29.983,
   "line": "twice"
  },
  {
   "w": "is",
   "s": 29.983,
   "e": 30.283,
   "line": "twice"
  },
  {
   "w": "written",
   "s": 30.283,
   "e": 30.503,
   "line": "twice"
  },
  {
   "w": "twice,",
   "s": 30.503,
   "e": 31.123,
   "line": "twice"
  },
  {
   "w": "and",
   "s": 31.423,
   "e": 31.523,
   "line": "twice"
  },
  {
   "w": "the",
   "s": 31.523,
   "e": 31.603,
   "line": "twice"
  },
  {
   "w": "results",
   "s": 31.603,
   "e": 31.923,
   "line": "twice"
  },
  {
   "w": "are",
   "s": 31.923,
   "e": 32.123,
   "line": "twice"
  },
  {
   "w": "stitched",
   "s": 32.123,
   "e": 32.303,
   "line": "twice"
  },
  {
   "w": "together",
   "s": 32.303,
   "e": 32.763,
   "line": "twice"
  },
  {
   "w": "at",
   "s": 32.763,
   "e": 32.963,
   "line": "twice"
  },
  {
   "w": "query",
   "s": 32.963,
   "e": 33.203,
   "line": "twice"
  },
  {
   "w": "time.",
   "s": 33.203,
   "e": 33.603,
   "line": "twice"
  },
  {
   "w": "Jay",
   "s": 34.129,
   "e": 34.349,
   "line": "kreps"
  },
  {
   "w": "Kreps",
   "s": 34.349,
   "e": 34.669,
   "line": "kreps"
  },
  {
   "w": "helped",
   "s": 34.669,
   "e": 34.909,
   "line": "kreps"
  },
  {
   "w": "build",
   "s": 34.909,
   "e": 35.249,
   "line": "kreps"
  },
  {
   "w": "LinkedIn's",
   "s": 35.249,
   "e": 35.949,
   "line": "kreps"
  },
  {
   "w": "real-time",
   "s": 35.949,
   "e": 36.469,
   "line": "kreps"
  },
  {
   "w": "processing.",
   "s": 36.469,
   "e": 37.029,
   "line": "kreps"
  },
  {
   "w": "He",
   "s": 37.669,
   "e": 37.789,
   "line": "kreps"
  },
  {
   "w": "argues",
   "s": 37.789,
   "e": 38.129,
   "line": "kreps"
  },
  {
   "w": "keeping",
   "s": 38.129,
   "e": 38.389,
   "line": "kreps"
  },
  {
   "w": "both",
   "s": 38.389,
   "e": 38.709,
   "line": "kreps"
  },
  {
   "w": "in",
   "s": 38.709,
   "e": 38.949,
   "line": "kreps"
  },
  {
   "w": "step",
   "s": 38.949,
   "e": 39.189,
   "line": "kreps"
  },
  {
   "w": "is",
   "s": 39.189,
   "e": 39.409,
   "line": "kreps"
  },
  {
   "w": "painful,",
   "s": 39.409,
   "e": 39.809,
   "line": "kreps"
  },
  {
   "w": "and",
   "s": 40.129,
   "e": 40.369,
   "line": "kreps"
  },
  {
   "w": "not",
   "s": 40.369,
   "e": 40.589,
   "line": "kreps"
  },
  {
   "w": "fixable.",
   "s": 40.589,
   "e": 41.069,
   "line": "kreps"
  },
  {
   "w": "His",
   "s": 41.583,
   "e": 41.723,
   "line": "name"
  },
  {
   "w": "alternative:",
   "s": 41.723,
   "e": 42.203,
   "line": "name"
  },
  {
   "w": "stream",
   "s": 42.683,
   "e": 42.983,
   "line": "name"
  },
  {
   "w": "only.",
   "s": 42.983,
   "e": 43.423,
   "line": "name"
  },
  {
   "w": "He",
   "s": 43.903,
   "e": 44.043,
   "line": "name"
  },
  {
   "w": "suggested",
   "s": 44.043,
   "e": 44.423,
   "line": "name"
  },
  {
   "w": "calling",
   "s": 44.423,
   "e": 44.863,
   "line": "name"
  },
  {
   "w": "it",
   "s": 44.863,
   "e": 45.063,
   "line": "name"
  },
  {
   "w": "the",
   "s": 45.063,
   "e": 45.183,
   "line": "name"
  },
  {
   "w": "Kappa",
   "s": 45.183,
   "e": 45.463,
   "line": "name"
  },
  {
   "w": "architecture.",
   "s": 45.463,
   "e": 45.823,
   "line": "name"
  },
  {
   "w": "Keep",
   "s": 46.624,
   "e": 46.764,
   "line": "keep"
  },
  {
   "w": "the",
   "s": 46.764,
   "e": 46.964,
   "line": "keep"
  },
  {
   "w": "log",
   "s": 46.964,
   "e": 47.224,
   "line": "keep"
  },
  {
   "w": "in",
   "s": 47.224,
   "e": 47.404,
   "line": "keep"
  },
  {
   "w": "Kafka,",
   "s": 47.404,
   "e": 47.744,
   "line": "keep"
  },
  {
   "w": "say",
   "s": 48.104,
   "e": 48.284,
   "line": "keep"
  },
  {
   "w": "thirty",
   "s": 48.284,
   "e": 48.604,
   "line": "keep"
  },
  {
   "w": "days.",
   "s": 48.604,
   "e": 48.904,
   "line": "keep"
  },
  {
   "w": "A",
   "s": 49.604,
   "e": 49.684,
   "line": "keep"
  },
  {
   "w": "job",
   "s": 49.684,
   "e": 49.984,
   "line": "keep"
  },
  {
   "w": "rewinds",
   "s": 49.984,
   "e": 50.644,
   "line": "keep"
  },
  {
   "w": "by",
   "s": 50.644,
   "e": 50.784,
   "line": "keep"
  },
  {
   "w": "restarting",
   "s": 50.784,
   "e": 51.384,
   "line": "keep"
  },
  {
   "w": "from",
   "s": 51.384,
   "e": 51.544,
   "line": "keep"
  },
  {
   "w": "an",
   "s": 51.544,
   "e": 51.664,
   "line": "keep"
  },
  {
   "w": "earlier",
   "s": 51.664,
   "e": 51.984,
   "line": "keep"
  },
  {
   "w": "offset.",
   "s": 51.984,
   "e": 52.384,
   "line": "keep"
  },
  {
   "w": "To",
   "s": 52.841,
   "e": 52.961,
   "line": "replay"
  },
  {
   "w": "reprocess,",
   "s": 52.961,
   "e": 53.601,
   "line": "replay"
  },
  {
   "w": "start",
   "s": 53.901,
   "e": 54.101,
   "line": "replay"
  },
  {
   "w": "a",
   "s": 54.101,
   "e": 54.261,
   "line": "replay"
  },
  {
   "w": "second",
   "s": 54.261,
   "e": 54.501,
   "line": "replay"
  },
  {
   "w": "job",
   "s": 54.501,
   "e": 54.861,
   "line": "replay"
  },
  {
   "w": "from",
   "s": 54.861,
   "e": 55.081,
   "line": "replay"
  },
  {
   "w": "the",
   "s": 55.081,
   "e": 55.221,
   "line": "replay"
  },
  {
   "w": "start",
   "s": 55.221,
   "e": 55.441,
   "line": "replay"
  },
  {
   "w": "of",
   "s": 55.441,
   "e": 55.581,
   "line": "replay"
  },
  {
   "w": "the",
   "s": 55.581,
   "e": 55.661,
   "line": "replay"
  },
  {
   "w": "log,",
   "s": 55.661,
   "e": 55.941,
   "line": "replay"
  },
  {
   "w": "writing",
   "s": 56.341,
   "e": 56.661,
   "line": "replay"
  },
  {
   "w": "to",
   "s": 56.661,
   "e": 56.901,
   "line": "replay"
  },
  {
   "w": "a",
   "s": 56.901,
   "e": 57.021,
   "line": "replay"
  },
  {
   "w": "new",
   "s": 57.021,
   "e": 57.121,
   "line": "replay"
  },
  {
   "w": "table.",
   "s": 57.121,
   "e": 57.481,
   "line": "replay"
  },
  {
   "w": "Once",
   "s": 57.925,
   "e": 58.065,
   "line": "switch"
  },
  {
   "w": "it",
   "s": 58.065,
   "e": 58.205,
   "line": "switch"
  },
  {
   "w": "catches",
   "s": 58.205,
   "e": 58.505,
   "line": "switch"
  },
  {
   "w": "up,",
   "s": 58.505,
   "e": 58.805,
   "line": "switch"
  },
  {
   "w": "switch",
   "s": 59.125,
   "e": 59.405,
   "line": "switch"
  },
  {
   "w": "readers",
   "s": 59.405,
   "e": 59.745,
   "line": "switch"
  },
  {
   "w": "over,",
   "s": 59.745,
   "e": 60.045,
   "line": "switch"
  },
  {
   "w": "and",
   "s": 60.325,
   "e": 60.375,
   "line": "switch"
  },
  {
   "w": "stop",
   "s": 60.345,
   "e": 60.585,
   "line": "switch"
  },
  {
   "w": "the",
   "s": 60.585,
   "e": 60.765,
   "line": "switch"
  },
  {
   "w": "old",
   "s": 60.765,
   "e": 60.885,
   "line": "switch"
  },
  {
   "w": "job.",
   "s": 60.885,
   "e": 61.185,
   "line": "switch"
  },
  {
   "w": "The",
   "s": 61.75,
   "e": 61.83,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 61.83,
   "e": 62.21,
   "line": "cost"
  },
  {
   "w": "storage.",
   "s": 62.51,
   "e": 62.85,
   "line": "cost"
  },
  {
   "w": "LinkedIn",
   "s": 63.31,
   "e": 63.75,
   "line": "cost"
  },
  {
   "w": "kept",
   "s": 63.75,
   "e": 64.11,
   "line": "cost"
  },
  {
   "w": "more",
   "s": 64.11,
   "e": 64.39,
   "line": "cost"
  },
  {
   "w": "than",
   "s": 64.39,
   "e": 64.59,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 64.59,
   "e": 64.69,
   "line": "cost"
  },
  {
   "w": "petabyte",
   "s": 64.69,
   "e": 65.11,
   "line": "cost"
  },
  {
   "w": "of",
   "s": 65.11,
   "e": 65.29,
   "line": "cost"
  },
  {
   "w": "Kafka",
   "s": 65.29,
   "e": 65.55,
   "line": "cost"
  },
  {
   "w": "storage",
   "s": 65.55,
   "e": 65.99,
   "line": "cost"
  },
  {
   "w": "online.",
   "s": 65.99,
   "e": 66.33,
   "line": "cost"
  },
  {
   "w": "Replays",
   "s": 66.864,
   "e": 67.264,
   "line": "cost2"
  },
  {
   "w": "need",
   "s": 67.264,
   "e": 67.644,
   "line": "cost2"
  },
  {
   "w": "extra",
   "s": 67.644,
   "e": 68.064,
   "line": "cost2"
  },
  {
   "w": "capacity.",
   "s": 68.064,
   "e": 68.684,
   "line": "cost2"
  },
  {
   "w": "And",
   "s": 68.684,
   "e": 69.304,
   "line": "cost2"
  },
  {
   "w": "huge",
   "s": 69.304,
   "e": 69.584,
   "line": "cost2"
  },
  {
   "w": "recomputations",
   "s": 69.584,
   "e": 70.584,
   "line": "cost2"
  },
  {
   "w": "may",
   "s": 70.584,
   "e": 70.824,
   "line": "cost2"
  },
  {
   "w": "still",
   "s": 70.824,
   "e": 71.084,
   "line": "cost2"
  },
  {
   "w": "suit",
   "s": 71.084,
   "e": 71.364,
   "line": "cost2"
  },
  {
   "w": "batch.",
   "s": 71.364,
   "e": 71.624,
   "line": "cost2"
  },
  {
   "w": "In",
   "s": 72.261,
   "e": 72.361,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 72.361,
   "e": 72.461,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 72.461,
   "e": 72.801,
   "line": "intv"
  },
  {
   "w": "ask",
   "s": 73.001,
   "e": 73.201,
   "line": "intv"
  },
  {
   "w": "how",
   "s": 73.201,
   "e": 73.361,
   "line": "intv"
  },
  {
   "w": "fresh",
   "s": 73.361,
   "e": 73.641,
   "line": "intv"
  },
  {
   "w": "results",
   "s": 73.641,
   "e": 73.961,
   "line": "intv"
  },
  {
   "w": "must",
   "s": 73.961,
   "e": 74.261,
   "line": "intv"
  },
  {
   "w": "be.",
   "s": 74.261,
   "e": 74.501,
   "line": "intv"
  },
  {
   "w": "Seconds?",
   "s": 75.001,
   "e": 75.501,
   "line": "intv"
  },
  {
   "w": "Stream",
   "s": 75.641,
   "e": 75.981,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 75.981,
   "e": 76.221,
   "line": "intv"
  },
  {
   "w": "replay.",
   "s": 76.221,
   "e": 76.501,
   "line": "intv"
  },
  {
   "w": "Hours?",
   "s": 76.961,
   "e": 77.381,
   "line": "intv"
  },
  {
   "w": "Batch",
   "s": 77.621,
   "e": 77.881,
   "line": "intv"
  },
  {
   "w": "may",
   "s": 77.881,
   "e": 78.041,
   "line": "intv"
  },
  {
   "w": "be",
   "s": 78.041,
   "e": 78.121,
   "line": "intv"
  },
  {
   "w": "simpler.",
   "s": 78.121,
   "e": 78.381,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 78.964,
   "e": 79.084,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 79.084,
   "e": 79.484,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 79.644,
   "e": 79.724,
   "line": "turn"
  },
  {
   "w": "bug",
   "s": 79.724,
   "e": 79.924,
   "line": "turn"
  },
  {
   "w": "is",
   "s": 79.924,
   "e": 80.124,
   "line": "turn"
  },
  {
   "w": "older",
   "s": 80.124,
   "e": 80.424,
   "line": "turn"
  },
  {
   "w": "than",
   "s": 80.424,
   "e": 80.664,
   "line": "turn"
  },
  {
   "w": "your",
   "s": 80.664,
   "e": 80.784,
   "line": "turn"
  },
  {
   "w": "log.",
   "s": 80.784,
   "e": 81.044,
   "line": "turn"
  },
  {
   "w": "How",
   "s": 81.484,
   "e": 81.644,
   "line": "turn"
  },
  {
   "w": "do",
   "s": 81.644,
   "e": 81.764,
   "line": "turn"
  },
  {
   "w": "you",
   "s": 81.764,
   "e": 81.864,
   "line": "turn"
  },
  {
   "w": "fix",
   "s": 81.864,
   "e": 82.044,
   "line": "turn"
  },
  {
   "w": "those",
   "s": 82.044,
   "e": 82.284,
   "line": "turn"
  },
  {
   "w": "results?",
   "s": 82.284,
   "e": 82.704,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 83.084,
   "e": 83.244,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 83.244,
   "e": 83.384,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 83.384,
   "e": 83.484,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 83.484,
   "e": 83.564,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 83.564,
   "e": 83.824,
   "line": "turn"
  }
 ]
};
