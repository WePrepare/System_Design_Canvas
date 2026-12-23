window.VOICE = {
 "total": 88.202,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 4.916,
   "text": "A transfer commits in Mumbai. A millisecond later, London reads the balance."
  },
  {
   "id": "ask",
   "start": 5.216,
   "end": 8.582,
   "text": "The interviewer asks: can you guarantee London always sees it?"
  },
  {
   "id": "you",
   "start": 8.832,
   "end": 13.061,
   "text": "You say: stamp each transaction with the server's clock. Order by timestamp."
  },
  {
   "id": "slip",
   "start": 13.311,
   "end": 15.016,
   "text": "Sounds right. Here's where it slips."
  },
  {
   "id": "brk",
   "start": 15.316,
   "end": 22.721,
   "text": "Server clocks drift. If Mumbai's runs five milliseconds fast, a later London transaction gets an earlier timestamp."
  },
  {
   "id": "brk2",
   "start": 23.021,
   "end": 25.31,
   "text": "Readers could see effects without their causes."
  },
  {
   "id": "scale",
   "start": 25.61,
   "end": 31.493,
   "text": "Google's Spanner was designed for millions of machines, hundreds of data centres, trillions of rows."
  },
  {
   "id": "name",
   "start": 31.793,
   "end": 40.1,
   "text": "Its guarantee is called external consistency. If one transaction commits before another starts, the first gets the smaller timestamp."
  },
  {
   "id": "tt",
   "start": 40.4,
   "end": 46.21,
   "text": "The trick: admit nobody knows the exact time. TrueTime returns an interval that surely holds it."
  },
  {
   "id": "gps",
   "start": 46.51,
   "end": 53.346,
   "text": "With GPS and atomic clocks, the uncertainty in production is about one to seven milliseconds, typically four."
  },
  {
   "id": "wait",
   "start": 53.646,
   "end": 58.874,
   "text": "Then commit wait: pick a timestamp, and hide the commit until it has surely passed everywhere."
  },
  {
   "id": "wait2",
   "start": 59.174,
   "end": 63.886,
   "text": "So a read that starts afterwards gets a later timestamp, and sees the transfer."
  },
  {
   "id": "paxos",
   "start": 64.186,
   "end": 68.367,
   "text": "Underneath: Paxos groups with leaders, and two-phase commit across groups."
  },
  {
   "id": "cost",
   "start": 68.667,
   "end": 73.161,
   "text": "The cost: every commit waits out the uncertainty, and it needs special hardware."
  },
  {
   "id": "intv",
   "start": 73.461,
   "end": 79.688,
   "text": "In your interview: name the guarantee, consensus per shard, two-phase commit across, and how you order time."
  },
  {
   "id": "turn",
   "start": 79.988,
   "end": 86.602,
   "text": "Your turn: a data centre's GPS and atomic clocks fail. What happens to its commits? Tell me in the comments."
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
   "w": "transfer",
   "s": 0.48,
   "e": 0.94,
   "line": "hook"
  },
  {
   "w": "commits",
   "s": 0.94,
   "e": 1.24,
   "line": "hook"
  },
  {
   "w": "in",
   "s": 1.24,
   "e": 1.44,
   "line": "hook"
  },
  {
   "w": "Mumbai.",
   "s": 1.44,
   "e": 1.64,
   "line": "hook"
  },
  {
   "w": "A",
   "s": 2.24,
   "e": 2.46,
   "line": "hook"
  },
  {
   "w": "millisecond",
   "s": 2.46,
   "e": 2.94,
   "line": "hook"
  },
  {
   "w": "later,",
   "s": 2.94,
   "e": 3.24,
   "line": "hook"
  },
  {
   "w": "London",
   "s": 3.54,
   "e": 3.74,
   "line": "hook"
  },
  {
   "w": "reads",
   "s": 3.74,
   "e": 4.1,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 4.1,
   "e": 4.32,
   "line": "hook"
  },
  {
   "w": "balance.",
   "s": 4.32,
   "e": 4.58,
   "line": "hook"
  },
  {
   "w": "The",
   "s": 5.216,
   "e": 5.316,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 5.316,
   "e": 5.836,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 5.836,
   "e": 6.156,
   "line": "ask"
  },
  {
   "w": "can",
   "s": 6.556,
   "e": 6.716,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 6.716,
   "e": 6.816,
   "line": "ask"
  },
  {
   "w": "guarantee",
   "s": 6.816,
   "e": 7.176,
   "line": "ask"
  },
  {
   "w": "London",
   "s": 7.176,
   "e": 7.536,
   "line": "ask"
  },
  {
   "w": "always",
   "s": 7.536,
   "e": 7.896,
   "line": "ask"
  },
  {
   "w": "sees",
   "s": 7.896,
   "e": 8.236,
   "line": "ask"
  },
  {
   "w": "it?",
   "s": 8.236,
   "e": 8.436,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 8.832,
   "e": 8.952,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 8.952,
   "e": 9.152,
   "line": "you"
  },
  {
   "w": "stamp",
   "s": 9.152,
   "e": 9.612,
   "line": "you"
  },
  {
   "w": "each",
   "s": 9.612,
   "e": 9.812,
   "line": "you"
  },
  {
   "w": "transaction",
   "s": 9.812,
   "e": 10.412,
   "line": "you"
  },
  {
   "w": "with",
   "s": 10.412,
   "e": 10.612,
   "line": "you"
  },
  {
   "w": "the",
   "s": 10.612,
   "e": 10.732,
   "line": "you"
  },
  {
   "w": "server's",
   "s": 10.732,
   "e": 11.112,
   "line": "you"
  },
  {
   "w": "clock.",
   "s": 11.112,
   "e": 11.332,
   "line": "you"
  },
  {
   "w": "Order",
   "s": 11.712,
   "e": 12.032,
   "line": "you"
  },
  {
   "w": "by",
   "s": 12.032,
   "e": 12.272,
   "line": "you"
  },
  {
   "w": "timestamp.",
   "s": 12.272,
   "e": 12.892,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 13.311,
   "e": 13.531,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 13.531,
   "e": 13.811,
   "line": "slip"
  },
  {
   "w": "Here's",
   "s": 14.051,
   "e": 14.331,
   "line": "slip"
  },
  {
   "w": "where",
   "s": 14.331,
   "e": 14.431,
   "line": "slip"
  },
  {
   "w": "it",
   "s": 14.431,
   "e": 14.531,
   "line": "slip"
  },
  {
   "w": "slips.",
   "s": 14.531,
   "e": 14.671,
   "line": "slip"
  },
  {
   "w": "Server",
   "s": 15.316,
   "e": 15.596,
   "line": "brk"
  },
  {
   "w": "clocks",
   "s": 15.596,
   "e": 15.976,
   "line": "brk"
  },
  {
   "w": "drift.",
   "s": 15.976,
   "e": 16.276,
   "line": "brk"
  },
  {
   "w": "If",
   "s": 16.896,
   "e": 17.056,
   "line": "brk"
  },
  {
   "w": "Mumbai's",
   "s": 17.056,
   "e": 17.616,
   "line": "brk"
  },
  {
   "w": "runs",
   "s": 17.616,
   "e": 17.836,
   "line": "brk"
  },
  {
   "w": "five",
   "s": 17.836,
   "e": 18.256,
   "line": "brk"
  },
  {
   "w": "milliseconds",
   "s": 18.256,
   "e": 18.676,
   "line": "brk"
  },
  {
   "w": "fast,",
   "s": 18.676,
   "e": 19.236,
   "line": "brk"
  },
  {
   "w": "a",
   "s": 19.716,
   "e": 19.816,
   "line": "brk"
  },
  {
   "w": "later",
   "s": 19.816,
   "e": 19.996,
   "line": "brk"
  },
  {
   "w": "London",
   "s": 19.996,
   "e": 20.276,
   "line": "brk"
  },
  {
   "w": "transaction",
   "s": 20.276,
   "e": 20.956,
   "line": "brk"
  },
  {
   "w": "gets",
   "s": 20.956,
   "e": 21.356,
   "line": "brk"
  },
  {
   "w": "an",
   "s": 21.356,
   "e": 21.536,
   "line": "brk"
  },
  {
   "w": "earlier",
   "s": 21.536,
   "e": 21.776,
   "line": "brk"
  },
  {
   "w": "timestamp.",
   "s": 21.776,
   "e": 22.556,
   "line": "brk"
  },
  {
   "w": "Readers",
   "s": 23.021,
   "e": 23.361,
   "line": "brk2"
  },
  {
   "w": "could",
   "s": 23.361,
   "e": 23.601,
   "line": "brk2"
  },
  {
   "w": "see",
   "s": 23.601,
   "e": 23.781,
   "line": "brk2"
  },
  {
   "w": "effects",
   "s": 23.781,
   "e": 24.121,
   "line": "brk2"
  },
  {
   "w": "without",
   "s": 24.121,
   "e": 24.441,
   "line": "brk2"
  },
  {
   "w": "their",
   "s": 24.441,
   "e": 24.641,
   "line": "brk2"
  },
  {
   "w": "causes.",
   "s": 24.641,
   "e": 24.981,
   "line": "brk2"
  },
  {
   "w": "Google's",
   "s": 25.61,
   "e": 26.01,
   "line": "scale"
  },
  {
   "w": "Spanner",
   "s": 26.01,
   "e": 26.31,
   "line": "scale"
  },
  {
   "w": "was",
   "s": 26.31,
   "e": 26.51,
   "line": "scale"
  },
  {
   "w": "designed",
   "s": 26.51,
   "e": 26.97,
   "line": "scale"
  },
  {
   "w": "for",
   "s": 26.97,
   "e": 27.25,
   "line": "scale"
  },
  {
   "w": "millions",
   "s": 27.25,
   "e": 27.57,
   "line": "scale"
  },
  {
   "w": "of",
   "s": 27.57,
   "e": 27.79,
   "line": "scale"
  },
  {
   "w": "machines,",
   "s": 27.79,
   "e": 28.13,
   "line": "scale"
  },
  {
   "w": "hundreds",
   "s": 28.73,
   "e": 29.05,
   "line": "scale"
  },
  {
   "w": "of",
   "s": 29.05,
   "e": 29.29,
   "line": "scale"
  },
  {
   "w": "data",
   "s": 29.29,
   "e": 29.49,
   "line": "scale"
  },
  {
   "w": "centres,",
   "s": 29.49,
   "e": 29.85,
   "line": "scale"
  },
  {
   "w": "trillions",
   "s": 30.31,
   "e": 30.71,
   "line": "scale"
  },
  {
   "w": "of",
   "s": 30.71,
   "e": 30.93,
   "line": "scale"
  },
  {
   "w": "rows.",
   "s": 30.93,
   "e": 31.17,
   "line": "scale"
  },
  {
   "w": "Its",
   "s": 31.793,
   "e": 31.933,
   "line": "name"
  },
  {
   "w": "guarantee",
   "s": 31.933,
   "e": 32.333,
   "line": "name"
  },
  {
   "w": "is",
   "s": 32.333,
   "e": 32.753,
   "line": "name"
  },
  {
   "w": "called",
   "s": 32.753,
   "e": 32.993,
   "line": "name"
  },
  {
   "w": "external",
   "s": 32.993,
   "e": 33.573,
   "line": "name"
  },
  {
   "w": "consistency.",
   "s": 33.573,
   "e": 34.353,
   "line": "name"
  },
  {
   "w": "If",
   "s": 35.053,
   "e": 35.193,
   "line": "name"
  },
  {
   "w": "one",
   "s": 35.193,
   "e": 35.393,
   "line": "name"
  },
  {
   "w": "transaction",
   "s": 35.393,
   "e": 36.013,
   "line": "name"
  },
  {
   "w": "commits",
   "s": 36.013,
   "e": 36.473,
   "line": "name"
  },
  {
   "w": "before",
   "s": 36.473,
   "e": 36.753,
   "line": "name"
  },
  {
   "w": "another",
   "s": 36.753,
   "e": 37.013,
   "line": "name"
  },
  {
   "w": "starts,",
   "s": 37.013,
   "e": 37.493,
   "line": "name"
  },
  {
   "w": "the",
   "s": 37.953,
   "e": 38.033,
   "line": "name"
  },
  {
   "w": "first",
   "s": 38.033,
   "e": 38.333,
   "line": "name"
  },
  {
   "w": "gets",
   "s": 38.333,
   "e": 38.653,
   "line": "name"
  },
  {
   "w": "the",
   "s": 38.653,
   "e": 38.873,
   "line": "name"
  },
  {
   "w": "smaller",
   "s": 38.873,
   "e": 39.173,
   "line": "name"
  },
  {
   "w": "timestamp.",
   "s": 39.173,
   "e": 39.953,
   "line": "name"
  },
  {
   "w": "The",
   "s": 40.4,
   "e": 40.48,
   "line": "tt"
  },
  {
   "w": "trick:",
   "s": 40.48,
   "e": 40.86,
   "line": "tt"
  },
  {
   "w": "admit",
   "s": 41.02,
   "e": 41.28,
   "line": "tt"
  },
  {
   "w": "nobody",
   "s": 41.28,
   "e": 41.72,
   "line": "tt"
  },
  {
   "w": "knows",
   "s": 41.72,
   "e": 42.06,
   "line": "tt"
  },
  {
   "w": "the",
   "s": 42.06,
   "e": 42.28,
   "line": "tt"
  },
  {
   "w": "exact",
   "s": 42.28,
   "e": 42.48,
   "line": "tt"
  },
  {
   "w": "time.",
   "s": 42.48,
   "e": 42.96,
   "line": "tt"
  },
  {
   "w": "TrueTime",
   "s": 43.42,
   "e": 43.98,
   "line": "tt"
  },
  {
   "w": "returns",
   "s": 43.98,
   "e": 44.36,
   "line": "tt"
  },
  {
   "w": "an",
   "s": 44.36,
   "e": 44.64,
   "line": "tt"
  },
  {
   "w": "interval",
   "s": 44.64,
   "e": 44.96,
   "line": "tt"
  },
  {
   "w": "that",
   "s": 44.96,
   "e": 45.24,
   "line": "tt"
  },
  {
   "w": "surely",
   "s": 45.24,
   "e": 45.58,
   "line": "tt"
  },
  {
   "w": "holds",
   "s": 45.58,
   "e": 45.96,
   "line": "tt"
  },
  {
   "w": "it.",
   "s": 45.96,
   "e": 46.18,
   "line": "tt"
  },
  {
   "w": "With",
   "s": 46.51,
   "e": 46.65,
   "line": "gps"
  },
  {
   "w": "GPS",
   "s": 46.65,
   "e": 47.15,
   "line": "gps"
  },
  {
   "w": "and",
   "s": 47.15,
   "e": 47.65,
   "line": "gps"
  },
  {
   "w": "atomic",
   "s": 47.65,
   "e": 47.99,
   "line": "gps"
  },
  {
   "w": "clocks,",
   "s": 47.99,
   "e": 48.47,
   "line": "gps"
  },
  {
   "w": "the",
   "s": 48.67,
   "e": 48.99,
   "line": "gps"
  },
  {
   "w": "uncertainty",
   "s": 48.99,
   "e": 49.49,
   "line": "gps"
  },
  {
   "w": "in",
   "s": 49.49,
   "e": 49.73,
   "line": "gps"
  },
  {
   "w": "production",
   "s": 49.73,
   "e": 50.11,
   "line": "gps"
  },
  {
   "w": "is",
   "s": 50.11,
   "e": 50.49,
   "line": "gps"
  },
  {
   "w": "about",
   "s": 50.49,
   "e": 50.67,
   "line": "gps"
  },
  {
   "w": "one",
   "s": 50.67,
   "e": 50.97,
   "line": "gps"
  },
  {
   "w": "to",
   "s": 50.97,
   "e": 51.11,
   "line": "gps"
  },
  {
   "w": "seven",
   "s": 51.11,
   "e": 51.41,
   "line": "gps"
  },
  {
   "w": "milliseconds,",
   "s": 51.41,
   "e": 51.97,
   "line": "gps"
  },
  {
   "w": "typically",
   "s": 52.33,
   "e": 52.89,
   "line": "gps"
  },
  {
   "w": "four.",
   "s": 52.89,
   "e": 53.15,
   "line": "gps"
  },
  {
   "w": "Then",
   "s": 53.646,
   "e": 53.826,
   "line": "wait"
  },
  {
   "w": "commit",
   "s": 53.826,
   "e": 54.086,
   "line": "wait"
  },
  {
   "w": "wait:",
   "s": 54.086,
   "e": 54.406,
   "line": "wait"
  },
  {
   "w": "pick",
   "s": 54.946,
   "e": 55.086,
   "line": "wait"
  },
  {
   "w": "a",
   "s": 55.086,
   "e": 55.206,
   "line": "wait"
  },
  {
   "w": "timestamp,",
   "s": 55.206,
   "e": 55.806,
   "line": "wait"
  },
  {
   "w": "and",
   "s": 56.166,
   "e": 56.246,
   "line": "wait"
  },
  {
   "w": "hide",
   "s": 56.246,
   "e": 56.466,
   "line": "wait"
  },
  {
   "w": "the",
   "s": 56.466,
   "e": 56.626,
   "line": "wait"
  },
  {
   "w": "commit",
   "s": 56.626,
   "e": 56.906,
   "line": "wait"
  },
  {
   "w": "until",
   "s": 56.906,
   "e": 57.206,
   "line": "wait"
  },
  {
   "w": "it",
   "s": 57.206,
   "e": 57.366,
   "line": "wait"
  },
  {
   "w": "has",
   "s": 57.366,
   "e": 57.446,
   "line": "wait"
  },
  {
   "w": "surely",
   "s": 57.446,
   "e": 57.746,
   "line": "wait"
  },
  {
   "w": "passed",
   "s": 57.746,
   "e": 58.166,
   "line": "wait"
  },
  {
   "w": "everywhere.",
   "s": 58.166,
   "e": 58.526,
   "line": "wait"
  },
  {
   "w": "So",
   "s": 59.174,
   "e": 59.314,
   "line": "wait2"
  },
  {
   "w": "a",
   "s": 59.314,
   "e": 59.474,
   "line": "wait2"
  },
  {
   "w": "read",
   "s": 59.474,
   "e": 59.654,
   "line": "wait2"
  },
  {
   "w": "that",
   "s": 59.654,
   "e": 59.894,
   "line": "wait2"
  },
  {
   "w": "starts",
   "s": 59.894,
   "e": 60.134,
   "line": "wait2"
  },
  {
   "w": "afterwards",
   "s": 60.134,
   "e": 60.694,
   "line": "wait2"
  },
  {
   "w": "gets",
   "s": 60.694,
   "e": 61.294,
   "line": "wait2"
  },
  {
   "w": "a",
   "s": 61.294,
   "e": 61.494,
   "line": "wait2"
  },
  {
   "w": "later",
   "s": 61.494,
   "e": 61.574,
   "line": "wait2"
  },
  {
   "w": "timestamp,",
   "s": 61.574,
   "e": 62.314,
   "line": "wait2"
  },
  {
   "w": "and",
   "s": 62.594,
   "e": 62.794,
   "line": "wait2"
  },
  {
   "w": "sees",
   "s": 62.794,
   "e": 62.994,
   "line": "wait2"
  },
  {
   "w": "the",
   "s": 62.994,
   "e": 63.214,
   "line": "wait2"
  },
  {
   "w": "transfer.",
   "s": 63.214,
   "e": 63.694,
   "line": "wait2"
  },
  {
   "w": "Underneath:",
   "s": 64.186,
   "e": 64.746,
   "line": "paxos"
  },
  {
   "w": "Paxos",
   "s": 65.106,
   "e": 65.526,
   "line": "paxos"
  },
  {
   "w": "groups",
   "s": 65.526,
   "e": 65.786,
   "line": "paxos"
  },
  {
   "w": "with",
   "s": 65.786,
   "e": 66.026,
   "line": "paxos"
  },
  {
   "w": "leaders,",
   "s": 66.026,
   "e": 66.386,
   "line": "paxos"
  },
  {
   "w": "and",
   "s": 66.606,
   "e": 66.706,
   "line": "paxos"
  },
  {
   "w": "two-phase",
   "s": 66.706,
   "e": 67.186,
   "line": "paxos"
  },
  {
   "w": "commit",
   "s": 67.186,
   "e": 67.466,
   "line": "paxos"
  },
  {
   "w": "across",
   "s": 67.466,
   "e": 67.726,
   "line": "paxos"
  },
  {
   "w": "groups.",
   "s": 67.726,
   "e": 68.066,
   "line": "paxos"
  },
  {
   "w": "The",
   "s": 68.667,
   "e": 68.747,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 68.747,
   "e": 69.187,
   "line": "cost"
  },
  {
   "w": "every",
   "s": 69.447,
   "e": 69.687,
   "line": "cost"
  },
  {
   "w": "commit",
   "s": 69.687,
   "e": 70.007,
   "line": "cost"
  },
  {
   "w": "waits",
   "s": 70.007,
   "e": 70.287,
   "line": "cost"
  },
  {
   "w": "out",
   "s": 70.287,
   "e": 70.487,
   "line": "cost"
  },
  {
   "w": "the",
   "s": 70.487,
   "e": 70.607,
   "line": "cost"
  },
  {
   "w": "uncertainty,",
   "s": 70.607,
   "e": 71.087,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 71.587,
   "e": 71.747,
   "line": "cost"
  },
  {
   "w": "it",
   "s": 71.747,
   "e": 71.827,
   "line": "cost"
  },
  {
   "w": "needs",
   "s": 71.827,
   "e": 72.047,
   "line": "cost"
  },
  {
   "w": "special",
   "s": 72.047,
   "e": 72.427,
   "line": "cost"
  },
  {
   "w": "hardware.",
   "s": 72.427,
   "e": 72.887,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 73.461,
   "e": 73.561,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 73.561,
   "e": 73.661,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 73.661,
   "e": 74.041,
   "line": "intv"
  },
  {
   "w": "name",
   "s": 74.481,
   "e": 74.721,
   "line": "intv"
  },
  {
   "w": "the",
   "s": 74.721,
   "e": 74.861,
   "line": "intv"
  },
  {
   "w": "guarantee,",
   "s": 74.861,
   "e": 75.321,
   "line": "intv"
  },
  {
   "w": "consensus",
   "s": 75.581,
   "e": 75.961,
   "line": "intv"
  },
  {
   "w": "per",
   "s": 75.961,
   "e": 76.301,
   "line": "intv"
  },
  {
   "w": "shard,",
   "s": 76.301,
   "e": 76.741,
   "line": "intv"
  },
  {
   "w": "two-phase",
   "s": 76.741,
   "e": 77.501,
   "line": "intv"
  },
  {
   "w": "commit",
   "s": 77.501,
   "e": 77.781,
   "line": "intv"
  },
  {
   "w": "across,",
   "s": 77.781,
   "e": 78.141,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 78.461,
   "e": 78.581,
   "line": "intv"
  },
  {
   "w": "how",
   "s": 78.581,
   "e": 78.761,
   "line": "intv"
  },
  {
   "w": "you",
   "s": 78.761,
   "e": 78.941,
   "line": "intv"
  },
  {
   "w": "order",
   "s": 78.941,
   "e": 79.141,
   "line": "intv"
  },
  {
   "w": "time.",
   "s": 79.141,
   "e": 79.481,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 79.988,
   "e": 80.108,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 80.108,
   "e": 80.488,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 80.748,
   "e": 80.848,
   "line": "turn"
  },
  {
   "w": "data",
   "s": 80.848,
   "e": 81.068,
   "line": "turn"
  },
  {
   "w": "centre's",
   "s": 81.068,
   "e": 81.608,
   "line": "turn"
  },
  {
   "w": "GPS",
   "s": 81.608,
   "e": 82.088,
   "line": "turn"
  },
  {
   "w": "and",
   "s": 82.088,
   "e": 82.508,
   "line": "turn"
  },
  {
   "w": "atomic",
   "s": 82.508,
   "e": 82.828,
   "line": "turn"
  },
  {
   "w": "clocks",
   "s": 82.828,
   "e": 83.148,
   "line": "turn"
  },
  {
   "w": "fail.",
   "s": 83.148,
   "e": 83.508,
   "line": "turn"
  },
  {
   "w": "What",
   "s": 83.968,
   "e": 84.108,
   "line": "turn"
  },
  {
   "w": "happens",
   "s": 84.108,
   "e": 84.348,
   "line": "turn"
  },
  {
   "w": "to",
   "s": 84.348,
   "e": 84.588,
   "line": "turn"
  },
  {
   "w": "its",
   "s": 84.588,
   "e": 84.748,
   "line": "turn"
  },
  {
   "w": "commits?",
   "s": 84.748,
   "e": 85.008,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 85.488,
   "e": 85.668,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 85.668,
   "e": 85.848,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 85.848,
   "e": 85.948,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 85.948,
   "e": 86.008,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 86.008,
   "e": 86.268,
   "line": "turn"
  }
 ]
};
