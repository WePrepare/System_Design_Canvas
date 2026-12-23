window.VOICE = {
 "total": 88.683,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 3.802,
   "text": "Engineers swap some failing network gear. A link drops."
  },
  {
   "id": "hook2",
   "start": 4.102,
   "end": 8.242,
   "text": "Back in 43 seconds. Yet the site stays degraded for over a day."
  },
  {
   "id": "ask",
   "start": 8.642,
   "end": 11.645,
   "text": "The interviewer asks: what if your primary database dies?"
  },
  {
   "id": "you",
   "start": 11.945,
   "end": 16.516,
   "text": "You say: automate failover. Promote a replica elsewhere, at once. Sounds right."
  },
  {
   "id": "turn",
   "start": 16.766,
   "end": 18.386,
   "text": "Here's where the round slips away."
  },
  {
   "id": "stat",
   "start": 18.836,
   "end": 24.803,
   "text": "GitHub, 2018. A 43-second cut, then 24 hours and 11 minutes degraded."
  },
  {
   "id": "vote",
   "start": 25.203,
   "end": 31.468,
   "text": "Their failover tool, Orchestrator, lost its leader. The rest formed a quorum, and moved the primaries West."
  },
  {
   "id": "back",
   "start": 31.818,
   "end": 35.389,
   "text": "The link returned, and apps wrote to the new West Coast primaries."
  },
  {
   "id": "split",
   "start": 35.689,
   "end": 40.311,
   "text": "But some East Coast writes never made it West. Each side had data the other lacked."
  },
  {
   "id": "far",
   "start": 40.661,
   "end": 45.614,
   "text": "No safe way back. And East Coast apps now crossed the country for most database calls."
  },
  {
   "id": "name",
   "start": 46.014,
   "end": 51.303,
   "text": "Redundancy removes a single point of failure. But a backup is only as good as the switch."
  },
  {
   "id": "cfg",
   "start": 51.653,
   "end": 55.928,
   "text": "The tool did exactly as configured. The app just couldn't handle that switch."
  },
  {
   "id": "how1",
   "start": 56.328,
   "end": 62.86,
   "text": "GitHub chose data integrity over speed. It paused webhooks and Pages builds, and restored from backups."
  },
  {
   "id": "how2",
   "start": 63.21,
   "end": 66.785,
   "text": "Its planned fix: no promoting primaries across regions."
  },
  {
   "id": "cost",
   "start": 67.185,
   "end": 72.731,
   "text": "The cost: a day degraded, on purpose. And about 200,000 webhook payloads dropped."
  },
  {
   "id": "iyi",
   "start": 73.131,
   "end": 79.017,
   "text": "In your interview: who fails over, and where to? What about writes not yet copied? What can your app tolerate?"
  },
  {
   "id": "turn1",
   "start": 79.417,
   "end": 85.021,
   "text": "Your turn. Say you block failover across regions. Then the whole East Coast really goes down."
  },
  {
   "id": "turn2",
   "start": 85.371,
   "end": 87.083,
   "text": "Now what? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Engineers",
   "s": 0.4,
   "e": 0.76,
   "line": "hook1"
  },
  {
   "w": "swap",
   "s": 0.76,
   "e": 1.18,
   "line": "hook1"
  },
  {
   "w": "some",
   "s": 1.18,
   "e": 1.44,
   "line": "hook1"
  },
  {
   "w": "failing",
   "s": 1.44,
   "e": 1.76,
   "line": "hook1"
  },
  {
   "w": "network",
   "s": 1.76,
   "e": 2.18,
   "line": "hook1"
  },
  {
   "w": "gear.",
   "s": 2.18,
   "e": 2.44,
   "line": "hook1"
  },
  {
   "w": "A",
   "s": 2.74,
   "e": 2.98,
   "line": "hook1"
  },
  {
   "w": "link",
   "s": 2.98,
   "e": 3.16,
   "line": "hook1"
  },
  {
   "w": "drops.",
   "s": 3.16,
   "e": 3.48,
   "line": "hook1"
  },
  {
   "w": "Back",
   "s": 4.102,
   "e": 4.302,
   "line": "hook2"
  },
  {
   "w": "in",
   "s": 4.302,
   "e": 4.502,
   "line": "hook2"
  },
  {
   "w": "43",
   "s": 4.502,
   "e": 4.922,
   "line": "hook2"
  },
  {
   "w": "seconds.",
   "s": 4.922,
   "e": 5.442,
   "line": "hook2"
  },
  {
   "w": "Yet",
   "s": 5.862,
   "e": 6.042,
   "line": "hook2"
  },
  {
   "w": "the",
   "s": 6.042,
   "e": 6.182,
   "line": "hook2"
  },
  {
   "w": "site",
   "s": 6.182,
   "e": 6.402,
   "line": "hook2"
  },
  {
   "w": "stays",
   "s": 6.402,
   "e": 6.762,
   "line": "hook2"
  },
  {
   "w": "degraded",
   "s": 6.762,
   "e": 7.402,
   "line": "hook2"
  },
  {
   "w": "for",
   "s": 7.402,
   "e": 7.542,
   "line": "hook2"
  },
  {
   "w": "over",
   "s": 7.542,
   "e": 7.722,
   "line": "hook2"
  },
  {
   "w": "a",
   "s": 7.722,
   "e": 7.882,
   "line": "hook2"
  },
  {
   "w": "day.",
   "s": 7.882,
   "e": 8.042,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 8.642,
   "e": 8.742,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 8.742,
   "e": 9.222,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 9.222,
   "e": 9.522,
   "line": "ask"
  },
  {
   "w": "what",
   "s": 9.882,
   "e": 10.042,
   "line": "ask"
  },
  {
   "w": "if",
   "s": 10.042,
   "e": 10.162,
   "line": "ask"
  },
  {
   "w": "your",
   "s": 10.162,
   "e": 10.242,
   "line": "ask"
  },
  {
   "w": "primary",
   "s": 10.242,
   "e": 10.542,
   "line": "ask"
  },
  {
   "w": "database",
   "s": 10.542,
   "e": 10.982,
   "line": "ask"
  },
  {
   "w": "dies?",
   "s": 10.982,
   "e": 11.322,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 11.945,
   "e": 12.065,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 12.065,
   "e": 12.285,
   "line": "you"
  },
  {
   "w": "automate",
   "s": 12.285,
   "e": 12.725,
   "line": "you"
  },
  {
   "w": "failover.",
   "s": 12.725,
   "e": 13.385,
   "line": "you"
  },
  {
   "w": "Promote",
   "s": 13.725,
   "e": 14.005,
   "line": "you"
  },
  {
   "w": "a",
   "s": 14.005,
   "e": 14.065,
   "line": "you"
  },
  {
   "w": "replica",
   "s": 14.065,
   "e": 14.405,
   "line": "you"
  },
  {
   "w": "elsewhere,",
   "s": 14.405,
   "e": 14.825,
   "line": "you"
  },
  {
   "w": "at",
   "s": 15.025,
   "e": 15.085,
   "line": "you"
  },
  {
   "w": "once.",
   "s": 15.085,
   "e": 15.345,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 15.685,
   "e": 16.005,
   "line": "you"
  },
  {
   "w": "right.",
   "s": 16.005,
   "e": 16.285,
   "line": "you"
  },
  {
   "w": "Here's",
   "s": 16.766,
   "e": 17.086,
   "line": "turn"
  },
  {
   "w": "where",
   "s": 17.086,
   "e": 17.206,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 17.206,
   "e": 17.286,
   "line": "turn"
  },
  {
   "w": "round",
   "s": 17.286,
   "e": 17.526,
   "line": "turn"
  },
  {
   "w": "slips",
   "s": 17.526,
   "e": 17.866,
   "line": "turn"
  },
  {
   "w": "away.",
   "s": 17.866,
   "e": 18.126,
   "line": "turn"
  },
  {
   "w": "GitHub,",
   "s": 18.836,
   "e": 19.096,
   "line": "stat"
  },
  {
   "w": "2018.",
   "s": 19.396,
   "e": 19.956,
   "line": "stat"
  },
  {
   "w": "A",
   "s": 20.536,
   "e": 20.676,
   "line": "stat"
  },
  {
   "w": "43-second",
   "s": 20.676,
   "e": 21.036,
   "line": "stat"
  },
  {
   "w": "cut,",
   "s": 21.516,
   "e": 21.776,
   "line": "stat"
  },
  {
   "w": "then",
   "s": 21.776,
   "e": 22.276,
   "line": "stat"
  },
  {
   "w": "24",
   "s": 22.276,
   "e": 22.756,
   "line": "stat"
  },
  {
   "w": "hours",
   "s": 22.756,
   "e": 23.156,
   "line": "stat"
  },
  {
   "w": "and",
   "s": 23.156,
   "e": 23.476,
   "line": "stat"
  },
  {
   "w": "11",
   "s": 23.476,
   "e": 23.776,
   "line": "stat"
  },
  {
   "w": "minutes",
   "s": 23.776,
   "e": 24.056,
   "line": "stat"
  },
  {
   "w": "degraded.",
   "s": 24.056,
   "e": 24.676,
   "line": "stat"
  },
  {
   "w": "Their",
   "s": 25.203,
   "e": 25.323,
   "line": "vote"
  },
  {
   "w": "failover",
   "s": 25.323,
   "e": 25.803,
   "line": "vote"
  },
  {
   "w": "tool,",
   "s": 25.803,
   "e": 26.183,
   "line": "vote"
  },
  {
   "w": "Orchestrator,",
   "s": 26.463,
   "e": 27.023,
   "line": "vote"
  },
  {
   "w": "lost",
   "s": 27.223,
   "e": 27.463,
   "line": "vote"
  },
  {
   "w": "its",
   "s": 27.463,
   "e": 27.663,
   "line": "vote"
  },
  {
   "w": "leader.",
   "s": 27.663,
   "e": 27.923,
   "line": "vote"
  },
  {
   "w": "The",
   "s": 28.583,
   "e": 28.683,
   "line": "vote"
  },
  {
   "w": "rest",
   "s": 28.683,
   "e": 28.923,
   "line": "vote"
  },
  {
   "w": "formed",
   "s": 28.923,
   "e": 29.263,
   "line": "vote"
  },
  {
   "w": "a",
   "s": 29.263,
   "e": 29.403,
   "line": "vote"
  },
  {
   "w": "quorum,",
   "s": 29.403,
   "e": 29.763,
   "line": "vote"
  },
  {
   "w": "and",
   "s": 29.983,
   "e": 30.043,
   "line": "vote"
  },
  {
   "w": "moved",
   "s": 30.043,
   "e": 30.223,
   "line": "vote"
  },
  {
   "w": "the",
   "s": 30.223,
   "e": 30.443,
   "line": "vote"
  },
  {
   "w": "primaries",
   "s": 30.443,
   "e": 30.903,
   "line": "vote"
  },
  {
   "w": "West.",
   "s": 30.903,
   "e": 31.163,
   "line": "vote"
  },
  {
   "w": "The",
   "s": 31.818,
   "e": 31.898,
   "line": "back"
  },
  {
   "w": "link",
   "s": 31.898,
   "e": 32.098,
   "line": "back"
  },
  {
   "w": "returned,",
   "s": 32.098,
   "e": 32.558,
   "line": "back"
  },
  {
   "w": "and",
   "s": 33.018,
   "e": 33.118,
   "line": "back"
  },
  {
   "w": "apps",
   "s": 33.118,
   "e": 33.398,
   "line": "back"
  },
  {
   "w": "wrote",
   "s": 33.398,
   "e": 33.698,
   "line": "back"
  },
  {
   "w": "to",
   "s": 33.698,
   "e": 33.878,
   "line": "back"
  },
  {
   "w": "the",
   "s": 33.878,
   "e": 33.978,
   "line": "back"
  },
  {
   "w": "new",
   "s": 33.978,
   "e": 34.098,
   "line": "back"
  },
  {
   "w": "West",
   "s": 34.098,
   "e": 34.338,
   "line": "back"
  },
  {
   "w": "Coast",
   "s": 34.338,
   "e": 34.578,
   "line": "back"
  },
  {
   "w": "primaries.",
   "s": 34.578,
   "e": 35.158,
   "line": "back"
  },
  {
   "w": "But",
   "s": 35.689,
   "e": 35.789,
   "line": "split"
  },
  {
   "w": "some",
   "s": 35.789,
   "e": 35.949,
   "line": "split"
  },
  {
   "w": "East",
   "s": 35.949,
   "e": 36.229,
   "line": "split"
  },
  {
   "w": "Coast",
   "s": 36.229,
   "e": 36.509,
   "line": "split"
  },
  {
   "w": "writes",
   "s": 36.509,
   "e": 36.889,
   "line": "split"
  },
  {
   "w": "never",
   "s": 36.889,
   "e": 37.269,
   "line": "split"
  },
  {
   "w": "made",
   "s": 37.269,
   "e": 37.529,
   "line": "split"
  },
  {
   "w": "it",
   "s": 37.529,
   "e": 37.609,
   "line": "split"
  },
  {
   "w": "West.",
   "s": 37.609,
   "e": 37.869,
   "line": "split"
  },
  {
   "w": "Each",
   "s": 38.429,
   "e": 38.669,
   "line": "split"
  },
  {
   "w": "side",
   "s": 38.669,
   "e": 38.929,
   "line": "split"
  },
  {
   "w": "had",
   "s": 38.929,
   "e": 39.169,
   "line": "split"
  },
  {
   "w": "data",
   "s": 39.169,
   "e": 39.389,
   "line": "split"
  },
  {
   "w": "the",
   "s": 39.389,
   "e": 39.629,
   "line": "split"
  },
  {
   "w": "other",
   "s": 39.629,
   "e": 39.809,
   "line": "split"
  },
  {
   "w": "lacked.",
   "s": 39.809,
   "e": 40.069,
   "line": "split"
  },
  {
   "w": "No",
   "s": 40.661,
   "e": 40.821,
   "line": "far"
  },
  {
   "w": "safe",
   "s": 40.821,
   "e": 41.101,
   "line": "far"
  },
  {
   "w": "way",
   "s": 41.101,
   "e": 41.361,
   "line": "far"
  },
  {
   "w": "back.",
   "s": 41.361,
   "e": 41.641,
   "line": "far"
  },
  {
   "w": "And",
   "s": 42.121,
   "e": 42.221,
   "line": "far"
  },
  {
   "w": "East",
   "s": 42.221,
   "e": 42.481,
   "line": "far"
  },
  {
   "w": "Coast",
   "s": 42.481,
   "e": 42.721,
   "line": "far"
  },
  {
   "w": "apps",
   "s": 42.721,
   "e": 43.081,
   "line": "far"
  },
  {
   "w": "now",
   "s": 43.081,
   "e": 43.301,
   "line": "far"
  },
  {
   "w": "crossed",
   "s": 43.301,
   "e": 43.561,
   "line": "far"
  },
  {
   "w": "the",
   "s": 43.561,
   "e": 43.781,
   "line": "far"
  },
  {
   "w": "country",
   "s": 43.781,
   "e": 44.101,
   "line": "far"
  },
  {
   "w": "for",
   "s": 44.101,
   "e": 44.321,
   "line": "far"
  },
  {
   "w": "most",
   "s": 44.321,
   "e": 44.541,
   "line": "far"
  },
  {
   "w": "database",
   "s": 44.541,
   "e": 44.901,
   "line": "far"
  },
  {
   "w": "calls.",
   "s": 44.901,
   "e": 45.341,
   "line": "far"
  },
  {
   "w": "Redundancy",
   "s": 46.014,
   "e": 46.654,
   "line": "name"
  },
  {
   "w": "removes",
   "s": 46.654,
   "e": 47.214,
   "line": "name"
  },
  {
   "w": "a",
   "s": 47.214,
   "e": 47.454,
   "line": "name"
  },
  {
   "w": "single",
   "s": 47.454,
   "e": 47.754,
   "line": "name"
  },
  {
   "w": "point",
   "s": 47.754,
   "e": 48.094,
   "line": "name"
  },
  {
   "w": "of",
   "s": 48.094,
   "e": 48.174,
   "line": "name"
  },
  {
   "w": "failure.",
   "s": 48.174,
   "e": 48.574,
   "line": "name"
  },
  {
   "w": "But",
   "s": 49.114,
   "e": 49.194,
   "line": "name"
  },
  {
   "w": "a",
   "s": 49.194,
   "e": 49.294,
   "line": "name"
  },
  {
   "w": "backup",
   "s": 49.294,
   "e": 49.574,
   "line": "name"
  },
  {
   "w": "is",
   "s": 49.574,
   "e": 49.874,
   "line": "name"
  },
  {
   "w": "only",
   "s": 49.874,
   "e": 50.114,
   "line": "name"
  },
  {
   "w": "as",
   "s": 50.114,
   "e": 50.314,
   "line": "name"
  },
  {
   "w": "good",
   "s": 50.314,
   "e": 50.494,
   "line": "name"
  },
  {
   "w": "as",
   "s": 50.494,
   "e": 50.634,
   "line": "name"
  },
  {
   "w": "the",
   "s": 50.634,
   "e": 50.774,
   "line": "name"
  },
  {
   "w": "switch.",
   "s": 50.774,
   "e": 50.974,
   "line": "name"
  },
  {
   "w": "The",
   "s": 51.653,
   "e": 51.753,
   "line": "cfg"
  },
  {
   "w": "tool",
   "s": 51.753,
   "e": 51.993,
   "line": "cfg"
  },
  {
   "w": "did",
   "s": 51.993,
   "e": 52.233,
   "line": "cfg"
  },
  {
   "w": "exactly",
   "s": 52.233,
   "e": 52.693,
   "line": "cfg"
  },
  {
   "w": "as",
   "s": 52.693,
   "e": 52.993,
   "line": "cfg"
  },
  {
   "w": "configured.",
   "s": 52.993,
   "e": 53.453,
   "line": "cfg"
  },
  {
   "w": "The",
   "s": 53.993,
   "e": 54.133,
   "line": "cfg"
  },
  {
   "w": "app",
   "s": 54.133,
   "e": 54.353,
   "line": "cfg"
  },
  {
   "w": "just",
   "s": 54.353,
   "e": 54.553,
   "line": "cfg"
  },
  {
   "w": "couldn't",
   "s": 54.553,
   "e": 54.833,
   "line": "cfg"
  },
  {
   "w": "handle",
   "s": 54.833,
   "e": 55.113,
   "line": "cfg"
  },
  {
   "w": "that",
   "s": 55.113,
   "e": 55.373,
   "line": "cfg"
  },
  {
   "w": "switch.",
   "s": 55.373,
   "e": 55.593,
   "line": "cfg"
  },
  {
   "w": "GitHub",
   "s": 56.328,
   "e": 56.588,
   "line": "how1"
  },
  {
   "w": "chose",
   "s": 56.588,
   "e": 57.068,
   "line": "how1"
  },
  {
   "w": "data",
   "s": 57.068,
   "e": 57.388,
   "line": "how1"
  },
  {
   "w": "integrity",
   "s": 57.388,
   "e": 57.988,
   "line": "how1"
  },
  {
   "w": "over",
   "s": 57.988,
   "e": 58.268,
   "line": "how1"
  },
  {
   "w": "speed.",
   "s": 58.268,
   "e": 58.708,
   "line": "how1"
  },
  {
   "w": "It",
   "s": 59.268,
   "e": 59.388,
   "line": "how1"
  },
  {
   "w": "paused",
   "s": 59.388,
   "e": 59.668,
   "line": "how1"
  },
  {
   "w": "webhooks",
   "s": 59.668,
   "e": 60.288,
   "line": "how1"
  },
  {
   "w": "and",
   "s": 60.288,
   "e": 60.368,
   "line": "how1"
  },
  {
   "w": "Pages",
   "s": 60.368,
   "e": 60.748,
   "line": "how1"
  },
  {
   "w": "builds,",
   "s": 60.748,
   "e": 61.088,
   "line": "how1"
  },
  {
   "w": "and",
   "s": 61.428,
   "e": 61.588,
   "line": "how1"
  },
  {
   "w": "restored",
   "s": 61.588,
   "e": 61.948,
   "line": "how1"
  },
  {
   "w": "from",
   "s": 61.948,
   "e": 62.188,
   "line": "how1"
  },
  {
   "w": "backups.",
   "s": 62.188,
   "e": 62.488,
   "line": "how1"
  },
  {
   "w": "Its",
   "s": 63.21,
   "e": 63.39,
   "line": "how2"
  },
  {
   "w": "planned",
   "s": 63.39,
   "e": 63.65,
   "line": "how2"
  },
  {
   "w": "fix:",
   "s": 63.65,
   "e": 64.03,
   "line": "how2"
  },
  {
   "w": "no",
   "s": 64.53,
   "e": 64.69,
   "line": "how2"
  },
  {
   "w": "promoting",
   "s": 64.69,
   "e": 65.09,
   "line": "how2"
  },
  {
   "w": "primaries",
   "s": 65.09,
   "e": 65.75,
   "line": "how2"
  },
  {
   "w": "across",
   "s": 65.75,
   "e": 65.97,
   "line": "how2"
  },
  {
   "w": "regions.",
   "s": 65.97,
   "e": 66.45,
   "line": "how2"
  },
  {
   "w": "The",
   "s": 67.185,
   "e": 67.265,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 67.265,
   "e": 67.625,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 67.985,
   "e": 68.035,
   "line": "cost"
  },
  {
   "w": "day",
   "s": 68.025,
   "e": 68.245,
   "line": "cost"
  },
  {
   "w": "degraded,",
   "s": 68.245,
   "e": 68.905,
   "line": "cost"
  },
  {
   "w": "on",
   "s": 69.005,
   "e": 69.085,
   "line": "cost"
  },
  {
   "w": "purpose.",
   "s": 69.085,
   "e": 69.405,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 69.985,
   "e": 70.145,
   "line": "cost"
  },
  {
   "w": "about",
   "s": 70.145,
   "e": 70.285,
   "line": "cost"
  },
  {
   "w": "200,000",
   "s": 70.285,
   "e": 71.265,
   "line": "cost"
  },
  {
   "w": "webhook",
   "s": 71.265,
   "e": 71.585,
   "line": "cost"
  },
  {
   "w": "payloads",
   "s": 71.585,
   "e": 72.225,
   "line": "cost"
  },
  {
   "w": "dropped.",
   "s": 72.225,
   "e": 72.465,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 73.131,
   "e": 73.251,
   "line": "iyi"
  },
  {
   "w": "your",
   "s": 73.251,
   "e": 73.351,
   "line": "iyi"
  },
  {
   "w": "interview:",
   "s": 73.351,
   "e": 73.731,
   "line": "iyi"
  },
  {
   "w": "who",
   "s": 74.111,
   "e": 74.211,
   "line": "iyi"
  },
  {
   "w": "fails",
   "s": 74.211,
   "e": 74.471,
   "line": "iyi"
  },
  {
   "w": "over,",
   "s": 74.471,
   "e": 74.791,
   "line": "iyi"
  },
  {
   "w": "and",
   "s": 74.971,
   "e": 75.031,
   "line": "iyi"
  },
  {
   "w": "where",
   "s": 75.031,
   "e": 75.191,
   "line": "iyi"
  },
  {
   "w": "to?",
   "s": 75.191,
   "e": 75.431,
   "line": "iyi"
  },
  {
   "w": "What",
   "s": 75.871,
   "e": 76.031,
   "line": "iyi"
  },
  {
   "w": "about",
   "s": 76.031,
   "e": 76.191,
   "line": "iyi"
  },
  {
   "w": "writes",
   "s": 76.191,
   "e": 76.531,
   "line": "iyi"
  },
  {
   "w": "not",
   "s": 76.531,
   "e": 76.771,
   "line": "iyi"
  },
  {
   "w": "yet",
   "s": 76.771,
   "e": 76.951,
   "line": "iyi"
  },
  {
   "w": "copied?",
   "s": 76.951,
   "e": 77.271,
   "line": "iyi"
  },
  {
   "w": "What",
   "s": 77.751,
   "e": 77.891,
   "line": "iyi"
  },
  {
   "w": "can",
   "s": 77.891,
   "e": 78.011,
   "line": "iyi"
  },
  {
   "w": "your",
   "s": 78.011,
   "e": 78.131,
   "line": "iyi"
  },
  {
   "w": "app",
   "s": 78.131,
   "e": 78.251,
   "line": "iyi"
  },
  {
   "w": "tolerate?",
   "s": 78.251,
   "e": 78.871,
   "line": "iyi"
  },
  {
   "w": "Your",
   "s": 79.417,
   "e": 79.517,
   "line": "turn1"
  },
  {
   "w": "turn.",
   "s": 79.517,
   "e": 79.917,
   "line": "turn1"
  },
  {
   "w": "Say",
   "s": 80.177,
   "e": 80.357,
   "line": "turn1"
  },
  {
   "w": "you",
   "s": 80.357,
   "e": 80.497,
   "line": "turn1"
  },
  {
   "w": "block",
   "s": 80.497,
   "e": 80.737,
   "line": "turn1"
  },
  {
   "w": "failover",
   "s": 80.737,
   "e": 81.237,
   "line": "turn1"
  },
  {
   "w": "across",
   "s": 81.237,
   "e": 81.477,
   "line": "turn1"
  },
  {
   "w": "regions.",
   "s": 81.477,
   "e": 81.997,
   "line": "turn1"
  },
  {
   "w": "Then",
   "s": 82.517,
   "e": 82.777,
   "line": "turn1"
  },
  {
   "w": "the",
   "s": 82.777,
   "e": 82.937,
   "line": "turn1"
  },
  {
   "w": "whole",
   "s": 82.937,
   "e": 83.117,
   "line": "turn1"
  },
  {
   "w": "East",
   "s": 83.117,
   "e": 83.437,
   "line": "turn1"
  },
  {
   "w": "Coast",
   "s": 83.437,
   "e": 83.717,
   "line": "turn1"
  },
  {
   "w": "really",
   "s": 83.717,
   "e": 84.157,
   "line": "turn1"
  },
  {
   "w": "goes",
   "s": 84.157,
   "e": 84.437,
   "line": "turn1"
  },
  {
   "w": "down.",
   "s": 84.437,
   "e": 84.777,
   "line": "turn1"
  },
  {
   "w": "Now",
   "s": 85.371,
   "e": 85.551,
   "line": "turn2"
  },
  {
   "w": "what?",
   "s": 85.551,
   "e": 85.791,
   "line": "turn2"
  },
  {
   "w": "Tell",
   "s": 86.091,
   "e": 86.171,
   "line": "turn2"
  },
  {
   "w": "me",
   "s": 86.171,
   "e": 86.291,
   "line": "turn2"
  },
  {
   "w": "in",
   "s": 86.291,
   "e": 86.391,
   "line": "turn2"
  },
  {
   "w": "the",
   "s": 86.391,
   "e": 86.451,
   "line": "turn2"
  },
  {
   "w": "comments.",
   "s": 86.451,
   "e": 86.711,
   "line": "turn2"
  }
 ]
};
