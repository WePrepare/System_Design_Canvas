window.VOICE = {
 "total": 87.985,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 6.069,
   "text": "It's the busiest shopping day of the year. In one data centre, some servers can't talk to the others."
  },
  {
   "id": "tap",
   "start": 6.369,
   "end": 7.89,
   "text": "A shopper taps Add to cart."
  },
  {
   "id": "ask",
   "start": 8.24,
   "end": 10.969,
   "text": "The interviewer asks: how do you keep the cart correct?"
  },
  {
   "id": "you",
   "start": 11.219,
   "end": 15.216,
   "text": "You say: wait till every copy has the update. Then they always agree."
  },
  {
   "id": "slip",
   "start": 15.516,
   "end": 17.956,
   "text": "Sounds right. Here's where the round slips away."
  },
  {
   "id": "stat",
   "start": 18.306,
   "end": 22.844,
   "text": "Amazon's Dynamo paper wanted a cart store that never rejects an update."
  },
  {
   "id": "brk1",
   "start": 23.194,
   "end": 28.619,
   "text": "Your design can't. If it can't reach every copy, or a majority, it may reject the update."
  },
  {
   "id": "brk2",
   "start": 28.919,
   "end": 34.039,
   "text": "The shopper sees: try again later. The paper calls that a poor customer experience."
  },
  {
   "id": "name",
   "start": 34.439,
   "end": 41.307,
   "text": "This is called the CAP trade-off. When copies can't talk, refuse and stay consistent, or answer and stay available."
  },
  {
   "id": "list",
   "start": 41.657,
   "end": 46.925,
   "text": "Like one shopping list in two rooms. The phone line drops. Both keep writing, then merge."
  },
  {
   "id": "ver",
   "start": 47.325,
   "end": 53.422,
   "text": "Dynamo chose availability. Every change is a new version, and vector clocks track where each came from."
  },
  {
   "id": "merge",
   "start": 53.722,
   "end": 59.633,
   "text": "Clearly older versions are dropped. Truly concurrent ones go back to the app, and the cart merges them."
  },
  {
   "id": "rare",
   "start": 60.033,
   "end": 65.942,
   "text": "Conflicts are rare: 99.94% of cart requests saw exactly one version."
  },
  {
   "id": "cost",
   "start": 66.342,
   "end": 72.753,
   "text": "The trade-off: no add to cart is ever lost. But deleted items can resurface, and reads do more work."
  },
  {
   "id": "tips",
   "start": 73.153,
   "end": 80.013,
   "text": "In your interview: ask what a stale read costs. Under a partition, refuse or answer? Then say how versions merge."
  },
  {
   "id": "twist",
   "start": 80.413,
   "end": 86.385,
   "text": "Your turn: a likes counter, and a bank transfer. Strong or eventual, for each? Tell me in the comments."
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
   "e": 1.1,
   "line": "hook"
  },
  {
   "w": "shopping",
   "s": 1.1,
   "e": 1.48,
   "line": "hook"
  },
  {
   "w": "day",
   "s": 1.48,
   "e": 1.78,
   "line": "hook"
  },
  {
   "w": "of",
   "s": 1.78,
   "e": 1.92,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 1.92,
   "e": 2.02,
   "line": "hook"
  },
  {
   "w": "year.",
   "s": 2.02,
   "e": 2.22,
   "line": "hook"
  },
  {
   "w": "In",
   "s": 2.74,
   "e": 2.9,
   "line": "hook"
  },
  {
   "w": "one",
   "s": 2.9,
   "e": 3.1,
   "line": "hook"
  },
  {
   "w": "data",
   "s": 3.1,
   "e": 3.32,
   "line": "hook"
  },
  {
   "w": "centre,",
   "s": 3.32,
   "e": 3.68,
   "line": "hook"
  },
  {
   "w": "some",
   "s": 4.12,
   "e": 4.26,
   "line": "hook"
  },
  {
   "w": "servers",
   "s": 4.26,
   "e": 4.64,
   "line": "hook"
  },
  {
   "w": "can't",
   "s": 4.64,
   "e": 5.1,
   "line": "hook"
  },
  {
   "w": "talk",
   "s": 5.1,
   "e": 5.3,
   "line": "hook"
  },
  {
   "w": "to",
   "s": 5.3,
   "e": 5.46,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 5.46,
   "e": 5.6,
   "line": "hook"
  },
  {
   "w": "others.",
   "s": 5.6,
   "e": 5.78,
   "line": "hook"
  },
  {
   "w": "A",
   "s": 6.369,
   "e": 6.469,
   "line": "tap"
  },
  {
   "w": "shopper",
   "s": 6.469,
   "e": 6.829,
   "line": "tap"
  },
  {
   "w": "taps",
   "s": 6.829,
   "e": 7.129,
   "line": "tap"
  },
  {
   "w": "Add",
   "s": 7.129,
   "e": 7.349,
   "line": "tap"
  },
  {
   "w": "to",
   "s": 7.349,
   "e": 7.469,
   "line": "tap"
  },
  {
   "w": "cart.",
   "s": 7.469,
   "e": 7.609,
   "line": "tap"
  },
  {
   "w": "The",
   "s": 8.24,
   "e": 8.34,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 8.34,
   "e": 8.84,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 8.84,
   "e": 9.16,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 9.16,
   "e": 9.66,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 9.66,
   "e": 9.78,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 9.78,
   "e": 9.88,
   "line": "ask"
  },
  {
   "w": "keep",
   "s": 9.88,
   "e": 10.06,
   "line": "ask"
  },
  {
   "w": "the",
   "s": 10.06,
   "e": 10.18,
   "line": "ask"
  },
  {
   "w": "cart",
   "s": 10.18,
   "e": 10.36,
   "line": "ask"
  },
  {
   "w": "correct?",
   "s": 10.36,
   "e": 10.66,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 11.219,
   "e": 11.319,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 11.319,
   "e": 11.559,
   "line": "you"
  },
  {
   "w": "wait",
   "s": 11.739,
   "e": 11.919,
   "line": "you"
  },
  {
   "w": "till",
   "s": 11.919,
   "e": 12.239,
   "line": "you"
  },
  {
   "w": "every",
   "s": 12.239,
   "e": 12.499,
   "line": "you"
  },
  {
   "w": "copy",
   "s": 12.499,
   "e": 12.839,
   "line": "you"
  },
  {
   "w": "has",
   "s": 12.839,
   "e": 13.079,
   "line": "you"
  },
  {
   "w": "the",
   "s": 13.079,
   "e": 13.219,
   "line": "you"
  },
  {
   "w": "update.",
   "s": 13.219,
   "e": 13.599,
   "line": "you"
  },
  {
   "w": "Then",
   "s": 13.979,
   "e": 14.219,
   "line": "you"
  },
  {
   "w": "they",
   "s": 14.219,
   "e": 14.379,
   "line": "you"
  },
  {
   "w": "always",
   "s": 14.379,
   "e": 14.659,
   "line": "you"
  },
  {
   "w": "agree.",
   "s": 14.659,
   "e": 14.919,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 15.516,
   "e": 15.756,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 15.756,
   "e": 16.036,
   "line": "slip"
  },
  {
   "w": "Here's",
   "s": 16.356,
   "e": 16.656,
   "line": "slip"
  },
  {
   "w": "where",
   "s": 16.656,
   "e": 16.756,
   "line": "slip"
  },
  {
   "w": "the",
   "s": 16.756,
   "e": 16.836,
   "line": "slip"
  },
  {
   "w": "round",
   "s": 16.836,
   "e": 17.076,
   "line": "slip"
  },
  {
   "w": "slips",
   "s": 17.076,
   "e": 17.416,
   "line": "slip"
  },
  {
   "w": "away.",
   "s": 17.416,
   "e": 17.736,
   "line": "slip"
  },
  {
   "w": "Amazon's",
   "s": 18.306,
   "e": 18.966,
   "line": "stat"
  },
  {
   "w": "Dynamo",
   "s": 18.966,
   "e": 19.506,
   "line": "stat"
  },
  {
   "w": "paper",
   "s": 19.506,
   "e": 19.786,
   "line": "stat"
  },
  {
   "w": "wanted",
   "s": 19.786,
   "e": 20.266,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 20.266,
   "e": 20.446,
   "line": "stat"
  },
  {
   "w": "cart",
   "s": 20.446,
   "e": 20.606,
   "line": "stat"
  },
  {
   "w": "store",
   "s": 20.606,
   "e": 20.906,
   "line": "stat"
  },
  {
   "w": "that",
   "s": 20.906,
   "e": 21.446,
   "line": "stat"
  },
  {
   "w": "never",
   "s": 21.446,
   "e": 21.726,
   "line": "stat"
  },
  {
   "w": "rejects",
   "s": 21.726,
   "e": 22.266,
   "line": "stat"
  },
  {
   "w": "an",
   "s": 22.266,
   "e": 22.326,
   "line": "stat"
  },
  {
   "w": "update.",
   "s": 22.326,
   "e": 22.566,
   "line": "stat"
  },
  {
   "w": "Your",
   "s": 23.194,
   "e": 23.314,
   "line": "brk1"
  },
  {
   "w": "design",
   "s": 23.314,
   "e": 23.674,
   "line": "brk1"
  },
  {
   "w": "can't.",
   "s": 23.674,
   "e": 24.194,
   "line": "brk1"
  },
  {
   "w": "If",
   "s": 24.594,
   "e": 24.734,
   "line": "brk1"
  },
  {
   "w": "it",
   "s": 24.734,
   "e": 24.854,
   "line": "brk1"
  },
  {
   "w": "can't",
   "s": 24.854,
   "e": 25.134,
   "line": "brk1"
  },
  {
   "w": "reach",
   "s": 25.134,
   "e": 25.274,
   "line": "brk1"
  },
  {
   "w": "every",
   "s": 25.274,
   "e": 25.594,
   "line": "brk1"
  },
  {
   "w": "copy,",
   "s": 25.594,
   "e": 25.994,
   "line": "brk1"
  },
  {
   "w": "or",
   "s": 26.254,
   "e": 26.394,
   "line": "brk1"
  },
  {
   "w": "a",
   "s": 26.394,
   "e": 26.474,
   "line": "brk1"
  },
  {
   "w": "majority,",
   "s": 26.474,
   "e": 26.874,
   "line": "brk1"
  },
  {
   "w": "it",
   "s": 27.254,
   "e": 27.354,
   "line": "brk1"
  },
  {
   "w": "may",
   "s": 27.354,
   "e": 27.474,
   "line": "brk1"
  },
  {
   "w": "reject",
   "s": 27.474,
   "e": 27.834,
   "line": "brk1"
  },
  {
   "w": "the",
   "s": 27.834,
   "e": 28.034,
   "line": "brk1"
  },
  {
   "w": "update.",
   "s": 28.034,
   "e": 28.314,
   "line": "brk1"
  },
  {
   "w": "The",
   "s": 28.919,
   "e": 28.999,
   "line": "brk2"
  },
  {
   "w": "shopper",
   "s": 28.999,
   "e": 29.399,
   "line": "brk2"
  },
  {
   "w": "sees:",
   "s": 29.399,
   "e": 29.619,
   "line": "brk2"
  },
  {
   "w": "try",
   "s": 29.619,
   "e": 30.279,
   "line": "brk2"
  },
  {
   "w": "again",
   "s": 30.279,
   "e": 30.519,
   "line": "brk2"
  },
  {
   "w": "later.",
   "s": 30.519,
   "e": 30.839,
   "line": "brk2"
  },
  {
   "w": "The",
   "s": 31.399,
   "e": 31.459,
   "line": "brk2"
  },
  {
   "w": "paper",
   "s": 31.459,
   "e": 31.759,
   "line": "brk2"
  },
  {
   "w": "calls",
   "s": 31.759,
   "e": 32.079,
   "line": "brk2"
  },
  {
   "w": "that",
   "s": 32.079,
   "e": 32.339,
   "line": "brk2"
  },
  {
   "w": "a",
   "s": 32.339,
   "e": 32.419,
   "line": "brk2"
  },
  {
   "w": "poor",
   "s": 32.419,
   "e": 32.659,
   "line": "brk2"
  },
  {
   "w": "customer",
   "s": 32.659,
   "e": 33.079,
   "line": "brk2"
  },
  {
   "w": "experience.",
   "s": 33.079,
   "e": 33.579,
   "line": "brk2"
  },
  {
   "w": "This",
   "s": 34.439,
   "e": 34.599,
   "line": "name"
  },
  {
   "w": "is",
   "s": 34.599,
   "e": 34.719,
   "line": "name"
  },
  {
   "w": "called",
   "s": 34.719,
   "e": 34.939,
   "line": "name"
  },
  {
   "w": "the",
   "s": 34.939,
   "e": 35.099,
   "line": "name"
  },
  {
   "w": "CAP",
   "s": 35.099,
   "e": 35.279,
   "line": "name"
  },
  {
   "w": "trade-off.",
   "s": 35.279,
   "e": 36.299,
   "line": "name"
  },
  {
   "w": "When",
   "s": 36.299,
   "e": 36.439,
   "line": "name"
  },
  {
   "w": "copies",
   "s": 36.439,
   "e": 36.759,
   "line": "name"
  },
  {
   "w": "can't",
   "s": 36.759,
   "e": 37.179,
   "line": "name"
  },
  {
   "w": "talk,",
   "s": 37.179,
   "e": 37.459,
   "line": "name"
  },
  {
   "w": "refuse",
   "s": 37.739,
   "e": 38.039,
   "line": "name"
  },
  {
   "w": "and",
   "s": 38.039,
   "e": 38.419,
   "line": "name"
  },
  {
   "w": "stay",
   "s": 38.419,
   "e": 38.639,
   "line": "name"
  },
  {
   "w": "consistent,",
   "s": 38.639,
   "e": 39.219,
   "line": "name"
  },
  {
   "w": "or",
   "s": 39.599,
   "e": 39.779,
   "line": "name"
  },
  {
   "w": "answer",
   "s": 39.779,
   "e": 40.139,
   "line": "name"
  },
  {
   "w": "and",
   "s": 40.139,
   "e": 40.399,
   "line": "name"
  },
  {
   "w": "stay",
   "s": 40.399,
   "e": 40.599,
   "line": "name"
  },
  {
   "w": "available.",
   "s": 40.599,
   "e": 41.019,
   "line": "name"
  },
  {
   "w": "Like",
   "s": 41.657,
   "e": 41.777,
   "line": "list"
  },
  {
   "w": "one",
   "s": 41.777,
   "e": 42.017,
   "line": "list"
  },
  {
   "w": "shopping",
   "s": 42.017,
   "e": 42.377,
   "line": "list"
  },
  {
   "w": "list",
   "s": 42.377,
   "e": 42.677,
   "line": "list"
  },
  {
   "w": "in",
   "s": 42.677,
   "e": 42.837,
   "line": "list"
  },
  {
   "w": "two",
   "s": 42.837,
   "e": 43.097,
   "line": "list"
  },
  {
   "w": "rooms.",
   "s": 43.097,
   "e": 43.397,
   "line": "list"
  },
  {
   "w": "The",
   "s": 43.837,
   "e": 43.917,
   "line": "list"
  },
  {
   "w": "phone",
   "s": 43.917,
   "e": 44.137,
   "line": "list"
  },
  {
   "w": "line",
   "s": 44.137,
   "e": 44.377,
   "line": "list"
  },
  {
   "w": "drops.",
   "s": 44.377,
   "e": 44.737,
   "line": "list"
  },
  {
   "w": "Both",
   "s": 45.217,
   "e": 45.417,
   "line": "list"
  },
  {
   "w": "keep",
   "s": 45.417,
   "e": 45.657,
   "line": "list"
  },
  {
   "w": "writing,",
   "s": 45.657,
   "e": 45.957,
   "line": "list"
  },
  {
   "w": "then",
   "s": 45.957,
   "e": 46.377,
   "line": "list"
  },
  {
   "w": "merge.",
   "s": 46.377,
   "e": 46.617,
   "line": "list"
  },
  {
   "w": "Dynamo",
   "s": 47.325,
   "e": 47.805,
   "line": "ver"
  },
  {
   "w": "chose",
   "s": 47.805,
   "e": 48.125,
   "line": "ver"
  },
  {
   "w": "availability.",
   "s": 48.125,
   "e": 48.705,
   "line": "ver"
  },
  {
   "w": "Every",
   "s": 49.465,
   "e": 49.685,
   "line": "ver"
  },
  {
   "w": "change",
   "s": 49.685,
   "e": 50.005,
   "line": "ver"
  },
  {
   "w": "is",
   "s": 50.005,
   "e": 50.285,
   "line": "ver"
  },
  {
   "w": "a",
   "s": 50.285,
   "e": 50.365,
   "line": "ver"
  },
  {
   "w": "new",
   "s": 50.365,
   "e": 50.525,
   "line": "ver"
  },
  {
   "w": "version,",
   "s": 50.525,
   "e": 50.885,
   "line": "ver"
  },
  {
   "w": "and",
   "s": 51.205,
   "e": 51.365,
   "line": "ver"
  },
  {
   "w": "vector",
   "s": 51.365,
   "e": 51.605,
   "line": "ver"
  },
  {
   "w": "clocks",
   "s": 51.605,
   "e": 51.905,
   "line": "ver"
  },
  {
   "w": "track",
   "s": 51.905,
   "e": 52.345,
   "line": "ver"
  },
  {
   "w": "where",
   "s": 52.345,
   "e": 52.505,
   "line": "ver"
  },
  {
   "w": "each",
   "s": 52.505,
   "e": 52.725,
   "line": "ver"
  },
  {
   "w": "came",
   "s": 52.725,
   "e": 53.025,
   "line": "ver"
  },
  {
   "w": "from.",
   "s": 53.025,
   "e": 53.245,
   "line": "ver"
  },
  {
   "w": "Clearly",
   "s": 53.722,
   "e": 53.982,
   "line": "merge"
  },
  {
   "w": "older",
   "s": 53.982,
   "e": 54.382,
   "line": "merge"
  },
  {
   "w": "versions",
   "s": 54.382,
   "e": 54.862,
   "line": "merge"
  },
  {
   "w": "are",
   "s": 54.862,
   "e": 55.122,
   "line": "merge"
  },
  {
   "w": "dropped.",
   "s": 55.122,
   "e": 55.462,
   "line": "merge"
  },
  {
   "w": "Truly",
   "s": 55.982,
   "e": 56.282,
   "line": "merge"
  },
  {
   "w": "concurrent",
   "s": 56.282,
   "e": 56.702,
   "line": "merge"
  },
  {
   "w": "ones",
   "s": 56.702,
   "e": 57.082,
   "line": "merge"
  },
  {
   "w": "go",
   "s": 57.082,
   "e": 57.282,
   "line": "merge"
  },
  {
   "w": "back",
   "s": 57.282,
   "e": 57.522,
   "line": "merge"
  },
  {
   "w": "to",
   "s": 57.522,
   "e": 57.682,
   "line": "merge"
  },
  {
   "w": "the",
   "s": 57.682,
   "e": 57.802,
   "line": "merge"
  },
  {
   "w": "app,",
   "s": 57.802,
   "e": 58.022,
   "line": "merge"
  },
  {
   "w": "and",
   "s": 58.262,
   "e": 58.422,
   "line": "merge"
  },
  {
   "w": "the",
   "s": 58.422,
   "e": 58.522,
   "line": "merge"
  },
  {
   "w": "cart",
   "s": 58.522,
   "e": 58.722,
   "line": "merge"
  },
  {
   "w": "merges",
   "s": 58.722,
   "e": 59.202,
   "line": "merge"
  },
  {
   "w": "them.",
   "s": 59.202,
   "e": 59.462,
   "line": "merge"
  },
  {
   "w": "Conflicts",
   "s": 60.033,
   "e": 60.573,
   "line": "rare"
  },
  {
   "w": "are",
   "s": 60.573,
   "e": 60.653,
   "line": "rare"
  },
  {
   "w": "rare:",
   "s": 60.653,
   "e": 60.913,
   "line": "rare"
  },
  {
   "w": "99.94%",
   "s": 60.913,
   "e": 63.253,
   "line": "rare"
  },
  {
   "w": "of",
   "s": 63.253,
   "e": 63.413,
   "line": "rare"
  },
  {
   "w": "cart",
   "s": 63.413,
   "e": 63.633,
   "line": "rare"
  },
  {
   "w": "requests",
   "s": 63.633,
   "e": 64.153,
   "line": "rare"
  },
  {
   "w": "saw",
   "s": 64.153,
   "e": 64.593,
   "line": "rare"
  },
  {
   "w": "exactly",
   "s": 64.593,
   "e": 65.053,
   "line": "rare"
  },
  {
   "w": "one",
   "s": 65.053,
   "e": 65.373,
   "line": "rare"
  },
  {
   "w": "version.",
   "s": 65.373,
   "e": 65.693,
   "line": "rare"
  },
  {
   "w": "The",
   "s": 66.342,
   "e": 66.422,
   "line": "cost"
  },
  {
   "w": "trade-off:",
   "s": 66.422,
   "e": 67.242,
   "line": "cost"
  },
  {
   "w": "no",
   "s": 67.242,
   "e": 67.442,
   "line": "cost"
  },
  {
   "w": "add",
   "s": 67.442,
   "e": 67.722,
   "line": "cost"
  },
  {
   "w": "to",
   "s": 67.722,
   "e": 67.822,
   "line": "cost"
  },
  {
   "w": "cart",
   "s": 67.822,
   "e": 68.062,
   "line": "cost"
  },
  {
   "w": "is",
   "s": 68.062,
   "e": 68.302,
   "line": "cost"
  },
  {
   "w": "ever",
   "s": 68.302,
   "e": 68.482,
   "line": "cost"
  },
  {
   "w": "lost.",
   "s": 68.482,
   "e": 68.902,
   "line": "cost"
  },
  {
   "w": "But",
   "s": 69.362,
   "e": 69.522,
   "line": "cost"
  },
  {
   "w": "deleted",
   "s": 69.522,
   "e": 69.862,
   "line": "cost"
  },
  {
   "w": "items",
   "s": 69.862,
   "e": 70.382,
   "line": "cost"
  },
  {
   "w": "can",
   "s": 70.382,
   "e": 70.622,
   "line": "cost"
  },
  {
   "w": "resurface,",
   "s": 70.622,
   "e": 71.202,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 71.522,
   "e": 71.602,
   "line": "cost"
  },
  {
   "w": "reads",
   "s": 71.602,
   "e": 71.882,
   "line": "cost"
  },
  {
   "w": "do",
   "s": 71.882,
   "e": 72.142,
   "line": "cost"
  },
  {
   "w": "more",
   "s": 72.142,
   "e": 72.322,
   "line": "cost"
  },
  {
   "w": "work.",
   "s": 72.322,
   "e": 72.542,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 73.153,
   "e": 73.253,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 73.253,
   "e": 73.353,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 73.353,
   "e": 73.733,
   "line": "tips"
  },
  {
   "w": "ask",
   "s": 74.033,
   "e": 74.233,
   "line": "tips"
  },
  {
   "w": "what",
   "s": 74.233,
   "e": 74.413,
   "line": "tips"
  },
  {
   "w": "a",
   "s": 74.413,
   "e": 74.473,
   "line": "tips"
  },
  {
   "w": "stale",
   "s": 74.473,
   "e": 74.833,
   "line": "tips"
  },
  {
   "w": "read",
   "s": 74.833,
   "e": 75.033,
   "line": "tips"
  },
  {
   "w": "costs.",
   "s": 75.033,
   "e": 75.473,
   "line": "tips"
  },
  {
   "w": "Under",
   "s": 75.953,
   "e": 76.173,
   "line": "tips"
  },
  {
   "w": "a",
   "s": 76.173,
   "e": 76.313,
   "line": "tips"
  },
  {
   "w": "partition,",
   "s": 76.313,
   "e": 76.673,
   "line": "tips"
  },
  {
   "w": "refuse",
   "s": 76.973,
   "e": 77.233,
   "line": "tips"
  },
  {
   "w": "or",
   "s": 77.233,
   "e": 77.573,
   "line": "tips"
  },
  {
   "w": "answer?",
   "s": 77.573,
   "e": 77.933,
   "line": "tips"
  },
  {
   "w": "Then",
   "s": 78.453,
   "e": 78.553,
   "line": "tips"
  },
  {
   "w": "say",
   "s": 78.553,
   "e": 78.793,
   "line": "tips"
  },
  {
   "w": "how",
   "s": 78.793,
   "e": 79.013,
   "line": "tips"
  },
  {
   "w": "versions",
   "s": 79.013,
   "e": 79.393,
   "line": "tips"
  },
  {
   "w": "merge.",
   "s": 79.393,
   "e": 79.733,
   "line": "tips"
  },
  {
   "w": "Your",
   "s": 80.413,
   "e": 80.533,
   "line": "twist"
  },
  {
   "w": "turn:",
   "s": 80.533,
   "e": 80.913,
   "line": "twist"
  },
  {
   "w": "a",
   "s": 81.113,
   "e": 81.193,
   "line": "twist"
  },
  {
   "w": "likes",
   "s": 81.193,
   "e": 81.373,
   "line": "twist"
  },
  {
   "w": "counter,",
   "s": 81.373,
   "e": 81.793,
   "line": "twist"
  },
  {
   "w": "and",
   "s": 82.033,
   "e": 82.113,
   "line": "twist"
  },
  {
   "w": "a",
   "s": 82.113,
   "e": 82.193,
   "line": "twist"
  },
  {
   "w": "bank",
   "s": 82.193,
   "e": 82.333,
   "line": "twist"
  },
  {
   "w": "transfer.",
   "s": 82.333,
   "e": 82.853,
   "line": "twist"
  },
  {
   "w": "Strong",
   "s": 83.193,
   "e": 83.633,
   "line": "twist"
  },
  {
   "w": "or",
   "s": 83.633,
   "e": 83.913,
   "line": "twist"
  },
  {
   "w": "eventual,",
   "s": 83.913,
   "e": 84.253,
   "line": "twist"
  },
  {
   "w": "for",
   "s": 84.493,
   "e": 84.573,
   "line": "twist"
  },
  {
   "w": "each?",
   "s": 84.573,
   "e": 84.793,
   "line": "twist"
  },
  {
   "w": "Tell",
   "s": 85.273,
   "e": 85.453,
   "line": "twist"
  },
  {
   "w": "me",
   "s": 85.453,
   "e": 85.613,
   "line": "twist"
  },
  {
   "w": "in",
   "s": 85.613,
   "e": 85.713,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 85.713,
   "e": 85.793,
   "line": "twist"
  },
  {
   "w": "comments.",
   "s": 85.793,
   "e": 86.033,
   "line": "twist"
  }
 ]
};
