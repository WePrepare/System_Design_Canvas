window.VOICE = {
 "total": 87.827,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 3.825,
   "text": "A cloud region's data centres rarely all fail at once."
  },
  {
   "id": "hook2",
   "start": 4.025,
   "end": 5.319,
   "text": "But rarely isn't never."
  },
  {
   "id": "ask",
   "start": 5.619,
   "end": 8.566,
   "text": "The interviewer asks: what if a whole region goes dark?"
  },
  {
   "id": "you",
   "start": 8.766,
   "end": 12.424,
   "text": "You say: one region serves everyone, and a backup takes over."
  },
  {
   "id": "slip",
   "start": 12.624,
   "end": 17.977,
   "text": "Sounds right. But a cold backup is often untested, undersized, with empty caches."
  },
  {
   "id": "stat",
   "start": 18.227,
   "end": 21.971,
   "text": "Netflix aimed for 99.99% availability."
  },
  {
   "id": "why",
   "start": 22.121,
   "end": 25.165,
   "text": "Yet at scale, moving fast, things will break all the time."
  },
  {
   "id": "name",
   "start": 25.415,
   "end": 30.001,
   "text": "This is called active-active: both regions serve, each about half the users."
  },
  {
   "id": "rules",
   "start": 30.251,
   "end": 35.247,
   "text": "Services are stateless, calls stay local, and data copies across asynchronously."
  },
  {
   "id": "dark",
   "start": 35.497,
   "end": 40.957,
   "text": "Say Virginia goes dark. Their tools override DNS and send everyone to Oregon."
  },
  {
   "id": "zuul",
   "start": 41.157,
   "end": 45.778,
   "text": "At the edge, Zuul sheds traffic above a cap, protecting services still scaling up."
  },
  {
   "id": "data",
   "start": 46.028,
   "end": 53.778,
   "text": "Data lives in Cassandra. Their test: a million writes in one region, all read in the other 500 milliseconds later."
  },
  {
   "id": "cache",
   "start": 54.028,
   "end": 59.271,
   "text": "On each write, EvCache tells the other region, through SQS, to drop that cached copy."
  },
  {
   "id": "kong",
   "start": 59.521,
   "end": 65.232,
   "text": "They practise it. In Chaos Kong, Oregon carried most US traffic for over 24 hours."
  },
  {
   "id": "cost",
   "start": 65.482,
   "end": 72.948,
   "text": "The cost: each region needs room for almost everyone, so you pay for spare capacity. And regions can briefly disagree."
  },
  {
   "id": "intv",
   "start": 73.198,
   "end": 78.975,
   "text": "In your interview: weigh active-passive against active-active, name the rules, and say how you'd prove it."
  },
  {
   "id": "turn",
   "start": 79.225,
   "end": 86.227,
   "text": "Your turn: a user saves in Virginia. A moment later, it goes dark. What happened to that write? Tell me in the comments."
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
   "w": "cloud",
   "s": 0.48,
   "e": 0.82,
   "line": "hook"
  },
  {
   "w": "region's",
   "s": 0.82,
   "e": 1.3,
   "line": "hook"
  },
  {
   "w": "data",
   "s": 1.3,
   "e": 1.58,
   "line": "hook"
  },
  {
   "w": "centres",
   "s": 1.58,
   "e": 2.06,
   "line": "hook"
  },
  {
   "w": "rarely",
   "s": 2.06,
   "e": 2.56,
   "line": "hook"
  },
  {
   "w": "all",
   "s": 2.56,
   "e": 2.88,
   "line": "hook"
  },
  {
   "w": "fail",
   "s": 2.88,
   "e": 3.14,
   "line": "hook"
  },
  {
   "w": "at",
   "s": 3.14,
   "e": 3.34,
   "line": "hook"
  },
  {
   "w": "once.",
   "s": 3.34,
   "e": 3.56,
   "line": "hook"
  },
  {
   "w": "But",
   "s": 4.025,
   "e": 4.125,
   "line": "hook2"
  },
  {
   "w": "rarely",
   "s": 4.125,
   "e": 4.465,
   "line": "hook2"
  },
  {
   "w": "isn't",
   "s": 4.465,
   "e": 4.885,
   "line": "hook2"
  },
  {
   "w": "never.",
   "s": 4.885,
   "e": 5.085,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 5.618,
   "e": 5.718,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 5.718,
   "e": 6.198,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 6.198,
   "e": 6.498,
   "line": "ask"
  },
  {
   "w": "what",
   "s": 6.898,
   "e": 7.018,
   "line": "ask"
  },
  {
   "w": "if",
   "s": 7.018,
   "e": 7.118,
   "line": "ask"
  },
  {
   "w": "a",
   "s": 7.118,
   "e": 7.178,
   "line": "ask"
  },
  {
   "w": "whole",
   "s": 7.178,
   "e": 7.378,
   "line": "ask"
  },
  {
   "w": "region",
   "s": 7.378,
   "e": 7.758,
   "line": "ask"
  },
  {
   "w": "goes",
   "s": 7.758,
   "e": 7.998,
   "line": "ask"
  },
  {
   "w": "dark?",
   "s": 7.998,
   "e": 8.318,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 8.766,
   "e": 8.866,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 8.866,
   "e": 9.126,
   "line": "you"
  },
  {
   "w": "one",
   "s": 9.386,
   "e": 9.626,
   "line": "you"
  },
  {
   "w": "region",
   "s": 9.626,
   "e": 9.946,
   "line": "you"
  },
  {
   "w": "serves",
   "s": 9.946,
   "e": 10.326,
   "line": "you"
  },
  {
   "w": "everyone,",
   "s": 10.326,
   "e": 10.786,
   "line": "you"
  },
  {
   "w": "and",
   "s": 11.146,
   "e": 11.286,
   "line": "you"
  },
  {
   "w": "a",
   "s": 11.286,
   "e": 11.386,
   "line": "you"
  },
  {
   "w": "backup",
   "s": 11.386,
   "e": 11.626,
   "line": "you"
  },
  {
   "w": "takes",
   "s": 11.626,
   "e": 11.986,
   "line": "you"
  },
  {
   "w": "over.",
   "s": 11.986,
   "e": 12.206,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 12.624,
   "e": 12.844,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 12.844,
   "e": 13.124,
   "line": "slip"
  },
  {
   "w": "But",
   "s": 13.584,
   "e": 13.744,
   "line": "slip"
  },
  {
   "w": "a",
   "s": 13.744,
   "e": 13.844,
   "line": "slip"
  },
  {
   "w": "cold",
   "s": 13.844,
   "e": 14.084,
   "line": "slip"
  },
  {
   "w": "backup",
   "s": 14.084,
   "e": 14.464,
   "line": "slip"
  },
  {
   "w": "is",
   "s": 14.464,
   "e": 14.724,
   "line": "slip"
  },
  {
   "w": "often",
   "s": 14.724,
   "e": 15.044,
   "line": "slip"
  },
  {
   "w": "untested,",
   "s": 15.044,
   "e": 15.704,
   "line": "slip"
  },
  {
   "w": "undersized,",
   "s": 16.084,
   "e": 16.764,
   "line": "slip"
  },
  {
   "w": "with",
   "s": 16.924,
   "e": 17.024,
   "line": "slip"
  },
  {
   "w": "empty",
   "s": 17.024,
   "e": 17.284,
   "line": "slip"
  },
  {
   "w": "caches.",
   "s": 17.284,
   "e": 17.724,
   "line": "slip"
  },
  {
   "w": "Netflix",
   "s": 18.227,
   "e": 18.527,
   "line": "stat"
  },
  {
   "w": "aimed",
   "s": 18.527,
   "e": 18.907,
   "line": "stat"
  },
  {
   "w": "for",
   "s": 18.907,
   "e": 19.147,
   "line": "stat"
  },
  {
   "w": "99.99%",
   "s": 19.147,
   "e": 21.087,
   "line": "stat"
  },
  {
   "w": "availability.",
   "s": 21.087,
   "e": 21.507,
   "line": "stat"
  },
  {
   "w": "Yet",
   "s": 22.121,
   "e": 22.261,
   "line": "why"
  },
  {
   "w": "at",
   "s": 22.261,
   "e": 22.361,
   "line": "why"
  },
  {
   "w": "scale,",
   "s": 22.361,
   "e": 22.641,
   "line": "why"
  },
  {
   "w": "moving",
   "s": 22.861,
   "e": 23.001,
   "line": "why"
  },
  {
   "w": "fast,",
   "s": 23.001,
   "e": 23.341,
   "line": "why"
  },
  {
   "w": "things",
   "s": 23.341,
   "e": 24.061,
   "line": "why"
  },
  {
   "w": "will",
   "s": 24.061,
   "e": 24.161,
   "line": "why"
  },
  {
   "w": "break",
   "s": 24.161,
   "e": 24.341,
   "line": "why"
  },
  {
   "w": "all",
   "s": 24.341,
   "e": 24.581,
   "line": "why"
  },
  {
   "w": "the",
   "s": 24.581,
   "e": 24.701,
   "line": "why"
  },
  {
   "w": "time.",
   "s": 24.701,
   "e": 24.921,
   "line": "why"
  },
  {
   "w": "This",
   "s": 25.415,
   "e": 25.555,
   "line": "name"
  },
  {
   "w": "is",
   "s": 25.555,
   "e": 25.695,
   "line": "name"
  },
  {
   "w": "called",
   "s": 25.695,
   "e": 25.955,
   "line": "name"
  },
  {
   "w": "active-active:",
   "s": 25.955,
   "e": 27.395,
   "line": "name"
  },
  {
   "w": "both",
   "s": 27.395,
   "e": 27.555,
   "line": "name"
  },
  {
   "w": "regions",
   "s": 27.555,
   "e": 27.915,
   "line": "name"
  },
  {
   "w": "serve,",
   "s": 27.915,
   "e": 28.355,
   "line": "name"
  },
  {
   "w": "each",
   "s": 28.655,
   "e": 28.855,
   "line": "name"
  },
  {
   "w": "about",
   "s": 28.855,
   "e": 29.055,
   "line": "name"
  },
  {
   "w": "half",
   "s": 29.055,
   "e": 29.275,
   "line": "name"
  },
  {
   "w": "the",
   "s": 29.275,
   "e": 29.415,
   "line": "name"
  },
  {
   "w": "users.",
   "s": 29.415,
   "e": 29.635,
   "line": "name"
  },
  {
   "w": "Services",
   "s": 30.251,
   "e": 30.611,
   "line": "rules"
  },
  {
   "w": "are",
   "s": 30.611,
   "e": 30.951,
   "line": "rules"
  },
  {
   "w": "stateless,",
   "s": 30.951,
   "e": 31.471,
   "line": "rules"
  },
  {
   "w": "calls",
   "s": 31.811,
   "e": 32.091,
   "line": "rules"
  },
  {
   "w": "stay",
   "s": 32.091,
   "e": 32.371,
   "line": "rules"
  },
  {
   "w": "local,",
   "s": 32.371,
   "e": 32.711,
   "line": "rules"
  },
  {
   "w": "and",
   "s": 33.191,
   "e": 33.291,
   "line": "rules"
  },
  {
   "w": "data",
   "s": 33.291,
   "e": 33.511,
   "line": "rules"
  },
  {
   "w": "copies",
   "s": 33.511,
   "e": 33.891,
   "line": "rules"
  },
  {
   "w": "across",
   "s": 33.891,
   "e": 34.351,
   "line": "rules"
  },
  {
   "w": "asynchronously.",
   "s": 34.351,
   "e": 35.051,
   "line": "rules"
  },
  {
   "w": "Say",
   "s": 35.497,
   "e": 35.677,
   "line": "dark"
  },
  {
   "w": "Virginia",
   "s": 35.677,
   "e": 36.077,
   "line": "dark"
  },
  {
   "w": "goes",
   "s": 36.077,
   "e": 36.437,
   "line": "dark"
  },
  {
   "w": "dark.",
   "s": 36.437,
   "e": 36.797,
   "line": "dark"
  },
  {
   "w": "Their",
   "s": 37.277,
   "e": 37.437,
   "line": "dark"
  },
  {
   "w": "tools",
   "s": 37.437,
   "e": 37.797,
   "line": "dark"
  },
  {
   "w": "override",
   "s": 37.797,
   "e": 38.297,
   "line": "dark"
  },
  {
   "w": "DNS",
   "s": 38.297,
   "e": 38.917,
   "line": "dark"
  },
  {
   "w": "and",
   "s": 38.917,
   "e": 39.497,
   "line": "dark"
  },
  {
   "w": "send",
   "s": 39.497,
   "e": 39.717,
   "line": "dark"
  },
  {
   "w": "everyone",
   "s": 39.717,
   "e": 40.057,
   "line": "dark"
  },
  {
   "w": "to",
   "s": 40.057,
   "e": 40.397,
   "line": "dark"
  },
  {
   "w": "Oregon.",
   "s": 40.397,
   "e": 40.657,
   "line": "dark"
  },
  {
   "w": "At",
   "s": 41.157,
   "e": 41.237,
   "line": "zuul"
  },
  {
   "w": "the",
   "s": 41.237,
   "e": 41.357,
   "line": "zuul"
  },
  {
   "w": "edge,",
   "s": 41.357,
   "e": 41.617,
   "line": "zuul"
  },
  {
   "w": "Zuul",
   "s": 41.877,
   "e": 42.157,
   "line": "zuul"
  },
  {
   "w": "sheds",
   "s": 42.157,
   "e": 42.457,
   "line": "zuul"
  },
  {
   "w": "traffic",
   "s": 42.457,
   "e": 42.857,
   "line": "zuul"
  },
  {
   "w": "above",
   "s": 42.857,
   "e": 43.037,
   "line": "zuul"
  },
  {
   "w": "a",
   "s": 43.037,
   "e": 43.177,
   "line": "zuul"
  },
  {
   "w": "cap,",
   "s": 43.177,
   "e": 43.377,
   "line": "zuul"
  },
  {
   "w": "protecting",
   "s": 43.657,
   "e": 44.117,
   "line": "zuul"
  },
  {
   "w": "services",
   "s": 44.117,
   "e": 44.637,
   "line": "zuul"
  },
  {
   "w": "still",
   "s": 44.637,
   "e": 44.957,
   "line": "zuul"
  },
  {
   "w": "scaling",
   "s": 44.957,
   "e": 45.337,
   "line": "zuul"
  },
  {
   "w": "up.",
   "s": 45.337,
   "e": 45.617,
   "line": "zuul"
  },
  {
   "w": "Data",
   "s": 46.028,
   "e": 46.268,
   "line": "data"
  },
  {
   "w": "lives",
   "s": 46.268,
   "e": 46.648,
   "line": "data"
  },
  {
   "w": "in",
   "s": 46.648,
   "e": 46.928,
   "line": "data"
  },
  {
   "w": "Cassandra.",
   "s": 46.928,
   "e": 47.448,
   "line": "data"
  },
  {
   "w": "Their",
   "s": 48.028,
   "e": 48.148,
   "line": "data"
  },
  {
   "w": "test:",
   "s": 48.148,
   "e": 48.588,
   "line": "data"
  },
  {
   "w": "a",
   "s": 49.028,
   "e": 49.168,
   "line": "data"
  },
  {
   "w": "million",
   "s": 49.168,
   "e": 49.448,
   "line": "data"
  },
  {
   "w": "writes",
   "s": 49.448,
   "e": 49.808,
   "line": "data"
  },
  {
   "w": "in",
   "s": 49.808,
   "e": 50.048,
   "line": "data"
  },
  {
   "w": "one",
   "s": 50.048,
   "e": 50.268,
   "line": "data"
  },
  {
   "w": "region,",
   "s": 50.268,
   "e": 50.688,
   "line": "data"
  },
  {
   "w": "all",
   "s": 51.068,
   "e": 51.228,
   "line": "data"
  },
  {
   "w": "read",
   "s": 51.228,
   "e": 51.488,
   "line": "data"
  },
  {
   "w": "in",
   "s": 51.488,
   "e": 51.688,
   "line": "data"
  },
  {
   "w": "the",
   "s": 51.688,
   "e": 51.788,
   "line": "data"
  },
  {
   "w": "other",
   "s": 51.788,
   "e": 51.948,
   "line": "data"
  },
  {
   "w": "500",
   "s": 51.948,
   "e": 52.588,
   "line": "data"
  },
  {
   "w": "milliseconds",
   "s": 52.588,
   "e": 53.188,
   "line": "data"
  },
  {
   "w": "later.",
   "s": 53.188,
   "e": 53.528,
   "line": "data"
  },
  {
   "w": "On",
   "s": 54.028,
   "e": 54.148,
   "line": "cache"
  },
  {
   "w": "each",
   "s": 54.148,
   "e": 54.368,
   "line": "cache"
  },
  {
   "w": "write,",
   "s": 54.368,
   "e": 54.628,
   "line": "cache"
  },
  {
   "w": "EvCache",
   "s": 54.808,
   "e": 55.208,
   "line": "cache"
  },
  {
   "w": "tells",
   "s": 55.208,
   "e": 55.508,
   "line": "cache"
  },
  {
   "w": "the",
   "s": 55.508,
   "e": 55.668,
   "line": "cache"
  },
  {
   "w": "other",
   "s": 55.668,
   "e": 55.788,
   "line": "cache"
  },
  {
   "w": "region,",
   "s": 55.788,
   "e": 56.108,
   "line": "cache"
  },
  {
   "w": "through",
   "s": 56.108,
   "e": 56.668,
   "line": "cache"
  },
  {
   "w": "SQS,",
   "s": 56.668,
   "e": 57.448,
   "line": "cache"
  },
  {
   "w": "to",
   "s": 57.448,
   "e": 57.788,
   "line": "cache"
  },
  {
   "w": "drop",
   "s": 57.788,
   "e": 58.048,
   "line": "cache"
  },
  {
   "w": "that",
   "s": 58.048,
   "e": 58.288,
   "line": "cache"
  },
  {
   "w": "cached",
   "s": 58.288,
   "e": 58.728,
   "line": "cache"
  },
  {
   "w": "copy.",
   "s": 58.728,
   "e": 59.048,
   "line": "cache"
  },
  {
   "w": "They",
   "s": 59.521,
   "e": 59.621,
   "line": "kong"
  },
  {
   "w": "practise",
   "s": 59.621,
   "e": 59.941,
   "line": "kong"
  },
  {
   "w": "it.",
   "s": 59.941,
   "e": 60.241,
   "line": "kong"
  },
  {
   "w": "In",
   "s": 60.741,
   "e": 60.841,
   "line": "kong"
  },
  {
   "w": "Chaos",
   "s": 60.841,
   "e": 61.201,
   "line": "kong"
  },
  {
   "w": "Kong,",
   "s": 61.201,
   "e": 61.541,
   "line": "kong"
  },
  {
   "w": "Oregon",
   "s": 61.921,
   "e": 62.221,
   "line": "kong"
  },
  {
   "w": "carried",
   "s": 62.221,
   "e": 62.641,
   "line": "kong"
  },
  {
   "w": "most",
   "s": 62.641,
   "e": 62.921,
   "line": "kong"
  },
  {
   "w": "US",
   "s": 62.921,
   "e": 63.161,
   "line": "kong"
  },
  {
   "w": "traffic",
   "s": 63.161,
   "e": 63.681,
   "line": "kong"
  },
  {
   "w": "for",
   "s": 63.681,
   "e": 63.921,
   "line": "kong"
  },
  {
   "w": "over",
   "s": 63.921,
   "e": 64.061,
   "line": "kong"
  },
  {
   "w": "24",
   "s": 64.061,
   "e": 64.541,
   "line": "kong"
  },
  {
   "w": "hours.",
   "s": 64.541,
   "e": 64.921,
   "line": "kong"
  },
  {
   "w": "The",
   "s": 65.482,
   "e": 65.562,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 65.562,
   "e": 65.942,
   "line": "cost"
  },
  {
   "w": "each",
   "s": 66.282,
   "e": 66.522,
   "line": "cost"
  },
  {
   "w": "region",
   "s": 66.522,
   "e": 66.882,
   "line": "cost"
  },
  {
   "w": "needs",
   "s": 66.882,
   "e": 67.202,
   "line": "cost"
  },
  {
   "w": "room",
   "s": 67.202,
   "e": 67.442,
   "line": "cost"
  },
  {
   "w": "for",
   "s": 67.442,
   "e": 67.662,
   "line": "cost"
  },
  {
   "w": "almost",
   "s": 67.662,
   "e": 67.942,
   "line": "cost"
  },
  {
   "w": "everyone,",
   "s": 67.942,
   "e": 68.522,
   "line": "cost"
  },
  {
   "w": "so",
   "s": 68.842,
   "e": 69.042,
   "line": "cost"
  },
  {
   "w": "you",
   "s": 69.042,
   "e": 69.182,
   "line": "cost"
  },
  {
   "w": "pay",
   "s": 69.182,
   "e": 69.382,
   "line": "cost"
  },
  {
   "w": "for",
   "s": 69.382,
   "e": 69.562,
   "line": "cost"
  },
  {
   "w": "spare",
   "s": 69.562,
   "e": 69.842,
   "line": "cost"
  },
  {
   "w": "capacity.",
   "s": 69.842,
   "e": 70.382,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 71.002,
   "e": 71.142,
   "line": "cost"
  },
  {
   "w": "regions",
   "s": 71.142,
   "e": 71.462,
   "line": "cost"
  },
  {
   "w": "can",
   "s": 71.462,
   "e": 71.802,
   "line": "cost"
  },
  {
   "w": "briefly",
   "s": 71.802,
   "e": 72.162,
   "line": "cost"
  },
  {
   "w": "disagree.",
   "s": 72.162,
   "e": 72.622,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 73.198,
   "e": 73.318,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 73.318,
   "e": 73.438,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 73.438,
   "e": 73.818,
   "line": "intv"
  },
  {
   "w": "weigh",
   "s": 74.258,
   "e": 74.458,
   "line": "intv"
  },
  {
   "w": "active-passive",
   "s": 74.458,
   "e": 75.398,
   "line": "intv"
  },
  {
   "w": "against",
   "s": 75.398,
   "e": 75.598,
   "line": "intv"
  },
  {
   "w": "active-active,",
   "s": 75.598,
   "e": 76.838,
   "line": "intv"
  },
  {
   "w": "name",
   "s": 76.838,
   "e": 77.038,
   "line": "intv"
  },
  {
   "w": "the",
   "s": 77.038,
   "e": 77.198,
   "line": "intv"
  },
  {
   "w": "rules,",
   "s": 77.198,
   "e": 77.438,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 77.738,
   "e": 77.838,
   "line": "intv"
  },
  {
   "w": "say",
   "s": 77.838,
   "e": 78.058,
   "line": "intv"
  },
  {
   "w": "how",
   "s": 78.058,
   "e": 78.278,
   "line": "intv"
  },
  {
   "w": "you'd",
   "s": 78.278,
   "e": 78.478,
   "line": "intv"
  },
  {
   "w": "prove",
   "s": 78.478,
   "e": 78.658,
   "line": "intv"
  },
  {
   "w": "it.",
   "s": 78.658,
   "e": 78.838,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 79.225,
   "e": 79.345,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 79.345,
   "e": 79.745,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 79.905,
   "e": 80.005,
   "line": "turn"
  },
  {
   "w": "user",
   "s": 80.005,
   "e": 80.245,
   "line": "turn"
  },
  {
   "w": "saves",
   "s": 80.245,
   "e": 80.625,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 80.625,
   "e": 80.925,
   "line": "turn"
  },
  {
   "w": "Virginia.",
   "s": 80.925,
   "e": 81.245,
   "line": "turn"
  },
  {
   "w": "A",
   "s": 81.905,
   "e": 82.025,
   "line": "turn"
  },
  {
   "w": "moment",
   "s": 82.025,
   "e": 82.265,
   "line": "turn"
  },
  {
   "w": "later,",
   "s": 82.265,
   "e": 82.565,
   "line": "turn"
  },
  {
   "w": "it",
   "s": 82.705,
   "e": 82.785,
   "line": "turn"
  },
  {
   "w": "goes",
   "s": 82.785,
   "e": 82.985,
   "line": "turn"
  },
  {
   "w": "dark.",
   "s": 82.985,
   "e": 83.305,
   "line": "turn"
  },
  {
   "w": "What",
   "s": 83.765,
   "e": 83.905,
   "line": "turn"
  },
  {
   "w": "happened",
   "s": 83.905,
   "e": 84.165,
   "line": "turn"
  },
  {
   "w": "to",
   "s": 84.165,
   "e": 84.345,
   "line": "turn"
  },
  {
   "w": "that",
   "s": 84.345,
   "e": 84.485,
   "line": "turn"
  },
  {
   "w": "write?",
   "s": 84.485,
   "e": 84.665,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 85.125,
   "e": 85.285,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 85.285,
   "e": 85.425,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 85.425,
   "e": 85.525,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 85.525,
   "e": 85.605,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 85.605,
   "e": 85.865,
   "line": "turn"
  }
 ]
};
