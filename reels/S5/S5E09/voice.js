window.VOICE = {
 "total": 89.109,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 5.663,
   "text": "Fire stations run drills. Nobody waits for a real fire to learn the hose is too short."
  },
  {
   "id": "hook2",
   "start": 5.963,
   "end": 10.519,
   "text": "Many teams learn how their system fails in a real outage, with customers watching."
  },
  {
   "id": "ask",
   "start": 10.839,
   "end": 14.062,
   "text": "Your interviewer asks: how do you know your system is resilient?"
  },
  {
   "id": "you",
   "start": 14.312,
   "end": 18.344,
   "text": "You say: we test in staging, we monitor, and we fix outages fast."
  },
  {
   "id": "break1",
   "start": 18.664,
   "end": 23.646,
   "text": "But even when every service works, their interactions can cause unpredictable outcomes."
  },
  {
   "id": "break2",
   "start": 23.896,
   "end": 30.254,
   "text": "Retry storms. Bad fallbacks. Cascading failures. And systems behave differently under real traffic."
  },
  {
   "id": "name",
   "start": 30.574,
   "end": 35.671,
   "text": "This is chaos engineering: break things on purpose, before customers find the weakness."
  },
  {
   "id": "s1",
   "start": 35.971,
   "end": 39.448,
   "text": "First, define steady state: throughput, error rate, latency."
  },
  {
   "id": "s2",
   "start": 39.698,
   "end": 42.929,
   "text": "Predict it holds in a control group and an experiment group."
  },
  {
   "id": "s3",
   "start": 43.179,
   "end": 47.374,
   "text": "Then inject a real fault: a server crash, a cut link, a traffic spike."
  },
  {
   "id": "s4",
   "start": 47.624,
   "end": 50.076,
   "text": "If the two groups split, you've found a weakness."
  },
  {
   "id": "nflx",
   "start": 50.396,
   "end": 58.422,
   "text": "Netflix's Chaos Monkey randomly terminates instances and containers in production, so engineers build resilient services."
  },
  {
   "id": "zom1",
   "start": 58.742,
   "end": 64.75,
   "text": "Zomato's New Year's Eve prep rested on chaos tests: slow upstreams, injected cache misses."
  },
  {
   "id": "zom2",
   "start": 65.0,
   "end": 71.08,
   "text": "Plus 14,000 minutes of benchmarking across 100-plus services, without a single service outage."
  },
  {
   "id": "cost",
   "start": 71.4,
   "end": 74.935,
   "text": "The cost: some real risk. So keep the blast radius small."
  },
  {
   "id": "iyi",
   "start": 75.255,
   "end": 81.607,
   "text": "In your interview: name steady-state metrics, pick an experiment, start small with an abort switch, and automate."
  },
  {
   "id": "turn1",
   "start": 81.927,
   "end": 86.227,
   "text": "Your turn. You drop a cache, and latency climbs. Did the experiment fail?"
  },
  {
   "id": "turn2",
   "start": 86.477,
   "end": 87.609,
   "text": "Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Fire",
   "s": 0.4,
   "e": 0.6,
   "line": "hook"
  },
  {
   "w": "stations",
   "s": 0.6,
   "e": 1.08,
   "line": "hook"
  },
  {
   "w": "run",
   "s": 1.08,
   "e": 1.44,
   "line": "hook"
  },
  {
   "w": "drills.",
   "s": 1.44,
   "e": 1.82,
   "line": "hook"
  },
  {
   "w": "Nobody",
   "s": 2.4,
   "e": 2.64,
   "line": "hook"
  },
  {
   "w": "waits",
   "s": 2.64,
   "e": 3.04,
   "line": "hook"
  },
  {
   "w": "for",
   "s": 3.04,
   "e": 3.26,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 3.26,
   "e": 3.38,
   "line": "hook"
  },
  {
   "w": "real",
   "s": 3.38,
   "e": 3.56,
   "line": "hook"
  },
  {
   "w": "fire",
   "s": 3.56,
   "e": 3.9,
   "line": "hook"
  },
  {
   "w": "to",
   "s": 3.9,
   "e": 4.16,
   "line": "hook"
  },
  {
   "w": "learn",
   "s": 4.16,
   "e": 4.34,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 4.34,
   "e": 4.48,
   "line": "hook"
  },
  {
   "w": "hose",
   "s": 4.48,
   "e": 4.72,
   "line": "hook"
  },
  {
   "w": "is",
   "s": 4.72,
   "e": 4.94,
   "line": "hook"
  },
  {
   "w": "too",
   "s": 4.94,
   "e": 5.16,
   "line": "hook"
  },
  {
   "w": "short.",
   "s": 5.16,
   "e": 5.44,
   "line": "hook"
  },
  {
   "w": "Many",
   "s": 5.963,
   "e": 6.143,
   "line": "hook2"
  },
  {
   "w": "teams",
   "s": 6.143,
   "e": 6.423,
   "line": "hook2"
  },
  {
   "w": "learn",
   "s": 6.423,
   "e": 6.763,
   "line": "hook2"
  },
  {
   "w": "how",
   "s": 6.763,
   "e": 6.983,
   "line": "hook2"
  },
  {
   "w": "their",
   "s": 6.983,
   "e": 7.143,
   "line": "hook2"
  },
  {
   "w": "system",
   "s": 7.143,
   "e": 7.403,
   "line": "hook2"
  },
  {
   "w": "fails",
   "s": 7.403,
   "e": 7.763,
   "line": "hook2"
  },
  {
   "w": "in",
   "s": 7.763,
   "e": 8.003,
   "line": "hook2"
  },
  {
   "w": "a",
   "s": 8.003,
   "e": 8.103,
   "line": "hook2"
  },
  {
   "w": "real",
   "s": 8.103,
   "e": 8.343,
   "line": "hook2"
  },
  {
   "w": "outage,",
   "s": 8.343,
   "e": 8.863,
   "line": "hook2"
  },
  {
   "w": "with",
   "s": 9.203,
   "e": 9.343,
   "line": "hook2"
  },
  {
   "w": "customers",
   "s": 9.343,
   "e": 9.783,
   "line": "hook2"
  },
  {
   "w": "watching.",
   "s": 9.783,
   "e": 10.243,
   "line": "hook2"
  },
  {
   "w": "Your",
   "s": 10.839,
   "e": 10.959,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 10.959,
   "e": 11.519,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 11.519,
   "e": 11.819,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 11.819,
   "e": 12.359,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 12.359,
   "e": 12.479,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 12.479,
   "e": 12.559,
   "line": "ask"
  },
  {
   "w": "know",
   "s": 12.559,
   "e": 12.699,
   "line": "ask"
  },
  {
   "w": "your",
   "s": 12.699,
   "e": 12.839,
   "line": "ask"
  },
  {
   "w": "system",
   "s": 12.839,
   "e": 13.139,
   "line": "ask"
  },
  {
   "w": "is",
   "s": 13.139,
   "e": 13.339,
   "line": "ask"
  },
  {
   "w": "resilient?",
   "s": 13.339,
   "e": 13.679,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 14.312,
   "e": 14.412,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 14.412,
   "e": 14.632,
   "line": "you"
  },
  {
   "w": "we",
   "s": 14.912,
   "e": 15.032,
   "line": "you"
  },
  {
   "w": "test",
   "s": 15.032,
   "e": 15.292,
   "line": "you"
  },
  {
   "w": "in",
   "s": 15.292,
   "e": 15.433,
   "line": "you"
  },
  {
   "w": "staging,",
   "s": 15.433,
   "e": 15.772,
   "line": "you"
  },
  {
   "w": "we",
   "s": 16.032,
   "e": 16.082,
   "line": "you"
  },
  {
   "w": "monitor,",
   "s": 16.073,
   "e": 16.352,
   "line": "you"
  },
  {
   "w": "and",
   "s": 16.792,
   "e": 16.912,
   "line": "you"
  },
  {
   "w": "we",
   "s": 16.912,
   "e": 17.012,
   "line": "you"
  },
  {
   "w": "fix",
   "s": 17.012,
   "e": 17.252,
   "line": "you"
  },
  {
   "w": "outages",
   "s": 17.252,
   "e": 17.672,
   "line": "you"
  },
  {
   "w": "fast.",
   "s": 17.672,
   "e": 18.032,
   "line": "you"
  },
  {
   "w": "But",
   "s": 18.664,
   "e": 18.764,
   "line": "break1"
  },
  {
   "w": "even",
   "s": 18.764,
   "e": 19.024,
   "line": "break1"
  },
  {
   "w": "when",
   "s": 19.024,
   "e": 19.204,
   "line": "break1"
  },
  {
   "w": "every",
   "s": 19.204,
   "e": 19.504,
   "line": "break1"
  },
  {
   "w": "service",
   "s": 19.504,
   "e": 19.824,
   "line": "break1"
  },
  {
   "w": "works,",
   "s": 19.824,
   "e": 20.224,
   "line": "break1"
  },
  {
   "w": "their",
   "s": 20.664,
   "e": 20.784,
   "line": "break1"
  },
  {
   "w": "interactions",
   "s": 20.784,
   "e": 21.304,
   "line": "break1"
  },
  {
   "w": "can",
   "s": 21.304,
   "e": 21.684,
   "line": "break1"
  },
  {
   "w": "cause",
   "s": 21.684,
   "e": 22.004,
   "line": "break1"
  },
  {
   "w": "unpredictable",
   "s": 22.004,
   "e": 22.704,
   "line": "break1"
  },
  {
   "w": "outcomes.",
   "s": 22.704,
   "e": 23.284,
   "line": "break1"
  },
  {
   "w": "Retry",
   "s": 23.896,
   "e": 24.176,
   "line": "break2"
  },
  {
   "w": "storms.",
   "s": 24.176,
   "e": 24.696,
   "line": "break2"
  },
  {
   "w": "Bad",
   "s": 25.076,
   "e": 25.336,
   "line": "break2"
  },
  {
   "w": "fallbacks.",
   "s": 25.336,
   "e": 25.896,
   "line": "break2"
  },
  {
   "w": "Cascading",
   "s": 26.236,
   "e": 26.816,
   "line": "break2"
  },
  {
   "w": "failures.",
   "s": 26.816,
   "e": 27.196,
   "line": "break2"
  },
  {
   "w": "And",
   "s": 27.736,
   "e": 27.836,
   "line": "break2"
  },
  {
   "w": "systems",
   "s": 27.836,
   "e": 28.156,
   "line": "break2"
  },
  {
   "w": "behave",
   "s": 28.156,
   "e": 28.616,
   "line": "break2"
  },
  {
   "w": "differently",
   "s": 28.616,
   "e": 29.036,
   "line": "break2"
  },
  {
   "w": "under",
   "s": 29.036,
   "e": 29.316,
   "line": "break2"
  },
  {
   "w": "real",
   "s": 29.316,
   "e": 29.596,
   "line": "break2"
  },
  {
   "w": "traffic.",
   "s": 29.596,
   "e": 30.036,
   "line": "break2"
  },
  {
   "w": "This",
   "s": 30.574,
   "e": 30.734,
   "line": "name"
  },
  {
   "w": "is",
   "s": 30.734,
   "e": 30.894,
   "line": "name"
  },
  {
   "w": "chaos",
   "s": 30.894,
   "e": 31.314,
   "line": "name"
  },
  {
   "w": "engineering:",
   "s": 31.314,
   "e": 31.934,
   "line": "name"
  },
  {
   "w": "break",
   "s": 32.554,
   "e": 32.694,
   "line": "name"
  },
  {
   "w": "things",
   "s": 32.694,
   "e": 33.074,
   "line": "name"
  },
  {
   "w": "on",
   "s": 33.074,
   "e": 33.174,
   "line": "name"
  },
  {
   "w": "purpose,",
   "s": 33.174,
   "e": 33.494,
   "line": "name"
  },
  {
   "w": "before",
   "s": 33.494,
   "e": 34.034,
   "line": "name"
  },
  {
   "w": "customers",
   "s": 34.034,
   "e": 34.474,
   "line": "name"
  },
  {
   "w": "find",
   "s": 34.474,
   "e": 34.874,
   "line": "name"
  },
  {
   "w": "the",
   "s": 34.874,
   "e": 35.034,
   "line": "name"
  },
  {
   "w": "weakness.",
   "s": 35.034,
   "e": 35.254,
   "line": "name"
  },
  {
   "w": "First,",
   "s": 35.971,
   "e": 36.191,
   "line": "s1"
  },
  {
   "w": "define",
   "s": 36.351,
   "e": 36.591,
   "line": "s1"
  },
  {
   "w": "steady",
   "s": 36.591,
   "e": 36.871,
   "line": "s1"
  },
  {
   "w": "state:",
   "s": 36.871,
   "e": 37.171,
   "line": "s1"
  },
  {
   "w": "throughput,",
   "s": 37.171,
   "e": 38.051,
   "line": "s1"
  },
  {
   "w": "error",
   "s": 38.191,
   "e": 38.431,
   "line": "s1"
  },
  {
   "w": "rate,",
   "s": 38.431,
   "e": 38.711,
   "line": "s1"
  },
  {
   "w": "latency.",
   "s": 38.751,
   "e": 39.111,
   "line": "s1"
  },
  {
   "w": "Predict",
   "s": 39.698,
   "e": 39.978,
   "line": "s2"
  },
  {
   "w": "it",
   "s": 39.978,
   "e": 40.138,
   "line": "s2"
  },
  {
   "w": "holds",
   "s": 40.138,
   "e": 40.398,
   "line": "s2"
  },
  {
   "w": "in",
   "s": 40.398,
   "e": 40.658,
   "line": "s2"
  },
  {
   "w": "a",
   "s": 40.658,
   "e": 40.738,
   "line": "s2"
  },
  {
   "w": "control",
   "s": 40.738,
   "e": 41.058,
   "line": "s2"
  },
  {
   "w": "group",
   "s": 41.058,
   "e": 41.418,
   "line": "s2"
  },
  {
   "w": "and",
   "s": 41.418,
   "e": 41.838,
   "line": "s2"
  },
  {
   "w": "an",
   "s": 41.838,
   "e": 41.938,
   "line": "s2"
  },
  {
   "w": "experiment",
   "s": 41.938,
   "e": 42.378,
   "line": "s2"
  },
  {
   "w": "group.",
   "s": 42.378,
   "e": 42.738,
   "line": "s2"
  },
  {
   "w": "Then",
   "s": 43.179,
   "e": 43.299,
   "line": "s3"
  },
  {
   "w": "inject",
   "s": 43.299,
   "e": 43.599,
   "line": "s3"
  },
  {
   "w": "a",
   "s": 43.599,
   "e": 43.759,
   "line": "s3"
  },
  {
   "w": "real",
   "s": 43.759,
   "e": 43.979,
   "line": "s3"
  },
  {
   "w": "fault:",
   "s": 43.979,
   "e": 44.279,
   "line": "s3"
  },
  {
   "w": "a",
   "s": 44.779,
   "e": 44.879,
   "line": "s3"
  },
  {
   "w": "server",
   "s": 44.879,
   "e": 45.139,
   "line": "s3"
  },
  {
   "w": "crash,",
   "s": 45.139,
   "e": 45.519,
   "line": "s3"
  },
  {
   "w": "a",
   "s": 45.839,
   "e": 45.889,
   "line": "s3"
  },
  {
   "w": "cut",
   "s": 45.859,
   "e": 46.079,
   "line": "s3"
  },
  {
   "w": "link,",
   "s": 46.079,
   "e": 46.279,
   "line": "s3"
  },
  {
   "w": "a",
   "s": 46.519,
   "e": 46.569,
   "line": "s3"
  },
  {
   "w": "traffic",
   "s": 46.519,
   "e": 46.879,
   "line": "s3"
  },
  {
   "w": "spike.",
   "s": 46.879,
   "e": 47.119,
   "line": "s3"
  },
  {
   "w": "If",
   "s": 47.624,
   "e": 47.724,
   "line": "s4"
  },
  {
   "w": "the",
   "s": 47.724,
   "e": 47.864,
   "line": "s4"
  },
  {
   "w": "two",
   "s": 47.864,
   "e": 48.044,
   "line": "s4"
  },
  {
   "w": "groups",
   "s": 48.044,
   "e": 48.324,
   "line": "s4"
  },
  {
   "w": "split,",
   "s": 48.324,
   "e": 48.664,
   "line": "s4"
  },
  {
   "w": "you've",
   "s": 48.984,
   "e": 49.204,
   "line": "s4"
  },
  {
   "w": "found",
   "s": 49.204,
   "e": 49.364,
   "line": "s4"
  },
  {
   "w": "a",
   "s": 49.364,
   "e": 49.464,
   "line": "s4"
  },
  {
   "w": "weakness.",
   "s": 49.464,
   "e": 49.664,
   "line": "s4"
  },
  {
   "w": "Netflix's",
   "s": 50.396,
   "e": 51.016,
   "line": "nflx"
  },
  {
   "w": "Chaos",
   "s": 51.016,
   "e": 51.356,
   "line": "nflx"
  },
  {
   "w": "Monkey",
   "s": 51.356,
   "e": 51.796,
   "line": "nflx"
  },
  {
   "w": "randomly",
   "s": 51.796,
   "e": 52.396,
   "line": "nflx"
  },
  {
   "w": "terminates",
   "s": 52.396,
   "e": 53.336,
   "line": "nflx"
  },
  {
   "w": "instances",
   "s": 53.336,
   "e": 53.736,
   "line": "nflx"
  },
  {
   "w": "and",
   "s": 53.736,
   "e": 54.276,
   "line": "nflx"
  },
  {
   "w": "containers",
   "s": 54.276,
   "e": 54.776,
   "line": "nflx"
  },
  {
   "w": "in",
   "s": 54.776,
   "e": 55.016,
   "line": "nflx"
  },
  {
   "w": "production,",
   "s": 55.016,
   "e": 55.456,
   "line": "nflx"
  },
  {
   "w": "so",
   "s": 55.916,
   "e": 56.156,
   "line": "nflx"
  },
  {
   "w": "engineers",
   "s": 56.156,
   "e": 56.476,
   "line": "nflx"
  },
  {
   "w": "build",
   "s": 56.476,
   "e": 57.076,
   "line": "nflx"
  },
  {
   "w": "resilient",
   "s": 57.076,
   "e": 57.616,
   "line": "nflx"
  },
  {
   "w": "services.",
   "s": 57.616,
   "e": 58.076,
   "line": "nflx"
  },
  {
   "w": "Zomato's",
   "s": 58.742,
   "e": 59.242,
   "line": "zom1"
  },
  {
   "w": "New",
   "s": 59.242,
   "e": 59.382,
   "line": "zom1"
  },
  {
   "w": "Year's",
   "s": 59.382,
   "e": 59.762,
   "line": "zom1"
  },
  {
   "w": "Eve",
   "s": 59.762,
   "e": 59.922,
   "line": "zom1"
  },
  {
   "w": "prep",
   "s": 59.922,
   "e": 60.162,
   "line": "zom1"
  },
  {
   "w": "rested",
   "s": 60.162,
   "e": 60.542,
   "line": "zom1"
  },
  {
   "w": "on",
   "s": 60.542,
   "e": 60.742,
   "line": "zom1"
  },
  {
   "w": "chaos",
   "s": 60.742,
   "e": 61.042,
   "line": "zom1"
  },
  {
   "w": "tests:",
   "s": 61.042,
   "e": 61.642,
   "line": "zom1"
  },
  {
   "w": "slow",
   "s": 61.962,
   "e": 62.382,
   "line": "zom1"
  },
  {
   "w": "upstreams,",
   "s": 62.382,
   "e": 63.142,
   "line": "zom1"
  },
  {
   "w": "injected",
   "s": 63.362,
   "e": 63.782,
   "line": "zom1"
  },
  {
   "w": "cache",
   "s": 63.782,
   "e": 64.142,
   "line": "zom1"
  },
  {
   "w": "misses.",
   "s": 64.142,
   "e": 64.442,
   "line": "zom1"
  },
  {
   "w": "Plus",
   "s": 65.0,
   "e": 65.16,
   "line": "zom2"
  },
  {
   "w": "14,000",
   "s": 65.16,
   "e": 66.1,
   "line": "zom2"
  },
  {
   "w": "minutes",
   "s": 66.1,
   "e": 66.36,
   "line": "zom2"
  },
  {
   "w": "of",
   "s": 66.36,
   "e": 66.56,
   "line": "zom2"
  },
  {
   "w": "benchmarking",
   "s": 66.56,
   "e": 67.24,
   "line": "zom2"
  },
  {
   "w": "across",
   "s": 67.24,
   "e": 67.48,
   "line": "zom2"
  },
  {
   "w": "100-plus",
   "s": 67.48,
   "e": 68.02,
   "line": "zom2"
  },
  {
   "w": "services,",
   "s": 68.32,
   "e": 68.82,
   "line": "zom2"
  },
  {
   "w": "without",
   "s": 69.32,
   "e": 69.56,
   "line": "zom2"
  },
  {
   "w": "a",
   "s": 69.56,
   "e": 69.72,
   "line": "zom2"
  },
  {
   "w": "single",
   "s": 69.72,
   "e": 70.02,
   "line": "zom2"
  },
  {
   "w": "service",
   "s": 70.02,
   "e": 70.42,
   "line": "zom2"
  },
  {
   "w": "outage.",
   "s": 70.42,
   "e": 70.94,
   "line": "zom2"
  },
  {
   "w": "The",
   "s": 71.4,
   "e": 71.5,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 71.5,
   "e": 71.78,
   "line": "cost"
  },
  {
   "w": "some",
   "s": 72.0,
   "e": 72.08,
   "line": "cost"
  },
  {
   "w": "real",
   "s": 72.08,
   "e": 72.34,
   "line": "cost"
  },
  {
   "w": "risk.",
   "s": 72.34,
   "e": 72.74,
   "line": "cost"
  },
  {
   "w": "So",
   "s": 73.06,
   "e": 73.22,
   "line": "cost"
  },
  {
   "w": "keep",
   "s": 73.22,
   "e": 73.38,
   "line": "cost"
  },
  {
   "w": "the",
   "s": 73.38,
   "e": 73.52,
   "line": "cost"
  },
  {
   "w": "blast",
   "s": 73.52,
   "e": 73.76,
   "line": "cost"
  },
  {
   "w": "radius",
   "s": 73.76,
   "e": 74.3,
   "line": "cost"
  },
  {
   "w": "small.",
   "s": 74.3,
   "e": 74.72,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 75.255,
   "e": 75.355,
   "line": "iyi"
  },
  {
   "w": "your",
   "s": 75.355,
   "e": 75.455,
   "line": "iyi"
  },
  {
   "w": "interview:",
   "s": 75.455,
   "e": 75.855,
   "line": "iyi"
  },
  {
   "w": "name",
   "s": 76.275,
   "e": 76.495,
   "line": "iyi"
  },
  {
   "w": "steady-state",
   "s": 76.495,
   "e": 77.075,
   "line": "iyi"
  },
  {
   "w": "metrics,",
   "s": 77.075,
   "e": 77.535,
   "line": "iyi"
  },
  {
   "w": "pick",
   "s": 77.895,
   "e": 78.055,
   "line": "iyi"
  },
  {
   "w": "an",
   "s": 78.055,
   "e": 78.175,
   "line": "iyi"
  },
  {
   "w": "experiment,",
   "s": 78.175,
   "e": 78.615,
   "line": "iyi"
  },
  {
   "w": "start",
   "s": 79.035,
   "e": 79.275,
   "line": "iyi"
  },
  {
   "w": "small",
   "s": 79.275,
   "e": 79.735,
   "line": "iyi"
  },
  {
   "w": "with",
   "s": 79.735,
   "e": 79.935,
   "line": "iyi"
  },
  {
   "w": "an",
   "s": 79.935,
   "e": 80.035,
   "line": "iyi"
  },
  {
   "w": "abort",
   "s": 80.035,
   "e": 80.275,
   "line": "iyi"
  },
  {
   "w": "switch,",
   "s": 80.275,
   "e": 80.615,
   "line": "iyi"
  },
  {
   "w": "and",
   "s": 80.915,
   "e": 80.975,
   "line": "iyi"
  },
  {
   "w": "automate.",
   "s": 80.975,
   "e": 81.275,
   "line": "iyi"
  },
  {
   "w": "Your",
   "s": 81.927,
   "e": 82.047,
   "line": "turn1"
  },
  {
   "w": "turn.",
   "s": 82.047,
   "e": 82.427,
   "line": "turn1"
  },
  {
   "w": "You",
   "s": 82.667,
   "e": 82.767,
   "line": "turn1"
  },
  {
   "w": "drop",
   "s": 82.767,
   "e": 82.987,
   "line": "turn1"
  },
  {
   "w": "a",
   "s": 82.987,
   "e": 83.107,
   "line": "turn1"
  },
  {
   "w": "cache,",
   "s": 83.107,
   "e": 83.507,
   "line": "turn1"
  },
  {
   "w": "and",
   "s": 83.647,
   "e": 83.697,
   "line": "turn1"
  },
  {
   "w": "latency",
   "s": 83.687,
   "e": 84.007,
   "line": "turn1"
  },
  {
   "w": "climbs.",
   "s": 84.007,
   "e": 84.427,
   "line": "turn1"
  },
  {
   "w": "Did",
   "s": 84.927,
   "e": 85.147,
   "line": "turn1"
  },
  {
   "w": "the",
   "s": 85.147,
   "e": 85.267,
   "line": "turn1"
  },
  {
   "w": "experiment",
   "s": 85.267,
   "e": 85.687,
   "line": "turn1"
  },
  {
   "w": "fail?",
   "s": 85.687,
   "e": 86.007,
   "line": "turn1"
  },
  {
   "w": "Tell",
   "s": 86.477,
   "e": 86.617,
   "line": "turn2"
  },
  {
   "w": "me",
   "s": 86.617,
   "e": 86.777,
   "line": "turn2"
  },
  {
   "w": "in",
   "s": 86.777,
   "e": 86.877,
   "line": "turn2"
  },
  {
   "w": "the",
   "s": 86.877,
   "e": 86.937,
   "line": "turn2"
  },
  {
   "w": "comments.",
   "s": 86.937,
   "e": 87.257,
   "line": "turn2"
  }
 ]
};
