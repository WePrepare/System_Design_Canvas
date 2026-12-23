window.VOICE = {
 "total": 83.324,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 6.555,
   "text": "Netflix plays on TVs, phones, game consoles and laptops: over a thousand kinds of device."
  },
  {
   "id": "stat",
   "start": 6.855,
   "end": 9.67,
   "text": "At peak, that's over 50,000 requests a second."
  },
  {
   "id": "ask",
   "start": 10.07,
   "end": 15.143,
   "text": "The interviewer asks: one device model floods you. How do you slow just that one, today?"
  },
  {
   "id": "you",
   "start": 15.393,
   "end": 18.767,
   "text": "You say: each device calls the services it needs, directly."
  },
  {
   "id": "break",
   "start": 19.117,
   "end": 25.613,
   "text": "But every service rebuilds auth, logging and limits. And slowing one device means changing many services."
  },
  {
   "id": "name",
   "start": 26.013,
   "end": 31.197,
   "text": "This is called an API gateway: one front door, where every request is checked first."
  },
  {
   "id": "zuul",
   "start": 31.547,
   "end": 36.937,
   "text": "At Netflix, it's called Zuul. Requests run through filters: pre, routing, post and error."
  },
  {
   "id": "flow",
   "start": 37.237,
   "end": 43.453,
   "text": "Pre filters check who you are and pick a destination. Routing sends it. Post adds headers and metrics."
  },
  {
   "id": "live",
   "start": 43.803,
   "end": 50.125,
   "text": "Filters are Groovy files, dropped in a watched folder and compiled into the running server. No redeploy."
  },
  {
   "id": "delay",
   "start": 50.525,
   "end": 56.879,
   "text": "The post's example: delay that device's requests by a random 0 to 20 seconds, to spread the load."
  },
  {
   "id": "debug",
   "start": 57.229,
   "end": 62.644,
   "text": "Another sends chosen devices to an isolated debug cluster, to watch a problem live."
  },
  {
   "id": "cost",
   "start": 63.044,
   "end": 69.296,
   "text": "The cost: every request crosses it, so it must stay fast and up. Live changes can break things fast, too."
  },
  {
   "id": "intv",
   "start": 69.696,
   "end": 74.683,
   "text": "In your interview: put a gateway at the edge, list its jobs, and keep business logic out."
  },
  {
   "id": "turn",
   "start": 75.083,
   "end": 81.724,
   "text": "Your turn: login checks, slowing one device, working out a bill. Which belong in the gateway? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Netflix",
   "s": 0.4,
   "e": 0.7,
   "line": "hook"
  },
  {
   "w": "plays",
   "s": 0.7,
   "e": 1.1,
   "line": "hook"
  },
  {
   "w": "on",
   "s": 1.1,
   "e": 1.3,
   "line": "hook"
  },
  {
   "w": "TVs,",
   "s": 1.3,
   "e": 1.64,
   "line": "hook"
  },
  {
   "w": "phones,",
   "s": 2.18,
   "e": 2.56,
   "line": "hook"
  },
  {
   "w": "game",
   "s": 2.84,
   "e": 3.06,
   "line": "hook"
  },
  {
   "w": "consoles",
   "s": 3.06,
   "e": 3.5,
   "line": "hook"
  },
  {
   "w": "and",
   "s": 3.5,
   "e": 3.82,
   "line": "hook"
  },
  {
   "w": "laptops:",
   "s": 3.82,
   "e": 4.607,
   "line": "hook"
  },
  {
   "w": "over",
   "s": 4.607,
   "e": 5.0,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 5.0,
   "e": 5.22,
   "line": "hook"
  },
  {
   "w": "thousand",
   "s": 5.22,
   "e": 5.52,
   "line": "hook"
  },
  {
   "w": "kinds",
   "s": 5.52,
   "e": 5.82,
   "line": "hook"
  },
  {
   "w": "of",
   "s": 5.82,
   "e": 5.96,
   "line": "hook"
  },
  {
   "w": "device.",
   "s": 5.96,
   "e": 6.26,
   "line": "hook"
  },
  {
   "w": "At",
   "s": 6.855,
   "e": 6.975,
   "line": "stat"
  },
  {
   "w": "peak,",
   "s": 6.975,
   "e": 7.215,
   "line": "stat"
  },
  {
   "w": "that's",
   "s": 7.535,
   "e": 7.755,
   "line": "stat"
  },
  {
   "w": "over",
   "s": 7.755,
   "e": 7.875,
   "line": "stat"
  },
  {
   "w": "50,000",
   "s": 7.875,
   "e": 8.635,
   "line": "stat"
  },
  {
   "w": "requests",
   "s": 8.635,
   "e": 8.875,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 8.875,
   "e": 9.175,
   "line": "stat"
  },
  {
   "w": "second.",
   "s": 9.175,
   "e": 9.415,
   "line": "stat"
  },
  {
   "w": "The",
   "s": 10.07,
   "e": 10.17,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 10.17,
   "e": 10.69,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 10.69,
   "e": 10.99,
   "line": "ask"
  },
  {
   "w": "one",
   "s": 11.33,
   "e": 11.57,
   "line": "ask"
  },
  {
   "w": "device",
   "s": 11.57,
   "e": 11.87,
   "line": "ask"
  },
  {
   "w": "model",
   "s": 11.87,
   "e": 12.37,
   "line": "ask"
  },
  {
   "w": "floods",
   "s": 12.37,
   "e": 12.69,
   "line": "ask"
  },
  {
   "w": "you.",
   "s": 12.69,
   "e": 12.93,
   "line": "ask"
  },
  {
   "w": "How",
   "s": 13.35,
   "e": 13.49,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 13.49,
   "e": 13.61,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 13.61,
   "e": 13.71,
   "line": "ask"
  },
  {
   "w": "slow",
   "s": 13.71,
   "e": 13.97,
   "line": "ask"
  },
  {
   "w": "just",
   "s": 13.97,
   "e": 14.21,
   "line": "ask"
  },
  {
   "w": "that",
   "s": 14.21,
   "e": 14.49,
   "line": "ask"
  },
  {
   "w": "one,",
   "s": 14.49,
   "e": 14.63,
   "line": "ask"
  },
  {
   "w": "today?",
   "s": 14.73,
   "e": 14.99,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 15.393,
   "e": 15.513,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 15.513,
   "e": 15.773,
   "line": "you"
  },
  {
   "w": "each",
   "s": 15.773,
   "e": 16.213,
   "line": "you"
  },
  {
   "w": "device",
   "s": 16.213,
   "e": 16.593,
   "line": "you"
  },
  {
   "w": "calls",
   "s": 16.593,
   "e": 16.933,
   "line": "you"
  },
  {
   "w": "the",
   "s": 16.933,
   "e": 17.133,
   "line": "you"
  },
  {
   "w": "services",
   "s": 17.133,
   "e": 17.493,
   "line": "you"
  },
  {
   "w": "it",
   "s": 17.493,
   "e": 17.713,
   "line": "you"
  },
  {
   "w": "needs,",
   "s": 17.713,
   "e": 17.993,
   "line": "you"
  },
  {
   "w": "directly.",
   "s": 18.153,
   "e": 18.353,
   "line": "you"
  },
  {
   "w": "But",
   "s": 19.117,
   "e": 19.217,
   "line": "break"
  },
  {
   "w": "every",
   "s": 19.217,
   "e": 19.457,
   "line": "break"
  },
  {
   "w": "service",
   "s": 19.457,
   "e": 19.837,
   "line": "break"
  },
  {
   "w": "rebuilds",
   "s": 19.837,
   "e": 20.477,
   "line": "break"
  },
  {
   "w": "auth,",
   "s": 20.477,
   "e": 20.677,
   "line": "break"
  },
  {
   "w": "logging",
   "s": 21.017,
   "e": 21.397,
   "line": "break"
  },
  {
   "w": "and",
   "s": 21.397,
   "e": 21.697,
   "line": "break"
  },
  {
   "w": "limits.",
   "s": 21.697,
   "e": 22.057,
   "line": "break"
  },
  {
   "w": "And",
   "s": 22.697,
   "e": 22.757,
   "line": "break"
  },
  {
   "w": "slowing",
   "s": 22.757,
   "e": 23.057,
   "line": "break"
  },
  {
   "w": "one",
   "s": 23.057,
   "e": 23.377,
   "line": "break"
  },
  {
   "w": "device",
   "s": 23.377,
   "e": 23.677,
   "line": "break"
  },
  {
   "w": "means",
   "s": 23.677,
   "e": 24.097,
   "line": "break"
  },
  {
   "w": "changing",
   "s": 24.097,
   "e": 24.557,
   "line": "break"
  },
  {
   "w": "many",
   "s": 24.557,
   "e": 24.817,
   "line": "break"
  },
  {
   "w": "services.",
   "s": 24.817,
   "e": 25.257,
   "line": "break"
  },
  {
   "w": "This",
   "s": 26.013,
   "e": 26.173,
   "line": "name"
  },
  {
   "w": "is",
   "s": 26.173,
   "e": 26.293,
   "line": "name"
  },
  {
   "w": "called",
   "s": 26.293,
   "e": 26.573,
   "line": "name"
  },
  {
   "w": "an",
   "s": 26.573,
   "e": 26.733,
   "line": "name"
  },
  {
   "w": "API",
   "s": 26.733,
   "e": 27.193,
   "line": "name"
  },
  {
   "w": "gateway:",
   "s": 27.193,
   "e": 27.733,
   "line": "name"
  },
  {
   "w": "one",
   "s": 28.193,
   "e": 28.433,
   "line": "name"
  },
  {
   "w": "front",
   "s": 28.433,
   "e": 28.673,
   "line": "name"
  },
  {
   "w": "door,",
   "s": 28.673,
   "e": 28.933,
   "line": "name"
  },
  {
   "w": "where",
   "s": 29.193,
   "e": 29.373,
   "line": "name"
  },
  {
   "w": "every",
   "s": 29.373,
   "e": 29.673,
   "line": "name"
  },
  {
   "w": "request",
   "s": 29.673,
   "e": 30.053,
   "line": "name"
  },
  {
   "w": "is",
   "s": 30.053,
   "e": 30.353,
   "line": "name"
  },
  {
   "w": "checked",
   "s": 30.353,
   "e": 30.613,
   "line": "name"
  },
  {
   "w": "first.",
   "s": 30.613,
   "e": 30.893,
   "line": "name"
  },
  {
   "w": "At",
   "s": 31.547,
   "e": 31.647,
   "line": "zuul"
  },
  {
   "w": "Netflix,",
   "s": 31.647,
   "e": 31.967,
   "line": "zuul"
  },
  {
   "w": "it's",
   "s": 32.227,
   "e": 32.307,
   "line": "zuul"
  },
  {
   "w": "called",
   "s": 32.307,
   "e": 32.447,
   "line": "zuul"
  },
  {
   "w": "Zuul.",
   "s": 32.447,
   "e": 32.887,
   "line": "zuul"
  },
  {
   "w": "Requests",
   "s": 33.247,
   "e": 33.667,
   "line": "zuul"
  },
  {
   "w": "run",
   "s": 33.667,
   "e": 33.847,
   "line": "zuul"
  },
  {
   "w": "through",
   "s": 33.847,
   "e": 34.067,
   "line": "zuul"
  },
  {
   "w": "filters:",
   "s": 34.067,
   "e": 34.447,
   "line": "zuul"
  },
  {
   "w": "pre,",
   "s": 34.827,
   "e": 35.127,
   "line": "zuul"
  },
  {
   "w": "routing,",
   "s": 35.407,
   "e": 35.727,
   "line": "zuul"
  },
  {
   "w": "post",
   "s": 36.047,
   "e": 36.267,
   "line": "zuul"
  },
  {
   "w": "and",
   "s": 36.267,
   "e": 36.507,
   "line": "zuul"
  },
  {
   "w": "error.",
   "s": 36.507,
   "e": 36.727,
   "line": "zuul"
  },
  {
   "w": "Pre",
   "s": 37.237,
   "e": 37.377,
   "line": "flow"
  },
  {
   "w": "filters",
   "s": 37.377,
   "e": 37.757,
   "line": "flow"
  },
  {
   "w": "check",
   "s": 37.757,
   "e": 38.137,
   "line": "flow"
  },
  {
   "w": "who",
   "s": 38.137,
   "e": 38.337,
   "line": "flow"
  },
  {
   "w": "you",
   "s": 38.337,
   "e": 38.457,
   "line": "flow"
  },
  {
   "w": "are",
   "s": 38.457,
   "e": 38.717,
   "line": "flow"
  },
  {
   "w": "and",
   "s": 38.717,
   "e": 38.897,
   "line": "flow"
  },
  {
   "w": "pick",
   "s": 38.897,
   "e": 39.097,
   "line": "flow"
  },
  {
   "w": "a",
   "s": 39.097,
   "e": 39.197,
   "line": "flow"
  },
  {
   "w": "destination.",
   "s": 39.197,
   "e": 39.777,
   "line": "flow"
  },
  {
   "w": "Routing",
   "s": 40.097,
   "e": 40.677,
   "line": "flow"
  },
  {
   "w": "sends",
   "s": 40.677,
   "e": 40.977,
   "line": "flow"
  },
  {
   "w": "it.",
   "s": 40.977,
   "e": 41.217,
   "line": "flow"
  },
  {
   "w": "Post",
   "s": 41.557,
   "e": 41.817,
   "line": "flow"
  },
  {
   "w": "adds",
   "s": 41.817,
   "e": 42.197,
   "line": "flow"
  },
  {
   "w": "headers",
   "s": 42.197,
   "e": 42.497,
   "line": "flow"
  },
  {
   "w": "and",
   "s": 42.497,
   "e": 42.797,
   "line": "flow"
  },
  {
   "w": "metrics.",
   "s": 42.797,
   "e": 43.077,
   "line": "flow"
  },
  {
   "w": "Filters",
   "s": 43.803,
   "e": 44.183,
   "line": "live"
  },
  {
   "w": "are",
   "s": 44.183,
   "e": 44.403,
   "line": "live"
  },
  {
   "w": "Groovy",
   "s": 44.403,
   "e": 44.823,
   "line": "live"
  },
  {
   "w": "files,",
   "s": 44.823,
   "e": 45.203,
   "line": "live"
  },
  {
   "w": "dropped",
   "s": 45.603,
   "e": 45.843,
   "line": "live"
  },
  {
   "w": "in",
   "s": 45.843,
   "e": 46.063,
   "line": "live"
  },
  {
   "w": "a",
   "s": 46.063,
   "e": 46.123,
   "line": "live"
  },
  {
   "w": "watched",
   "s": 46.123,
   "e": 46.463,
   "line": "live"
  },
  {
   "w": "folder",
   "s": 46.463,
   "e": 46.843,
   "line": "live"
  },
  {
   "w": "and",
   "s": 46.843,
   "e": 47.063,
   "line": "live"
  },
  {
   "w": "compiled",
   "s": 47.063,
   "e": 47.483,
   "line": "live"
  },
  {
   "w": "into",
   "s": 47.483,
   "e": 47.763,
   "line": "live"
  },
  {
   "w": "the",
   "s": 47.763,
   "e": 47.903,
   "line": "live"
  },
  {
   "w": "running",
   "s": 47.903,
   "e": 48.083,
   "line": "live"
  },
  {
   "w": "server.",
   "s": 48.083,
   "e": 48.503,
   "line": "live"
  },
  {
   "w": "No",
   "s": 49.023,
   "e": 49.363,
   "line": "live"
  },
  {
   "w": "redeploy.",
   "s": 49.363,
   "e": 49.863,
   "line": "live"
  },
  {
   "w": "The",
   "s": 50.525,
   "e": 50.605,
   "line": "delay"
  },
  {
   "w": "post's",
   "s": 50.605,
   "e": 51.005,
   "line": "delay"
  },
  {
   "w": "example:",
   "s": 51.005,
   "e": 51.365,
   "line": "delay"
  },
  {
   "w": "delay",
   "s": 51.805,
   "e": 52.125,
   "line": "delay"
  },
  {
   "w": "that",
   "s": 52.125,
   "e": 52.425,
   "line": "delay"
  },
  {
   "w": "device's",
   "s": 52.425,
   "e": 52.965,
   "line": "delay"
  },
  {
   "w": "requests",
   "s": 52.965,
   "e": 53.325,
   "line": "delay"
  },
  {
   "w": "by",
   "s": 53.325,
   "e": 53.705,
   "line": "delay"
  },
  {
   "w": "a",
   "s": 53.705,
   "e": 53.805,
   "line": "delay"
  },
  {
   "w": "random",
   "s": 53.805,
   "e": 54.105,
   "line": "delay"
  },
  {
   "w": "0",
   "s": 54.105,
   "e": 54.645,
   "line": "delay"
  },
  {
   "w": "to",
   "s": 54.645,
   "e": 54.905,
   "line": "delay"
  },
  {
   "w": "20",
   "s": 54.905,
   "e": 55.185,
   "line": "delay"
  },
  {
   "w": "seconds,",
   "s": 55.185,
   "e": 55.485,
   "line": "delay"
  },
  {
   "w": "to",
   "s": 55.485,
   "e": 56.025,
   "line": "delay"
  },
  {
   "w": "spread",
   "s": 56.025,
   "e": 56.305,
   "line": "delay"
  },
  {
   "w": "the",
   "s": 56.305,
   "e": 56.465,
   "line": "delay"
  },
  {
   "w": "load.",
   "s": 56.465,
   "e": 56.665,
   "line": "delay"
  },
  {
   "w": "Another",
   "s": 57.229,
   "e": 57.489,
   "line": "debug"
  },
  {
   "w": "sends",
   "s": 57.489,
   "e": 57.949,
   "line": "debug"
  },
  {
   "w": "chosen",
   "s": 57.949,
   "e": 58.349,
   "line": "debug"
  },
  {
   "w": "devices",
   "s": 58.349,
   "e": 58.709,
   "line": "debug"
  },
  {
   "w": "to",
   "s": 58.709,
   "e": 59.229,
   "line": "debug"
  },
  {
   "w": "an",
   "s": 59.229,
   "e": 59.349,
   "line": "debug"
  },
  {
   "w": "isolated",
   "s": 59.349,
   "e": 59.889,
   "line": "debug"
  },
  {
   "w": "debug",
   "s": 59.889,
   "e": 60.329,
   "line": "debug"
  },
  {
   "w": "cluster,",
   "s": 60.329,
   "e": 60.669,
   "line": "debug"
  },
  {
   "w": "to",
   "s": 60.669,
   "e": 61.409,
   "line": "debug"
  },
  {
   "w": "watch",
   "s": 61.409,
   "e": 61.669,
   "line": "debug"
  },
  {
   "w": "a",
   "s": 61.669,
   "e": 61.809,
   "line": "debug"
  },
  {
   "w": "problem",
   "s": 61.809,
   "e": 62.129,
   "line": "debug"
  },
  {
   "w": "live.",
   "s": 62.129,
   "e": 62.469,
   "line": "debug"
  },
  {
   "w": "The",
   "s": 63.044,
   "e": 63.124,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 63.124,
   "e": 63.484,
   "line": "cost"
  },
  {
   "w": "every",
   "s": 63.664,
   "e": 63.884,
   "line": "cost"
  },
  {
   "w": "request",
   "s": 63.884,
   "e": 64.224,
   "line": "cost"
  },
  {
   "w": "crosses",
   "s": 64.224,
   "e": 64.684,
   "line": "cost"
  },
  {
   "w": "it,",
   "s": 64.684,
   "e": 64.944,
   "line": "cost"
  },
  {
   "w": "so",
   "s": 65.184,
   "e": 65.324,
   "line": "cost"
  },
  {
   "w": "it",
   "s": 65.324,
   "e": 65.424,
   "line": "cost"
  },
  {
   "w": "must",
   "s": 65.424,
   "e": 65.564,
   "line": "cost"
  },
  {
   "w": "stay",
   "s": 65.564,
   "e": 65.824,
   "line": "cost"
  },
  {
   "w": "fast",
   "s": 65.824,
   "e": 66.204,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 66.204,
   "e": 66.364,
   "line": "cost"
  },
  {
   "w": "up.",
   "s": 66.364,
   "e": 66.544,
   "line": "cost"
  },
  {
   "w": "Live",
   "s": 67.044,
   "e": 67.304,
   "line": "cost"
  },
  {
   "w": "changes",
   "s": 67.304,
   "e": 67.684,
   "line": "cost"
  },
  {
   "w": "can",
   "s": 67.684,
   "e": 67.984,
   "line": "cost"
  },
  {
   "w": "break",
   "s": 67.984,
   "e": 68.144,
   "line": "cost"
  },
  {
   "w": "things",
   "s": 68.144,
   "e": 68.544,
   "line": "cost"
  },
  {
   "w": "fast,",
   "s": 68.544,
   "e": 68.724,
   "line": "cost"
  },
  {
   "w": "too.",
   "s": 68.724,
   "e": 69.084,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 69.696,
   "e": 69.816,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 69.816,
   "e": 69.916,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 69.916,
   "e": 70.296,
   "line": "intv"
  },
  {
   "w": "put",
   "s": 70.656,
   "e": 70.876,
   "line": "intv"
  },
  {
   "w": "a",
   "s": 70.876,
   "e": 70.976,
   "line": "intv"
  },
  {
   "w": "gateway",
   "s": 70.976,
   "e": 71.216,
   "line": "intv"
  },
  {
   "w": "at",
   "s": 71.216,
   "e": 71.416,
   "line": "intv"
  },
  {
   "w": "the",
   "s": 71.416,
   "e": 71.496,
   "line": "intv"
  },
  {
   "w": "edge,",
   "s": 71.496,
   "e": 71.776,
   "line": "intv"
  },
  {
   "w": "list",
   "s": 72.016,
   "e": 72.196,
   "line": "intv"
  },
  {
   "w": "its",
   "s": 72.196,
   "e": 72.376,
   "line": "intv"
  },
  {
   "w": "jobs,",
   "s": 72.376,
   "e": 72.796,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 73.136,
   "e": 73.216,
   "line": "intv"
  },
  {
   "w": "keep",
   "s": 73.216,
   "e": 73.396,
   "line": "intv"
  },
  {
   "w": "business",
   "s": 73.396,
   "e": 73.736,
   "line": "intv"
  },
  {
   "w": "logic",
   "s": 73.736,
   "e": 74.176,
   "line": "intv"
  },
  {
   "w": "out.",
   "s": 74.176,
   "e": 74.496,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 75.083,
   "e": 75.203,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 75.203,
   "e": 75.623,
   "line": "turn"
  },
  {
   "w": "login",
   "s": 75.863,
   "e": 76.143,
   "line": "turn"
  },
  {
   "w": "checks,",
   "s": 76.143,
   "e": 76.483,
   "line": "turn"
  },
  {
   "w": "slowing",
   "s": 76.743,
   "e": 77.043,
   "line": "turn"
  },
  {
   "w": "one",
   "s": 77.043,
   "e": 77.323,
   "line": "turn"
  },
  {
   "w": "device,",
   "s": 77.323,
   "e": 77.663,
   "line": "turn"
  },
  {
   "w": "working",
   "s": 77.863,
   "e": 78.063,
   "line": "turn"
  },
  {
   "w": "out",
   "s": 78.063,
   "e": 78.303,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 78.303,
   "e": 78.383,
   "line": "turn"
  },
  {
   "w": "bill.",
   "s": 78.383,
   "e": 78.563,
   "line": "turn"
  },
  {
   "w": "Which",
   "s": 78.983,
   "e": 79.243,
   "line": "turn"
  },
  {
   "w": "belong",
   "s": 79.243,
   "e": 79.583,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 79.583,
   "e": 79.763,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 79.763,
   "e": 79.843,
   "line": "turn"
  },
  {
   "w": "gateway?",
   "s": 79.843,
   "e": 80.123,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 80.503,
   "e": 80.763,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 80.763,
   "e": 80.943,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 80.943,
   "e": 81.043,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 81.043,
   "e": 81.123,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 81.123,
   "e": 81.383,
   "line": "turn"
  }
 ]
};
