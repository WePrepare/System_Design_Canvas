window.VOICE = {
 "total": 89.256,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 3.984,
   "text": "An engineer ships a tiny rule change. Every test passes."
  },
  {
   "id": "hook2",
   "start": 4.234,
   "end": 8.894,
   "text": "Minutes later, sites behind Cloudflare worldwide show 502 Bad Gateway."
  },
  {
   "id": "ask",
   "start": 9.194,
   "end": 12.347,
   "text": "The interviewer asks: how would you roll out security rules?"
  },
  {
   "id": "you",
   "start": 12.547,
   "end": 17.288,
   "text": "You say: attacks move fast, so push every change everywhere, at once. Sounds right."
  },
  {
   "id": "stat",
   "start": 17.588,
   "end": 23.816,
   "text": "Cloudflare did. 99% of changes reached every machine within 2.29 seconds."
  },
  {
   "id": "deploy",
   "start": 24.066,
   "end": 28.745,
   "text": "July 2, 2019. The new rule's regex backtracks enormously."
  },
  {
   "id": "cpu",
   "start": 28.945,
   "end": 32.556,
   "text": "CPU runs out on every core serving web traffic, worldwide."
  },
  {
   "id": "bt",
   "start": 32.806,
   "end": 37.433,
   "text": "Our simplified example: no equals sign, so the engine tries every split."
  },
  {
   "id": "err",
   "start": 37.683,
   "end": 42.995,
   "text": "Every Cloudflare domain returns 502s. Traffic drops a reported 80%."
  },
  {
   "id": "slow",
   "start": 43.195,
   "end": 46.766,
   "text": "Even switching it off is slow. 27 minutes, start to finish."
  },
  {
   "id": "name",
   "start": 47.116,
   "end": 51.485,
   "text": "A blameless postmortem asks why the system let one line do this. Not who."
  },
  {
   "id": "why",
   "start": 51.735,
   "end": 59.569,
   "text": "Cloudflare's list: a CPU guard removed by mistake, a regex engine with no guarantees, tests blind to CPU."
  },
  {
   "id": "stage",
   "start": 59.769,
   "end": 65.028,
   "text": "And rules skipped the stages software takes: staff, a small slice, canaries, everyone."
  },
  {
   "id": "fix",
   "start": 65.278,
   "end": 72.202,
   "text": "So the guard is back, all 3,868 rules were checked by hand, and rules will be staged."
  },
  {
   "id": "cost",
   "start": 72.502,
   "end": 76.64,
   "text": "The cost: slower rule changes. In their words: We're ashamed it happened."
  },
  {
   "id": "intv",
   "start": 76.94,
   "end": 82.013,
   "text": "In your interview: stage rollouts, test for cost, and keep a kill switch people can reach."
  },
  {
   "id": "turn",
   "start": 82.313,
   "end": 87.656,
   "text": "Your turn. There's a live attack, and your fix must ship now. Still stage it? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "An",
   "s": 0.4,
   "e": 0.5,
   "line": "hook1"
  },
  {
   "w": "engineer",
   "s": 0.5,
   "e": 0.8,
   "line": "hook1"
  },
  {
   "w": "ships",
   "s": 0.8,
   "e": 1.22,
   "line": "hook1"
  },
  {
   "w": "a",
   "s": 1.22,
   "e": 1.4,
   "line": "hook1"
  },
  {
   "w": "tiny",
   "s": 1.4,
   "e": 1.62,
   "line": "hook1"
  },
  {
   "w": "rule",
   "s": 1.62,
   "e": 1.86,
   "line": "hook1"
  },
  {
   "w": "change.",
   "s": 1.86,
   "e": 2.22,
   "line": "hook1"
  },
  {
   "w": "Every",
   "s": 2.68,
   "e": 2.94,
   "line": "hook1"
  },
  {
   "w": "test",
   "s": 2.94,
   "e": 3.28,
   "line": "hook1"
  },
  {
   "w": "passes.",
   "s": 3.28,
   "e": 3.64,
   "line": "hook1"
  },
  {
   "w": "Minutes",
   "s": 4.234,
   "e": 4.494,
   "line": "hook2"
  },
  {
   "w": "later,",
   "s": 4.494,
   "e": 4.754,
   "line": "hook2"
  },
  {
   "w": "sites",
   "s": 5.014,
   "e": 5.334,
   "line": "hook2"
  },
  {
   "w": "behind",
   "s": 5.334,
   "e": 5.714,
   "line": "hook2"
  },
  {
   "w": "Cloudflare",
   "s": 5.714,
   "e": 6.314,
   "line": "hook2"
  },
  {
   "w": "worldwide",
   "s": 6.314,
   "e": 6.694,
   "line": "hook2"
  },
  {
   "w": "show",
   "s": 6.694,
   "e": 6.994,
   "line": "hook2"
  },
  {
   "w": "502",
   "s": 6.994,
   "e": 7.734,
   "line": "hook2"
  },
  {
   "w": "Bad",
   "s": 7.734,
   "e": 8.254,
   "line": "hook2"
  },
  {
   "w": "Gateway.",
   "s": 8.254,
   "e": 8.634,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 9.194,
   "e": 9.294,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 9.294,
   "e": 9.814,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 9.814,
   "e": 10.134,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 10.134,
   "e": 10.674,
   "line": "ask"
  },
  {
   "w": "would",
   "s": 10.674,
   "e": 10.814,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 10.814,
   "e": 10.914,
   "line": "ask"
  },
  {
   "w": "roll",
   "s": 10.914,
   "e": 11.114,
   "line": "ask"
  },
  {
   "w": "out",
   "s": 11.114,
   "e": 11.314,
   "line": "ask"
  },
  {
   "w": "security",
   "s": 11.314,
   "e": 11.654,
   "line": "ask"
  },
  {
   "w": "rules?",
   "s": 11.654,
   "e": 12.054,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 12.547,
   "e": 12.667,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 12.667,
   "e": 12.867,
   "line": "you"
  },
  {
   "w": "attacks",
   "s": 13.067,
   "e": 13.267,
   "line": "you"
  },
  {
   "w": "move",
   "s": 13.267,
   "e": 13.667,
   "line": "you"
  },
  {
   "w": "fast,",
   "s": 13.667,
   "e": 14.027,
   "line": "you"
  },
  {
   "w": "so",
   "s": 14.267,
   "e": 14.367,
   "line": "you"
  },
  {
   "w": "push",
   "s": 14.367,
   "e": 14.587,
   "line": "you"
  },
  {
   "w": "every",
   "s": 14.587,
   "e": 14.867,
   "line": "you"
  },
  {
   "w": "change",
   "s": 14.867,
   "e": 15.187,
   "line": "you"
  },
  {
   "w": "everywhere,",
   "s": 15.187,
   "e": 15.567,
   "line": "you"
  },
  {
   "w": "at",
   "s": 15.767,
   "e": 15.817,
   "line": "you"
  },
  {
   "w": "once.",
   "s": 15.807,
   "e": 16.027,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 16.467,
   "e": 16.807,
   "line": "you"
  },
  {
   "w": "right.",
   "s": 16.807,
   "e": 17.087,
   "line": "you"
  },
  {
   "w": "Cloudflare",
   "s": 17.588,
   "e": 18.108,
   "line": "stat"
  },
  {
   "w": "did.",
   "s": 18.108,
   "e": 18.288,
   "line": "stat"
  },
  {
   "w": "99%",
   "s": 18.828,
   "e": 19.368,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 19.828,
   "e": 19.988,
   "line": "stat"
  },
  {
   "w": "changes",
   "s": 19.988,
   "e": 20.408,
   "line": "stat"
  },
  {
   "w": "reached",
   "s": 20.408,
   "e": 21.028,
   "line": "stat"
  },
  {
   "w": "every",
   "s": 21.028,
   "e": 21.348,
   "line": "stat"
  },
  {
   "w": "machine",
   "s": 21.348,
   "e": 21.748,
   "line": "stat"
  },
  {
   "w": "within",
   "s": 21.748,
   "e": 22.048,
   "line": "stat"
  },
  {
   "w": "2.29",
   "s": 22.048,
   "e": 23.048,
   "line": "stat"
  },
  {
   "w": "seconds.",
   "s": 23.048,
   "e": 23.548,
   "line": "stat"
  },
  {
   "w": "July",
   "s": 24.066,
   "e": 24.286,
   "line": "deploy"
  },
  {
   "w": "2,",
   "s": 24.286,
   "e": 24.726,
   "line": "deploy"
  },
  {
   "w": "2019.",
   "s": 25.026,
   "e": 25.566,
   "line": "deploy"
  },
  {
   "w": "The",
   "s": 26.126,
   "e": 26.346,
   "line": "deploy"
  },
  {
   "w": "new",
   "s": 26.346,
   "e": 26.486,
   "line": "deploy"
  },
  {
   "w": "rule's",
   "s": 26.486,
   "e": 26.906,
   "line": "deploy"
  },
  {
   "w": "regex",
   "s": 26.906,
   "e": 27.386,
   "line": "deploy"
  },
  {
   "w": "backtracks",
   "s": 27.386,
   "e": 27.966,
   "line": "deploy"
  },
  {
   "w": "enormously.",
   "s": 27.966,
   "e": 28.146,
   "line": "deploy"
  },
  {
   "w": "CPU",
   "s": 28.945,
   "e": 29.285,
   "line": "cpu"
  },
  {
   "w": "runs",
   "s": 29.285,
   "e": 29.705,
   "line": "cpu"
  },
  {
   "w": "out",
   "s": 29.705,
   "e": 29.905,
   "line": "cpu"
  },
  {
   "w": "on",
   "s": 29.905,
   "e": 30.065,
   "line": "cpu"
  },
  {
   "w": "every",
   "s": 30.065,
   "e": 30.305,
   "line": "cpu"
  },
  {
   "w": "core",
   "s": 30.305,
   "e": 30.585,
   "line": "cpu"
  },
  {
   "w": "serving",
   "s": 30.585,
   "e": 30.885,
   "line": "cpu"
  },
  {
   "w": "web",
   "s": 30.885,
   "e": 31.125,
   "line": "cpu"
  },
  {
   "w": "traffic,",
   "s": 31.125,
   "e": 31.545,
   "line": "cpu"
  },
  {
   "w": "worldwide.",
   "s": 31.825,
   "e": 32.125,
   "line": "cpu"
  },
  {
   "w": "Our",
   "s": 32.806,
   "e": 32.926,
   "line": "bt"
  },
  {
   "w": "simplified",
   "s": 32.926,
   "e": 33.386,
   "line": "bt"
  },
  {
   "w": "example:",
   "s": 33.386,
   "e": 33.906,
   "line": "bt"
  },
  {
   "w": "no",
   "s": 34.386,
   "e": 34.606,
   "line": "bt"
  },
  {
   "w": "equals",
   "s": 34.606,
   "e": 34.926,
   "line": "bt"
  },
  {
   "w": "sign,",
   "s": 34.926,
   "e": 35.346,
   "line": "bt"
  },
  {
   "w": "so",
   "s": 35.626,
   "e": 35.786,
   "line": "bt"
  },
  {
   "w": "the",
   "s": 35.786,
   "e": 35.886,
   "line": "bt"
  },
  {
   "w": "engine",
   "s": 35.886,
   "e": 36.186,
   "line": "bt"
  },
  {
   "w": "tries",
   "s": 36.186,
   "e": 36.546,
   "line": "bt"
  },
  {
   "w": "every",
   "s": 36.546,
   "e": 36.886,
   "line": "bt"
  },
  {
   "w": "split.",
   "s": 36.886,
   "e": 37.126,
   "line": "bt"
  },
  {
   "w": "Every",
   "s": 37.683,
   "e": 37.883,
   "line": "err"
  },
  {
   "w": "Cloudflare",
   "s": 37.883,
   "e": 38.463,
   "line": "err"
  },
  {
   "w": "domain",
   "s": 38.463,
   "e": 38.743,
   "line": "err"
  },
  {
   "w": "returns",
   "s": 38.743,
   "e": 39.223,
   "line": "err"
  },
  {
   "w": "502s.",
   "s": 39.223,
   "e": 40.323,
   "line": "err"
  },
  {
   "w": "Traffic",
   "s": 40.683,
   "e": 41.063,
   "line": "err"
  },
  {
   "w": "drops",
   "s": 41.063,
   "e": 41.463,
   "line": "err"
  },
  {
   "w": "a",
   "s": 41.463,
   "e": 41.623,
   "line": "err"
  },
  {
   "w": "reported",
   "s": 41.623,
   "e": 41.963,
   "line": "err"
  },
  {
   "w": "80%.",
   "s": 41.963,
   "e": 42.663,
   "line": "err"
  },
  {
   "w": "Even",
   "s": 43.195,
   "e": 43.415,
   "line": "slow"
  },
  {
   "w": "switching",
   "s": 43.415,
   "e": 43.775,
   "line": "slow"
  },
  {
   "w": "it",
   "s": 43.775,
   "e": 43.975,
   "line": "slow"
  },
  {
   "w": "off",
   "s": 43.975,
   "e": 44.115,
   "line": "slow"
  },
  {
   "w": "is",
   "s": 44.115,
   "e": 44.275,
   "line": "slow"
  },
  {
   "w": "slow.",
   "s": 44.275,
   "e": 44.555,
   "line": "slow"
  },
  {
   "w": "27",
   "s": 45.055,
   "e": 45.475,
   "line": "slow"
  },
  {
   "w": "minutes,",
   "s": 45.475,
   "e": 45.815,
   "line": "slow"
  },
  {
   "w": "start",
   "s": 45.995,
   "e": 46.155,
   "line": "slow"
  },
  {
   "w": "to",
   "s": 46.155,
   "e": 46.315,
   "line": "slow"
  },
  {
   "w": "finish.",
   "s": 46.315,
   "e": 46.475,
   "line": "slow"
  },
  {
   "w": "A",
   "s": 47.116,
   "e": 47.216,
   "line": "name"
  },
  {
   "w": "blameless",
   "s": 47.216,
   "e": 47.656,
   "line": "name"
  },
  {
   "w": "postmortem",
   "s": 47.656,
   "e": 48.316,
   "line": "name"
  },
  {
   "w": "asks",
   "s": 48.316,
   "e": 48.656,
   "line": "name"
  },
  {
   "w": "why",
   "s": 48.656,
   "e": 48.916,
   "line": "name"
  },
  {
   "w": "the",
   "s": 48.916,
   "e": 49.036,
   "line": "name"
  },
  {
   "w": "system",
   "s": 49.036,
   "e": 49.296,
   "line": "name"
  },
  {
   "w": "let",
   "s": 49.296,
   "e": 49.496,
   "line": "name"
  },
  {
   "w": "one",
   "s": 49.496,
   "e": 49.676,
   "line": "name"
  },
  {
   "w": "line",
   "s": 49.676,
   "e": 49.956,
   "line": "name"
  },
  {
   "w": "do",
   "s": 49.956,
   "e": 50.136,
   "line": "name"
  },
  {
   "w": "this.",
   "s": 50.136,
   "e": 50.396,
   "line": "name"
  },
  {
   "w": "Not",
   "s": 50.776,
   "e": 51.076,
   "line": "name"
  },
  {
   "w": "who.",
   "s": 51.076,
   "e": 51.296,
   "line": "name"
  },
  {
   "w": "Cloudflare's",
   "s": 51.735,
   "e": 52.335,
   "line": "why"
  },
  {
   "w": "list:",
   "s": 52.335,
   "e": 52.555,
   "line": "why"
  },
  {
   "w": "a",
   "s": 53.075,
   "e": 53.235,
   "line": "why"
  },
  {
   "w": "CPU",
   "s": 53.235,
   "e": 53.555,
   "line": "why"
  },
  {
   "w": "guard",
   "s": 53.555,
   "e": 53.975,
   "line": "why"
  },
  {
   "w": "removed",
   "s": 53.975,
   "e": 54.355,
   "line": "why"
  },
  {
   "w": "by",
   "s": 54.355,
   "e": 54.615,
   "line": "why"
  },
  {
   "w": "mistake,",
   "s": 54.615,
   "e": 55.035,
   "line": "why"
  },
  {
   "w": "a",
   "s": 55.495,
   "e": 55.595,
   "line": "why"
  },
  {
   "w": "regex",
   "s": 55.595,
   "e": 56.055,
   "line": "why"
  },
  {
   "w": "engine",
   "s": 56.055,
   "e": 56.375,
   "line": "why"
  },
  {
   "w": "with",
   "s": 56.375,
   "e": 56.615,
   "line": "why"
  },
  {
   "w": "no",
   "s": 56.615,
   "e": 56.855,
   "line": "why"
  },
  {
   "w": "guarantees,",
   "s": 56.855,
   "e": 57.235,
   "line": "why"
  },
  {
   "w": "tests",
   "s": 57.235,
   "e": 58.215,
   "line": "why"
  },
  {
   "w": "blind",
   "s": 58.215,
   "e": 58.535,
   "line": "why"
  },
  {
   "w": "to",
   "s": 58.535,
   "e": 58.815,
   "line": "why"
  },
  {
   "w": "CPU.",
   "s": 58.815,
   "e": 59.115,
   "line": "why"
  },
  {
   "w": "And",
   "s": 59.769,
   "e": 59.889,
   "line": "stage"
  },
  {
   "w": "rules",
   "s": 59.889,
   "e": 60.149,
   "line": "stage"
  },
  {
   "w": "skipped",
   "s": 60.149,
   "e": 60.469,
   "line": "stage"
  },
  {
   "w": "the",
   "s": 60.469,
   "e": 60.649,
   "line": "stage"
  },
  {
   "w": "stages",
   "s": 60.649,
   "e": 61.029,
   "line": "stage"
  },
  {
   "w": "software",
   "s": 61.029,
   "e": 61.369,
   "line": "stage"
  },
  {
   "w": "takes:",
   "s": 61.369,
   "e": 61.869,
   "line": "stage"
  },
  {
   "w": "staff,",
   "s": 62.189,
   "e": 62.669,
   "line": "stage"
  },
  {
   "w": "a",
   "s": 62.969,
   "e": 63.029,
   "line": "stage"
  },
  {
   "w": "small",
   "s": 63.029,
   "e": 63.249,
   "line": "stage"
  },
  {
   "w": "slice,",
   "s": 63.249,
   "e": 63.549,
   "line": "stage"
  },
  {
   "w": "canaries,",
   "s": 63.829,
   "e": 64.249,
   "line": "stage"
  },
  {
   "w": "everyone.",
   "s": 64.449,
   "e": 64.729,
   "line": "stage"
  },
  {
   "w": "So",
   "s": 65.278,
   "e": 65.398,
   "line": "fix"
  },
  {
   "w": "the",
   "s": 65.398,
   "e": 65.518,
   "line": "fix"
  },
  {
   "w": "guard",
   "s": 65.518,
   "e": 65.758,
   "line": "fix"
  },
  {
   "w": "is",
   "s": 65.758,
   "e": 65.938,
   "line": "fix"
  },
  {
   "w": "back,",
   "s": 65.938,
   "e": 66.178,
   "line": "fix"
  },
  {
   "w": "all",
   "s": 66.538,
   "e": 66.718,
   "line": "fix"
  },
  {
   "w": "3,868",
   "s": 66.718,
   "e": 69.118,
   "line": "fix"
  },
  {
   "w": "rules",
   "s": 69.118,
   "e": 69.398,
   "line": "fix"
  },
  {
   "w": "were",
   "s": 69.398,
   "e": 69.618,
   "line": "fix"
  },
  {
   "w": "checked",
   "s": 69.618,
   "e": 69.858,
   "line": "fix"
  },
  {
   "w": "by",
   "s": 69.858,
   "e": 70.078,
   "line": "fix"
  },
  {
   "w": "hand,",
   "s": 70.078,
   "e": 70.458,
   "line": "fix"
  },
  {
   "w": "and",
   "s": 70.718,
   "e": 70.938,
   "line": "fix"
  },
  {
   "w": "rules",
   "s": 70.938,
   "e": 71.218,
   "line": "fix"
  },
  {
   "w": "will",
   "s": 71.218,
   "e": 71.458,
   "line": "fix"
  },
  {
   "w": "be",
   "s": 71.458,
   "e": 71.578,
   "line": "fix"
  },
  {
   "w": "staged.",
   "s": 71.578,
   "e": 71.878,
   "line": "fix"
  },
  {
   "w": "The",
   "s": 72.502,
   "e": 72.582,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 72.582,
   "e": 72.942,
   "line": "cost"
  },
  {
   "w": "slower",
   "s": 73.082,
   "e": 73.322,
   "line": "cost"
  },
  {
   "w": "rule",
   "s": 73.322,
   "e": 73.622,
   "line": "cost"
  },
  {
   "w": "changes.",
   "s": 73.622,
   "e": 74.082,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 74.722,
   "e": 74.822,
   "line": "cost"
  },
  {
   "w": "their",
   "s": 74.822,
   "e": 74.982,
   "line": "cost"
  },
  {
   "w": "words:",
   "s": 74.982,
   "e": 75.242,
   "line": "cost"
  },
  {
   "w": "We're",
   "s": 75.522,
   "e": 75.682,
   "line": "cost"
  },
  {
   "w": "ashamed",
   "s": 75.682,
   "e": 75.942,
   "line": "cost"
  },
  {
   "w": "it",
   "s": 75.942,
   "e": 76.162,
   "line": "cost"
  },
  {
   "w": "happened.",
   "s": 76.162,
   "e": 76.382,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 76.94,
   "e": 77.06,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 77.06,
   "e": 77.16,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 77.16,
   "e": 77.52,
   "line": "intv"
  },
  {
   "w": "stage",
   "s": 77.9,
   "e": 78.24,
   "line": "intv"
  },
  {
   "w": "rollouts,",
   "s": 78.24,
   "e": 78.74,
   "line": "intv"
  },
  {
   "w": "test",
   "s": 78.74,
   "e": 79.2,
   "line": "intv"
  },
  {
   "w": "for",
   "s": 79.2,
   "e": 79.36,
   "line": "intv"
  },
  {
   "w": "cost,",
   "s": 79.36,
   "e": 79.72,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 79.96,
   "e": 80.08,
   "line": "intv"
  },
  {
   "w": "keep",
   "s": 80.08,
   "e": 80.26,
   "line": "intv"
  },
  {
   "w": "a",
   "s": 80.26,
   "e": 80.38,
   "line": "intv"
  },
  {
   "w": "kill",
   "s": 80.38,
   "e": 80.64,
   "line": "intv"
  },
  {
   "w": "switch",
   "s": 80.64,
   "e": 80.88,
   "line": "intv"
  },
  {
   "w": "people",
   "s": 80.88,
   "e": 81.32,
   "line": "intv"
  },
  {
   "w": "can",
   "s": 81.32,
   "e": 81.56,
   "line": "intv"
  },
  {
   "w": "reach.",
   "s": 81.56,
   "e": 81.76,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 82.313,
   "e": 82.433,
   "line": "turn"
  },
  {
   "w": "turn.",
   "s": 82.433,
   "e": 82.793,
   "line": "turn"
  },
  {
   "w": "There's",
   "s": 83.033,
   "e": 83.213,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 83.213,
   "e": 83.273,
   "line": "turn"
  },
  {
   "w": "live",
   "s": 83.273,
   "e": 83.433,
   "line": "turn"
  },
  {
   "w": "attack,",
   "s": 83.433,
   "e": 83.793,
   "line": "turn"
  },
  {
   "w": "and",
   "s": 83.973,
   "e": 84.033,
   "line": "turn"
  },
  {
   "w": "your",
   "s": 84.033,
   "e": 84.133,
   "line": "turn"
  },
  {
   "w": "fix",
   "s": 84.133,
   "e": 84.373,
   "line": "turn"
  },
  {
   "w": "must",
   "s": 84.373,
   "e": 84.593,
   "line": "turn"
  },
  {
   "w": "ship",
   "s": 84.593,
   "e": 84.853,
   "line": "turn"
  },
  {
   "w": "now.",
   "s": 84.853,
   "e": 85.073,
   "line": "turn"
  },
  {
   "w": "Still",
   "s": 85.473,
   "e": 85.773,
   "line": "turn"
  },
  {
   "w": "stage",
   "s": 85.773,
   "e": 86.073,
   "line": "turn"
  },
  {
   "w": "it?",
   "s": 86.073,
   "e": 86.273,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 86.593,
   "e": 86.753,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 86.753,
   "e": 86.893,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 86.893,
   "e": 86.993,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 86.993,
   "e": 87.053,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 87.053,
   "e": 87.313,
   "line": "turn"
  }
 ]
};
