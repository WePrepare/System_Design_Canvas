window.VOICE = {
 "total": 87.647,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 3.341,
   "text": "Your chat app promises to keep every message, forever."
  },
  {
   "id": "hook2",
   "start": 3.591,
   "end": 6.018,
   "text": "Then it slows down, and you can't predict when."
  },
  {
   "id": "ask",
   "start": 6.368,
   "end": 8.5,
   "text": "The interviewer asks: what do you change?"
  },
  {
   "id": "you",
   "start": 8.75,
   "end": 10.93,
   "text": "You say: nothing. Just add more memory."
  },
  {
   "id": "slip",
   "start": 11.18,
   "end": 12.5,
   "text": "Sounds right. It isn't."
  },
  {
   "id": "stat",
   "start": 12.85,
   "end": 19.878,
   "text": "Discord: 40 million messages a day in July 2016. Over 120 million by January."
  },
  {
   "id": "break",
   "start": 20.228,
   "end": 28.334,
   "text": "It all ran on one MongoDB replica set. At 100 million stored messages, the data and index outgrew RAM."
  },
  {
   "id": "unpred",
   "start": 28.584,
   "end": 32.273,
   "text": "Latency became unpredictable. Fast, then suddenly slow."
  },
  {
   "id": "name",
   "start": 32.673,
   "end": 37.275,
   "text": "So don't open with SQL or NoSQL. Describe the workload first."
  },
  {
   "id": "measure",
   "start": 37.625,
   "end": 42.807,
   "text": "Discord measured. Reads were extremely random, and reads to writes were about fifty-fifty."
  },
  {
   "id": "servers",
   "start": 43.057,
   "end": 49.492,
   "text": "Big public servers send millions a year, and read the last hour constantly. Voice-heavy ones, almost none."
  },
  {
   "id": "reqs",
   "start": 49.842,
   "end": 54.715,
   "text": "Then requirements: grow by adding nodes, fail over automatically, stay predictable."
  },
  {
   "id": "choose",
   "start": 54.965,
   "end": 60.552,
   "text": "Only Cassandra met them all. Both are NoSQL: SQL didn't lose, the workload chose."
  },
  {
   "id": "dark",
   "start": 60.902,
   "end": 67.213,
   "text": "They dark-launched, writing to and reading from both. Within a week of switching, MongoDB was phased out."
  },
  {
   "id": "cost",
   "start": 67.613,
   "end": 74.589,
   "text": "The cost: weaker consistency, by choice. And deletes leave tombstones: one channel took twenty seconds to load."
  },
  {
   "id": "tips",
   "start": 74.989,
   "end": 80.637,
   "text": "In your interview: describe the workload, pick a family, name what you lose. Migrate with double writes."
  },
  {
   "id": "twist",
   "start": 80.987,
   "end": 85.947,
   "text": "Your turn: same choice, for bank transfers. Still Cassandra? Tell me in the comments."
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
   "w": "chat",
   "s": 0.5,
   "e": 0.74,
   "line": "hook1"
  },
  {
   "w": "app",
   "s": 0.74,
   "e": 0.96,
   "line": "hook1"
  },
  {
   "w": "promises",
   "s": 0.96,
   "e": 1.24,
   "line": "hook1"
  },
  {
   "w": "to",
   "s": 1.24,
   "e": 1.58,
   "line": "hook1"
  },
  {
   "w": "keep",
   "s": 1.58,
   "e": 1.76,
   "line": "hook1"
  },
  {
   "w": "every",
   "s": 1.76,
   "e": 2.04,
   "line": "hook1"
  },
  {
   "w": "message,",
   "s": 2.04,
   "e": 2.48,
   "line": "hook1"
  },
  {
   "w": "forever.",
   "s": 2.78,
   "e": 3.04,
   "line": "hook1"
  },
  {
   "w": "Then",
   "s": 3.591,
   "e": 3.711,
   "line": "hook2"
  },
  {
   "w": "it",
   "s": 3.711,
   "e": 3.791,
   "line": "hook2"
  },
  {
   "w": "slows",
   "s": 3.791,
   "e": 3.971,
   "line": "hook2"
  },
  {
   "w": "down,",
   "s": 3.971,
   "e": 4.411,
   "line": "hook2"
  },
  {
   "w": "and",
   "s": 4.631,
   "e": 4.851,
   "line": "hook2"
  },
  {
   "w": "you",
   "s": 4.851,
   "e": 4.951,
   "line": "hook2"
  },
  {
   "w": "can't",
   "s": 4.951,
   "e": 5.231,
   "line": "hook2"
  },
  {
   "w": "predict",
   "s": 5.231,
   "e": 5.471,
   "line": "hook2"
  },
  {
   "w": "when.",
   "s": 5.471,
   "e": 5.791,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 6.368,
   "e": 6.448,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 6.448,
   "e": 6.928,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 6.928,
   "e": 7.228,
   "line": "ask"
  },
  {
   "w": "what",
   "s": 7.228,
   "e": 7.668,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 7.668,
   "e": 7.788,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 7.788,
   "e": 7.868,
   "line": "ask"
  },
  {
   "w": "change?",
   "s": 7.868,
   "e": 8.168,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 8.75,
   "e": 8.85,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 8.85,
   "e": 9.03,
   "line": "you"
  },
  {
   "w": "nothing.",
   "s": 9.03,
   "e": 9.35,
   "line": "you"
  },
  {
   "w": "Just",
   "s": 9.75,
   "e": 9.93,
   "line": "you"
  },
  {
   "w": "add",
   "s": 9.93,
   "e": 10.23,
   "line": "you"
  },
  {
   "w": "more",
   "s": 10.23,
   "e": 10.37,
   "line": "you"
  },
  {
   "w": "memory.",
   "s": 10.37,
   "e": 10.63,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 11.18,
   "e": 11.44,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 11.44,
   "e": 11.68,
   "line": "slip"
  },
  {
   "w": "It",
   "s": 11.92,
   "e": 12.02,
   "line": "slip"
  },
  {
   "w": "isn't.",
   "s": 12.02,
   "e": 12.38,
   "line": "slip"
  },
  {
   "w": "Discord:",
   "s": 12.85,
   "e": 13.25,
   "line": "stat"
  },
  {
   "w": "40",
   "s": 13.25,
   "e": 13.87,
   "line": "stat"
  },
  {
   "w": "million",
   "s": 13.87,
   "e": 14.23,
   "line": "stat"
  },
  {
   "w": "messages",
   "s": 14.23,
   "e": 14.71,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 14.71,
   "e": 15.01,
   "line": "stat"
  },
  {
   "w": "day",
   "s": 15.01,
   "e": 15.17,
   "line": "stat"
  },
  {
   "w": "in",
   "s": 15.17,
   "e": 15.33,
   "line": "stat"
  },
  {
   "w": "July",
   "s": 15.33,
   "e": 15.61,
   "line": "stat"
  },
  {
   "w": "2016.",
   "s": 15.61,
   "e": 16.67,
   "line": "stat"
  },
  {
   "w": "Over",
   "s": 17.29,
   "e": 17.57,
   "line": "stat"
  },
  {
   "w": "120",
   "s": 17.57,
   "e": 18.39,
   "line": "stat"
  },
  {
   "w": "million",
   "s": 18.39,
   "e": 18.83,
   "line": "stat"
  },
  {
   "w": "by",
   "s": 18.83,
   "e": 19.09,
   "line": "stat"
  },
  {
   "w": "January.",
   "s": 19.09,
   "e": 19.49,
   "line": "stat"
  },
  {
   "w": "It",
   "s": 20.228,
   "e": 20.328,
   "line": "break"
  },
  {
   "w": "all",
   "s": 20.328,
   "e": 20.528,
   "line": "break"
  },
  {
   "w": "ran",
   "s": 20.528,
   "e": 20.848,
   "line": "break"
  },
  {
   "w": "on",
   "s": 20.848,
   "e": 21.088,
   "line": "break"
  },
  {
   "w": "one",
   "s": 21.088,
   "e": 21.328,
   "line": "break"
  },
  {
   "w": "MongoDB",
   "s": 21.328,
   "e": 22.128,
   "line": "break"
  },
  {
   "w": "replica",
   "s": 22.128,
   "e": 22.588,
   "line": "break"
  },
  {
   "w": "set.",
   "s": 22.588,
   "e": 22.988,
   "line": "break"
  },
  {
   "w": "At",
   "s": 23.508,
   "e": 23.668,
   "line": "break"
  },
  {
   "w": "100",
   "s": 23.668,
   "e": 24.088,
   "line": "break"
  },
  {
   "w": "million",
   "s": 24.088,
   "e": 24.488,
   "line": "break"
  },
  {
   "w": "stored",
   "s": 24.488,
   "e": 24.828,
   "line": "break"
  },
  {
   "w": "messages,",
   "s": 24.828,
   "e": 25.388,
   "line": "break"
  },
  {
   "w": "the",
   "s": 25.888,
   "e": 25.968,
   "line": "break"
  },
  {
   "w": "data",
   "s": 25.968,
   "e": 26.288,
   "line": "break"
  },
  {
   "w": "and",
   "s": 26.288,
   "e": 26.468,
   "line": "break"
  },
  {
   "w": "index",
   "s": 26.468,
   "e": 26.908,
   "line": "break"
  },
  {
   "w": "outgrew",
   "s": 26.908,
   "e": 27.528,
   "line": "break"
  },
  {
   "w": "RAM.",
   "s": 27.528,
   "e": 27.788,
   "line": "break"
  },
  {
   "w": "Latency",
   "s": 28.584,
   "e": 29.124,
   "line": "unpred"
  },
  {
   "w": "became",
   "s": 29.124,
   "e": 29.344,
   "line": "unpred"
  },
  {
   "w": "unpredictable.",
   "s": 29.344,
   "e": 30.004,
   "line": "unpred"
  },
  {
   "w": "Fast,",
   "s": 30.584,
   "e": 30.824,
   "line": "unpred"
  },
  {
   "w": "then",
   "s": 30.824,
   "e": 31.324,
   "line": "unpred"
  },
  {
   "w": "suddenly",
   "s": 31.324,
   "e": 31.704,
   "line": "unpred"
  },
  {
   "w": "slow.",
   "s": 31.704,
   "e": 31.984,
   "line": "unpred"
  },
  {
   "w": "So",
   "s": 32.673,
   "e": 32.813,
   "line": "name"
  },
  {
   "w": "don't",
   "s": 32.813,
   "e": 33.013,
   "line": "name"
  },
  {
   "w": "open",
   "s": 33.013,
   "e": 33.293,
   "line": "name"
  },
  {
   "w": "with",
   "s": 33.293,
   "e": 33.493,
   "line": "name"
  },
  {
   "w": "SQL",
   "s": 33.493,
   "e": 33.833,
   "line": "name"
  },
  {
   "w": "or",
   "s": 33.833,
   "e": 34.393,
   "line": "name"
  },
  {
   "w": "NoSQL.",
   "s": 34.393,
   "e": 35.013,
   "line": "name"
  },
  {
   "w": "Describe",
   "s": 35.753,
   "e": 36.213,
   "line": "name"
  },
  {
   "w": "the",
   "s": 36.213,
   "e": 36.333,
   "line": "name"
  },
  {
   "w": "workload",
   "s": 36.333,
   "e": 36.653,
   "line": "name"
  },
  {
   "w": "first.",
   "s": 36.653,
   "e": 36.953,
   "line": "name"
  },
  {
   "w": "Discord",
   "s": 37.625,
   "e": 37.925,
   "line": "measure"
  },
  {
   "w": "measured.",
   "s": 37.925,
   "e": 38.345,
   "line": "measure"
  },
  {
   "w": "Reads",
   "s": 38.865,
   "e": 39.265,
   "line": "measure"
  },
  {
   "w": "were",
   "s": 39.265,
   "e": 39.425,
   "line": "measure"
  },
  {
   "w": "extremely",
   "s": 39.425,
   "e": 39.885,
   "line": "measure"
  },
  {
   "w": "random,",
   "s": 39.885,
   "e": 40.385,
   "line": "measure"
  },
  {
   "w": "and",
   "s": 40.725,
   "e": 40.845,
   "line": "measure"
  },
  {
   "w": "reads",
   "s": 40.845,
   "e": 41.025,
   "line": "measure"
  },
  {
   "w": "to",
   "s": 41.025,
   "e": 41.285,
   "line": "measure"
  },
  {
   "w": "writes",
   "s": 41.285,
   "e": 41.545,
   "line": "measure"
  },
  {
   "w": "were",
   "s": 41.545,
   "e": 41.765,
   "line": "measure"
  },
  {
   "w": "about",
   "s": 41.765,
   "e": 41.925,
   "line": "measure"
  },
  {
   "w": "fifty-fifty.",
   "s": 41.925,
   "e": 42.807,
   "line": "measure"
  },
  {
   "w": "Big",
   "s": 43.057,
   "e": 43.177,
   "line": "servers"
  },
  {
   "w": "public",
   "s": 43.177,
   "e": 43.537,
   "line": "servers"
  },
  {
   "w": "servers",
   "s": 43.537,
   "e": 43.877,
   "line": "servers"
  },
  {
   "w": "send",
   "s": 43.877,
   "e": 44.237,
   "line": "servers"
  },
  {
   "w": "millions",
   "s": 44.237,
   "e": 44.597,
   "line": "servers"
  },
  {
   "w": "a",
   "s": 44.597,
   "e": 44.817,
   "line": "servers"
  },
  {
   "w": "year,",
   "s": 44.817,
   "e": 45.057,
   "line": "servers"
  },
  {
   "w": "and",
   "s": 45.257,
   "e": 45.517,
   "line": "servers"
  },
  {
   "w": "read",
   "s": 45.517,
   "e": 45.697,
   "line": "servers"
  },
  {
   "w": "the",
   "s": 45.697,
   "e": 45.857,
   "line": "servers"
  },
  {
   "w": "last",
   "s": 45.857,
   "e": 46.157,
   "line": "servers"
  },
  {
   "w": "hour",
   "s": 46.157,
   "e": 46.417,
   "line": "servers"
  },
  {
   "w": "constantly.",
   "s": 46.417,
   "e": 46.877,
   "line": "servers"
  },
  {
   "w": "Voice-heavy",
   "s": 46.877,
   "e": 48.157,
   "line": "servers"
  },
  {
   "w": "ones,",
   "s": 48.157,
   "e": 48.497,
   "line": "servers"
  },
  {
   "w": "almost",
   "s": 48.717,
   "e": 48.937,
   "line": "servers"
  },
  {
   "w": "none.",
   "s": 48.937,
   "e": 49.277,
   "line": "servers"
  },
  {
   "w": "Then",
   "s": 49.842,
   "e": 50.002,
   "line": "reqs"
  },
  {
   "w": "requirements:",
   "s": 50.002,
   "e": 50.502,
   "line": "reqs"
  },
  {
   "w": "grow",
   "s": 51.082,
   "e": 51.402,
   "line": "reqs"
  },
  {
   "w": "by",
   "s": 51.402,
   "e": 51.622,
   "line": "reqs"
  },
  {
   "w": "adding",
   "s": 51.622,
   "e": 51.902,
   "line": "reqs"
  },
  {
   "w": "nodes,",
   "s": 51.902,
   "e": 52.262,
   "line": "reqs"
  },
  {
   "w": "fail",
   "s": 52.442,
   "e": 52.682,
   "line": "reqs"
  },
  {
   "w": "over",
   "s": 52.682,
   "e": 52.882,
   "line": "reqs"
  },
  {
   "w": "automatically,",
   "s": 52.882,
   "e": 53.482,
   "line": "reqs"
  },
  {
   "w": "stay",
   "s": 53.842,
   "e": 54.002,
   "line": "reqs"
  },
  {
   "w": "predictable.",
   "s": 54.002,
   "e": 54.402,
   "line": "reqs"
  },
  {
   "w": "Only",
   "s": 54.965,
   "e": 55.185,
   "line": "choose"
  },
  {
   "w": "Cassandra",
   "s": 55.185,
   "e": 55.725,
   "line": "choose"
  },
  {
   "w": "met",
   "s": 55.725,
   "e": 55.945,
   "line": "choose"
  },
  {
   "w": "them",
   "s": 55.945,
   "e": 56.105,
   "line": "choose"
  },
  {
   "w": "all.",
   "s": 56.105,
   "e": 56.285,
   "line": "choose"
  },
  {
   "w": "Both",
   "s": 56.645,
   "e": 56.825,
   "line": "choose"
  },
  {
   "w": "are",
   "s": 56.825,
   "e": 57.025,
   "line": "choose"
  },
  {
   "w": "NoSQL:",
   "s": 57.025,
   "e": 57.585,
   "line": "choose"
  },
  {
   "w": "SQL",
   "s": 58.125,
   "e": 58.585,
   "line": "choose"
  },
  {
   "w": "didn't",
   "s": 58.585,
   "e": 59.105,
   "line": "choose"
  },
  {
   "w": "lose,",
   "s": 59.105,
   "e": 59.305,
   "line": "choose"
  },
  {
   "w": "the",
   "s": 59.545,
   "e": 59.605,
   "line": "choose"
  },
  {
   "w": "workload",
   "s": 59.605,
   "e": 59.905,
   "line": "choose"
  },
  {
   "w": "chose.",
   "s": 59.905,
   "e": 60.245,
   "line": "choose"
  },
  {
   "w": "They",
   "s": 60.902,
   "e": 61.002,
   "line": "dark"
  },
  {
   "w": "dark-launched,",
   "s": 61.002,
   "e": 61.902,
   "line": "dark"
  },
  {
   "w": "writing",
   "s": 61.902,
   "e": 62.182,
   "line": "dark"
  },
  {
   "w": "to",
   "s": 62.182,
   "e": 62.482,
   "line": "dark"
  },
  {
   "w": "and",
   "s": 62.482,
   "e": 62.782,
   "line": "dark"
  },
  {
   "w": "reading",
   "s": 62.782,
   "e": 63.002,
   "line": "dark"
  },
  {
   "w": "from",
   "s": 63.002,
   "e": 63.262,
   "line": "dark"
  },
  {
   "w": "both.",
   "s": 63.262,
   "e": 63.502,
   "line": "dark"
  },
  {
   "w": "Within",
   "s": 64.142,
   "e": 64.262,
   "line": "dark"
  },
  {
   "w": "a",
   "s": 64.262,
   "e": 64.382,
   "line": "dark"
  },
  {
   "w": "week",
   "s": 64.382,
   "e": 64.522,
   "line": "dark"
  },
  {
   "w": "of",
   "s": 64.522,
   "e": 64.662,
   "line": "dark"
  },
  {
   "w": "switching,",
   "s": 64.662,
   "e": 64.962,
   "line": "dark"
  },
  {
   "w": "MongoDB",
   "s": 65.462,
   "e": 66.122,
   "line": "dark"
  },
  {
   "w": "was",
   "s": 66.122,
   "e": 66.462,
   "line": "dark"
  },
  {
   "w": "phased",
   "s": 66.462,
   "e": 66.802,
   "line": "dark"
  },
  {
   "w": "out.",
   "s": 66.802,
   "e": 67.022,
   "line": "dark"
  },
  {
   "w": "The",
   "s": 67.613,
   "e": 67.693,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 67.693,
   "e": 68.033,
   "line": "cost"
  },
  {
   "w": "weaker",
   "s": 68.313,
   "e": 68.493,
   "line": "cost"
  },
  {
   "w": "consistency,",
   "s": 68.493,
   "e": 69.193,
   "line": "cost"
  },
  {
   "w": "by",
   "s": 69.533,
   "e": 69.633,
   "line": "cost"
  },
  {
   "w": "choice.",
   "s": 69.633,
   "e": 69.933,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 70.453,
   "e": 70.653,
   "line": "cost"
  },
  {
   "w": "deletes",
   "s": 70.653,
   "e": 70.993,
   "line": "cost"
  },
  {
   "w": "leave",
   "s": 70.993,
   "e": 71.213,
   "line": "cost"
  },
  {
   "w": "tombstones:",
   "s": 71.213,
   "e": 71.933,
   "line": "cost"
  },
  {
   "w": "one",
   "s": 72.393,
   "e": 72.653,
   "line": "cost"
  },
  {
   "w": "channel",
   "s": 72.653,
   "e": 72.973,
   "line": "cost"
  },
  {
   "w": "took",
   "s": 72.973,
   "e": 73.313,
   "line": "cost"
  },
  {
   "w": "twenty",
   "s": 73.313,
   "e": 73.613,
   "line": "cost"
  },
  {
   "w": "seconds",
   "s": 73.613,
   "e": 73.873,
   "line": "cost"
  },
  {
   "w": "to",
   "s": 73.873,
   "e": 74.133,
   "line": "cost"
  },
  {
   "w": "load.",
   "s": 74.133,
   "e": 74.353,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 74.989,
   "e": 75.089,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 75.089,
   "e": 75.209,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 75.209,
   "e": 75.569,
   "line": "tips"
  },
  {
   "w": "describe",
   "s": 75.929,
   "e": 76.149,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 76.149,
   "e": 76.429,
   "line": "tips"
  },
  {
   "w": "workload,",
   "s": 76.429,
   "e": 76.789,
   "line": "tips"
  },
  {
   "w": "pick",
   "s": 77.089,
   "e": 77.209,
   "line": "tips"
  },
  {
   "w": "a",
   "s": 77.209,
   "e": 77.329,
   "line": "tips"
  },
  {
   "w": "family,",
   "s": 77.329,
   "e": 77.649,
   "line": "tips"
  },
  {
   "w": "name",
   "s": 77.909,
   "e": 78.049,
   "line": "tips"
  },
  {
   "w": "what",
   "s": 78.049,
   "e": 78.249,
   "line": "tips"
  },
  {
   "w": "you",
   "s": 78.249,
   "e": 78.389,
   "line": "tips"
  },
  {
   "w": "lose.",
   "s": 78.389,
   "e": 78.649,
   "line": "tips"
  },
  {
   "w": "Migrate",
   "s": 79.169,
   "e": 79.689,
   "line": "tips"
  },
  {
   "w": "with",
   "s": 79.689,
   "e": 79.829,
   "line": "tips"
  },
  {
   "w": "double",
   "s": 79.829,
   "e": 80.049,
   "line": "tips"
  },
  {
   "w": "writes.",
   "s": 80.049,
   "e": 80.349,
   "line": "tips"
  },
  {
   "w": "Your",
   "s": 80.987,
   "e": 81.107,
   "line": "twist"
  },
  {
   "w": "turn:",
   "s": 81.107,
   "e": 81.487,
   "line": "twist"
  },
  {
   "w": "same",
   "s": 81.647,
   "e": 81.867,
   "line": "twist"
  },
  {
   "w": "choice,",
   "s": 81.867,
   "e": 82.227,
   "line": "twist"
  },
  {
   "w": "for",
   "s": 82.407,
   "e": 82.487,
   "line": "twist"
  },
  {
   "w": "bank",
   "s": 82.487,
   "e": 82.667,
   "line": "twist"
  },
  {
   "w": "transfers.",
   "s": 82.667,
   "e": 83.287,
   "line": "twist"
  },
  {
   "w": "Still",
   "s": 83.587,
   "e": 83.927,
   "line": "twist"
  },
  {
   "w": "Cassandra?",
   "s": 83.927,
   "e": 84.487,
   "line": "twist"
  },
  {
   "w": "Tell",
   "s": 84.927,
   "e": 85.027,
   "line": "twist"
  },
  {
   "w": "me",
   "s": 85.027,
   "e": 85.167,
   "line": "twist"
  },
  {
   "w": "in",
   "s": 85.167,
   "e": 85.267,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 85.267,
   "e": 85.347,
   "line": "twist"
  },
  {
   "w": "comments.",
   "s": 85.347,
   "e": 85.607,
   "line": "twist"
  }
 ]
};
