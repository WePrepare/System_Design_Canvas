window.VOICE = {
 "total": 86.72,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 5.832,
   "text": "Five servers hold copies of the same data. One boss decides the order of every change."
  },
  {
   "id": "crash",
   "start": 6.132,
   "end": 7.357,
   "text": "Then the boss crashes."
  },
  {
   "id": "ask",
   "start": 7.707,
   "end": 10.711,
   "text": "The interviewer asks: how do the other four pick a new boss?"
  },
  {
   "id": "you",
   "start": 10.961,
   "end": 13.297,
   "text": "You say: whoever notices first takes over."
  },
  {
   "id": "slip",
   "start": 13.547,
   "end": 15.253,
   "text": "Sounds right. Here's where it slips."
  },
  {
   "id": "brk",
   "start": 15.653,
   "end": 21.25,
   "text": "The network is unreliable. Two servers can each decide the boss is dead, and crown themselves."
  },
  {
   "id": "brk2",
   "start": 21.55,
   "end": 25.317,
   "text": "Two bosses take writes, so the copies drift apart: split brain."
  },
  {
   "id": "name",
   "start": 25.717,
   "end": 32.565,
   "text": "This is called consensus. In Raft, a leader needs votes from a majority, so five servers survive two failures."
  },
  {
   "id": "hb",
   "start": 32.915,
   "end": 39.176,
   "text": "The leader sends heartbeats. A follower that hears nothing times out, starts a new term, and asks for votes."
  },
  {
   "id": "vote",
   "start": 39.476,
   "end": 43.253,
   "text": "Each server votes once per term, so two candidates can't both win."
  },
  {
   "id": "rand",
   "start": 43.603,
   "end": 49.469,
   "text": "Timers are random, 150 to 300 milliseconds, so usually one runs out first."
  },
  {
   "id": "gh",
   "start": 49.869,
   "end": 57.214,
   "text": "GitHub's failover tool, Orchestrator, is built on Raft. In 2018, a network split lasted 43 seconds."
  },
  {
   "id": "gh2",
   "start": 57.514,
   "end": 61.843,
   "text": "The majority side formed a quorum and took over. The cut-off side stepped down."
  },
  {
   "id": "cost",
   "start": 62.243,
   "end": 70.575,
   "text": "The catch: it then promoted databases across the country, and the apps couldn't cope. Consensus decides who leads, not whether it's wise."
  },
  {
   "id": "intv",
   "start": 70.975,
   "end": 78.087,
   "text": "In your interview: use consensus, not first to notice. Pick three or five servers. Say what writes do during an election."
  },
  {
   "id": "turn",
   "start": 78.487,
   "end": 85.12,
   "text": "Your turn: five servers, one down. Two candidates get two votes each. Who's in charge? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Five",
   "s": 0.4,
   "e": 0.62,
   "line": "hook"
  },
  {
   "w": "servers",
   "s": 0.62,
   "e": 1.06,
   "line": "hook"
  },
  {
   "w": "hold",
   "s": 1.06,
   "e": 1.4,
   "line": "hook"
  },
  {
   "w": "copies",
   "s": 1.4,
   "e": 1.82,
   "line": "hook"
  },
  {
   "w": "of",
   "s": 1.82,
   "e": 2.06,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 2.06,
   "e": 2.18,
   "line": "hook"
  },
  {
   "w": "same",
   "s": 2.18,
   "e": 2.42,
   "line": "hook"
  },
  {
   "w": "data.",
   "s": 2.42,
   "e": 2.74,
   "line": "hook"
  },
  {
   "w": "One",
   "s": 3.32,
   "e": 3.56,
   "line": "hook"
  },
  {
   "w": "boss",
   "s": 3.56,
   "e": 3.82,
   "line": "hook"
  },
  {
   "w": "decides",
   "s": 3.82,
   "e": 4.14,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 4.14,
   "e": 4.48,
   "line": "hook"
  },
  {
   "w": "order",
   "s": 4.48,
   "e": 4.72,
   "line": "hook"
  },
  {
   "w": "of",
   "s": 4.72,
   "e": 4.94,
   "line": "hook"
  },
  {
   "w": "every",
   "s": 4.94,
   "e": 5.2,
   "line": "hook"
  },
  {
   "w": "change.",
   "s": 5.2,
   "e": 5.54,
   "line": "hook"
  },
  {
   "w": "Then",
   "s": 6.132,
   "e": 6.252,
   "line": "crash"
  },
  {
   "w": "the",
   "s": 6.252,
   "e": 6.352,
   "line": "crash"
  },
  {
   "w": "boss",
   "s": 6.352,
   "e": 6.572,
   "line": "crash"
  },
  {
   "w": "crashes.",
   "s": 6.572,
   "e": 6.952,
   "line": "crash"
  },
  {
   "w": "The",
   "s": 7.707,
   "e": 7.807,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 7.807,
   "e": 8.327,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 8.327,
   "e": 8.627,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 8.627,
   "e": 9.147,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 9.147,
   "e": 9.267,
   "line": "ask"
  },
  {
   "w": "the",
   "s": 9.267,
   "e": 9.387,
   "line": "ask"
  },
  {
   "w": "other",
   "s": 9.387,
   "e": 9.487,
   "line": "ask"
  },
  {
   "w": "four",
   "s": 9.487,
   "e": 9.747,
   "line": "ask"
  },
  {
   "w": "pick",
   "s": 9.747,
   "e": 9.967,
   "line": "ask"
  },
  {
   "w": "a",
   "s": 9.967,
   "e": 10.067,
   "line": "ask"
  },
  {
   "w": "new",
   "s": 10.067,
   "e": 10.167,
   "line": "ask"
  },
  {
   "w": "boss?",
   "s": 10.167,
   "e": 10.407,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 10.961,
   "e": 11.081,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 11.081,
   "e": 11.341,
   "line": "you"
  },
  {
   "w": "whoever",
   "s": 11.581,
   "e": 11.781,
   "line": "you"
  },
  {
   "w": "notices",
   "s": 11.781,
   "e": 12.161,
   "line": "you"
  },
  {
   "w": "first",
   "s": 12.161,
   "e": 12.461,
   "line": "you"
  },
  {
   "w": "takes",
   "s": 12.461,
   "e": 12.841,
   "line": "you"
  },
  {
   "w": "over.",
   "s": 12.841,
   "e": 13.061,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 13.547,
   "e": 13.767,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 13.767,
   "e": 14.047,
   "line": "slip"
  },
  {
   "w": "Here's",
   "s": 14.287,
   "e": 14.567,
   "line": "slip"
  },
  {
   "w": "where",
   "s": 14.567,
   "e": 14.667,
   "line": "slip"
  },
  {
   "w": "it",
   "s": 14.667,
   "e": 14.767,
   "line": "slip"
  },
  {
   "w": "slips.",
   "s": 14.767,
   "e": 14.907,
   "line": "slip"
  },
  {
   "w": "The",
   "s": 15.653,
   "e": 15.733,
   "line": "brk"
  },
  {
   "w": "network",
   "s": 15.733,
   "e": 16.033,
   "line": "brk"
  },
  {
   "w": "is",
   "s": 16.033,
   "e": 16.273,
   "line": "brk"
  },
  {
   "w": "unreliable.",
   "s": 16.273,
   "e": 17.033,
   "line": "brk"
  },
  {
   "w": "Two",
   "s": 17.513,
   "e": 17.693,
   "line": "brk"
  },
  {
   "w": "servers",
   "s": 17.693,
   "e": 18.093,
   "line": "brk"
  },
  {
   "w": "can",
   "s": 18.093,
   "e": 18.353,
   "line": "brk"
  },
  {
   "w": "each",
   "s": 18.353,
   "e": 18.573,
   "line": "brk"
  },
  {
   "w": "decide",
   "s": 18.573,
   "e": 18.933,
   "line": "brk"
  },
  {
   "w": "the",
   "s": 18.933,
   "e": 19.113,
   "line": "brk"
  },
  {
   "w": "boss",
   "s": 19.113,
   "e": 19.373,
   "line": "brk"
  },
  {
   "w": "is",
   "s": 19.373,
   "e": 19.553,
   "line": "brk"
  },
  {
   "w": "dead,",
   "s": 19.553,
   "e": 19.833,
   "line": "brk"
  },
  {
   "w": "and",
   "s": 20.153,
   "e": 20.253,
   "line": "brk"
  },
  {
   "w": "crown",
   "s": 20.253,
   "e": 20.493,
   "line": "brk"
  },
  {
   "w": "themselves.",
   "s": 20.493,
   "e": 21.033,
   "line": "brk"
  },
  {
   "w": "Two",
   "s": 21.55,
   "e": 21.69,
   "line": "brk2"
  },
  {
   "w": "bosses",
   "s": 21.69,
   "e": 21.95,
   "line": "brk2"
  },
  {
   "w": "take",
   "s": 21.95,
   "e": 22.35,
   "line": "brk2"
  },
  {
   "w": "writes,",
   "s": 22.35,
   "e": 22.59,
   "line": "brk2"
  },
  {
   "w": "so",
   "s": 22.73,
   "e": 22.83,
   "line": "brk2"
  },
  {
   "w": "the",
   "s": 22.83,
   "e": 22.95,
   "line": "brk2"
  },
  {
   "w": "copies",
   "s": 22.95,
   "e": 23.21,
   "line": "brk2"
  },
  {
   "w": "drift",
   "s": 23.21,
   "e": 23.53,
   "line": "brk2"
  },
  {
   "w": "apart:",
   "s": 23.53,
   "e": 23.87,
   "line": "brk2"
  },
  {
   "w": "split",
   "s": 24.31,
   "e": 24.67,
   "line": "brk2"
  },
  {
   "w": "brain.",
   "s": 24.67,
   "e": 24.99,
   "line": "brk2"
  },
  {
   "w": "This",
   "s": 25.717,
   "e": 25.857,
   "line": "name"
  },
  {
   "w": "is",
   "s": 25.857,
   "e": 25.997,
   "line": "name"
  },
  {
   "w": "called",
   "s": 25.997,
   "e": 26.237,
   "line": "name"
  },
  {
   "w": "consensus.",
   "s": 26.237,
   "e": 26.777,
   "line": "name"
  },
  {
   "w": "In",
   "s": 27.597,
   "e": 27.717,
   "line": "name"
  },
  {
   "w": "Raft,",
   "s": 27.717,
   "e": 28.177,
   "line": "name"
  },
  {
   "w": "a",
   "s": 28.317,
   "e": 28.437,
   "line": "name"
  },
  {
   "w": "leader",
   "s": 28.437,
   "e": 28.597,
   "line": "name"
  },
  {
   "w": "needs",
   "s": 28.597,
   "e": 28.897,
   "line": "name"
  },
  {
   "w": "votes",
   "s": 28.897,
   "e": 29.177,
   "line": "name"
  },
  {
   "w": "from",
   "s": 29.177,
   "e": 29.417,
   "line": "name"
  },
  {
   "w": "a",
   "s": 29.417,
   "e": 29.497,
   "line": "name"
  },
  {
   "w": "majority,",
   "s": 29.497,
   "e": 29.877,
   "line": "name"
  },
  {
   "w": "so",
   "s": 30.277,
   "e": 30.417,
   "line": "name"
  },
  {
   "w": "five",
   "s": 30.417,
   "e": 30.737,
   "line": "name"
  },
  {
   "w": "servers",
   "s": 30.737,
   "e": 31.137,
   "line": "name"
  },
  {
   "w": "survive",
   "s": 31.137,
   "e": 31.477,
   "line": "name"
  },
  {
   "w": "two",
   "s": 31.477,
   "e": 31.897,
   "line": "name"
  },
  {
   "w": "failures.",
   "s": 31.897,
   "e": 32.237,
   "line": "name"
  },
  {
   "w": "The",
   "s": 32.915,
   "e": 33.015,
   "line": "hb"
  },
  {
   "w": "leader",
   "s": 33.015,
   "e": 33.215,
   "line": "hb"
  },
  {
   "w": "sends",
   "s": 33.215,
   "e": 33.535,
   "line": "hb"
  },
  {
   "w": "heartbeats.",
   "s": 33.535,
   "e": 34.195,
   "line": "hb"
  },
  {
   "w": "A",
   "s": 34.655,
   "e": 34.775,
   "line": "hb"
  },
  {
   "w": "follower",
   "s": 34.775,
   "e": 35.095,
   "line": "hb"
  },
  {
   "w": "that",
   "s": 35.095,
   "e": 35.415,
   "line": "hb"
  },
  {
   "w": "hears",
   "s": 35.415,
   "e": 35.595,
   "line": "hb"
  },
  {
   "w": "nothing",
   "s": 35.595,
   "e": 35.895,
   "line": "hb"
  },
  {
   "w": "times",
   "s": 35.895,
   "e": 36.395,
   "line": "hb"
  },
  {
   "w": "out,",
   "s": 36.395,
   "e": 36.635,
   "line": "hb"
  },
  {
   "w": "starts",
   "s": 36.935,
   "e": 37.175,
   "line": "hb"
  },
  {
   "w": "a",
   "s": 37.175,
   "e": 37.375,
   "line": "hb"
  },
  {
   "w": "new",
   "s": 37.375,
   "e": 37.495,
   "line": "hb"
  },
  {
   "w": "term,",
   "s": 37.495,
   "e": 37.775,
   "line": "hb"
  },
  {
   "w": "and",
   "s": 38.055,
   "e": 38.135,
   "line": "hb"
  },
  {
   "w": "asks",
   "s": 38.135,
   "e": 38.415,
   "line": "hb"
  },
  {
   "w": "for",
   "s": 38.415,
   "e": 38.635,
   "line": "hb"
  },
  {
   "w": "votes.",
   "s": 38.635,
   "e": 38.875,
   "line": "hb"
  },
  {
   "w": "Each",
   "s": 39.476,
   "e": 39.636,
   "line": "vote"
  },
  {
   "w": "server",
   "s": 39.636,
   "e": 39.936,
   "line": "vote"
  },
  {
   "w": "votes",
   "s": 39.936,
   "e": 40.296,
   "line": "vote"
  },
  {
   "w": "once",
   "s": 40.296,
   "e": 40.496,
   "line": "vote"
  },
  {
   "w": "per",
   "s": 40.496,
   "e": 40.716,
   "line": "vote"
  },
  {
   "w": "term,",
   "s": 40.716,
   "e": 41.036,
   "line": "vote"
  },
  {
   "w": "so",
   "s": 41.356,
   "e": 41.496,
   "line": "vote"
  },
  {
   "w": "two",
   "s": 41.496,
   "e": 41.716,
   "line": "vote"
  },
  {
   "w": "candidates",
   "s": 41.716,
   "e": 42.056,
   "line": "vote"
  },
  {
   "w": "can't",
   "s": 42.056,
   "e": 42.576,
   "line": "vote"
  },
  {
   "w": "both",
   "s": 42.576,
   "e": 42.756,
   "line": "vote"
  },
  {
   "w": "win.",
   "s": 42.756,
   "e": 43.036,
   "line": "vote"
  },
  {
   "w": "Timers",
   "s": 43.603,
   "e": 44.083,
   "line": "rand"
  },
  {
   "w": "are",
   "s": 44.083,
   "e": 44.223,
   "line": "rand"
  },
  {
   "w": "random,",
   "s": 44.223,
   "e": 44.623,
   "line": "rand"
  },
  {
   "w": "150",
   "s": 45.083,
   "e": 45.543,
   "line": "rand"
  },
  {
   "w": "to",
   "s": 45.543,
   "e": 46.103,
   "line": "rand"
  },
  {
   "w": "300",
   "s": 46.103,
   "e": 46.463,
   "line": "rand"
  },
  {
   "w": "milliseconds,",
   "s": 46.463,
   "e": 47.023,
   "line": "rand"
  },
  {
   "w": "so",
   "s": 47.483,
   "e": 47.683,
   "line": "rand"
  },
  {
   "w": "usually",
   "s": 47.683,
   "e": 48.143,
   "line": "rand"
  },
  {
   "w": "one",
   "s": 48.143,
   "e": 48.423,
   "line": "rand"
  },
  {
   "w": "runs",
   "s": 48.423,
   "e": 48.683,
   "line": "rand"
  },
  {
   "w": "out",
   "s": 48.683,
   "e": 48.883,
   "line": "rand"
  },
  {
   "w": "first.",
   "s": 48.883,
   "e": 49.143,
   "line": "rand"
  },
  {
   "w": "GitHub's",
   "s": 49.869,
   "e": 50.289,
   "line": "gh"
  },
  {
   "w": "failover",
   "s": 50.289,
   "e": 50.709,
   "line": "gh"
  },
  {
   "w": "tool,",
   "s": 50.709,
   "e": 51.069,
   "line": "gh"
  },
  {
   "w": "Orchestrator,",
   "s": 51.329,
   "e": 51.889,
   "line": "gh"
  },
  {
   "w": "is",
   "s": 52.149,
   "e": 52.269,
   "line": "gh"
  },
  {
   "w": "built",
   "s": 52.269,
   "e": 52.509,
   "line": "gh"
  },
  {
   "w": "on",
   "s": 52.509,
   "e": 52.749,
   "line": "gh"
  },
  {
   "w": "Raft.",
   "s": 52.749,
   "e": 53.169,
   "line": "gh"
  },
  {
   "w": "In",
   "s": 53.609,
   "e": 53.849,
   "line": "gh"
  },
  {
   "w": "2018,",
   "s": 53.849,
   "e": 54.369,
   "line": "gh"
  },
  {
   "w": "a",
   "s": 54.809,
   "e": 54.909,
   "line": "gh"
  },
  {
   "w": "network",
   "s": 54.909,
   "e": 55.169,
   "line": "gh"
  },
  {
   "w": "split",
   "s": 55.169,
   "e": 55.509,
   "line": "gh"
  },
  {
   "w": "lasted",
   "s": 55.509,
   "e": 55.949,
   "line": "gh"
  },
  {
   "w": "43",
   "s": 55.949,
   "e": 56.549,
   "line": "gh"
  },
  {
   "w": "seconds.",
   "s": 56.549,
   "e": 56.929,
   "line": "gh"
  },
  {
   "w": "The",
   "s": 57.514,
   "e": 57.594,
   "line": "gh2"
  },
  {
   "w": "majority",
   "s": 57.594,
   "e": 57.894,
   "line": "gh2"
  },
  {
   "w": "side",
   "s": 57.894,
   "e": 58.294,
   "line": "gh2"
  },
  {
   "w": "formed",
   "s": 58.294,
   "e": 58.634,
   "line": "gh2"
  },
  {
   "w": "a",
   "s": 58.634,
   "e": 58.814,
   "line": "gh2"
  },
  {
   "w": "quorum",
   "s": 58.814,
   "e": 59.154,
   "line": "gh2"
  },
  {
   "w": "and",
   "s": 59.154,
   "e": 59.334,
   "line": "gh2"
  },
  {
   "w": "took",
   "s": 59.334,
   "e": 59.514,
   "line": "gh2"
  },
  {
   "w": "over.",
   "s": 59.514,
   "e": 59.734,
   "line": "gh2"
  },
  {
   "w": "The",
   "s": 60.254,
   "e": 60.334,
   "line": "gh2"
  },
  {
   "w": "cut-off",
   "s": 60.334,
   "e": 60.674,
   "line": "gh2"
  },
  {
   "w": "side",
   "s": 60.674,
   "e": 60.994,
   "line": "gh2"
  },
  {
   "w": "stepped",
   "s": 60.994,
   "e": 61.294,
   "line": "gh2"
  },
  {
   "w": "down.",
   "s": 61.294,
   "e": 61.634,
   "line": "gh2"
  },
  {
   "w": "The",
   "s": 62.243,
   "e": 62.343,
   "line": "cost"
  },
  {
   "w": "catch:",
   "s": 62.343,
   "e": 62.583,
   "line": "cost"
  },
  {
   "w": "it",
   "s": 63.003,
   "e": 63.143,
   "line": "cost"
  },
  {
   "w": "then",
   "s": 63.143,
   "e": 63.363,
   "line": "cost"
  },
  {
   "w": "promoted",
   "s": 63.363,
   "e": 63.723,
   "line": "cost"
  },
  {
   "w": "databases",
   "s": 63.723,
   "e": 64.343,
   "line": "cost"
  },
  {
   "w": "across",
   "s": 64.343,
   "e": 64.763,
   "line": "cost"
  },
  {
   "w": "the",
   "s": 64.763,
   "e": 65.043,
   "line": "cost"
  },
  {
   "w": "country,",
   "s": 65.043,
   "e": 65.403,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 65.743,
   "e": 65.883,
   "line": "cost"
  },
  {
   "w": "the",
   "s": 65.883,
   "e": 66.003,
   "line": "cost"
  },
  {
   "w": "apps",
   "s": 66.003,
   "e": 66.223,
   "line": "cost"
  },
  {
   "w": "couldn't",
   "s": 66.223,
   "e": 66.563,
   "line": "cost"
  },
  {
   "w": "cope.",
   "s": 66.563,
   "e": 66.723,
   "line": "cost"
  },
  {
   "w": "Consensus",
   "s": 67.383,
   "e": 67.923,
   "line": "cost"
  },
  {
   "w": "decides",
   "s": 67.923,
   "e": 68.283,
   "line": "cost"
  },
  {
   "w": "who",
   "s": 68.283,
   "e": 68.703,
   "line": "cost"
  },
  {
   "w": "leads,",
   "s": 68.703,
   "e": 69.063,
   "line": "cost"
  },
  {
   "w": "not",
   "s": 69.403,
   "e": 69.603,
   "line": "cost"
  },
  {
   "w": "whether",
   "s": 69.603,
   "e": 69.803,
   "line": "cost"
  },
  {
   "w": "it's",
   "s": 69.803,
   "e": 70.023,
   "line": "cost"
  },
  {
   "w": "wise.",
   "s": 70.023,
   "e": 70.223,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 70.975,
   "e": 71.075,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 71.075,
   "e": 71.175,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 71.175,
   "e": 71.555,
   "line": "intv"
  },
  {
   "w": "use",
   "s": 71.875,
   "e": 72.055,
   "line": "intv"
  },
  {
   "w": "consensus,",
   "s": 72.055,
   "e": 72.575,
   "line": "intv"
  },
  {
   "w": "not",
   "s": 72.955,
   "e": 73.135,
   "line": "intv"
  },
  {
   "w": "first",
   "s": 73.135,
   "e": 73.375,
   "line": "intv"
  },
  {
   "w": "to",
   "s": 73.375,
   "e": 73.595,
   "line": "intv"
  },
  {
   "w": "notice.",
   "s": 73.595,
   "e": 73.875,
   "line": "intv"
  },
  {
   "w": "Pick",
   "s": 74.495,
   "e": 74.655,
   "line": "intv"
  },
  {
   "w": "three",
   "s": 74.655,
   "e": 74.995,
   "line": "intv"
  },
  {
   "w": "or",
   "s": 74.995,
   "e": 75.135,
   "line": "intv"
  },
  {
   "w": "five",
   "s": 75.135,
   "e": 75.395,
   "line": "intv"
  },
  {
   "w": "servers.",
   "s": 75.395,
   "e": 75.795,
   "line": "intv"
  },
  {
   "w": "Say",
   "s": 76.255,
   "e": 76.435,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 76.435,
   "e": 76.615,
   "line": "intv"
  },
  {
   "w": "writes",
   "s": 76.615,
   "e": 76.855,
   "line": "intv"
  },
  {
   "w": "do",
   "s": 76.855,
   "e": 77.115,
   "line": "intv"
  },
  {
   "w": "during",
   "s": 77.115,
   "e": 77.395,
   "line": "intv"
  },
  {
   "w": "an",
   "s": 77.395,
   "e": 77.515,
   "line": "intv"
  },
  {
   "w": "election.",
   "s": 77.515,
   "e": 77.775,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 78.487,
   "e": 78.607,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 78.607,
   "e": 78.987,
   "line": "turn"
  },
  {
   "w": "five",
   "s": 79.107,
   "e": 79.307,
   "line": "turn"
  },
  {
   "w": "servers,",
   "s": 79.307,
   "e": 79.747,
   "line": "turn"
  },
  {
   "w": "one",
   "s": 79.887,
   "e": 80.087,
   "line": "turn"
  },
  {
   "w": "down.",
   "s": 80.087,
   "e": 80.387,
   "line": "turn"
  },
  {
   "w": "Two",
   "s": 80.827,
   "e": 80.947,
   "line": "turn"
  },
  {
   "w": "candidates",
   "s": 80.947,
   "e": 81.287,
   "line": "turn"
  },
  {
   "w": "get",
   "s": 81.287,
   "e": 81.627,
   "line": "turn"
  },
  {
   "w": "two",
   "s": 81.627,
   "e": 81.847,
   "line": "turn"
  },
  {
   "w": "votes",
   "s": 81.847,
   "e": 82.087,
   "line": "turn"
  },
  {
   "w": "each.",
   "s": 82.087,
   "e": 82.287,
   "line": "turn"
  },
  {
   "w": "Who's",
   "s": 82.867,
   "e": 83.147,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 83.147,
   "e": 83.267,
   "line": "turn"
  },
  {
   "w": "charge?",
   "s": 83.267,
   "e": 83.567,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 84.027,
   "e": 84.187,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 84.187,
   "e": 84.327,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 84.327,
   "e": 84.427,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 84.427,
   "e": 84.507,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 84.507,
   "e": 84.767,
   "line": "turn"
  }
 ]
};
