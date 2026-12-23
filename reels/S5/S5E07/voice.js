window.VOICE = {
 "total": 88.104,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 5.408,
   "text": "A driver taps Accept. The driver, trip, rider's screen and offer must change together."
  },
  {
   "id": "hook2",
   "start": 5.708,
   "end": 10.192,
   "text": "If one write fails, you could get a driver on two trips, or a trip with no driver."
  },
  {
   "id": "ask",
   "start": 10.542,
   "end": 13.094,
   "text": "The interviewer asks: how do you keep them in step?"
  },
  {
   "id": "you",
   "start": 13.344,
   "end": 17.564,
   "text": "You say: write them one by one. If a step fails, undo the earlier ones."
  },
  {
   "id": "slip",
   "start": 17.814,
   "end": 20.404,
   "text": "Sounds right. That's a saga. Here's where it slips."
  },
  {
   "id": "stat",
   "start": 20.804,
   "end": 29.042,
   "text": "Uber's Fulfillment Platform: billions of database transactions a day, millions of concurrent users, over 10,000 cities."
  },
  {
   "id": "old",
   "start": 29.392,
   "end": 34.841,
   "text": "Its old NoSQL design ran sagas, trading consistency for high availability."
  },
  {
   "id": "fail",
   "start": 35.191,
   "end": 40.156,
   "text": "Step one marks the driver busy. Step two fails. Step one's undo fails too."
  },
  {
   "id": "stuck",
   "start": 40.406,
   "end": 42.6,
   "text": "The driver is stuck busy, with no trip."
  },
  {
   "id": "quote",
   "start": 42.9,
   "end": 49.042,
   "text": "Uber's post: a failed saga could leave entities inconsistent, often needing manual intervention."
  },
  {
   "id": "name",
   "start": 49.442,
   "end": 55.069,
   "text": "The other way: one transaction, in a strongly consistent database. All of it commits, or none."
  },
  {
   "id": "sp1",
   "start": 55.419,
   "end": 58.672,
   "text": "Uber benchmarked four options and moved to Cloud Spanner."
  },
  {
   "id": "sp2",
   "start": 59.222,
   "end": 65.024,
   "text": "Transactions across tables, as if they ran one after another. Replicas vote on every commit."
  },
  {
   "id": "cost",
   "start": 65.424,
   "end": 71.583,
   "text": "The cost: calls from Uber's own data centres added latency, so Uber batched them into one round trip."
  },
  {
   "id": "intv",
   "start": 71.983,
   "end": 79.465,
   "text": "In your interview: one database? A transaction. Separate services? A saga: an undo per step, and a plan if one fails."
  },
  {
   "id": "turn",
   "start": 79.865,
   "end": 86.504,
   "text": "Your turn: the trip is assigned, but the rider's screen never updates. Undo, or retry? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "A",
   "s": 0.4,
   "e": 0.48,
   "line": "hook"
  },
  {
   "w": "driver",
   "s": 0.48,
   "e": 0.74,
   "line": "hook"
  },
  {
   "w": "taps",
   "s": 0.74,
   "e": 1.16,
   "line": "hook"
  },
  {
   "w": "Accept.",
   "s": 1.16,
   "e": 1.54,
   "line": "hook"
  },
  {
   "w": "The",
   "s": 2.04,
   "e": 2.16,
   "line": "hook"
  },
  {
   "w": "driver,",
   "s": 2.16,
   "e": 2.48,
   "line": "hook"
  },
  {
   "w": "trip,",
   "s": 2.48,
   "e": 2.96,
   "line": "hook"
  },
  {
   "w": "rider's",
   "s": 3.16,
   "e": 3.62,
   "line": "hook"
  },
  {
   "w": "screen",
   "s": 3.62,
   "e": 3.84,
   "line": "hook"
  },
  {
   "w": "and",
   "s": 3.84,
   "e": 4.0,
   "line": "hook"
  },
  {
   "w": "offer",
   "s": 4.0,
   "e": 4.3,
   "line": "hook"
  },
  {
   "w": "must",
   "s": 4.3,
   "e": 4.56,
   "line": "hook"
  },
  {
   "w": "change",
   "s": 4.56,
   "e": 4.8,
   "line": "hook"
  },
  {
   "w": "together.",
   "s": 4.8,
   "e": 5.18,
   "line": "hook"
  },
  {
   "w": "If",
   "s": 5.708,
   "e": 5.828,
   "line": "hook2"
  },
  {
   "w": "one",
   "s": 5.828,
   "e": 5.968,
   "line": "hook2"
  },
  {
   "w": "write",
   "s": 5.968,
   "e": 6.148,
   "line": "hook2"
  },
  {
   "w": "fails,",
   "s": 6.148,
   "e": 6.488,
   "line": "hook2"
  },
  {
   "w": "you",
   "s": 6.868,
   "e": 6.988,
   "line": "hook2"
  },
  {
   "w": "could",
   "s": 6.988,
   "e": 7.128,
   "line": "hook2"
  },
  {
   "w": "get",
   "s": 7.128,
   "e": 7.248,
   "line": "hook2"
  },
  {
   "w": "a",
   "s": 7.248,
   "e": 7.328,
   "line": "hook2"
  },
  {
   "w": "driver",
   "s": 7.328,
   "e": 7.648,
   "line": "hook2"
  },
  {
   "w": "on",
   "s": 7.648,
   "e": 7.868,
   "line": "hook2"
  },
  {
   "w": "two",
   "s": 7.868,
   "e": 8.088,
   "line": "hook2"
  },
  {
   "w": "trips,",
   "s": 8.088,
   "e": 8.488,
   "line": "hook2"
  },
  {
   "w": "or",
   "s": 8.688,
   "e": 8.948,
   "line": "hook2"
  },
  {
   "w": "a",
   "s": 8.948,
   "e": 9.068,
   "line": "hook2"
  },
  {
   "w": "trip",
   "s": 9.068,
   "e": 9.268,
   "line": "hook2"
  },
  {
   "w": "with",
   "s": 9.268,
   "e": 9.428,
   "line": "hook2"
  },
  {
   "w": "no",
   "s": 9.428,
   "e": 9.608,
   "line": "hook2"
  },
  {
   "w": "driver.",
   "s": 9.608,
   "e": 9.948,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 10.542,
   "e": 10.642,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 10.642,
   "e": 11.122,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 11.122,
   "e": 11.422,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 11.422,
   "e": 11.922,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 11.922,
   "e": 12.042,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 12.042,
   "e": 12.122,
   "line": "ask"
  },
  {
   "w": "keep",
   "s": 12.122,
   "e": 12.302,
   "line": "ask"
  },
  {
   "w": "them",
   "s": 12.302,
   "e": 12.482,
   "line": "ask"
  },
  {
   "w": "in",
   "s": 12.482,
   "e": 12.602,
   "line": "ask"
  },
  {
   "w": "step?",
   "s": 12.602,
   "e": 12.822,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 13.344,
   "e": 13.444,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 13.444,
   "e": 13.664,
   "line": "you"
  },
  {
   "w": "write",
   "s": 13.664,
   "e": 13.984,
   "line": "you"
  },
  {
   "w": "them",
   "s": 13.984,
   "e": 14.244,
   "line": "you"
  },
  {
   "w": "one",
   "s": 14.244,
   "e": 14.424,
   "line": "you"
  },
  {
   "w": "by",
   "s": 14.424,
   "e": 14.624,
   "line": "you"
  },
  {
   "w": "one.",
   "s": 14.624,
   "e": 14.924,
   "line": "you"
  },
  {
   "w": "If",
   "s": 15.364,
   "e": 15.464,
   "line": "you"
  },
  {
   "w": "a",
   "s": 15.464,
   "e": 15.564,
   "line": "you"
  },
  {
   "w": "step",
   "s": 15.564,
   "e": 15.744,
   "line": "you"
  },
  {
   "w": "fails,",
   "s": 15.744,
   "e": 16.164,
   "line": "you"
  },
  {
   "w": "undo",
   "s": 16.384,
   "e": 16.544,
   "line": "you"
  },
  {
   "w": "the",
   "s": 16.544,
   "e": 16.744,
   "line": "you"
  },
  {
   "w": "earlier",
   "s": 16.744,
   "e": 17.044,
   "line": "you"
  },
  {
   "w": "ones.",
   "s": 17.044,
   "e": 17.304,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 17.814,
   "e": 18.034,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 18.034,
   "e": 18.274,
   "line": "slip"
  },
  {
   "w": "That's",
   "s": 18.594,
   "e": 18.794,
   "line": "slip"
  },
  {
   "w": "a",
   "s": 18.794,
   "e": 18.844,
   "line": "slip"
  },
  {
   "w": "saga.",
   "s": 18.834,
   "e": 19.134,
   "line": "slip"
  },
  {
   "w": "Here's",
   "s": 19.534,
   "e": 19.734,
   "line": "slip"
  },
  {
   "w": "where",
   "s": 19.734,
   "e": 19.834,
   "line": "slip"
  },
  {
   "w": "it",
   "s": 19.834,
   "e": 19.934,
   "line": "slip"
  },
  {
   "w": "slips.",
   "s": 19.934,
   "e": 20.074,
   "line": "slip"
  },
  {
   "w": "Uber's",
   "s": 20.804,
   "e": 21.264,
   "line": "stat"
  },
  {
   "w": "Fulfillment",
   "s": 21.264,
   "e": 21.844,
   "line": "stat"
  },
  {
   "w": "Platform:",
   "s": 21.844,
   "e": 22.284,
   "line": "stat"
  },
  {
   "w": "billions",
   "s": 22.944,
   "e": 23.224,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 23.224,
   "e": 23.544,
   "line": "stat"
  },
  {
   "w": "database",
   "s": 23.544,
   "e": 23.784,
   "line": "stat"
  },
  {
   "w": "transactions",
   "s": 23.784,
   "e": 24.764,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 24.764,
   "e": 25.024,
   "line": "stat"
  },
  {
   "w": "day,",
   "s": 25.024,
   "e": 25.244,
   "line": "stat"
  },
  {
   "w": "millions",
   "s": 25.604,
   "e": 25.984,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 25.984,
   "e": 26.324,
   "line": "stat"
  },
  {
   "w": "concurrent",
   "s": 26.324,
   "e": 26.704,
   "line": "stat"
  },
  {
   "w": "users,",
   "s": 26.704,
   "e": 27.084,
   "line": "stat"
  },
  {
   "w": "over",
   "s": 27.504,
   "e": 27.704,
   "line": "stat"
  },
  {
   "w": "10,000",
   "s": 27.704,
   "e": 28.484,
   "line": "stat"
  },
  {
   "w": "cities.",
   "s": 28.484,
   "e": 28.744,
   "line": "stat"
  },
  {
   "w": "Its",
   "s": 29.392,
   "e": 29.512,
   "line": "old"
  },
  {
   "w": "old",
   "s": 29.512,
   "e": 29.772,
   "line": "old"
  },
  {
   "w": "NoSQL",
   "s": 29.772,
   "e": 30.372,
   "line": "old"
  },
  {
   "w": "design",
   "s": 30.372,
   "e": 31.072,
   "line": "old"
  },
  {
   "w": "ran",
   "s": 31.072,
   "e": 31.472,
   "line": "old"
  },
  {
   "w": "sagas,",
   "s": 31.472,
   "e": 32.092,
   "line": "old"
  },
  {
   "w": "trading",
   "s": 32.132,
   "e": 32.812,
   "line": "old"
  },
  {
   "w": "consistency",
   "s": 32.812,
   "e": 33.292,
   "line": "old"
  },
  {
   "w": "for",
   "s": 33.292,
   "e": 33.732,
   "line": "old"
  },
  {
   "w": "high",
   "s": 33.732,
   "e": 34.032,
   "line": "old"
  },
  {
   "w": "availability.",
   "s": 34.032,
   "e": 34.472,
   "line": "old"
  },
  {
   "w": "Step",
   "s": 35.191,
   "e": 35.351,
   "line": "fail"
  },
  {
   "w": "one",
   "s": 35.351,
   "e": 35.691,
   "line": "fail"
  },
  {
   "w": "marks",
   "s": 35.691,
   "e": 35.911,
   "line": "fail"
  },
  {
   "w": "the",
   "s": 35.911,
   "e": 36.131,
   "line": "fail"
  },
  {
   "w": "driver",
   "s": 36.131,
   "e": 36.391,
   "line": "fail"
  },
  {
   "w": "busy.",
   "s": 36.391,
   "e": 36.731,
   "line": "fail"
  },
  {
   "w": "Step",
   "s": 37.171,
   "e": 37.391,
   "line": "fail"
  },
  {
   "w": "two",
   "s": 37.391,
   "e": 37.631,
   "line": "fail"
  },
  {
   "w": "fails.",
   "s": 37.631,
   "e": 37.951,
   "line": "fail"
  },
  {
   "w": "Step",
   "s": 38.371,
   "e": 38.631,
   "line": "fail"
  },
  {
   "w": "one's",
   "s": 38.631,
   "e": 39.071,
   "line": "fail"
  },
  {
   "w": "undo",
   "s": 39.071,
   "e": 39.291,
   "line": "fail"
  },
  {
   "w": "fails",
   "s": 39.291,
   "e": 39.691,
   "line": "fail"
  },
  {
   "w": "too.",
   "s": 39.691,
   "e": 39.971,
   "line": "fail"
  },
  {
   "w": "The",
   "s": 40.406,
   "e": 40.486,
   "line": "stuck"
  },
  {
   "w": "driver",
   "s": 40.486,
   "e": 40.786,
   "line": "stuck"
  },
  {
   "w": "is",
   "s": 40.786,
   "e": 40.966,
   "line": "stuck"
  },
  {
   "w": "stuck",
   "s": 40.966,
   "e": 41.146,
   "line": "stuck"
  },
  {
   "w": "busy,",
   "s": 41.146,
   "e": 41.486,
   "line": "stuck"
  },
  {
   "w": "with",
   "s": 41.786,
   "e": 41.926,
   "line": "stuck"
  },
  {
   "w": "no",
   "s": 41.926,
   "e": 42.126,
   "line": "stuck"
  },
  {
   "w": "trip.",
   "s": 42.126,
   "e": 42.406,
   "line": "stuck"
  },
  {
   "w": "Uber's",
   "s": 42.9,
   "e": 43.32,
   "line": "quote"
  },
  {
   "w": "post:",
   "s": 43.32,
   "e": 43.56,
   "line": "quote"
  },
  {
   "w": "a",
   "s": 44.1,
   "e": 44.24,
   "line": "quote"
  },
  {
   "w": "failed",
   "s": 44.24,
   "e": 44.56,
   "line": "quote"
  },
  {
   "w": "saga",
   "s": 44.56,
   "e": 44.96,
   "line": "quote"
  },
  {
   "w": "could",
   "s": 44.96,
   "e": 45.22,
   "line": "quote"
  },
  {
   "w": "leave",
   "s": 45.22,
   "e": 45.42,
   "line": "quote"
  },
  {
   "w": "entities",
   "s": 45.42,
   "e": 45.82,
   "line": "quote"
  },
  {
   "w": "inconsistent,",
   "s": 45.82,
   "e": 46.66,
   "line": "quote"
  },
  {
   "w": "often",
   "s": 47.08,
   "e": 47.46,
   "line": "quote"
  },
  {
   "w": "needing",
   "s": 47.46,
   "e": 47.78,
   "line": "quote"
  },
  {
   "w": "manual",
   "s": 47.78,
   "e": 48.26,
   "line": "quote"
  },
  {
   "w": "intervention.",
   "s": 48.26,
   "e": 48.72,
   "line": "quote"
  },
  {
   "w": "The",
   "s": 49.442,
   "e": 49.542,
   "line": "name"
  },
  {
   "w": "other",
   "s": 49.542,
   "e": 49.722,
   "line": "name"
  },
  {
   "w": "way:",
   "s": 49.722,
   "e": 50.002,
   "line": "name"
  },
  {
   "w": "one",
   "s": 50.302,
   "e": 50.482,
   "line": "name"
  },
  {
   "w": "transaction,",
   "s": 50.482,
   "e": 51.122,
   "line": "name"
  },
  {
   "w": "in",
   "s": 51.382,
   "e": 51.462,
   "line": "name"
  },
  {
   "w": "a",
   "s": 51.462,
   "e": 51.562,
   "line": "name"
  },
  {
   "w": "strongly",
   "s": 51.562,
   "e": 51.962,
   "line": "name"
  },
  {
   "w": "consistent",
   "s": 51.962,
   "e": 52.482,
   "line": "name"
  },
  {
   "w": "database.",
   "s": 52.482,
   "e": 53.002,
   "line": "name"
  },
  {
   "w": "All",
   "s": 53.562,
   "e": 53.822,
   "line": "name"
  },
  {
   "w": "of",
   "s": 53.822,
   "e": 53.922,
   "line": "name"
  },
  {
   "w": "it",
   "s": 53.922,
   "e": 54.002,
   "line": "name"
  },
  {
   "w": "commits,",
   "s": 54.002,
   "e": 54.382,
   "line": "name"
  },
  {
   "w": "or",
   "s": 54.522,
   "e": 54.622,
   "line": "name"
  },
  {
   "w": "none.",
   "s": 54.622,
   "e": 54.822,
   "line": "name"
  },
  {
   "w": "Uber",
   "s": 55.419,
   "e": 55.639,
   "line": "sp1"
  },
  {
   "w": "benchmarked",
   "s": 55.639,
   "e": 56.259,
   "line": "sp1"
  },
  {
   "w": "four",
   "s": 56.259,
   "e": 56.419,
   "line": "sp1"
  },
  {
   "w": "options",
   "s": 56.419,
   "e": 56.919,
   "line": "sp1"
  },
  {
   "w": "and",
   "s": 56.919,
   "e": 57.399,
   "line": "sp1"
  },
  {
   "w": "moved",
   "s": 57.399,
   "e": 57.579,
   "line": "sp1"
  },
  {
   "w": "to",
   "s": 57.579,
   "e": 57.819,
   "line": "sp1"
  },
  {
   "w": "Cloud",
   "s": 57.819,
   "e": 58.059,
   "line": "sp1"
  },
  {
   "w": "Spanner.",
   "s": 58.059,
   "e": 58.499,
   "line": "sp1"
  },
  {
   "w": "Transactions",
   "s": 59.222,
   "e": 59.822,
   "line": "sp2"
  },
  {
   "w": "across",
   "s": 59.822,
   "e": 60.102,
   "line": "sp2"
  },
  {
   "w": "tables,",
   "s": 60.102,
   "e": 60.702,
   "line": "sp2"
  },
  {
   "w": "as",
   "s": 61.062,
   "e": 61.182,
   "line": "sp2"
  },
  {
   "w": "if",
   "s": 61.182,
   "e": 61.302,
   "line": "sp2"
  },
  {
   "w": "they",
   "s": 61.302,
   "e": 61.422,
   "line": "sp2"
  },
  {
   "w": "ran",
   "s": 61.422,
   "e": 61.682,
   "line": "sp2"
  },
  {
   "w": "one",
   "s": 61.682,
   "e": 61.902,
   "line": "sp2"
  },
  {
   "w": "after",
   "s": 61.902,
   "e": 62.202,
   "line": "sp2"
  },
  {
   "w": "another.",
   "s": 62.202,
   "e": 62.542,
   "line": "sp2"
  },
  {
   "w": "Replicas",
   "s": 63.142,
   "e": 63.702,
   "line": "sp2"
  },
  {
   "w": "vote",
   "s": 63.702,
   "e": 63.962,
   "line": "sp2"
  },
  {
   "w": "on",
   "s": 63.962,
   "e": 64.182,
   "line": "sp2"
  },
  {
   "w": "every",
   "s": 64.182,
   "e": 64.462,
   "line": "sp2"
  },
  {
   "w": "commit.",
   "s": 64.462,
   "e": 64.782,
   "line": "sp2"
  },
  {
   "w": "The",
   "s": 65.424,
   "e": 65.504,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 65.504,
   "e": 65.904,
   "line": "cost"
  },
  {
   "w": "calls",
   "s": 66.264,
   "e": 66.544,
   "line": "cost"
  },
  {
   "w": "from",
   "s": 66.544,
   "e": 66.884,
   "line": "cost"
  },
  {
   "w": "Uber's",
   "s": 66.884,
   "e": 67.264,
   "line": "cost"
  },
  {
   "w": "own",
   "s": 67.264,
   "e": 67.444,
   "line": "cost"
  },
  {
   "w": "data",
   "s": 67.444,
   "e": 67.624,
   "line": "cost"
  },
  {
   "w": "centres",
   "s": 67.624,
   "e": 67.984,
   "line": "cost"
  },
  {
   "w": "added",
   "s": 67.984,
   "e": 68.424,
   "line": "cost"
  },
  {
   "w": "latency,",
   "s": 68.424,
   "e": 68.984,
   "line": "cost"
  },
  {
   "w": "so",
   "s": 69.444,
   "e": 69.624,
   "line": "cost"
  },
  {
   "w": "Uber",
   "s": 69.624,
   "e": 69.844,
   "line": "cost"
  },
  {
   "w": "batched",
   "s": 69.844,
   "e": 70.284,
   "line": "cost"
  },
  {
   "w": "them",
   "s": 70.284,
   "e": 70.424,
   "line": "cost"
  },
  {
   "w": "into",
   "s": 70.424,
   "e": 70.604,
   "line": "cost"
  },
  {
   "w": "one",
   "s": 70.604,
   "e": 70.884,
   "line": "cost"
  },
  {
   "w": "round",
   "s": 70.884,
   "e": 71.104,
   "line": "cost"
  },
  {
   "w": "trip.",
   "s": 71.104,
   "e": 71.424,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 71.983,
   "e": 72.083,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 72.083,
   "e": 72.183,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 72.183,
   "e": 72.523,
   "line": "intv"
  },
  {
   "w": "one",
   "s": 72.843,
   "e": 72.983,
   "line": "intv"
  },
  {
   "w": "database?",
   "s": 72.983,
   "e": 73.363,
   "line": "intv"
  },
  {
   "w": "A",
   "s": 73.903,
   "e": 73.963,
   "line": "intv"
  },
  {
   "w": "transaction.",
   "s": 73.963,
   "e": 74.543,
   "line": "intv"
  },
  {
   "w": "Separate",
   "s": 75.063,
   "e": 75.503,
   "line": "intv"
  },
  {
   "w": "services?",
   "s": 75.503,
   "e": 75.803,
   "line": "intv"
  },
  {
   "w": "A",
   "s": 76.343,
   "e": 76.423,
   "line": "intv"
  },
  {
   "w": "saga:",
   "s": 76.423,
   "e": 76.723,
   "line": "intv"
  },
  {
   "w": "an",
   "s": 77.083,
   "e": 77.143,
   "line": "intv"
  },
  {
   "w": "undo",
   "s": 77.143,
   "e": 77.443,
   "line": "intv"
  },
  {
   "w": "per",
   "s": 77.443,
   "e": 77.683,
   "line": "intv"
  },
  {
   "w": "step,",
   "s": 77.683,
   "e": 77.943,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 78.143,
   "e": 78.203,
   "line": "intv"
  },
  {
   "w": "a",
   "s": 78.203,
   "e": 78.303,
   "line": "intv"
  },
  {
   "w": "plan",
   "s": 78.303,
   "e": 78.523,
   "line": "intv"
  },
  {
   "w": "if",
   "s": 78.523,
   "e": 78.723,
   "line": "intv"
  },
  {
   "w": "one",
   "s": 78.723,
   "e": 78.883,
   "line": "intv"
  },
  {
   "w": "fails.",
   "s": 78.883,
   "e": 79.123,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 79.865,
   "e": 79.985,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 79.985,
   "e": 80.385,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 80.525,
   "e": 80.585,
   "line": "turn"
  },
  {
   "w": "trip",
   "s": 80.585,
   "e": 80.765,
   "line": "turn"
  },
  {
   "w": "is",
   "s": 80.765,
   "e": 80.905,
   "line": "turn"
  },
  {
   "w": "assigned,",
   "s": 80.905,
   "e": 81.345,
   "line": "turn"
  },
  {
   "w": "but",
   "s": 81.605,
   "e": 81.685,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 81.685,
   "e": 81.805,
   "line": "turn"
  },
  {
   "w": "rider's",
   "s": 81.805,
   "e": 82.265,
   "line": "turn"
  },
  {
   "w": "screen",
   "s": 82.265,
   "e": 82.525,
   "line": "turn"
  },
  {
   "w": "never",
   "s": 82.525,
   "e": 82.825,
   "line": "turn"
  },
  {
   "w": "updates.",
   "s": 82.825,
   "e": 83.245,
   "line": "turn"
  },
  {
   "w": "Undo,",
   "s": 83.905,
   "e": 84.365,
   "line": "turn"
  },
  {
   "w": "or",
   "s": 84.565,
   "e": 84.625,
   "line": "turn"
  },
  {
   "w": "retry?",
   "s": 84.625,
   "e": 85.085,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 85.485,
   "e": 85.565,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 85.565,
   "e": 85.725,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 85.725,
   "e": 85.825,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 85.825,
   "e": 85.885,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 85.885,
   "e": 86.145,
   "line": "turn"
  }
 ]
};
