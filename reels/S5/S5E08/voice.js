window.VOICE = {
 "total": 86.717,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 4.753,
   "text": "Your dashboard: 400 graphs, all green. But users say the app is slow."
  },
  {
   "id": "ask",
   "start": 5.053,
   "end": 7.459,
   "text": "The interviewer asks: how would you monitor this?"
  },
  {
   "id": "you",
   "start": 7.709,
   "end": 12.122,
   "text": "You say: graph everything, alert on anything unusual, report the average."
  },
  {
   "id": "slip",
   "start": 12.372,
   "end": 14.227,
   "text": "Sounds thorough. Here's where it slips."
  },
  {
   "id": "many",
   "start": 14.627,
   "end": 19.311,
   "text": "Google's SRE book warns: too many indicators drown out the ones that matter."
  },
  {
   "id": "avg",
   "start": 19.611,
   "end": 24.884,
   "text": "An average hides the slow tail. The 99th percentile shows a plausible worst case."
  },
  {
   "id": "page",
   "start": 25.184,
   "end": 29.56,
   "text": "Page too often, and people skim or ignore alerts, even the real one."
  },
  {
   "id": "name",
   "start": 29.96,
   "end": 32.587,
   "text": "The fix: pick a few promises, and measure them well."
  },
  {
   "id": "defs",
   "start": 32.887,
   "end": 38.391,
   "text": "SLI: what you measure. SLO: the target. SLA: the contract, with consequences."
  },
  {
   "id": "gold",
   "start": 38.691,
   "end": 42.95,
   "text": "Watch four golden signals: latency, traffic, errors, saturation."
  },
  {
   "id": "sym",
   "start": 43.25,
   "end": 46.76,
   "text": "Page on symptoms users feel. Keep causes for debugging."
  },
  {
   "id": "gce",
   "start": 47.11,
   "end": 55.487,
   "text": "Google Compute Engine's target: 99.95 percent available. Over 30 days, that's 21.6 minutes down."
  },
  {
   "id": "chub1",
   "start": 55.887,
   "end": 60.887,
   "text": "Google's global Chubby almost never failed, so teams built on it assuming it never would."
  },
  {
   "id": "chub2",
   "start": 61.137,
   "end": 66.843,
   "text": "If a quarter passes without a real failure below target, SRE stages a controlled outage."
  },
  {
   "id": "cost",
   "start": 67.243,
   "end": 72.267,
   "text": "The cost: too few signals can miss real behavior. And planned outages still disrupt."
  },
  {
   "id": "iyi",
   "start": 72.617,
   "end": 79.137,
   "text": "In your interview: a few SLIs, an SLO for each. Page on symptoms. Percentiles, not averages."
  },
  {
   "id": "turn",
   "start": 79.487,
   "end": 85.317,
   "text": "Your turn: the average is fine, but p99 doubled. Page someone? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Your",
   "s": 0.4,
   "e": 0.5,
   "line": "hook"
  },
  {
   "w": "dashboard:",
   "s": 0.5,
   "e": 0.92,
   "line": "hook"
  },
  {
   "w": "400",
   "s": 1.2,
   "e": 1.54,
   "line": "hook"
  },
  {
   "w": "graphs,",
   "s": 1.54,
   "e": 1.98,
   "line": "hook"
  },
  {
   "w": "all",
   "s": 2.24,
   "e": 2.34,
   "line": "hook"
  },
  {
   "w": "green.",
   "s": 2.34,
   "e": 2.66,
   "line": "hook"
  },
  {
   "w": "But",
   "s": 3.06,
   "e": 3.26,
   "line": "hook"
  },
  {
   "w": "users",
   "s": 3.26,
   "e": 3.48,
   "line": "hook"
  },
  {
   "w": "say",
   "s": 3.48,
   "e": 3.78,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 3.78,
   "e": 3.88,
   "line": "hook"
  },
  {
   "w": "app",
   "s": 3.88,
   "e": 4.12,
   "line": "hook"
  },
  {
   "w": "is",
   "s": 4.12,
   "e": 4.26,
   "line": "hook"
  },
  {
   "w": "slow.",
   "s": 4.26,
   "e": 4.52,
   "line": "hook"
  },
  {
   "w": "The",
   "s": 5.053,
   "e": 5.153,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 5.153,
   "e": 5.613,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 5.613,
   "e": 5.933,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 5.933,
   "e": 6.433,
   "line": "ask"
  },
  {
   "w": "would",
   "s": 6.433,
   "e": 6.573,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 6.573,
   "e": 6.653,
   "line": "ask"
  },
  {
   "w": "monitor",
   "s": 6.653,
   "e": 6.933,
   "line": "ask"
  },
  {
   "w": "this?",
   "s": 6.933,
   "e": 7.213,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 7.709,
   "e": 7.809,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 7.809,
   "e": 8.069,
   "line": "you"
  },
  {
   "w": "graph",
   "s": 8.329,
   "e": 8.569,
   "line": "you"
  },
  {
   "w": "everything,",
   "s": 8.569,
   "e": 9.029,
   "line": "you"
  },
  {
   "w": "alert",
   "s": 9.469,
   "e": 9.749,
   "line": "you"
  },
  {
   "w": "on",
   "s": 9.749,
   "e": 9.969,
   "line": "you"
  },
  {
   "w": "anything",
   "s": 9.969,
   "e": 10.209,
   "line": "you"
  },
  {
   "w": "unusual,",
   "s": 10.209,
   "e": 10.789,
   "line": "you"
  },
  {
   "w": "report",
   "s": 11.089,
   "e": 11.309,
   "line": "you"
  },
  {
   "w": "the",
   "s": 11.309,
   "e": 11.509,
   "line": "you"
  },
  {
   "w": "average.",
   "s": 11.509,
   "e": 11.769,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 12.372,
   "e": 12.592,
   "line": "slip"
  },
  {
   "w": "thorough.",
   "s": 12.592,
   "e": 13.092,
   "line": "slip"
  },
  {
   "w": "Here's",
   "s": 13.252,
   "e": 13.552,
   "line": "slip"
  },
  {
   "w": "where",
   "s": 13.552,
   "e": 13.652,
   "line": "slip"
  },
  {
   "w": "it",
   "s": 13.652,
   "e": 13.732,
   "line": "slip"
  },
  {
   "w": "slips.",
   "s": 13.732,
   "e": 13.892,
   "line": "slip"
  },
  {
   "w": "Google's",
   "s": 14.627,
   "e": 15.067,
   "line": "many"
  },
  {
   "w": "SRE",
   "s": 15.067,
   "e": 15.667,
   "line": "many"
  },
  {
   "w": "book",
   "s": 15.667,
   "e": 16.087,
   "line": "many"
  },
  {
   "w": "warns:",
   "s": 16.087,
   "e": 16.587,
   "line": "many"
  },
  {
   "w": "too",
   "s": 16.687,
   "e": 17.087,
   "line": "many"
  },
  {
   "w": "many",
   "s": 17.087,
   "e": 17.247,
   "line": "many"
  },
  {
   "w": "indicators",
   "s": 17.247,
   "e": 17.707,
   "line": "many"
  },
  {
   "w": "drown",
   "s": 17.707,
   "e": 18.147,
   "line": "many"
  },
  {
   "w": "out",
   "s": 18.147,
   "e": 18.327,
   "line": "many"
  },
  {
   "w": "the",
   "s": 18.327,
   "e": 18.467,
   "line": "many"
  },
  {
   "w": "ones",
   "s": 18.467,
   "e": 18.647,
   "line": "many"
  },
  {
   "w": "that",
   "s": 18.647,
   "e": 18.867,
   "line": "many"
  },
  {
   "w": "matter.",
   "s": 18.867,
   "e": 19.127,
   "line": "many"
  },
  {
   "w": "An",
   "s": 19.611,
   "e": 19.711,
   "line": "avg"
  },
  {
   "w": "average",
   "s": 19.711,
   "e": 20.051,
   "line": "avg"
  },
  {
   "w": "hides",
   "s": 20.051,
   "e": 20.471,
   "line": "avg"
  },
  {
   "w": "the",
   "s": 20.471,
   "e": 20.691,
   "line": "avg"
  },
  {
   "w": "slow",
   "s": 20.691,
   "e": 20.931,
   "line": "avg"
  },
  {
   "w": "tail.",
   "s": 20.931,
   "e": 21.271,
   "line": "avg"
  },
  {
   "w": "The",
   "s": 21.791,
   "e": 21.871,
   "line": "avg"
  },
  {
   "w": "99th",
   "s": 21.871,
   "e": 22.491,
   "line": "avg"
  },
  {
   "w": "percentile",
   "s": 22.491,
   "e": 23.091,
   "line": "avg"
  },
  {
   "w": "shows",
   "s": 23.091,
   "e": 23.331,
   "line": "avg"
  },
  {
   "w": "a",
   "s": 23.331,
   "e": 23.571,
   "line": "avg"
  },
  {
   "w": "plausible",
   "s": 23.571,
   "e": 23.991,
   "line": "avg"
  },
  {
   "w": "worst",
   "s": 23.991,
   "e": 24.331,
   "line": "avg"
  },
  {
   "w": "case.",
   "s": 24.331,
   "e": 24.611,
   "line": "avg"
  },
  {
   "w": "Page",
   "s": 25.184,
   "e": 25.384,
   "line": "page"
  },
  {
   "w": "too",
   "s": 25.384,
   "e": 25.704,
   "line": "page"
  },
  {
   "w": "often,",
   "s": 25.704,
   "e": 26.064,
   "line": "page"
  },
  {
   "w": "and",
   "s": 26.484,
   "e": 26.584,
   "line": "page"
  },
  {
   "w": "people",
   "s": 26.584,
   "e": 26.864,
   "line": "page"
  },
  {
   "w": "skim",
   "s": 26.864,
   "e": 27.344,
   "line": "page"
  },
  {
   "w": "or",
   "s": 27.344,
   "e": 27.544,
   "line": "page"
  },
  {
   "w": "ignore",
   "s": 27.544,
   "e": 27.884,
   "line": "page"
  },
  {
   "w": "alerts,",
   "s": 27.884,
   "e": 28.364,
   "line": "page"
  },
  {
   "w": "even",
   "s": 28.604,
   "e": 28.804,
   "line": "page"
  },
  {
   "w": "the",
   "s": 28.804,
   "e": 28.964,
   "line": "page"
  },
  {
   "w": "real",
   "s": 28.964,
   "e": 29.204,
   "line": "page"
  },
  {
   "w": "one.",
   "s": 29.204,
   "e": 29.404,
   "line": "page"
  },
  {
   "w": "The",
   "s": 29.96,
   "e": 30.06,
   "line": "name"
  },
  {
   "w": "fix:",
   "s": 30.06,
   "e": 30.32,
   "line": "name"
  },
  {
   "w": "pick",
   "s": 30.6,
   "e": 30.74,
   "line": "name"
  },
  {
   "w": "a",
   "s": 30.74,
   "e": 30.86,
   "line": "name"
  },
  {
   "w": "few",
   "s": 30.86,
   "e": 30.98,
   "line": "name"
  },
  {
   "w": "promises,",
   "s": 30.98,
   "e": 31.38,
   "line": "name"
  },
  {
   "w": "and",
   "s": 31.72,
   "e": 31.78,
   "line": "name"
  },
  {
   "w": "measure",
   "s": 31.78,
   "e": 31.98,
   "line": "name"
  },
  {
   "w": "them",
   "s": 31.98,
   "e": 32.22,
   "line": "name"
  },
  {
   "w": "well.",
   "s": 32.22,
   "e": 32.4,
   "line": "name"
  },
  {
   "w": "SLI:",
   "s": 32.887,
   "e": 33.447,
   "line": "defs"
  },
  {
   "w": "what",
   "s": 33.587,
   "e": 33.667,
   "line": "defs"
  },
  {
   "w": "you",
   "s": 33.667,
   "e": 33.787,
   "line": "defs"
  },
  {
   "w": "measure.",
   "s": 33.787,
   "e": 34.047,
   "line": "defs"
  },
  {
   "w": "SLO:",
   "s": 34.507,
   "e": 34.967,
   "line": "defs"
  },
  {
   "w": "the",
   "s": 35.147,
   "e": 35.207,
   "line": "defs"
  },
  {
   "w": "target.",
   "s": 35.207,
   "e": 35.567,
   "line": "defs"
  },
  {
   "w": "SLA:",
   "s": 35.987,
   "e": 36.507,
   "line": "defs"
  },
  {
   "w": "the",
   "s": 36.687,
   "e": 36.747,
   "line": "defs"
  },
  {
   "w": "contract,",
   "s": 36.747,
   "e": 37.167,
   "line": "defs"
  },
  {
   "w": "with",
   "s": 37.367,
   "e": 37.447,
   "line": "defs"
  },
  {
   "w": "consequences.",
   "s": 37.447,
   "e": 37.827,
   "line": "defs"
  },
  {
   "w": "Watch",
   "s": 38.691,
   "e": 38.891,
   "line": "gold"
  },
  {
   "w": "four",
   "s": 38.891,
   "e": 39.171,
   "line": "gold"
  },
  {
   "w": "golden",
   "s": 39.171,
   "e": 39.451,
   "line": "gold"
  },
  {
   "w": "signals:",
   "s": 39.451,
   "e": 39.931,
   "line": "gold"
  },
  {
   "w": "latency,",
   "s": 40.311,
   "e": 40.551,
   "line": "gold"
  },
  {
   "w": "traffic,",
   "s": 40.551,
   "e": 41.531,
   "line": "gold"
  },
  {
   "w": "errors,",
   "s": 41.671,
   "e": 41.911,
   "line": "gold"
  },
  {
   "w": "saturation.",
   "s": 42.111,
   "e": 42.451,
   "line": "gold"
  },
  {
   "w": "Page",
   "s": 43.25,
   "e": 43.47,
   "line": "sym"
  },
  {
   "w": "on",
   "s": 43.47,
   "e": 43.73,
   "line": "sym"
  },
  {
   "w": "symptoms",
   "s": 43.73,
   "e": 44.03,
   "line": "sym"
  },
  {
   "w": "users",
   "s": 44.03,
   "e": 44.43,
   "line": "sym"
  },
  {
   "w": "feel.",
   "s": 44.43,
   "e": 44.79,
   "line": "sym"
  },
  {
   "w": "Keep",
   "s": 45.23,
   "e": 45.41,
   "line": "sym"
  },
  {
   "w": "causes",
   "s": 45.41,
   "e": 45.81,
   "line": "sym"
  },
  {
   "w": "for",
   "s": 45.81,
   "e": 46.09,
   "line": "sym"
  },
  {
   "w": "debugging.",
   "s": 46.09,
   "e": 46.39,
   "line": "sym"
  },
  {
   "w": "Google",
   "s": 47.11,
   "e": 47.31,
   "line": "gce"
  },
  {
   "w": "Compute",
   "s": 47.31,
   "e": 47.85,
   "line": "gce"
  },
  {
   "w": "Engine's",
   "s": 47.85,
   "e": 48.33,
   "line": "gce"
  },
  {
   "w": "target:",
   "s": 48.33,
   "e": 48.69,
   "line": "gce"
  },
  {
   "w": "99.95",
   "s": 48.69,
   "e": 50.33,
   "line": "gce"
  },
  {
   "w": "percent",
   "s": 50.33,
   "e": 51.07,
   "line": "gce"
  },
  {
   "w": "available.",
   "s": 51.07,
   "e": 51.49,
   "line": "gce"
  },
  {
   "w": "Over",
   "s": 52.13,
   "e": 52.31,
   "line": "gce"
  },
  {
   "w": "30",
   "s": 52.31,
   "e": 52.65,
   "line": "gce"
  },
  {
   "w": "days,",
   "s": 52.65,
   "e": 53.05,
   "line": "gce"
  },
  {
   "w": "that's",
   "s": 53.33,
   "e": 53.59,
   "line": "gce"
  },
  {
   "w": "21.6",
   "s": 53.59,
   "e": 54.61,
   "line": "gce"
  },
  {
   "w": "minutes",
   "s": 54.61,
   "e": 54.87,
   "line": "gce"
  },
  {
   "w": "down.",
   "s": 54.87,
   "e": 55.27,
   "line": "gce"
  },
  {
   "w": "Google's",
   "s": 55.887,
   "e": 56.267,
   "line": "chub1"
  },
  {
   "w": "global",
   "s": 56.267,
   "e": 56.547,
   "line": "chub1"
  },
  {
   "w": "Chubby",
   "s": 56.547,
   "e": 56.967,
   "line": "chub1"
  },
  {
   "w": "almost",
   "s": 56.967,
   "e": 57.307,
   "line": "chub1"
  },
  {
   "w": "never",
   "s": 57.307,
   "e": 57.667,
   "line": "chub1"
  },
  {
   "w": "failed,",
   "s": 57.667,
   "e": 58.127,
   "line": "chub1"
  },
  {
   "w": "so",
   "s": 58.487,
   "e": 58.687,
   "line": "chub1"
  },
  {
   "w": "teams",
   "s": 58.687,
   "e": 59.067,
   "line": "chub1"
  },
  {
   "w": "built",
   "s": 59.067,
   "e": 59.307,
   "line": "chub1"
  },
  {
   "w": "on",
   "s": 59.307,
   "e": 59.507,
   "line": "chub1"
  },
  {
   "w": "it",
   "s": 59.507,
   "e": 59.627,
   "line": "chub1"
  },
  {
   "w": "assuming",
   "s": 59.627,
   "e": 59.987,
   "line": "chub1"
  },
  {
   "w": "it",
   "s": 59.987,
   "e": 60.247,
   "line": "chub1"
  },
  {
   "w": "never",
   "s": 60.247,
   "e": 60.467,
   "line": "chub1"
  },
  {
   "w": "would.",
   "s": 60.467,
   "e": 60.707,
   "line": "chub1"
  },
  {
   "w": "If",
   "s": 61.137,
   "e": 61.237,
   "line": "chub2"
  },
  {
   "w": "a",
   "s": 61.237,
   "e": 61.317,
   "line": "chub2"
  },
  {
   "w": "quarter",
   "s": 61.317,
   "e": 61.517,
   "line": "chub2"
  },
  {
   "w": "passes",
   "s": 61.517,
   "e": 61.957,
   "line": "chub2"
  },
  {
   "w": "without",
   "s": 61.957,
   "e": 62.317,
   "line": "chub2"
  },
  {
   "w": "a",
   "s": 62.317,
   "e": 62.477,
   "line": "chub2"
  },
  {
   "w": "real",
   "s": 62.477,
   "e": 62.697,
   "line": "chub2"
  },
  {
   "w": "failure",
   "s": 62.697,
   "e": 63.177,
   "line": "chub2"
  },
  {
   "w": "below",
   "s": 63.177,
   "e": 63.417,
   "line": "chub2"
  },
  {
   "w": "target,",
   "s": 63.417,
   "e": 63.897,
   "line": "chub2"
  },
  {
   "w": "SRE",
   "s": 64.397,
   "e": 64.897,
   "line": "chub2"
  },
  {
   "w": "stages",
   "s": 64.897,
   "e": 65.557,
   "line": "chub2"
  },
  {
   "w": "a",
   "s": 65.557,
   "e": 65.797,
   "line": "chub2"
  },
  {
   "w": "controlled",
   "s": 65.797,
   "e": 66.197,
   "line": "chub2"
  },
  {
   "w": "outage.",
   "s": 66.197,
   "e": 66.697,
   "line": "chub2"
  },
  {
   "w": "The",
   "s": 67.243,
   "e": 67.323,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 67.323,
   "e": 67.703,
   "line": "cost"
  },
  {
   "w": "too",
   "s": 67.963,
   "e": 68.143,
   "line": "cost"
  },
  {
   "w": "few",
   "s": 68.143,
   "e": 68.343,
   "line": "cost"
  },
  {
   "w": "signals",
   "s": 68.343,
   "e": 68.703,
   "line": "cost"
  },
  {
   "w": "can",
   "s": 68.703,
   "e": 68.963,
   "line": "cost"
  },
  {
   "w": "miss",
   "s": 68.963,
   "e": 69.143,
   "line": "cost"
  },
  {
   "w": "real",
   "s": 69.143,
   "e": 69.423,
   "line": "cost"
  },
  {
   "w": "behavior.",
   "s": 69.423,
   "e": 69.863,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 70.243,
   "e": 70.503,
   "line": "cost"
  },
  {
   "w": "planned",
   "s": 70.503,
   "e": 70.763,
   "line": "cost"
  },
  {
   "w": "outages",
   "s": 70.763,
   "e": 71.243,
   "line": "cost"
  },
  {
   "w": "still",
   "s": 71.243,
   "e": 71.583,
   "line": "cost"
  },
  {
   "w": "disrupt.",
   "s": 71.583,
   "e": 71.943,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 72.617,
   "e": 72.717,
   "line": "iyi"
  },
  {
   "w": "your",
   "s": 72.717,
   "e": 72.817,
   "line": "iyi"
  },
  {
   "w": "interview:",
   "s": 72.817,
   "e": 73.157,
   "line": "iyi"
  },
  {
   "w": "a",
   "s": 73.437,
   "e": 73.487,
   "line": "iyi"
  },
  {
   "w": "few",
   "s": 73.477,
   "e": 73.617,
   "line": "iyi"
  },
  {
   "w": "SLIs,",
   "s": 73.617,
   "e": 74.237,
   "line": "iyi"
  },
  {
   "w": "an",
   "s": 74.377,
   "e": 74.457,
   "line": "iyi"
  },
  {
   "w": "SLO",
   "s": 74.457,
   "e": 74.897,
   "line": "iyi"
  },
  {
   "w": "for",
   "s": 74.897,
   "e": 75.177,
   "line": "iyi"
  },
  {
   "w": "each.",
   "s": 75.177,
   "e": 75.457,
   "line": "iyi"
  },
  {
   "w": "Page",
   "s": 75.897,
   "e": 76.177,
   "line": "iyi"
  },
  {
   "w": "on",
   "s": 76.177,
   "e": 76.457,
   "line": "iyi"
  },
  {
   "w": "symptoms.",
   "s": 76.457,
   "e": 76.817,
   "line": "iyi"
  },
  {
   "w": "Percentiles,",
   "s": 77.497,
   "e": 78.057,
   "line": "iyi"
  },
  {
   "w": "not",
   "s": 78.237,
   "e": 78.337,
   "line": "iyi"
  },
  {
   "w": "averages.",
   "s": 78.337,
   "e": 78.717,
   "line": "iyi"
  },
  {
   "w": "Your",
   "s": 79.487,
   "e": 79.607,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 79.607,
   "e": 80.007,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 80.167,
   "e": 80.267,
   "line": "turn"
  },
  {
   "w": "average",
   "s": 80.267,
   "e": 80.607,
   "line": "turn"
  },
  {
   "w": "is",
   "s": 80.607,
   "e": 80.847,
   "line": "turn"
  },
  {
   "w": "fine,",
   "s": 80.847,
   "e": 81.147,
   "line": "turn"
  },
  {
   "w": "but",
   "s": 81.287,
   "e": 81.367,
   "line": "turn"
  },
  {
   "w": "p99",
   "s": 81.367,
   "e": 82.067,
   "line": "turn"
  },
  {
   "w": "doubled.",
   "s": 82.067,
   "e": 82.507,
   "line": "turn"
  },
  {
   "w": "Page",
   "s": 83.007,
   "e": 83.367,
   "line": "turn"
  },
  {
   "w": "someone?",
   "s": 83.367,
   "e": 83.747,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 84.267,
   "e": 84.367,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 84.367,
   "e": 84.527,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 84.527,
   "e": 84.627,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 84.627,
   "e": 84.687,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 84.687,
   "e": 84.947,
   "line": "turn"
  }
 ]
};
