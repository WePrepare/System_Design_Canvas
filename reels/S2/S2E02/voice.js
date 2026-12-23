window.VOICE = {
 "total": 80.787,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 4.141,
   "text": "You open a search page. Behind that one address sit many machines."
  },
  {
   "id": "ask",
   "start": 4.441,
   "end": 7.823,
   "text": "Your interviewer asks: who decides which server gets your request?"
  },
  {
   "id": "you",
   "start": 8.073,
   "end": 12.36,
   "text": "You say: one load balancer box. It takes turns: A, then B, then C."
  },
  {
   "id": "stat",
   "start": 12.71,
   "end": 18.601,
   "text": "As of 2016, almost all of Google's incoming user traffic went through one system: Maglev."
  },
  {
   "id": "speed",
   "start": 18.901,
   "end": 22.804,
   "text": "One Maglev machine can fill a 10-gigabit link with small packets."
  },
  {
   "id": "box",
   "start": 23.204,
   "end": 24.708,
   "text": "But one box has a ceiling."
  },
  {
   "id": "grow",
   "start": 24.958,
   "end": 27.086,
   "text": "To grow, you usually buy new hardware."
  },
  {
   "id": "split",
   "start": 27.386,
   "end": 32.952,
   "text": "And a connection is many packets. Take turns, and packet two hits a server that's never heard of you."
  },
  {
   "id": "name",
   "start": 33.352,
   "end": 35.448,
   "text": "You need a host at the door who remembers you."
  },
  {
   "id": "spread",
   "start": 35.748,
   "end": 37.443,
   "text": "Spread new connections evenly."
  },
  {
   "id": "stick",
   "start": 37.693,
   "end": 39.49,
   "text": "Keep each one on the same server."
  },
  {
   "id": "survive",
   "start": 39.79,
   "end": 42.319,
   "text": "If a server dies, move as few as possible."
  },
  {
   "id": "maglev",
   "start": 42.719,
   "end": 47.95,
   "text": "Maglev does this in software, on ordinary Linux servers. To grow, add machines."
  },
  {
   "id": "hash",
   "start": 48.25,
   "end": 52.908,
   "text": "Each machine hashes the packet's five-tuple, and records the pick in a connection table."
  },
  {
   "id": "katran",
   "start": 53.258,
   "end": 60.219,
   "text": "Meta's Katran works at layer four: addresses and ports only. Layer-seven balancers behind it read the request."
  },
  {
   "id": "cost",
   "start": 60.619,
   "end": 65.867,
   "text": "The cost? Building your own is a big project. And that connection table has a fixed size."
  },
  {
   "id": "intv",
   "start": 66.267,
   "end": 72.276,
   "text": "In your interview: L4 or L7, how it picks, what happens when a server dies. And run more than one."
  },
  {
   "id": "turn",
   "start": 72.676,
   "end": 79.387,
   "text": "Every Maglev machine announces the same address. So who decides which Maglev gets your packet? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "You",
   "s": 0.4,
   "e": 0.5,
   "line": "hook"
  },
  {
   "w": "open",
   "s": 0.5,
   "e": 0.8,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 0.8,
   "e": 0.98,
   "line": "hook"
  },
  {
   "w": "search",
   "s": 0.98,
   "e": 1.18,
   "line": "hook"
  },
  {
   "w": "page.",
   "s": 1.18,
   "e": 1.58,
   "line": "hook"
  },
  {
   "w": "Behind",
   "s": 2.04,
   "e": 2.26,
   "line": "hook"
  },
  {
   "w": "that",
   "s": 2.26,
   "e": 2.56,
   "line": "hook"
  },
  {
   "w": "one",
   "s": 2.56,
   "e": 2.72,
   "line": "hook"
  },
  {
   "w": "address",
   "s": 2.72,
   "e": 3.0,
   "line": "hook"
  },
  {
   "w": "sit",
   "s": 3.0,
   "e": 3.28,
   "line": "hook"
  },
  {
   "w": "many",
   "s": 3.28,
   "e": 3.44,
   "line": "hook"
  },
  {
   "w": "machines.",
   "s": 3.44,
   "e": 3.72,
   "line": "hook"
  },
  {
   "w": "Your",
   "s": 4.441,
   "e": 4.581,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 4.581,
   "e": 5.101,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 5.101,
   "e": 5.401,
   "line": "ask"
  },
  {
   "w": "who",
   "s": 5.401,
   "e": 5.901,
   "line": "ask"
  },
  {
   "w": "decides",
   "s": 5.901,
   "e": 6.241,
   "line": "ask"
  },
  {
   "w": "which",
   "s": 6.241,
   "e": 6.501,
   "line": "ask"
  },
  {
   "w": "server",
   "s": 6.501,
   "e": 6.801,
   "line": "ask"
  },
  {
   "w": "gets",
   "s": 6.801,
   "e": 7.081,
   "line": "ask"
  },
  {
   "w": "your",
   "s": 7.081,
   "e": 7.221,
   "line": "ask"
  },
  {
   "w": "request?",
   "s": 7.221,
   "e": 7.521,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 8.073,
   "e": 8.173,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 8.173,
   "e": 8.353,
   "line": "you"
  },
  {
   "w": "one",
   "s": 8.353,
   "e": 8.613,
   "line": "you"
  },
  {
   "w": "load",
   "s": 8.613,
   "e": 8.833,
   "line": "you"
  },
  {
   "w": "balancer",
   "s": 8.833,
   "e": 9.333,
   "line": "you"
  },
  {
   "w": "box.",
   "s": 9.333,
   "e": 9.613,
   "line": "you"
  },
  {
   "w": "It",
   "s": 10.073,
   "e": 10.213,
   "line": "you"
  },
  {
   "w": "takes",
   "s": 10.213,
   "e": 10.433,
   "line": "you"
  },
  {
   "w": "turns:",
   "s": 10.433,
   "e": 11.073,
   "line": "you"
  },
  {
   "w": "A,",
   "s": 11.173,
   "e": 11.373,
   "line": "you"
  },
  {
   "w": "then",
   "s": 11.433,
   "e": 11.533,
   "line": "you"
  },
  {
   "w": "B,",
   "s": 11.533,
   "e": 11.733,
   "line": "you"
  },
  {
   "w": "then",
   "s": 11.833,
   "e": 11.913,
   "line": "you"
  },
  {
   "w": "C.",
   "s": 11.913,
   "e": 12.193,
   "line": "you"
  },
  {
   "w": "As",
   "s": 12.71,
   "e": 12.85,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 12.85,
   "e": 12.95,
   "line": "stat"
  },
  {
   "w": "2016,",
   "s": 12.95,
   "e": 13.53,
   "line": "stat"
  },
  {
   "w": "almost",
   "s": 14.03,
   "e": 14.29,
   "line": "stat"
  },
  {
   "w": "all",
   "s": 14.29,
   "e": 14.69,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 14.69,
   "e": 14.79,
   "line": "stat"
  },
  {
   "w": "Google's",
   "s": 14.79,
   "e": 15.21,
   "line": "stat"
  },
  {
   "w": "incoming",
   "s": 15.21,
   "e": 15.59,
   "line": "stat"
  },
  {
   "w": "user",
   "s": 15.59,
   "e": 15.87,
   "line": "stat"
  },
  {
   "w": "traffic",
   "s": 15.87,
   "e": 16.33,
   "line": "stat"
  },
  {
   "w": "went",
   "s": 16.33,
   "e": 16.55,
   "line": "stat"
  },
  {
   "w": "through",
   "s": 16.55,
   "e": 16.79,
   "line": "stat"
  },
  {
   "w": "one",
   "s": 16.79,
   "e": 17.03,
   "line": "stat"
  },
  {
   "w": "system:",
   "s": 17.03,
   "e": 17.35,
   "line": "stat"
  },
  {
   "w": "Maglev.",
   "s": 17.97,
   "e": 18.37,
   "line": "stat"
  },
  {
   "w": "One",
   "s": 18.901,
   "e": 19.081,
   "line": "speed"
  },
  {
   "w": "Maglev",
   "s": 19.081,
   "e": 19.521,
   "line": "speed"
  },
  {
   "w": "machine",
   "s": 19.521,
   "e": 19.941,
   "line": "speed"
  },
  {
   "w": "can",
   "s": 19.941,
   "e": 20.381,
   "line": "speed"
  },
  {
   "w": "fill",
   "s": 20.381,
   "e": 20.621,
   "line": "speed"
  },
  {
   "w": "a",
   "s": 20.621,
   "e": 20.761,
   "line": "speed"
  },
  {
   "w": "10-gigabit",
   "s": 20.761,
   "e": 21.001,
   "line": "speed"
  },
  {
   "w": "link",
   "s": 21.421,
   "e": 21.641,
   "line": "speed"
  },
  {
   "w": "with",
   "s": 21.641,
   "e": 21.881,
   "line": "speed"
  },
  {
   "w": "small",
   "s": 21.881,
   "e": 22.141,
   "line": "speed"
  },
  {
   "w": "packets.",
   "s": 22.141,
   "e": 22.481,
   "line": "speed"
  },
  {
   "w": "But",
   "s": 23.204,
   "e": 23.409,
   "line": "box"
  },
  {
   "w": "one",
   "s": 23.409,
   "e": 23.614,
   "line": "box"
  },
  {
   "w": "box",
   "s": 23.614,
   "e": 23.819,
   "line": "box"
  },
  {
   "w": "has",
   "s": 23.819,
   "e": 24.024,
   "line": "box"
  },
  {
   "w": "a",
   "s": 24.024,
   "e": 24.161,
   "line": "box"
  },
  {
   "w": "ceiling.",
   "s": 24.161,
   "e": 24.708,
   "line": "box"
  },
  {
   "w": "To",
   "s": 24.958,
   "e": 25.058,
   "line": "grow"
  },
  {
   "w": "grow,",
   "s": 25.058,
   "e": 25.338,
   "line": "grow"
  },
  {
   "w": "you",
   "s": 25.658,
   "e": 25.738,
   "line": "grow"
  },
  {
   "w": "usually",
   "s": 25.738,
   "e": 26.038,
   "line": "grow"
  },
  {
   "w": "buy",
   "s": 26.038,
   "e": 26.278,
   "line": "grow"
  },
  {
   "w": "new",
   "s": 26.278,
   "e": 26.458,
   "line": "grow"
  },
  {
   "w": "hardware.",
   "s": 26.458,
   "e": 26.778,
   "line": "grow"
  },
  {
   "w": "And",
   "s": 27.386,
   "e": 27.486,
   "line": "split"
  },
  {
   "w": "a",
   "s": 27.486,
   "e": 27.566,
   "line": "split"
  },
  {
   "w": "connection",
   "s": 27.566,
   "e": 27.906,
   "line": "split"
  },
  {
   "w": "is",
   "s": 27.906,
   "e": 28.286,
   "line": "split"
  },
  {
   "w": "many",
   "s": 28.286,
   "e": 28.486,
   "line": "split"
  },
  {
   "w": "packets.",
   "s": 28.486,
   "e": 28.826,
   "line": "split"
  },
  {
   "w": "Take",
   "s": 29.506,
   "e": 29.666,
   "line": "split"
  },
  {
   "w": "turns,",
   "s": 29.666,
   "e": 30.246,
   "line": "split"
  },
  {
   "w": "and",
   "s": 30.386,
   "e": 30.526,
   "line": "split"
  },
  {
   "w": "packet",
   "s": 30.526,
   "e": 30.786,
   "line": "split"
  },
  {
   "w": "two",
   "s": 30.786,
   "e": 31.086,
   "line": "split"
  },
  {
   "w": "hits",
   "s": 31.086,
   "e": 31.286,
   "line": "split"
  },
  {
   "w": "a",
   "s": 31.286,
   "e": 31.406,
   "line": "split"
  },
  {
   "w": "server",
   "s": 31.406,
   "e": 31.686,
   "line": "split"
  },
  {
   "w": "that's",
   "s": 31.686,
   "e": 32.066,
   "line": "split"
  },
  {
   "w": "never",
   "s": 32.066,
   "e": 32.266,
   "line": "split"
  },
  {
   "w": "heard",
   "s": 32.266,
   "e": 32.546,
   "line": "split"
  },
  {
   "w": "of",
   "s": 32.546,
   "e": 32.686,
   "line": "split"
  },
  {
   "w": "you.",
   "s": 32.686,
   "e": 32.806,
   "line": "split"
  },
  {
   "w": "You",
   "s": 33.352,
   "e": 33.432,
   "line": "name"
  },
  {
   "w": "need",
   "s": 33.432,
   "e": 33.572,
   "line": "name"
  },
  {
   "w": "a",
   "s": 33.572,
   "e": 33.652,
   "line": "name"
  },
  {
   "w": "host",
   "s": 33.652,
   "e": 33.872,
   "line": "name"
  },
  {
   "w": "at",
   "s": 33.872,
   "e": 34.052,
   "line": "name"
  },
  {
   "w": "the",
   "s": 34.052,
   "e": 34.132,
   "line": "name"
  },
  {
   "w": "door",
   "s": 34.132,
   "e": 34.372,
   "line": "name"
  },
  {
   "w": "who",
   "s": 34.372,
   "e": 34.692,
   "line": "name"
  },
  {
   "w": "remembers",
   "s": 34.692,
   "e": 34.992,
   "line": "name"
  },
  {
   "w": "you.",
   "s": 34.992,
   "e": 35.292,
   "line": "name"
  },
  {
   "w": "Spread",
   "s": 35.748,
   "e": 35.968,
   "line": "spread"
  },
  {
   "w": "new",
   "s": 35.968,
   "e": 36.228,
   "line": "spread"
  },
  {
   "w": "connections",
   "s": 36.228,
   "e": 36.708,
   "line": "spread"
  },
  {
   "w": "evenly.",
   "s": 36.708,
   "e": 37.088,
   "line": "spread"
  },
  {
   "w": "Keep",
   "s": 37.693,
   "e": 37.853,
   "line": "stick"
  },
  {
   "w": "each",
   "s": 37.853,
   "e": 38.113,
   "line": "stick"
  },
  {
   "w": "one",
   "s": 38.113,
   "e": 38.393,
   "line": "stick"
  },
  {
   "w": "on",
   "s": 38.393,
   "e": 38.613,
   "line": "stick"
  },
  {
   "w": "the",
   "s": 38.613,
   "e": 38.713,
   "line": "stick"
  },
  {
   "w": "same",
   "s": 38.713,
   "e": 38.913,
   "line": "stick"
  },
  {
   "w": "server.",
   "s": 38.913,
   "e": 39.233,
   "line": "stick"
  },
  {
   "w": "If",
   "s": 39.79,
   "e": 39.91,
   "line": "survive"
  },
  {
   "w": "a",
   "s": 39.91,
   "e": 40.01,
   "line": "survive"
  },
  {
   "w": "server",
   "s": 40.01,
   "e": 40.25,
   "line": "survive"
  },
  {
   "w": "dies,",
   "s": 40.25,
   "e": 40.59,
   "line": "survive"
  },
  {
   "w": "move",
   "s": 40.91,
   "e": 41.13,
   "line": "survive"
  },
  {
   "w": "as",
   "s": 41.13,
   "e": 41.33,
   "line": "survive"
  },
  {
   "w": "few",
   "s": 41.33,
   "e": 41.53,
   "line": "survive"
  },
  {
   "w": "as",
   "s": 41.53,
   "e": 41.67,
   "line": "survive"
  },
  {
   "w": "possible.",
   "s": 41.67,
   "e": 42.07,
   "line": "survive"
  },
  {
   "w": "Maglev",
   "s": 42.719,
   "e": 43.119,
   "line": "maglev"
  },
  {
   "w": "does",
   "s": 43.119,
   "e": 43.339,
   "line": "maglev"
  },
  {
   "w": "this",
   "s": 43.339,
   "e": 43.579,
   "line": "maglev"
  },
  {
   "w": "in",
   "s": 43.579,
   "e": 43.739,
   "line": "maglev"
  },
  {
   "w": "software,",
   "s": 43.739,
   "e": 44.139,
   "line": "maglev"
  },
  {
   "w": "on",
   "s": 44.519,
   "e": 44.599,
   "line": "maglev"
  },
  {
   "w": "ordinary",
   "s": 44.599,
   "e": 45.039,
   "line": "maglev"
  },
  {
   "w": "Linux",
   "s": 45.039,
   "e": 45.339,
   "line": "maglev"
  },
  {
   "w": "servers.",
   "s": 45.339,
   "e": 45.779,
   "line": "maglev"
  },
  {
   "w": "To",
   "s": 46.439,
   "e": 46.519,
   "line": "maglev"
  },
  {
   "w": "grow,",
   "s": 46.519,
   "e": 46.819,
   "line": "maglev"
  },
  {
   "w": "add",
   "s": 47.159,
   "e": 47.279,
   "line": "maglev"
  },
  {
   "w": "machines.",
   "s": 47.279,
   "e": 47.579,
   "line": "maglev"
  },
  {
   "w": "Each",
   "s": 48.25,
   "e": 48.43,
   "line": "hash"
  },
  {
   "w": "machine",
   "s": 48.43,
   "e": 48.83,
   "line": "hash"
  },
  {
   "w": "hashes",
   "s": 48.83,
   "e": 49.31,
   "line": "hash"
  },
  {
   "w": "the",
   "s": 49.31,
   "e": 49.43,
   "line": "hash"
  },
  {
   "w": "packet's",
   "s": 49.43,
   "e": 49.89,
   "line": "hash"
  },
  {
   "w": "five-tuple,",
   "s": 49.89,
   "e": 50.91,
   "line": "hash"
  },
  {
   "w": "and",
   "s": 50.91,
   "e": 50.99,
   "line": "hash"
  },
  {
   "w": "records",
   "s": 50.99,
   "e": 51.27,
   "line": "hash"
  },
  {
   "w": "the",
   "s": 51.27,
   "e": 51.53,
   "line": "hash"
  },
  {
   "w": "pick",
   "s": 51.53,
   "e": 51.71,
   "line": "hash"
  },
  {
   "w": "in",
   "s": 51.71,
   "e": 51.89,
   "line": "hash"
  },
  {
   "w": "a",
   "s": 51.89,
   "e": 51.97,
   "line": "hash"
  },
  {
   "w": "connection",
   "s": 51.97,
   "e": 52.31,
   "line": "hash"
  },
  {
   "w": "table.",
   "s": 52.31,
   "e": 52.69,
   "line": "hash"
  },
  {
   "w": "Meta's",
   "s": 53.258,
   "e": 53.638,
   "line": "katran"
  },
  {
   "w": "Katran",
   "s": 53.638,
   "e": 54.098,
   "line": "katran"
  },
  {
   "w": "works",
   "s": 54.098,
   "e": 54.358,
   "line": "katran"
  },
  {
   "w": "at",
   "s": 54.358,
   "e": 54.518,
   "line": "katran"
  },
  {
   "w": "layer",
   "s": 54.518,
   "e": 54.678,
   "line": "katran"
  },
  {
   "w": "four:",
   "s": 54.678,
   "e": 55.018,
   "line": "katran"
  },
  {
   "w": "addresses",
   "s": 55.438,
   "e": 55.898,
   "line": "katran"
  },
  {
   "w": "and",
   "s": 55.898,
   "e": 56.218,
   "line": "katran"
  },
  {
   "w": "ports",
   "s": 56.218,
   "e": 56.478,
   "line": "katran"
  },
  {
   "w": "only.",
   "s": 56.478,
   "e": 56.898,
   "line": "katran"
  },
  {
   "w": "Layer-seven",
   "s": 56.898,
   "e": 57.958,
   "line": "katran"
  },
  {
   "w": "balancers",
   "s": 57.958,
   "e": 58.598,
   "line": "katran"
  },
  {
   "w": "behind",
   "s": 58.598,
   "e": 58.898,
   "line": "katran"
  },
  {
   "w": "it",
   "s": 58.898,
   "e": 59.158,
   "line": "katran"
  },
  {
   "w": "read",
   "s": 59.158,
   "e": 59.378,
   "line": "katran"
  },
  {
   "w": "the",
   "s": 59.378,
   "e": 59.538,
   "line": "katran"
  },
  {
   "w": "request.",
   "s": 59.538,
   "e": 59.878,
   "line": "katran"
  },
  {
   "w": "The",
   "s": 60.619,
   "e": 60.699,
   "line": "cost"
  },
  {
   "w": "cost?",
   "s": 60.699,
   "e": 61.039,
   "line": "cost"
  },
  {
   "w": "Building",
   "s": 61.379,
   "e": 61.599,
   "line": "cost"
  },
  {
   "w": "your",
   "s": 61.599,
   "e": 61.839,
   "line": "cost"
  },
  {
   "w": "own",
   "s": 61.839,
   "e": 62.059,
   "line": "cost"
  },
  {
   "w": "is",
   "s": 62.059,
   "e": 62.279,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 62.279,
   "e": 62.379,
   "line": "cost"
  },
  {
   "w": "big",
   "s": 62.379,
   "e": 62.499,
   "line": "cost"
  },
  {
   "w": "project.",
   "s": 62.499,
   "e": 63.019,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 63.519,
   "e": 63.679,
   "line": "cost"
  },
  {
   "w": "that",
   "s": 63.679,
   "e": 63.839,
   "line": "cost"
  },
  {
   "w": "connection",
   "s": 63.839,
   "e": 64.119,
   "line": "cost"
  },
  {
   "w": "table",
   "s": 64.119,
   "e": 64.659,
   "line": "cost"
  },
  {
   "w": "has",
   "s": 64.659,
   "e": 64.899,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 64.899,
   "e": 65.019,
   "line": "cost"
  },
  {
   "w": "fixed",
   "s": 65.019,
   "e": 65.219,
   "line": "cost"
  },
  {
   "w": "size.",
   "s": 65.219,
   "e": 65.599,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 66.267,
   "e": 66.367,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 66.367,
   "e": 66.467,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 66.467,
   "e": 66.827,
   "line": "intv"
  },
  {
   "w": "L4",
   "s": 67.227,
   "e": 67.687,
   "line": "intv"
  },
  {
   "w": "or",
   "s": 67.687,
   "e": 67.847,
   "line": "intv"
  },
  {
   "w": "L7,",
   "s": 67.847,
   "e": 68.287,
   "line": "intv"
  },
  {
   "w": "how",
   "s": 68.487,
   "e": 68.627,
   "line": "intv"
  },
  {
   "w": "it",
   "s": 68.627,
   "e": 68.747,
   "line": "intv"
  },
  {
   "w": "picks,",
   "s": 68.747,
   "e": 69.027,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 69.327,
   "e": 69.467,
   "line": "intv"
  },
  {
   "w": "happens",
   "s": 69.467,
   "e": 69.787,
   "line": "intv"
  },
  {
   "w": "when",
   "s": 69.787,
   "e": 69.947,
   "line": "intv"
  },
  {
   "w": "a",
   "s": 69.947,
   "e": 70.027,
   "line": "intv"
  },
  {
   "w": "server",
   "s": 70.027,
   "e": 70.267,
   "line": "intv"
  },
  {
   "w": "dies.",
   "s": 70.267,
   "e": 70.647,
   "line": "intv"
  },
  {
   "w": "And",
   "s": 71.047,
   "e": 71.267,
   "line": "intv"
  },
  {
   "w": "run",
   "s": 71.267,
   "e": 71.467,
   "line": "intv"
  },
  {
   "w": "more",
   "s": 71.467,
   "e": 71.727,
   "line": "intv"
  },
  {
   "w": "than",
   "s": 71.727,
   "e": 71.907,
   "line": "intv"
  },
  {
   "w": "one.",
   "s": 71.907,
   "e": 72.107,
   "line": "intv"
  },
  {
   "w": "Every",
   "s": 72.676,
   "e": 72.896,
   "line": "turn"
  },
  {
   "w": "Maglev",
   "s": 72.896,
   "e": 73.356,
   "line": "turn"
  },
  {
   "w": "machine",
   "s": 73.356,
   "e": 73.676,
   "line": "turn"
  },
  {
   "w": "announces",
   "s": 73.676,
   "e": 74.376,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 74.376,
   "e": 74.556,
   "line": "turn"
  },
  {
   "w": "same",
   "s": 74.556,
   "e": 74.836,
   "line": "turn"
  },
  {
   "w": "address.",
   "s": 74.836,
   "e": 75.156,
   "line": "turn"
  },
  {
   "w": "So",
   "s": 75.656,
   "e": 75.776,
   "line": "turn"
  },
  {
   "w": "who",
   "s": 75.776,
   "e": 75.936,
   "line": "turn"
  },
  {
   "w": "decides",
   "s": 75.936,
   "e": 76.336,
   "line": "turn"
  },
  {
   "w": "which",
   "s": 76.336,
   "e": 76.576,
   "line": "turn"
  },
  {
   "w": "Maglev",
   "s": 76.576,
   "e": 77.056,
   "line": "turn"
  },
  {
   "w": "gets",
   "s": 77.056,
   "e": 77.296,
   "line": "turn"
  },
  {
   "w": "your",
   "s": 77.296,
   "e": 77.476,
   "line": "turn"
  },
  {
   "w": "packet?",
   "s": 77.476,
   "e": 77.776,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 78.236,
   "e": 78.436,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 78.436,
   "e": 78.616,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 78.616,
   "e": 78.716,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 78.716,
   "e": 78.776,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 78.776,
   "e": 79.056,
   "line": "turn"
  }
 ]
};
