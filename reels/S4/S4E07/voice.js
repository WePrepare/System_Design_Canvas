window.VOICE = {
 "total": 88.578,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 4.304,
   "text": "A server with hundreds of thousands of people. Someone pings everyone."
  },
  {
   "id": "hook2",
   "start": 4.604,
   "end": 7.751,
   "text": "In the next minute, a huge crowd opens the same channel."
  },
  {
   "id": "ask",
   "start": 8.151,
   "end": 11.005,
   "text": "The interviewer asks: how do you serve those messages?"
  },
  {
   "id": "you",
   "start": 11.305,
   "end": 15.064,
   "text": "You say: partition by channel, and read straight from the database."
  },
  {
   "id": "slip",
   "start": 15.364,
   "end": 17.805,
   "text": "Sounds right. Here's where the round slips away."
  },
  {
   "id": "stat",
   "start": 18.205,
   "end": 24.759,
   "text": "Discord stores trillions of messages. Its Cassandra nodes grew from 12 to 177."
  },
  {
   "id": "part",
   "start": 25.159,
   "end": 29.395,
   "text": "A channel's recent messages share one partition, copied to three nodes."
  },
  {
   "id": "hot",
   "start": 29.695,
   "end": 34.683,
   "text": "In Cassandra, reads cost more than writes. One busy channel becomes a hot partition."
  },
  {
   "id": "quorum",
   "start": 35.083,
   "end": 39.537,
   "text": "Queries wait for a quorum of those nodes, so other channels on them slow down too."
  },
  {
   "id": "name",
   "start": 39.987,
   "end": 43.901,
   "text": "So don't ask the database twice. This is called request coalescing."
  },
  {
   "id": "svc",
   "start": 44.251,
   "end": 48.89,
   "text": "Discord added data services in Rust, between the API and the database."
  },
  {
   "id": "once",
   "start": 49.19,
   "end": 53.643,
   "text": "Many users, same row, same moment? One database query, shared by all."
  },
  {
   "id": "route",
   "start": 53.993,
   "end": 58.614,
   "text": "Routing by channel ID sends one channel to one instance, so the sharing works."
  },
  {
   "id": "scylla",
   "start": 59.014,
   "end": 68.635,
   "text": "They also moved to ScyllaDB. 177 nodes became 72, and p99 reads of old messages fell to 15 milliseconds."
  },
  {
   "id": "cost",
   "start": 69.085,
   "end": 73.561,
   "text": "The cost: one more layer to run, and a huge migration with no downtime."
  },
  {
   "id": "tips",
   "start": 74.061,
   "end": 79.19,
   "text": "In your interview: name the hot key and its neighbours. Then coalesce, route by key, and cache."
  },
  {
   "id": "twist",
   "start": 79.59,
   "end": 86.978,
   "text": "Your turn: a thousand people each open a different old message in that channel. Will coalescing still help? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "A",
   "s": 0.4,
   "e": 0.5,
   "line": "hook1"
  },
  {
   "w": "server",
   "s": 0.5,
   "e": 0.76,
   "line": "hook1"
  },
  {
   "w": "with",
   "s": 0.76,
   "e": 1.04,
   "line": "hook1"
  },
  {
   "w": "hundreds",
   "s": 1.04,
   "e": 1.38,
   "line": "hook1"
  },
  {
   "w": "of",
   "s": 1.38,
   "e": 1.62,
   "line": "hook1"
  },
  {
   "w": "thousands",
   "s": 1.62,
   "e": 1.94,
   "line": "hook1"
  },
  {
   "w": "of",
   "s": 1.94,
   "e": 2.12,
   "line": "hook1"
  },
  {
   "w": "people.",
   "s": 2.12,
   "e": 2.4,
   "line": "hook1"
  },
  {
   "w": "Someone",
   "s": 2.84,
   "e": 3.22,
   "line": "hook1"
  },
  {
   "w": "pings",
   "s": 3.22,
   "e": 3.68,
   "line": "hook1"
  },
  {
   "w": "everyone.",
   "s": 3.68,
   "e": 4.02,
   "line": "hook1"
  },
  {
   "w": "In",
   "s": 4.604,
   "e": 4.704,
   "line": "hook2"
  },
  {
   "w": "the",
   "s": 4.704,
   "e": 4.804,
   "line": "hook2"
  },
  {
   "w": "next",
   "s": 4.804,
   "e": 4.984,
   "line": "hook2"
  },
  {
   "w": "minute,",
   "s": 4.984,
   "e": 5.224,
   "line": "hook2"
  },
  {
   "w": "a",
   "s": 5.584,
   "e": 5.704,
   "line": "hook2"
  },
  {
   "w": "huge",
   "s": 5.704,
   "e": 5.944,
   "line": "hook2"
  },
  {
   "w": "crowd",
   "s": 5.944,
   "e": 6.404,
   "line": "hook2"
  },
  {
   "w": "opens",
   "s": 6.404,
   "e": 6.704,
   "line": "hook2"
  },
  {
   "w": "the",
   "s": 6.704,
   "e": 6.944,
   "line": "hook2"
  },
  {
   "w": "same",
   "s": 6.944,
   "e": 7.144,
   "line": "hook2"
  },
  {
   "w": "channel.",
   "s": 7.144,
   "e": 7.544,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 8.151,
   "e": 8.251,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 8.251,
   "e": 8.771,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 8.771,
   "e": 9.051,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 9.051,
   "e": 9.571,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 9.571,
   "e": 9.691,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 9.691,
   "e": 9.771,
   "line": "ask"
  },
  {
   "w": "serve",
   "s": 9.771,
   "e": 9.991,
   "line": "ask"
  },
  {
   "w": "those",
   "s": 9.991,
   "e": 10.251,
   "line": "ask"
  },
  {
   "w": "messages?",
   "s": 10.251,
   "e": 10.591,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 11.305,
   "e": 11.425,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 11.425,
   "e": 11.665,
   "line": "you"
  },
  {
   "w": "partition",
   "s": 11.665,
   "e": 12.265,
   "line": "you"
  },
  {
   "w": "by",
   "s": 12.265,
   "e": 12.605,
   "line": "you"
  },
  {
   "w": "channel,",
   "s": 12.605,
   "e": 12.985,
   "line": "you"
  },
  {
   "w": "and",
   "s": 13.365,
   "e": 13.465,
   "line": "you"
  },
  {
   "w": "read",
   "s": 13.465,
   "e": 13.665,
   "line": "you"
  },
  {
   "w": "straight",
   "s": 13.665,
   "e": 14.005,
   "line": "you"
  },
  {
   "w": "from",
   "s": 14.005,
   "e": 14.265,
   "line": "you"
  },
  {
   "w": "the",
   "s": 14.265,
   "e": 14.365,
   "line": "you"
  },
  {
   "w": "database.",
   "s": 14.365,
   "e": 14.665,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 15.364,
   "e": 15.604,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 15.604,
   "e": 15.884,
   "line": "slip"
  },
  {
   "w": "Here's",
   "s": 16.204,
   "e": 16.504,
   "line": "slip"
  },
  {
   "w": "where",
   "s": 16.504,
   "e": 16.604,
   "line": "slip"
  },
  {
   "w": "the",
   "s": 16.604,
   "e": 16.684,
   "line": "slip"
  },
  {
   "w": "round",
   "s": 16.684,
   "e": 16.924,
   "line": "slip"
  },
  {
   "w": "slips",
   "s": 16.924,
   "e": 17.264,
   "line": "slip"
  },
  {
   "w": "away.",
   "s": 17.264,
   "e": 17.584,
   "line": "slip"
  },
  {
   "w": "Discord",
   "s": 18.205,
   "e": 18.525,
   "line": "stat"
  },
  {
   "w": "stores",
   "s": 18.525,
   "e": 18.885,
   "line": "stat"
  },
  {
   "w": "trillions",
   "s": 18.885,
   "e": 19.485,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 19.485,
   "e": 19.705,
   "line": "stat"
  },
  {
   "w": "messages.",
   "s": 19.705,
   "e": 20.145,
   "line": "stat"
  },
  {
   "w": "Its",
   "s": 20.845,
   "e": 20.985,
   "line": "stat"
  },
  {
   "w": "Cassandra",
   "s": 20.985,
   "e": 21.445,
   "line": "stat"
  },
  {
   "w": "nodes",
   "s": 21.445,
   "e": 21.805,
   "line": "stat"
  },
  {
   "w": "grew",
   "s": 21.805,
   "e": 22.085,
   "line": "stat"
  },
  {
   "w": "from",
   "s": 22.085,
   "e": 22.265,
   "line": "stat"
  },
  {
   "w": "12",
   "s": 22.265,
   "e": 22.545,
   "line": "stat"
  },
  {
   "w": "to",
   "s": 22.545,
   "e": 23.085,
   "line": "stat"
  },
  {
   "w": "177.",
   "s": 23.085,
   "e": 24.525,
   "line": "stat"
  },
  {
   "w": "A",
   "s": 25.159,
   "e": 25.239,
   "line": "part"
  },
  {
   "w": "channel's",
   "s": 25.239,
   "e": 25.719,
   "line": "part"
  },
  {
   "w": "recent",
   "s": 25.719,
   "e": 25.979,
   "line": "part"
  },
  {
   "w": "messages",
   "s": 25.979,
   "e": 26.539,
   "line": "part"
  },
  {
   "w": "share",
   "s": 26.539,
   "e": 26.999,
   "line": "part"
  },
  {
   "w": "one",
   "s": 26.999,
   "e": 27.219,
   "line": "part"
  },
  {
   "w": "partition,",
   "s": 27.219,
   "e": 27.639,
   "line": "part"
  },
  {
   "w": "copied",
   "s": 28.119,
   "e": 28.379,
   "line": "part"
  },
  {
   "w": "to",
   "s": 28.379,
   "e": 28.619,
   "line": "part"
  },
  {
   "w": "three",
   "s": 28.619,
   "e": 28.859,
   "line": "part"
  },
  {
   "w": "nodes.",
   "s": 28.859,
   "e": 29.099,
   "line": "part"
  },
  {
   "w": "In",
   "s": 29.695,
   "e": 29.795,
   "line": "hot"
  },
  {
   "w": "Cassandra,",
   "s": 29.795,
   "e": 30.295,
   "line": "hot"
  },
  {
   "w": "reads",
   "s": 30.635,
   "e": 30.795,
   "line": "hot"
  },
  {
   "w": "cost",
   "s": 30.795,
   "e": 31.135,
   "line": "hot"
  },
  {
   "w": "more",
   "s": 31.135,
   "e": 31.415,
   "line": "hot"
  },
  {
   "w": "than",
   "s": 31.415,
   "e": 31.555,
   "line": "hot"
  },
  {
   "w": "writes.",
   "s": 31.555,
   "e": 31.815,
   "line": "hot"
  },
  {
   "w": "One",
   "s": 32.375,
   "e": 32.575,
   "line": "hot"
  },
  {
   "w": "busy",
   "s": 32.575,
   "e": 32.835,
   "line": "hot"
  },
  {
   "w": "channel",
   "s": 32.835,
   "e": 33.255,
   "line": "hot"
  },
  {
   "w": "becomes",
   "s": 33.255,
   "e": 33.615,
   "line": "hot"
  },
  {
   "w": "a",
   "s": 33.615,
   "e": 33.815,
   "line": "hot"
  },
  {
   "w": "hot",
   "s": 33.815,
   "e": 33.995,
   "line": "hot"
  },
  {
   "w": "partition.",
   "s": 33.995,
   "e": 34.355,
   "line": "hot"
  },
  {
   "w": "Queries",
   "s": 35.083,
   "e": 35.423,
   "line": "quorum"
  },
  {
   "w": "wait",
   "s": 35.423,
   "e": 35.703,
   "line": "quorum"
  },
  {
   "w": "for",
   "s": 35.703,
   "e": 35.943,
   "line": "quorum"
  },
  {
   "w": "a",
   "s": 35.943,
   "e": 36.083,
   "line": "quorum"
  },
  {
   "w": "quorum",
   "s": 36.083,
   "e": 36.403,
   "line": "quorum"
  },
  {
   "w": "of",
   "s": 36.403,
   "e": 36.523,
   "line": "quorum"
  },
  {
   "w": "those",
   "s": 36.523,
   "e": 36.723,
   "line": "quorum"
  },
  {
   "w": "nodes,",
   "s": 36.723,
   "e": 37.023,
   "line": "quorum"
  },
  {
   "w": "so",
   "s": 37.423,
   "e": 37.563,
   "line": "quorum"
  },
  {
   "w": "other",
   "s": 37.563,
   "e": 37.783,
   "line": "quorum"
  },
  {
   "w": "channels",
   "s": 37.783,
   "e": 38.143,
   "line": "quorum"
  },
  {
   "w": "on",
   "s": 38.143,
   "e": 38.383,
   "line": "quorum"
  },
  {
   "w": "them",
   "s": 38.383,
   "e": 38.523,
   "line": "quorum"
  },
  {
   "w": "slow",
   "s": 38.523,
   "e": 38.763,
   "line": "quorum"
  },
  {
   "w": "down",
   "s": 38.763,
   "e": 39.083,
   "line": "quorum"
  },
  {
   "w": "too.",
   "s": 39.083,
   "e": 39.363,
   "line": "quorum"
  },
  {
   "w": "So",
   "s": 39.987,
   "e": 40.107,
   "line": "name"
  },
  {
   "w": "don't",
   "s": 40.107,
   "e": 40.347,
   "line": "name"
  },
  {
   "w": "ask",
   "s": 40.347,
   "e": 40.527,
   "line": "name"
  },
  {
   "w": "the",
   "s": 40.527,
   "e": 40.667,
   "line": "name"
  },
  {
   "w": "database",
   "s": 40.667,
   "e": 40.907,
   "line": "name"
  },
  {
   "w": "twice.",
   "s": 40.907,
   "e": 41.667,
   "line": "name"
  },
  {
   "w": "This",
   "s": 41.987,
   "e": 42.187,
   "line": "name"
  },
  {
   "w": "is",
   "s": 42.187,
   "e": 42.327,
   "line": "name"
  },
  {
   "w": "called",
   "s": 42.327,
   "e": 42.587,
   "line": "name"
  },
  {
   "w": "request",
   "s": 42.587,
   "e": 42.987,
   "line": "name"
  },
  {
   "w": "coalescing.",
   "s": 42.987,
   "e": 43.767,
   "line": "name"
  },
  {
   "w": "Discord",
   "s": 44.251,
   "e": 44.591,
   "line": "svc"
  },
  {
   "w": "added",
   "s": 44.591,
   "e": 44.971,
   "line": "svc"
  },
  {
   "w": "data",
   "s": 44.971,
   "e": 45.271,
   "line": "svc"
  },
  {
   "w": "services",
   "s": 45.271,
   "e": 45.811,
   "line": "svc"
  },
  {
   "w": "in",
   "s": 45.811,
   "e": 46.051,
   "line": "svc"
  },
  {
   "w": "Rust,",
   "s": 46.051,
   "e": 46.391,
   "line": "svc"
  },
  {
   "w": "between",
   "s": 46.671,
   "e": 46.991,
   "line": "svc"
  },
  {
   "w": "the",
   "s": 46.991,
   "e": 47.191,
   "line": "svc"
  },
  {
   "w": "API",
   "s": 47.191,
   "e": 47.491,
   "line": "svc"
  },
  {
   "w": "and",
   "s": 47.491,
   "e": 48.071,
   "line": "svc"
  },
  {
   "w": "the",
   "s": 48.071,
   "e": 48.171,
   "line": "svc"
  },
  {
   "w": "database.",
   "s": 48.171,
   "e": 48.491,
   "line": "svc"
  },
  {
   "w": "Many",
   "s": 49.19,
   "e": 49.33,
   "line": "once"
  },
  {
   "w": "users,",
   "s": 49.33,
   "e": 49.63,
   "line": "once"
  },
  {
   "w": "same",
   "s": 49.95,
   "e": 50.09,
   "line": "once"
  },
  {
   "w": "row,",
   "s": 50.09,
   "e": 50.37,
   "line": "once"
  },
  {
   "w": "same",
   "s": 50.53,
   "e": 50.67,
   "line": "once"
  },
  {
   "w": "moment?",
   "s": 50.67,
   "e": 51.03,
   "line": "once"
  },
  {
   "w": "One",
   "s": 51.55,
   "e": 51.71,
   "line": "once"
  },
  {
   "w": "database",
   "s": 51.71,
   "e": 52.05,
   "line": "once"
  },
  {
   "w": "query,",
   "s": 52.05,
   "e": 52.59,
   "line": "once"
  },
  {
   "w": "shared",
   "s": 52.77,
   "e": 53.01,
   "line": "once"
  },
  {
   "w": "by",
   "s": 53.01,
   "e": 53.25,
   "line": "once"
  },
  {
   "w": "all.",
   "s": 53.25,
   "e": 53.47,
   "line": "once"
  },
  {
   "w": "Routing",
   "s": 53.993,
   "e": 54.313,
   "line": "route"
  },
  {
   "w": "by",
   "s": 54.313,
   "e": 54.513,
   "line": "route"
  },
  {
   "w": "channel",
   "s": 54.513,
   "e": 54.893,
   "line": "route"
  },
  {
   "w": "ID",
   "s": 54.893,
   "e": 55.313,
   "line": "route"
  },
  {
   "w": "sends",
   "s": 55.313,
   "e": 55.773,
   "line": "route"
  },
  {
   "w": "one",
   "s": 55.773,
   "e": 56.053,
   "line": "route"
  },
  {
   "w": "channel",
   "s": 56.053,
   "e": 56.393,
   "line": "route"
  },
  {
   "w": "to",
   "s": 56.393,
   "e": 56.613,
   "line": "route"
  },
  {
   "w": "one",
   "s": 56.613,
   "e": 56.833,
   "line": "route"
  },
  {
   "w": "instance,",
   "s": 56.833,
   "e": 57.053,
   "line": "route"
  },
  {
   "w": "so",
   "s": 57.493,
   "e": 57.673,
   "line": "route"
  },
  {
   "w": "the",
   "s": 57.673,
   "e": 57.793,
   "line": "route"
  },
  {
   "w": "sharing",
   "s": 57.793,
   "e": 58.053,
   "line": "route"
  },
  {
   "w": "works.",
   "s": 58.053,
   "e": 58.333,
   "line": "route"
  },
  {
   "w": "They",
   "s": 59.014,
   "e": 59.114,
   "line": "scylla"
  },
  {
   "w": "also",
   "s": 59.114,
   "e": 59.394,
   "line": "scylla"
  },
  {
   "w": "moved",
   "s": 59.394,
   "e": 59.734,
   "line": "scylla"
  },
  {
   "w": "to",
   "s": 59.734,
   "e": 59.994,
   "line": "scylla"
  },
  {
   "w": "ScyllaDB.",
   "s": 59.994,
   "e": 60.574,
   "line": "scylla"
  },
  {
   "w": "177",
   "s": 61.954,
   "e": 62.694,
   "line": "scylla"
  },
  {
   "w": "nodes",
   "s": 62.694,
   "e": 62.994,
   "line": "scylla"
  },
  {
   "w": "became",
   "s": 62.994,
   "e": 63.394,
   "line": "scylla"
  },
  {
   "w": "72,",
   "s": 63.394,
   "e": 64.014,
   "line": "scylla"
  },
  {
   "w": "and",
   "s": 64.534,
   "e": 64.754,
   "line": "scylla"
  },
  {
   "w": "p99",
   "s": 64.754,
   "e": 65.614,
   "line": "scylla"
  },
  {
   "w": "reads",
   "s": 65.614,
   "e": 66.054,
   "line": "scylla"
  },
  {
   "w": "of",
   "s": 66.054,
   "e": 66.234,
   "line": "scylla"
  },
  {
   "w": "old",
   "s": 66.234,
   "e": 66.414,
   "line": "scylla"
  },
  {
   "w": "messages",
   "s": 66.414,
   "e": 66.934,
   "line": "scylla"
  },
  {
   "w": "fell",
   "s": 66.934,
   "e": 67.374,
   "line": "scylla"
  },
  {
   "w": "to",
   "s": 67.374,
   "e": 67.554,
   "line": "scylla"
  },
  {
   "w": "15",
   "s": 67.554,
   "e": 67.854,
   "line": "scylla"
  },
  {
   "w": "milliseconds.",
   "s": 67.854,
   "e": 68.294,
   "line": "scylla"
  },
  {
   "w": "The",
   "s": 69.085,
   "e": 69.165,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 69.165,
   "e": 69.565,
   "line": "cost"
  },
  {
   "w": "one",
   "s": 69.905,
   "e": 70.045,
   "line": "cost"
  },
  {
   "w": "more",
   "s": 70.045,
   "e": 70.205,
   "line": "cost"
  },
  {
   "w": "layer",
   "s": 70.205,
   "e": 70.385,
   "line": "cost"
  },
  {
   "w": "to",
   "s": 70.385,
   "e": 70.625,
   "line": "cost"
  },
  {
   "w": "run,",
   "s": 70.625,
   "e": 70.885,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 71.285,
   "e": 71.385,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 71.385,
   "e": 71.485,
   "line": "cost"
  },
  {
   "w": "huge",
   "s": 71.485,
   "e": 71.725,
   "line": "cost"
  },
  {
   "w": "migration",
   "s": 71.725,
   "e": 72.385,
   "line": "cost"
  },
  {
   "w": "with",
   "s": 72.385,
   "e": 72.645,
   "line": "cost"
  },
  {
   "w": "no",
   "s": 72.645,
   "e": 72.825,
   "line": "cost"
  },
  {
   "w": "downtime.",
   "s": 72.825,
   "e": 73.185,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 74.061,
   "e": 74.161,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 74.161,
   "e": 74.261,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 74.261,
   "e": 74.601,
   "line": "tips"
  },
  {
   "w": "name",
   "s": 74.841,
   "e": 74.981,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 74.981,
   "e": 75.141,
   "line": "tips"
  },
  {
   "w": "hot",
   "s": 75.141,
   "e": 75.361,
   "line": "tips"
  },
  {
   "w": "key",
   "s": 75.361,
   "e": 75.621,
   "line": "tips"
  },
  {
   "w": "and",
   "s": 75.621,
   "e": 75.781,
   "line": "tips"
  },
  {
   "w": "its",
   "s": 75.781,
   "e": 75.921,
   "line": "tips"
  },
  {
   "w": "neighbours.",
   "s": 75.921,
   "e": 76.241,
   "line": "tips"
  },
  {
   "w": "Then",
   "s": 76.901,
   "e": 77.001,
   "line": "tips"
  },
  {
   "w": "coalesce,",
   "s": 77.001,
   "e": 77.681,
   "line": "tips"
  },
  {
   "w": "route",
   "s": 77.761,
   "e": 77.941,
   "line": "tips"
  },
  {
   "w": "by",
   "s": 77.941,
   "e": 78.161,
   "line": "tips"
  },
  {
   "w": "key,",
   "s": 78.161,
   "e": 78.441,
   "line": "tips"
  },
  {
   "w": "and",
   "s": 78.581,
   "e": 78.641,
   "line": "tips"
  },
  {
   "w": "cache.",
   "s": 78.641,
   "e": 78.881,
   "line": "tips"
  },
  {
   "w": "Your",
   "s": 79.59,
   "e": 79.71,
   "line": "twist"
  },
  {
   "w": "turn:",
   "s": 79.71,
   "e": 80.09,
   "line": "twist"
  },
  {
   "w": "a",
   "s": 80.37,
   "e": 80.49,
   "line": "twist"
  },
  {
   "w": "thousand",
   "s": 80.49,
   "e": 80.91,
   "line": "twist"
  },
  {
   "w": "people",
   "s": 80.91,
   "e": 81.17,
   "line": "twist"
  },
  {
   "w": "each",
   "s": 81.17,
   "e": 81.49,
   "line": "twist"
  },
  {
   "w": "open",
   "s": 81.49,
   "e": 81.91,
   "line": "twist"
  },
  {
   "w": "a",
   "s": 81.91,
   "e": 82.11,
   "line": "twist"
  },
  {
   "w": "different",
   "s": 82.11,
   "e": 82.31,
   "line": "twist"
  },
  {
   "w": "old",
   "s": 82.31,
   "e": 82.55,
   "line": "twist"
  },
  {
   "w": "message",
   "s": 82.55,
   "e": 82.95,
   "line": "twist"
  },
  {
   "w": "in",
   "s": 82.95,
   "e": 83.19,
   "line": "twist"
  },
  {
   "w": "that",
   "s": 83.19,
   "e": 83.35,
   "line": "twist"
  },
  {
   "w": "channel.",
   "s": 83.35,
   "e": 83.67,
   "line": "twist"
  },
  {
   "w": "Will",
   "s": 84.19,
   "e": 84.35,
   "line": "twist"
  },
  {
   "w": "coalescing",
   "s": 84.35,
   "e": 84.93,
   "line": "twist"
  },
  {
   "w": "still",
   "s": 84.93,
   "e": 85.17,
   "line": "twist"
  },
  {
   "w": "help?",
   "s": 85.17,
   "e": 85.47,
   "line": "twist"
  },
  {
   "w": "Tell",
   "s": 85.93,
   "e": 86.03,
   "line": "twist"
  },
  {
   "w": "me",
   "s": 86.03,
   "e": 86.19,
   "line": "twist"
  },
  {
   "w": "in",
   "s": 86.19,
   "e": 86.29,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 86.29,
   "e": 86.37,
   "line": "twist"
  },
  {
   "w": "comments.",
   "s": 86.37,
   "e": 86.63,
   "line": "twist"
  }
 ]
};
