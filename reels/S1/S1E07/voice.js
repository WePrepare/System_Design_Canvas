window.VOICE = {
 "total": 82.987,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 3.743,
   "text": "Startups are told: plan for millions of users from day one."
  },
  {
   "id": "ask",
   "start": 4.043,
   "end": 7.126,
   "text": "So your interviewer asks: design the database for a new app."
  },
  {
   "id": "you",
   "start": 7.376,
   "end": 10.849,
   "text": "You say: one database. If it dies, restore from a backup."
  },
  {
   "id": "dies",
   "start": 11.099,
   "end": 15.323,
   "text": "Then it dies. Everything waits for the restore, and recent writes may be lost."
  },
  {
   "id": "big",
   "start": 15.673,
   "end": 20.461,
   "text": "So you go big: a distributed cluster from day one, for scale that may never come."
  },
  {
   "id": "zer",
   "start": 20.811,
   "end": 27.858,
   "text": "Zerodha, one of India's largest brokers, did neither. For years, its reports database ran on two machines."
  },
  {
   "id": "name",
   "start": 28.758,
   "end": 34.792,
   "text": "A primary takes every write. A replica keeps a copy of each one, and takes over if the primary fails."
  },
  {
   "id": "night",
   "start": 35.592,
   "end": 42.468,
   "text": "Why did that last? 99% of writes happen at night. After trading hours, activity drops to practically nil."
  },
  {
   "id": "tune",
   "start": 42.768,
   "end": 49.864,
   "text": "And they tuned before adding machines: fewer joins, monthly partitions, nightly cleanup, a cache made of Postgres."
  },
  {
   "id": "cost",
   "start": 50.164,
   "end": 57.496,
   "text": "The cost? Copied data in many places. And a ceiling: they worried about slow nightly imports and long crash recovery."
  },
  {
   "id": "shard",
   "start": 57.796,
   "end": 65.123,
   "text": "In 2020 they moved to shards. Splitting close to 20 terabytes took under two hours, with zero schema changes."
  },
  {
   "id": "push",
   "start": 65.373,
   "end": 68.409,
   "text": "Even then, the author felt they could have pushed the pair further."
  },
  {
   "id": "intv",
   "start": 69.309,
   "end": 75.596,
   "text": "In your interview: start with a primary, a replica and backups. Say what you would tune first, and what makes you shard."
  },
  {
   "id": "turn",
   "start": 75.896,
   "end": 81.587,
   "text": "Zerodha's replica held every row. So why still take disk snapshots? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Startups",
   "s": 0.4,
   "e": 0.84,
   "line": "hook"
  },
  {
   "w": "are",
   "s": 0.84,
   "e": 0.96,
   "line": "hook"
  },
  {
   "w": "told:",
   "s": 0.96,
   "e": 1.34,
   "line": "hook"
  },
  {
   "w": "plan",
   "s": 1.64,
   "e": 1.88,
   "line": "hook"
  },
  {
   "w": "for",
   "s": 1.88,
   "e": 2.08,
   "line": "hook"
  },
  {
   "w": "millions",
   "s": 2.08,
   "e": 2.36,
   "line": "hook"
  },
  {
   "w": "of",
   "s": 2.36,
   "e": 2.6,
   "line": "hook"
  },
  {
   "w": "users",
   "s": 2.6,
   "e": 2.86,
   "line": "hook"
  },
  {
   "w": "from",
   "s": 2.86,
   "e": 3.12,
   "line": "hook"
  },
  {
   "w": "day",
   "s": 3.12,
   "e": 3.3,
   "line": "hook"
  },
  {
   "w": "one.",
   "s": 3.3,
   "e": 3.56,
   "line": "hook"
  },
  {
   "w": "So",
   "s": 4.043,
   "e": 4.183,
   "line": "ask"
  },
  {
   "w": "your",
   "s": 4.183,
   "e": 4.303,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 4.303,
   "e": 4.743,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 4.743,
   "e": 5.023,
   "line": "ask"
  },
  {
   "w": "design",
   "s": 5.023,
   "e": 5.583,
   "line": "ask"
  },
  {
   "w": "the",
   "s": 5.583,
   "e": 5.863,
   "line": "ask"
  },
  {
   "w": "database",
   "s": 5.863,
   "e": 6.263,
   "line": "ask"
  },
  {
   "w": "for",
   "s": 6.263,
   "e": 6.583,
   "line": "ask"
  },
  {
   "w": "a",
   "s": 6.583,
   "e": 6.663,
   "line": "ask"
  },
  {
   "w": "new",
   "s": 6.663,
   "e": 6.763,
   "line": "ask"
  },
  {
   "w": "app.",
   "s": 6.763,
   "e": 6.963,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 7.376,
   "e": 7.476,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 7.476,
   "e": 7.716,
   "line": "you"
  },
  {
   "w": "one",
   "s": 7.716,
   "e": 8.056,
   "line": "you"
  },
  {
   "w": "database.",
   "s": 8.056,
   "e": 8.436,
   "line": "you"
  },
  {
   "w": "If",
   "s": 8.996,
   "e": 9.156,
   "line": "you"
  },
  {
   "w": "it",
   "s": 9.156,
   "e": 9.276,
   "line": "you"
  },
  {
   "w": "dies,",
   "s": 9.276,
   "e": 9.516,
   "line": "you"
  },
  {
   "w": "restore",
   "s": 9.756,
   "e": 10.036,
   "line": "you"
  },
  {
   "w": "from",
   "s": 10.036,
   "e": 10.276,
   "line": "you"
  },
  {
   "w": "a",
   "s": 10.276,
   "e": 10.336,
   "line": "you"
  },
  {
   "w": "backup.",
   "s": 10.336,
   "e": 10.576,
   "line": "you"
  },
  {
   "w": "Then",
   "s": 11.099,
   "e": 11.219,
   "line": "dies"
  },
  {
   "w": "it",
   "s": 11.219,
   "e": 11.299,
   "line": "dies"
  },
  {
   "w": "dies.",
   "s": 11.299,
   "e": 11.559,
   "line": "dies"
  },
  {
   "w": "Everything",
   "s": 12.079,
   "e": 12.399,
   "line": "dies"
  },
  {
   "w": "waits",
   "s": 12.399,
   "e": 12.799,
   "line": "dies"
  },
  {
   "w": "for",
   "s": 12.799,
   "e": 13.019,
   "line": "dies"
  },
  {
   "w": "the",
   "s": 13.019,
   "e": 13.119,
   "line": "dies"
  },
  {
   "w": "restore,",
   "s": 13.119,
   "e": 13.459,
   "line": "dies"
  },
  {
   "w": "and",
   "s": 13.799,
   "e": 13.879,
   "line": "dies"
  },
  {
   "w": "recent",
   "s": 13.879,
   "e": 14.119,
   "line": "dies"
  },
  {
   "w": "writes",
   "s": 14.119,
   "e": 14.459,
   "line": "dies"
  },
  {
   "w": "may",
   "s": 14.459,
   "e": 14.659,
   "line": "dies"
  },
  {
   "w": "be",
   "s": 14.659,
   "e": 14.759,
   "line": "dies"
  },
  {
   "w": "lost.",
   "s": 14.759,
   "e": 15.019,
   "line": "dies"
  },
  {
   "w": "So",
   "s": 15.673,
   "e": 15.813,
   "line": "big"
  },
  {
   "w": "you",
   "s": 15.813,
   "e": 15.953,
   "line": "big"
  },
  {
   "w": "go",
   "s": 15.953,
   "e": 16.113,
   "line": "big"
  },
  {
   "w": "big:",
   "s": 16.113,
   "e": 16.353,
   "line": "big"
  },
  {
   "w": "a",
   "s": 16.833,
   "e": 16.953,
   "line": "big"
  },
  {
   "w": "distributed",
   "s": 16.953,
   "e": 17.433,
   "line": "big"
  },
  {
   "w": "cluster",
   "s": 17.433,
   "e": 17.933,
   "line": "big"
  },
  {
   "w": "from",
   "s": 17.933,
   "e": 18.193,
   "line": "big"
  },
  {
   "w": "day",
   "s": 18.193,
   "e": 18.373,
   "line": "big"
  },
  {
   "w": "one,",
   "s": 18.373,
   "e": 18.673,
   "line": "big"
  },
  {
   "w": "for",
   "s": 18.973,
   "e": 19.113,
   "line": "big"
  },
  {
   "w": "scale",
   "s": 19.113,
   "e": 19.393,
   "line": "big"
  },
  {
   "w": "that",
   "s": 19.393,
   "e": 19.653,
   "line": "big"
  },
  {
   "w": "may",
   "s": 19.653,
   "e": 19.793,
   "line": "big"
  },
  {
   "w": "never",
   "s": 19.793,
   "e": 20.013,
   "line": "big"
  },
  {
   "w": "come.",
   "s": 20.013,
   "e": 20.273,
   "line": "big"
  },
  {
   "w": "Zerodha,",
   "s": 20.811,
   "e": 21.471,
   "line": "zer"
  },
  {
   "w": "one",
   "s": 21.671,
   "e": 21.811,
   "line": "zer"
  },
  {
   "w": "of",
   "s": 21.811,
   "e": 21.931,
   "line": "zer"
  },
  {
   "w": "India's",
   "s": 21.931,
   "e": 22.371,
   "line": "zer"
  },
  {
   "w": "largest",
   "s": 22.371,
   "e": 22.671,
   "line": "zer"
  },
  {
   "w": "brokers,",
   "s": 22.671,
   "e": 23.211,
   "line": "zer"
  },
  {
   "w": "did",
   "s": 23.551,
   "e": 23.671,
   "line": "zer"
  },
  {
   "w": "neither.",
   "s": 23.671,
   "e": 23.911,
   "line": "zer"
  },
  {
   "w": "For",
   "s": 24.511,
   "e": 24.691,
   "line": "zer"
  },
  {
   "w": "years,",
   "s": 24.691,
   "e": 25.031,
   "line": "zer"
  },
  {
   "w": "its",
   "s": 25.391,
   "e": 25.491,
   "line": "zer"
  },
  {
   "w": "reports",
   "s": 25.491,
   "e": 25.871,
   "line": "zer"
  },
  {
   "w": "database",
   "s": 25.871,
   "e": 26.351,
   "line": "zer"
  },
  {
   "w": "ran",
   "s": 26.351,
   "e": 26.771,
   "line": "zer"
  },
  {
   "w": "on",
   "s": 26.771,
   "e": 26.991,
   "line": "zer"
  },
  {
   "w": "two",
   "s": 26.991,
   "e": 27.211,
   "line": "zer"
  },
  {
   "w": "machines.",
   "s": 27.211,
   "e": 27.511,
   "line": "zer"
  },
  {
   "w": "A",
   "s": 28.758,
   "e": 28.858,
   "line": "name"
  },
  {
   "w": "primary",
   "s": 28.858,
   "e": 29.118,
   "line": "name"
  },
  {
   "w": "takes",
   "s": 29.118,
   "e": 29.698,
   "line": "name"
  },
  {
   "w": "every",
   "s": 29.698,
   "e": 29.978,
   "line": "name"
  },
  {
   "w": "write.",
   "s": 29.978,
   "e": 30.278,
   "line": "name"
  },
  {
   "w": "A",
   "s": 30.878,
   "e": 30.978,
   "line": "name"
  },
  {
   "w": "replica",
   "s": 30.978,
   "e": 31.318,
   "line": "name"
  },
  {
   "w": "keeps",
   "s": 31.318,
   "e": 31.678,
   "line": "name"
  },
  {
   "w": "a",
   "s": 31.678,
   "e": 31.858,
   "line": "name"
  },
  {
   "w": "copy",
   "s": 31.858,
   "e": 32.118,
   "line": "name"
  },
  {
   "w": "of",
   "s": 32.118,
   "e": 32.278,
   "line": "name"
  },
  {
   "w": "each",
   "s": 32.278,
   "e": 32.438,
   "line": "name"
  },
  {
   "w": "one,",
   "s": 32.438,
   "e": 32.658,
   "line": "name"
  },
  {
   "w": "and",
   "s": 32.858,
   "e": 32.998,
   "line": "name"
  },
  {
   "w": "takes",
   "s": 32.998,
   "e": 33.238,
   "line": "name"
  },
  {
   "w": "over",
   "s": 33.238,
   "e": 33.478,
   "line": "name"
  },
  {
   "w": "if",
   "s": 33.478,
   "e": 33.678,
   "line": "name"
  },
  {
   "w": "the",
   "s": 33.678,
   "e": 33.778,
   "line": "name"
  },
  {
   "w": "primary",
   "s": 33.778,
   "e": 34.098,
   "line": "name"
  },
  {
   "w": "fails.",
   "s": 34.098,
   "e": 34.478,
   "line": "name"
  },
  {
   "w": "Why",
   "s": 35.592,
   "e": 35.712,
   "line": "night"
  },
  {
   "w": "did",
   "s": 35.712,
   "e": 35.812,
   "line": "night"
  },
  {
   "w": "that",
   "s": 35.812,
   "e": 35.992,
   "line": "night"
  },
  {
   "w": "last?",
   "s": 35.992,
   "e": 36.252,
   "line": "night"
  },
  {
   "w": "99%",
   "s": 36.732,
   "e": 37.252,
   "line": "night"
  },
  {
   "w": "of",
   "s": 37.712,
   "e": 37.912,
   "line": "night"
  },
  {
   "w": "writes",
   "s": 37.912,
   "e": 38.092,
   "line": "night"
  },
  {
   "w": "happen",
   "s": 38.092,
   "e": 38.412,
   "line": "night"
  },
  {
   "w": "at",
   "s": 38.412,
   "e": 38.532,
   "line": "night"
  },
  {
   "w": "night.",
   "s": 38.532,
   "e": 38.752,
   "line": "night"
  },
  {
   "w": "After",
   "s": 39.212,
   "e": 39.492,
   "line": "night"
  },
  {
   "w": "trading",
   "s": 39.492,
   "e": 39.912,
   "line": "night"
  },
  {
   "w": "hours,",
   "s": 39.912,
   "e": 40.172,
   "line": "night"
  },
  {
   "w": "activity",
   "s": 40.592,
   "e": 40.912,
   "line": "night"
  },
  {
   "w": "drops",
   "s": 40.912,
   "e": 41.312,
   "line": "night"
  },
  {
   "w": "to",
   "s": 41.312,
   "e": 41.552,
   "line": "night"
  },
  {
   "w": "practically",
   "s": 41.552,
   "e": 41.972,
   "line": "night"
  },
  {
   "w": "nil.",
   "s": 41.972,
   "e": 42.352,
   "line": "night"
  },
  {
   "w": "And",
   "s": 42.768,
   "e": 42.868,
   "line": "tune"
  },
  {
   "w": "they",
   "s": 42.868,
   "e": 43.008,
   "line": "tune"
  },
  {
   "w": "tuned",
   "s": 43.008,
   "e": 43.368,
   "line": "tune"
  },
  {
   "w": "before",
   "s": 43.368,
   "e": 43.608,
   "line": "tune"
  },
  {
   "w": "adding",
   "s": 43.608,
   "e": 43.888,
   "line": "tune"
  },
  {
   "w": "machines:",
   "s": 43.888,
   "e": 44.288,
   "line": "tune"
  },
  {
   "w": "fewer",
   "s": 44.928,
   "e": 45.288,
   "line": "tune"
  },
  {
   "w": "joins,",
   "s": 45.288,
   "e": 45.668,
   "line": "tune"
  },
  {
   "w": "monthly",
   "s": 45.988,
   "e": 46.328,
   "line": "tune"
  },
  {
   "w": "partitions,",
   "s": 46.328,
   "e": 46.988,
   "line": "tune"
  },
  {
   "w": "nightly",
   "s": 47.348,
   "e": 47.708,
   "line": "tune"
  },
  {
   "w": "cleanup,",
   "s": 47.708,
   "e": 48.028,
   "line": "tune"
  },
  {
   "w": "a",
   "s": 48.348,
   "e": 48.428,
   "line": "tune"
  },
  {
   "w": "cache",
   "s": 48.428,
   "e": 48.768,
   "line": "tune"
  },
  {
   "w": "made",
   "s": 48.768,
   "e": 48.988,
   "line": "tune"
  },
  {
   "w": "of",
   "s": 48.988,
   "e": 49.088,
   "line": "tune"
  },
  {
   "w": "Postgres.",
   "s": 49.088,
   "e": 49.548,
   "line": "tune"
  },
  {
   "w": "The",
   "s": 50.164,
   "e": 50.244,
   "line": "cost"
  },
  {
   "w": "cost?",
   "s": 50.244,
   "e": 50.684,
   "line": "cost"
  },
  {
   "w": "Copied",
   "s": 50.904,
   "e": 51.244,
   "line": "cost"
  },
  {
   "w": "data",
   "s": 51.244,
   "e": 51.504,
   "line": "cost"
  },
  {
   "w": "in",
   "s": 51.504,
   "e": 51.664,
   "line": "cost"
  },
  {
   "w": "many",
   "s": 51.664,
   "e": 51.824,
   "line": "cost"
  },
  {
   "w": "places.",
   "s": 51.824,
   "e": 52.264,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 52.844,
   "e": 53.024,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 53.024,
   "e": 53.144,
   "line": "cost"
  },
  {
   "w": "ceiling:",
   "s": 53.144,
   "e": 53.384,
   "line": "cost"
  },
  {
   "w": "they",
   "s": 53.924,
   "e": 54.044,
   "line": "cost"
  },
  {
   "w": "worried",
   "s": 54.044,
   "e": 54.324,
   "line": "cost"
  },
  {
   "w": "about",
   "s": 54.324,
   "e": 54.524,
   "line": "cost"
  },
  {
   "w": "slow",
   "s": 54.524,
   "e": 54.944,
   "line": "cost"
  },
  {
   "w": "nightly",
   "s": 54.944,
   "e": 55.484,
   "line": "cost"
  },
  {
   "w": "imports",
   "s": 55.484,
   "e": 55.824,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 55.824,
   "e": 56.204,
   "line": "cost"
  },
  {
   "w": "long",
   "s": 56.204,
   "e": 56.464,
   "line": "cost"
  },
  {
   "w": "crash",
   "s": 56.464,
   "e": 56.804,
   "line": "cost"
  },
  {
   "w": "recovery.",
   "s": 56.804,
   "e": 57.224,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 57.796,
   "e": 57.896,
   "line": "shard"
  },
  {
   "w": "2020",
   "s": 57.896,
   "e": 58.276,
   "line": "shard"
  },
  {
   "w": "they",
   "s": 58.276,
   "e": 58.876,
   "line": "shard"
  },
  {
   "w": "moved",
   "s": 58.876,
   "e": 59.096,
   "line": "shard"
  },
  {
   "w": "to",
   "s": 59.096,
   "e": 59.336,
   "line": "shard"
  },
  {
   "w": "shards.",
   "s": 59.336,
   "e": 59.776,
   "line": "shard"
  },
  {
   "w": "Splitting",
   "s": 60.236,
   "e": 60.736,
   "line": "shard"
  },
  {
   "w": "close",
   "s": 60.736,
   "e": 60.976,
   "line": "shard"
  },
  {
   "w": "to",
   "s": 60.976,
   "e": 61.216,
   "line": "shard"
  },
  {
   "w": "20",
   "s": 61.216,
   "e": 61.496,
   "line": "shard"
  },
  {
   "w": "terabytes",
   "s": 61.496,
   "e": 61.996,
   "line": "shard"
  },
  {
   "w": "took",
   "s": 61.996,
   "e": 62.276,
   "line": "shard"
  },
  {
   "w": "under",
   "s": 62.276,
   "e": 62.456,
   "line": "shard"
  },
  {
   "w": "two",
   "s": 62.456,
   "e": 62.736,
   "line": "shard"
  },
  {
   "w": "hours,",
   "s": 62.736,
   "e": 63.076,
   "line": "shard"
  },
  {
   "w": "with",
   "s": 63.456,
   "e": 63.636,
   "line": "shard"
  },
  {
   "w": "zero",
   "s": 63.636,
   "e": 63.956,
   "line": "shard"
  },
  {
   "w": "schema",
   "s": 63.956,
   "e": 64.376,
   "line": "shard"
  },
  {
   "w": "changes.",
   "s": 64.376,
   "e": 64.796,
   "line": "shard"
  },
  {
   "w": "Even",
   "s": 65.373,
   "e": 65.593,
   "line": "push"
  },
  {
   "w": "then,",
   "s": 65.593,
   "e": 65.933,
   "line": "push"
  },
  {
   "w": "the",
   "s": 66.253,
   "e": 66.353,
   "line": "push"
  },
  {
   "w": "author",
   "s": 66.353,
   "e": 66.613,
   "line": "push"
  },
  {
   "w": "felt",
   "s": 66.613,
   "e": 66.893,
   "line": "push"
  },
  {
   "w": "they",
   "s": 66.893,
   "e": 67.113,
   "line": "push"
  },
  {
   "w": "could",
   "s": 67.113,
   "e": 67.233,
   "line": "push"
  },
  {
   "w": "have",
   "s": 67.233,
   "e": 67.313,
   "line": "push"
  },
  {
   "w": "pushed",
   "s": 67.313,
   "e": 67.473,
   "line": "push"
  },
  {
   "w": "the",
   "s": 67.473,
   "e": 67.673,
   "line": "push"
  },
  {
   "w": "pair",
   "s": 67.673,
   "e": 67.853,
   "line": "push"
  },
  {
   "w": "further.",
   "s": 67.853,
   "e": 68.173,
   "line": "push"
  },
  {
   "w": "In",
   "s": 69.309,
   "e": 69.409,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 69.409,
   "e": 69.509,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 69.509,
   "e": 69.889,
   "line": "intv"
  },
  {
   "w": "start",
   "s": 70.229,
   "e": 70.489,
   "line": "intv"
  },
  {
   "w": "with",
   "s": 70.489,
   "e": 70.689,
   "line": "intv"
  },
  {
   "w": "a",
   "s": 70.689,
   "e": 70.769,
   "line": "intv"
  },
  {
   "w": "primary,",
   "s": 70.769,
   "e": 71.089,
   "line": "intv"
  },
  {
   "w": "a",
   "s": 71.409,
   "e": 71.459,
   "line": "intv"
  },
  {
   "w": "replica",
   "s": 71.449,
   "e": 71.829,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 71.829,
   "e": 72.089,
   "line": "intv"
  },
  {
   "w": "backups.",
   "s": 72.089,
   "e": 72.409,
   "line": "intv"
  },
  {
   "w": "Say",
   "s": 73.049,
   "e": 73.269,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 73.269,
   "e": 73.429,
   "line": "intv"
  },
  {
   "w": "you",
   "s": 73.429,
   "e": 73.509,
   "line": "intv"
  },
  {
   "w": "would",
   "s": 73.509,
   "e": 73.629,
   "line": "intv"
  },
  {
   "w": "tune",
   "s": 73.629,
   "e": 73.829,
   "line": "intv"
  },
  {
   "w": "first,",
   "s": 73.829,
   "e": 74.129,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 74.469,
   "e": 74.589,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 74.589,
   "e": 74.749,
   "line": "intv"
  },
  {
   "w": "makes",
   "s": 74.749,
   "e": 74.969,
   "line": "intv"
  },
  {
   "w": "you",
   "s": 74.969,
   "e": 75.089,
   "line": "intv"
  },
  {
   "w": "shard.",
   "s": 75.089,
   "e": 75.449,
   "line": "intv"
  },
  {
   "w": "Zerodha's",
   "s": 75.896,
   "e": 76.656,
   "line": "turn"
  },
  {
   "w": "replica",
   "s": 76.656,
   "e": 76.956,
   "line": "turn"
  },
  {
   "w": "held",
   "s": 76.956,
   "e": 77.296,
   "line": "turn"
  },
  {
   "w": "every",
   "s": 77.296,
   "e": 77.636,
   "line": "turn"
  },
  {
   "w": "row.",
   "s": 77.636,
   "e": 77.916,
   "line": "turn"
  },
  {
   "w": "So",
   "s": 78.316,
   "e": 78.476,
   "line": "turn"
  },
  {
   "w": "why",
   "s": 78.476,
   "e": 78.676,
   "line": "turn"
  },
  {
   "w": "still",
   "s": 78.676,
   "e": 78.896,
   "line": "turn"
  },
  {
   "w": "take",
   "s": 78.896,
   "e": 79.236,
   "line": "turn"
  },
  {
   "w": "disk",
   "s": 79.236,
   "e": 79.436,
   "line": "turn"
  },
  {
   "w": "snapshots?",
   "s": 79.436,
   "e": 80.116,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 80.456,
   "e": 80.656,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 80.656,
   "e": 80.816,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 80.816,
   "e": 80.916,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 80.916,
   "e": 80.976,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 80.976,
   "e": 81.256,
   "line": "turn"
  }
 ]
};
