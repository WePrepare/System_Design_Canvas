window.VOICE = {
 "total": 81.418,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 5.849,
   "text": "It's the busiest shopping week of the year. Your carts live on ten servers, and you need an eleventh."
  },
  {
   "id": "ask",
   "start": 6.199,
   "end": 8.875,
   "text": "The interviewer asks: which server gets each cart?"
  },
  {
   "id": "you",
   "start": 9.125,
   "end": 12.163,
   "text": "You say: hash the cart number, mod the number of servers."
  },
  {
   "id": "slip",
   "start": 12.463,
   "end": 14.904,
   "text": "Sounds right. Here's where the round slips away."
  },
  {
   "id": "stat",
   "start": 15.304,
   "end": 23.15,
   "text": "Amazon's Dynamo paper: in one holiday-season day, tens of millions of cart requests, and well over 3 million checkouts."
  },
  {
   "id": "brk1",
   "start": 23.55,
   "end": 26.914,
   "text": "Add the eleventh server, and mod 10 becomes mod 11."
  },
  {
   "id": "brk2",
   "start": 27.214,
   "end": 31.229,
   "text": "A cart stays only if both answers match. That's about one in eleven."
  },
  {
   "id": "brk3",
   "start": 31.529,
   "end": 34.749,
   "text": "So about 90% of carts move, in your busiest week."
  },
  {
   "id": "name",
   "start": 35.199,
   "end": 37.862,
   "text": "Dynamo's answer is called consistent hashing."
  },
  {
   "id": "ring1",
   "start": 38.212,
   "end": 41.248,
   "text": "Put servers and carts on one ring, like a clock face."
  },
  {
   "id": "ring2",
   "start": 41.498,
   "end": 43.967,
   "text": "Each cart belongs to the next server clockwise."
  },
  {
   "id": "add",
   "start": 44.317,
   "end": 49.195,
   "text": "Add a server at four o'clock. Only the carts just before it move. The rest stay put."
  },
  {
   "id": "vnodes",
   "start": 49.645,
   "end": 56.281,
   "text": "Dynamo adds virtual nodes: each server takes many spots, so load evens out, and bigger machines take more."
  },
  {
   "id": "pref",
   "start": 56.631,
   "end": 61.347,
   "text": "For copies, keep going clockwise. Three copies: its home node, plus the next two."
  },
  {
   "id": "cost",
   "start": 61.797,
   "end": 67.117,
   "text": "The cost? Without virtual nodes, load is uneven. And Dynamo only looks things up by key."
  },
  {
   "id": "tips",
   "start": 67.567,
   "end": 73.556,
   "text": "In your interview: draw the ring, say what moves when a node joins, then add virtual nodes and replicas."
  },
  {
   "id": "twist",
   "start": 73.956,
   "end": 79.618,
   "text": "Your turn: a server on the ring dies. Whose carts move? And to which server? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "It's",
   "s": 0.4,
   "e": 0.58,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 0.58,
   "e": 0.7,
   "line": "hook"
  },
  {
   "w": "busiest",
   "s": 0.7,
   "e": 1.08,
   "line": "hook"
  },
  {
   "w": "shopping",
   "s": 1.08,
   "e": 1.48,
   "line": "hook"
  },
  {
   "w": "week",
   "s": 1.48,
   "e": 1.74,
   "line": "hook"
  },
  {
   "w": "of",
   "s": 1.74,
   "e": 1.9,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 1.9,
   "e": 2.0,
   "line": "hook"
  },
  {
   "w": "year.",
   "s": 2.0,
   "e": 2.22,
   "line": "hook"
  },
  {
   "w": "Your",
   "s": 2.78,
   "e": 2.88,
   "line": "hook"
  },
  {
   "w": "carts",
   "s": 2.88,
   "e": 3.16,
   "line": "hook"
  },
  {
   "w": "live",
   "s": 3.16,
   "e": 3.48,
   "line": "hook"
  },
  {
   "w": "on",
   "s": 3.48,
   "e": 3.68,
   "line": "hook"
  },
  {
   "w": "ten",
   "s": 3.68,
   "e": 3.88,
   "line": "hook"
  },
  {
   "w": "servers,",
   "s": 3.88,
   "e": 4.28,
   "line": "hook"
  },
  {
   "w": "and",
   "s": 4.68,
   "e": 4.78,
   "line": "hook"
  },
  {
   "w": "you",
   "s": 4.78,
   "e": 4.9,
   "line": "hook"
  },
  {
   "w": "need",
   "s": 4.9,
   "e": 5.1,
   "line": "hook"
  },
  {
   "w": "an",
   "s": 5.1,
   "e": 5.24,
   "line": "hook"
  },
  {
   "w": "eleventh.",
   "s": 5.24,
   "e": 5.66,
   "line": "hook"
  },
  {
   "w": "The",
   "s": 6.199,
   "e": 6.299,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 6.299,
   "e": 6.759,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 6.759,
   "e": 7.059,
   "line": "ask"
  },
  {
   "w": "which",
   "s": 7.059,
   "e": 7.559,
   "line": "ask"
  },
  {
   "w": "server",
   "s": 7.559,
   "e": 7.859,
   "line": "ask"
  },
  {
   "w": "gets",
   "s": 7.859,
   "e": 8.119,
   "line": "ask"
  },
  {
   "w": "each",
   "s": 8.119,
   "e": 8.359,
   "line": "ask"
  },
  {
   "w": "cart?",
   "s": 8.359,
   "e": 8.659,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 9.125,
   "e": 9.245,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 9.245,
   "e": 9.485,
   "line": "you"
  },
  {
   "w": "hash",
   "s": 9.485,
   "e": 9.925,
   "line": "you"
  },
  {
   "w": "the",
   "s": 9.925,
   "e": 10.165,
   "line": "you"
  },
  {
   "w": "cart",
   "s": 10.165,
   "e": 10.345,
   "line": "you"
  },
  {
   "w": "number,",
   "s": 10.345,
   "e": 10.605,
   "line": "you"
  },
  {
   "w": "mod",
   "s": 10.945,
   "e": 11.065,
   "line": "you"
  },
  {
   "w": "the",
   "s": 11.065,
   "e": 11.205,
   "line": "you"
  },
  {
   "w": "number",
   "s": 11.205,
   "e": 11.385,
   "line": "you"
  },
  {
   "w": "of",
   "s": 11.385,
   "e": 11.505,
   "line": "you"
  },
  {
   "w": "servers.",
   "s": 11.505,
   "e": 11.785,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 12.463,
   "e": 12.703,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 12.703,
   "e": 12.983,
   "line": "slip"
  },
  {
   "w": "Here's",
   "s": 13.303,
   "e": 13.603,
   "line": "slip"
  },
  {
   "w": "where",
   "s": 13.603,
   "e": 13.703,
   "line": "slip"
  },
  {
   "w": "the",
   "s": 13.703,
   "e": 13.783,
   "line": "slip"
  },
  {
   "w": "round",
   "s": 13.783,
   "e": 14.023,
   "line": "slip"
  },
  {
   "w": "slips",
   "s": 14.023,
   "e": 14.363,
   "line": "slip"
  },
  {
   "w": "away.",
   "s": 14.363,
   "e": 14.683,
   "line": "slip"
  },
  {
   "w": "Amazon's",
   "s": 15.304,
   "e": 15.964,
   "line": "stat"
  },
  {
   "w": "Dynamo",
   "s": 15.964,
   "e": 16.504,
   "line": "stat"
  },
  {
   "w": "paper:",
   "s": 16.504,
   "e": 16.764,
   "line": "stat"
  },
  {
   "w": "in",
   "s": 17.364,
   "e": 17.484,
   "line": "stat"
  },
  {
   "w": "one",
   "s": 17.484,
   "e": 17.704,
   "line": "stat"
  },
  {
   "w": "holiday-season",
   "s": 17.704,
   "e": 18.424,
   "line": "stat"
  },
  {
   "w": "day,",
   "s": 18.424,
   "e": 18.784,
   "line": "stat"
  },
  {
   "w": "tens",
   "s": 19.184,
   "e": 19.384,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 19.384,
   "e": 19.524,
   "line": "stat"
  },
  {
   "w": "millions",
   "s": 19.524,
   "e": 19.784,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 19.784,
   "e": 20.004,
   "line": "stat"
  },
  {
   "w": "cart",
   "s": 20.004,
   "e": 20.244,
   "line": "stat"
  },
  {
   "w": "requests,",
   "s": 20.244,
   "e": 20.664,
   "line": "stat"
  },
  {
   "w": "and",
   "s": 21.004,
   "e": 21.164,
   "line": "stat"
  },
  {
   "w": "well",
   "s": 21.164,
   "e": 21.364,
   "line": "stat"
  },
  {
   "w": "over",
   "s": 21.364,
   "e": 21.704,
   "line": "stat"
  },
  {
   "w": "3",
   "s": 21.704,
   "e": 22.064,
   "line": "stat"
  },
  {
   "w": "million",
   "s": 22.064,
   "e": 22.404,
   "line": "stat"
  },
  {
   "w": "checkouts.",
   "s": 22.404,
   "e": 22.944,
   "line": "stat"
  },
  {
   "w": "Add",
   "s": 23.55,
   "e": 23.71,
   "line": "brk1"
  },
  {
   "w": "the",
   "s": 23.71,
   "e": 23.85,
   "line": "brk1"
  },
  {
   "w": "eleventh",
   "s": 23.85,
   "e": 24.19,
   "line": "brk1"
  },
  {
   "w": "server,",
   "s": 24.19,
   "e": 24.55,
   "line": "brk1"
  },
  {
   "w": "and",
   "s": 25.01,
   "e": 25.07,
   "line": "brk1"
  },
  {
   "w": "mod",
   "s": 25.07,
   "e": 25.29,
   "line": "brk1"
  },
  {
   "w": "10",
   "s": 25.29,
   "e": 25.59,
   "line": "brk1"
  },
  {
   "w": "becomes",
   "s": 25.59,
   "e": 25.95,
   "line": "brk1"
  },
  {
   "w": "mod",
   "s": 25.95,
   "e": 26.31,
   "line": "brk1"
  },
  {
   "w": "11.",
   "s": 26.31,
   "e": 26.67,
   "line": "brk1"
  },
  {
   "w": "A",
   "s": 27.214,
   "e": 27.314,
   "line": "brk2"
  },
  {
   "w": "cart",
   "s": 27.314,
   "e": 27.534,
   "line": "brk2"
  },
  {
   "w": "stays",
   "s": 27.534,
   "e": 27.814,
   "line": "brk2"
  },
  {
   "w": "only",
   "s": 27.814,
   "e": 28.214,
   "line": "brk2"
  },
  {
   "w": "if",
   "s": 28.214,
   "e": 28.434,
   "line": "brk2"
  },
  {
   "w": "both",
   "s": 28.434,
   "e": 28.654,
   "line": "brk2"
  },
  {
   "w": "answers",
   "s": 28.654,
   "e": 29.034,
   "line": "brk2"
  },
  {
   "w": "match.",
   "s": 29.034,
   "e": 29.454,
   "line": "brk2"
  },
  {
   "w": "That's",
   "s": 29.854,
   "e": 30.214,
   "line": "brk2"
  },
  {
   "w": "about",
   "s": 30.214,
   "e": 30.334,
   "line": "brk2"
  },
  {
   "w": "one",
   "s": 30.334,
   "e": 30.594,
   "line": "brk2"
  },
  {
   "w": "in",
   "s": 30.594,
   "e": 30.694,
   "line": "brk2"
  },
  {
   "w": "eleven.",
   "s": 30.694,
   "e": 30.954,
   "line": "brk2"
  },
  {
   "w": "So",
   "s": 31.529,
   "e": 31.669,
   "line": "brk3"
  },
  {
   "w": "about",
   "s": 31.669,
   "e": 31.869,
   "line": "brk3"
  },
  {
   "w": "90%",
   "s": 31.869,
   "e": 32.289,
   "line": "brk3"
  },
  {
   "w": "of",
   "s": 32.609,
   "e": 32.769,
   "line": "brk3"
  },
  {
   "w": "carts",
   "s": 32.769,
   "e": 32.989,
   "line": "brk3"
  },
  {
   "w": "move,",
   "s": 32.989,
   "e": 33.329,
   "line": "brk3"
  },
  {
   "w": "in",
   "s": 33.669,
   "e": 33.789,
   "line": "brk3"
  },
  {
   "w": "your",
   "s": 33.789,
   "e": 33.889,
   "line": "brk3"
  },
  {
   "w": "busiest",
   "s": 33.889,
   "e": 34.289,
   "line": "brk3"
  },
  {
   "w": "week.",
   "s": 34.289,
   "e": 34.549,
   "line": "brk3"
  },
  {
   "w": "Dynamo's",
   "s": 35.199,
   "e": 35.719,
   "line": "name"
  },
  {
   "w": "answer",
   "s": 35.719,
   "e": 36.039,
   "line": "name"
  },
  {
   "w": "is",
   "s": 36.039,
   "e": 36.479,
   "line": "name"
  },
  {
   "w": "called",
   "s": 36.479,
   "e": 36.699,
   "line": "name"
  },
  {
   "w": "consistent",
   "s": 36.699,
   "e": 37.219,
   "line": "name"
  },
  {
   "w": "hashing.",
   "s": 37.219,
   "e": 37.719,
   "line": "name"
  },
  {
   "w": "Put",
   "s": 38.212,
   "e": 38.332,
   "line": "ring1"
  },
  {
   "w": "servers",
   "s": 38.332,
   "e": 38.752,
   "line": "ring1"
  },
  {
   "w": "and",
   "s": 38.752,
   "e": 39.012,
   "line": "ring1"
  },
  {
   "w": "carts",
   "s": 39.012,
   "e": 39.252,
   "line": "ring1"
  },
  {
   "w": "on",
   "s": 39.252,
   "e": 39.472,
   "line": "ring1"
  },
  {
   "w": "one",
   "s": 39.472,
   "e": 39.672,
   "line": "ring1"
  },
  {
   "w": "ring,",
   "s": 39.672,
   "e": 39.952,
   "line": "ring1"
  },
  {
   "w": "like",
   "s": 40.192,
   "e": 40.352,
   "line": "ring1"
  },
  {
   "w": "a",
   "s": 40.352,
   "e": 40.452,
   "line": "ring1"
  },
  {
   "w": "clock",
   "s": 40.452,
   "e": 40.672,
   "line": "ring1"
  },
  {
   "w": "face.",
   "s": 40.672,
   "e": 40.932,
   "line": "ring1"
  },
  {
   "w": "Each",
   "s": 41.498,
   "e": 41.678,
   "line": "ring2"
  },
  {
   "w": "cart",
   "s": 41.678,
   "e": 41.978,
   "line": "ring2"
  },
  {
   "w": "belongs",
   "s": 41.978,
   "e": 42.278,
   "line": "ring2"
  },
  {
   "w": "to",
   "s": 42.278,
   "e": 42.618,
   "line": "ring2"
  },
  {
   "w": "the",
   "s": 42.618,
   "e": 42.718,
   "line": "ring2"
  },
  {
   "w": "next",
   "s": 42.718,
   "e": 42.898,
   "line": "ring2"
  },
  {
   "w": "server",
   "s": 42.898,
   "e": 43.178,
   "line": "ring2"
  },
  {
   "w": "clockwise.",
   "s": 43.178,
   "e": 43.598,
   "line": "ring2"
  },
  {
   "w": "Add",
   "s": 44.317,
   "e": 44.457,
   "line": "add"
  },
  {
   "w": "a",
   "s": 44.457,
   "e": 44.557,
   "line": "add"
  },
  {
   "w": "server",
   "s": 44.557,
   "e": 44.837,
   "line": "add"
  },
  {
   "w": "at",
   "s": 44.837,
   "e": 45.017,
   "line": "add"
  },
  {
   "w": "four",
   "s": 45.017,
   "e": 45.197,
   "line": "add"
  },
  {
   "w": "o'clock.",
   "s": 45.197,
   "e": 45.937,
   "line": "add"
  },
  {
   "w": "Only",
   "s": 45.937,
   "e": 46.197,
   "line": "add"
  },
  {
   "w": "the",
   "s": 46.197,
   "e": 46.357,
   "line": "add"
  },
  {
   "w": "carts",
   "s": 46.357,
   "e": 46.597,
   "line": "add"
  },
  {
   "w": "just",
   "s": 46.597,
   "e": 46.897,
   "line": "add"
  },
  {
   "w": "before",
   "s": 46.897,
   "e": 47.177,
   "line": "add"
  },
  {
   "w": "it",
   "s": 47.177,
   "e": 47.357,
   "line": "add"
  },
  {
   "w": "move.",
   "s": 47.357,
   "e": 47.577,
   "line": "add"
  },
  {
   "w": "The",
   "s": 47.997,
   "e": 48.157,
   "line": "add"
  },
  {
   "w": "rest",
   "s": 48.157,
   "e": 48.377,
   "line": "add"
  },
  {
   "w": "stay",
   "s": 48.377,
   "e": 48.677,
   "line": "add"
  },
  {
   "w": "put.",
   "s": 48.677,
   "e": 48.937,
   "line": "add"
  },
  {
   "w": "Dynamo",
   "s": 49.645,
   "e": 50.165,
   "line": "vnodes"
  },
  {
   "w": "adds",
   "s": 50.165,
   "e": 50.405,
   "line": "vnodes"
  },
  {
   "w": "virtual",
   "s": 50.405,
   "e": 50.765,
   "line": "vnodes"
  },
  {
   "w": "nodes:",
   "s": 50.765,
   "e": 51.225,
   "line": "vnodes"
  },
  {
   "w": "each",
   "s": 51.805,
   "e": 51.965,
   "line": "vnodes"
  },
  {
   "w": "server",
   "s": 51.965,
   "e": 52.245,
   "line": "vnodes"
  },
  {
   "w": "takes",
   "s": 52.245,
   "e": 52.565,
   "line": "vnodes"
  },
  {
   "w": "many",
   "s": 52.565,
   "e": 52.785,
   "line": "vnodes"
  },
  {
   "w": "spots,",
   "s": 52.785,
   "e": 53.125,
   "line": "vnodes"
  },
  {
   "w": "so",
   "s": 53.525,
   "e": 53.645,
   "line": "vnodes"
  },
  {
   "w": "load",
   "s": 53.645,
   "e": 53.885,
   "line": "vnodes"
  },
  {
   "w": "evens",
   "s": 53.885,
   "e": 54.285,
   "line": "vnodes"
  },
  {
   "w": "out,",
   "s": 54.285,
   "e": 54.465,
   "line": "vnodes"
  },
  {
   "w": "and",
   "s": 54.805,
   "e": 54.905,
   "line": "vnodes"
  },
  {
   "w": "bigger",
   "s": 54.905,
   "e": 55.085,
   "line": "vnodes"
  },
  {
   "w": "machines",
   "s": 55.085,
   "e": 55.405,
   "line": "vnodes"
  },
  {
   "w": "take",
   "s": 55.405,
   "e": 55.865,
   "line": "vnodes"
  },
  {
   "w": "more.",
   "s": 55.865,
   "e": 56.065,
   "line": "vnodes"
  },
  {
   "w": "For",
   "s": 56.631,
   "e": 56.751,
   "line": "pref"
  },
  {
   "w": "copies,",
   "s": 56.751,
   "e": 57.091,
   "line": "pref"
  },
  {
   "w": "keep",
   "s": 57.311,
   "e": 57.391,
   "line": "pref"
  },
  {
   "w": "going",
   "s": 57.391,
   "e": 57.611,
   "line": "pref"
  },
  {
   "w": "clockwise.",
   "s": 57.611,
   "e": 57.971,
   "line": "pref"
  },
  {
   "w": "Three",
   "s": 58.651,
   "e": 58.851,
   "line": "pref"
  },
  {
   "w": "copies:",
   "s": 58.851,
   "e": 59.191,
   "line": "pref"
  },
  {
   "w": "its",
   "s": 59.631,
   "e": 59.751,
   "line": "pref"
  },
  {
   "w": "home",
   "s": 59.751,
   "e": 60.011,
   "line": "pref"
  },
  {
   "w": "node,",
   "s": 60.011,
   "e": 60.311,
   "line": "pref"
  },
  {
   "w": "plus",
   "s": 60.411,
   "e": 60.571,
   "line": "pref"
  },
  {
   "w": "the",
   "s": 60.571,
   "e": 60.751,
   "line": "pref"
  },
  {
   "w": "next",
   "s": 60.751,
   "e": 60.871,
   "line": "pref"
  },
  {
   "w": "two.",
   "s": 60.871,
   "e": 61.151,
   "line": "pref"
  },
  {
   "w": "The",
   "s": 61.797,
   "e": 61.877,
   "line": "cost"
  },
  {
   "w": "cost?",
   "s": 61.877,
   "e": 62.317,
   "line": "cost"
  },
  {
   "w": "Without",
   "s": 62.557,
   "e": 62.797,
   "line": "cost"
  },
  {
   "w": "virtual",
   "s": 62.797,
   "e": 63.157,
   "line": "cost"
  },
  {
   "w": "nodes,",
   "s": 63.157,
   "e": 63.577,
   "line": "cost"
  },
  {
   "w": "load",
   "s": 63.777,
   "e": 63.997,
   "line": "cost"
  },
  {
   "w": "is",
   "s": 63.997,
   "e": 64.157,
   "line": "cost"
  },
  {
   "w": "uneven.",
   "s": 64.157,
   "e": 64.497,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 65.097,
   "e": 65.197,
   "line": "cost"
  },
  {
   "w": "Dynamo",
   "s": 65.197,
   "e": 65.677,
   "line": "cost"
  },
  {
   "w": "only",
   "s": 65.677,
   "e": 65.877,
   "line": "cost"
  },
  {
   "w": "looks",
   "s": 65.877,
   "e": 66.117,
   "line": "cost"
  },
  {
   "w": "things",
   "s": 66.117,
   "e": 66.457,
   "line": "cost"
  },
  {
   "w": "up",
   "s": 66.457,
   "e": 66.537,
   "line": "cost"
  },
  {
   "w": "by",
   "s": 66.537,
   "e": 66.677,
   "line": "cost"
  },
  {
   "w": "key.",
   "s": 66.677,
   "e": 66.897,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 67.567,
   "e": 67.687,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 67.687,
   "e": 67.807,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 67.807,
   "e": 68.187,
   "line": "tips"
  },
  {
   "w": "draw",
   "s": 68.587,
   "e": 68.827,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 68.827,
   "e": 68.967,
   "line": "tips"
  },
  {
   "w": "ring,",
   "s": 68.967,
   "e": 69.267,
   "line": "tips"
  },
  {
   "w": "say",
   "s": 69.507,
   "e": 69.667,
   "line": "tips"
  },
  {
   "w": "what",
   "s": 69.667,
   "e": 69.867,
   "line": "tips"
  },
  {
   "w": "moves",
   "s": 69.867,
   "e": 70.187,
   "line": "tips"
  },
  {
   "w": "when",
   "s": 70.187,
   "e": 70.367,
   "line": "tips"
  },
  {
   "w": "a",
   "s": 70.367,
   "e": 70.467,
   "line": "tips"
  },
  {
   "w": "node",
   "s": 70.467,
   "e": 70.607,
   "line": "tips"
  },
  {
   "w": "joins,",
   "s": 70.607,
   "e": 70.947,
   "line": "tips"
  },
  {
   "w": "then",
   "s": 70.947,
   "e": 71.647,
   "line": "tips"
  },
  {
   "w": "add",
   "s": 71.647,
   "e": 71.907,
   "line": "tips"
  },
  {
   "w": "virtual",
   "s": 71.907,
   "e": 72.227,
   "line": "tips"
  },
  {
   "w": "nodes",
   "s": 72.227,
   "e": 72.627,
   "line": "tips"
  },
  {
   "w": "and",
   "s": 72.627,
   "e": 72.847,
   "line": "tips"
  },
  {
   "w": "replicas.",
   "s": 72.847,
   "e": 73.307,
   "line": "tips"
  },
  {
   "w": "Your",
   "s": 73.956,
   "e": 74.076,
   "line": "twist"
  },
  {
   "w": "turn:",
   "s": 74.076,
   "e": 74.476,
   "line": "twist"
  },
  {
   "w": "a",
   "s": 74.476,
   "e": 74.696,
   "line": "twist"
  },
  {
   "w": "server",
   "s": 74.696,
   "e": 75.016,
   "line": "twist"
  },
  {
   "w": "on",
   "s": 75.016,
   "e": 75.256,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 75.256,
   "e": 75.336,
   "line": "twist"
  },
  {
   "w": "ring",
   "s": 75.336,
   "e": 75.516,
   "line": "twist"
  },
  {
   "w": "dies.",
   "s": 75.516,
   "e": 75.856,
   "line": "twist"
  },
  {
   "w": "Whose",
   "s": 76.456,
   "e": 76.576,
   "line": "twist"
  },
  {
   "w": "carts",
   "s": 76.576,
   "e": 76.856,
   "line": "twist"
  },
  {
   "w": "move?",
   "s": 76.856,
   "e": 77.196,
   "line": "twist"
  },
  {
   "w": "And",
   "s": 77.496,
   "e": 77.636,
   "line": "twist"
  },
  {
   "w": "to",
   "s": 77.636,
   "e": 77.756,
   "line": "twist"
  },
  {
   "w": "which",
   "s": 77.756,
   "e": 77.936,
   "line": "twist"
  },
  {
   "w": "server?",
   "s": 77.936,
   "e": 78.276,
   "line": "twist"
  },
  {
   "w": "Tell",
   "s": 78.536,
   "e": 78.696,
   "line": "twist"
  },
  {
   "w": "me",
   "s": 78.696,
   "e": 78.836,
   "line": "twist"
  },
  {
   "w": "in",
   "s": 78.836,
   "e": 78.936,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 78.936,
   "e": 79.016,
   "line": "twist"
  },
  {
   "w": "comments.",
   "s": 79.016,
   "e": 79.276,
   "line": "twist"
  }
 ]
};
