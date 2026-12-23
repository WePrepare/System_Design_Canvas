window.VOICE = {
 "total": 81.725,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 6.144,
   "text": "Last episode, machines elected a boss. Elections take time. What if nobody's in charge?"
  },
  {
   "id": "ask",
   "start": 6.444,
   "end": 10.16,
   "text": "The interviewer asks: every copy takes writes. How many must agree?"
  },
  {
   "id": "you",
   "start": 10.41,
   "end": 13.029,
   "text": "You say: write to every copy, read from any one."
  },
  {
   "id": "slip",
   "start": 13.279,
   "end": 14.985,
   "text": "Sounds right. Here's where it slips."
  },
  {
   "id": "brk",
   "start": 15.335,
   "end": 17.905,
   "text": "One copy goes down, and no write can finish."
  },
  {
   "id": "brk2",
   "start": 18.205,
   "end": 21.739,
   "text": "Write to just one? Then a read can hit a copy that never got it."
  },
  {
   "id": "name",
   "start": 22.139,
   "end": 27.434,
   "text": "This is called a quorum. N copies. A write waits for W replies, a read for R."
  },
  {
   "id": "nums",
   "start": 27.784,
   "end": 34.052,
   "text": "Amazon's Dynamo commonly used three copies, two to read, two to write, on a couple hundred nodes."
  },
  {
   "id": "lap",
   "start": 34.402,
   "end": 38.759,
   "text": "Two plus two beats three, so any two you read include one with the latest write."
  },
  {
   "id": "slow",
   "start": 39.109,
   "end": 42.614,
   "text": "Why not all three? Each request waits for its slowest reply."
  },
  {
   "id": "down",
   "start": 43.014,
   "end": 49.978,
   "text": "A node is down. A strict quorum would stall. Dynamo writes to the next healthy node, with a hint naming the owner."
  },
  {
   "id": "back",
   "start": 50.278,
   "end": 53.746,
   "text": "When the owner returns, the copy is handed back: hinted handoff."
  },
  {
   "id": "gossip",
   "start": 54.146,
   "end": 60.444,
   "text": "Who knows who's up? No registry. Every second, each node gossips with a random peer, and the news spreads."
  },
  {
   "id": "cost",
   "start": 60.844,
   "end": 66.044,
   "text": "The catch: it's quorum-like, not strict. A read can still miss the write and see an old version."
  },
  {
   "id": "intv",
   "start": 66.444,
   "end": 72.196,
   "text": "In your interview: state N, R and W. Say what a down copy does, and how nodes learn who's up."
  },
  {
   "id": "turn",
   "start": 72.596,
   "end": 80.125,
   "text": "Your turn: five copies. Pick R and W so reads always overlap writes, with the smallest W. Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Last",
   "s": 0.4,
   "e": 0.6,
   "line": "hook"
  },
  {
   "w": "episode,",
   "s": 0.6,
   "e": 1.12,
   "line": "hook"
  },
  {
   "w": "machines",
   "s": 1.32,
   "e": 1.68,
   "line": "hook"
  },
  {
   "w": "elected",
   "s": 1.68,
   "e": 2.14,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 2.14,
   "e": 2.3,
   "line": "hook"
  },
  {
   "w": "boss.",
   "s": 2.3,
   "e": 2.58,
   "line": "hook"
  },
  {
   "w": "Elections",
   "s": 2.98,
   "e": 3.58,
   "line": "hook"
  },
  {
   "w": "take",
   "s": 3.58,
   "e": 3.8,
   "line": "hook"
  },
  {
   "w": "time.",
   "s": 3.8,
   "e": 4.16,
   "line": "hook"
  },
  {
   "w": "What",
   "s": 4.54,
   "e": 4.68,
   "line": "hook"
  },
  {
   "w": "if",
   "s": 4.68,
   "e": 4.82,
   "line": "hook"
  },
  {
   "w": "nobody's",
   "s": 4.82,
   "e": 5.38,
   "line": "hook"
  },
  {
   "w": "in",
   "s": 5.38,
   "e": 5.48,
   "line": "hook"
  },
  {
   "w": "charge?",
   "s": 5.48,
   "e": 5.78,
   "line": "hook"
  },
  {
   "w": "The",
   "s": 6.444,
   "e": 6.544,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 6.544,
   "e": 7.004,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 7.004,
   "e": 7.304,
   "line": "ask"
  },
  {
   "w": "every",
   "s": 7.584,
   "e": 7.804,
   "line": "ask"
  },
  {
   "w": "copy",
   "s": 7.804,
   "e": 8.104,
   "line": "ask"
  },
  {
   "w": "takes",
   "s": 8.104,
   "e": 8.424,
   "line": "ask"
  },
  {
   "w": "writes.",
   "s": 8.424,
   "e": 8.684,
   "line": "ask"
  },
  {
   "w": "How",
   "s": 9.104,
   "e": 9.284,
   "line": "ask"
  },
  {
   "w": "many",
   "s": 9.284,
   "e": 9.424,
   "line": "ask"
  },
  {
   "w": "must",
   "s": 9.424,
   "e": 9.684,
   "line": "ask"
  },
  {
   "w": "agree?",
   "s": 9.684,
   "e": 9.864,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 10.41,
   "e": 10.51,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 10.51,
   "e": 10.77,
   "line": "you"
  },
  {
   "w": "write",
   "s": 10.99,
   "e": 11.19,
   "line": "you"
  },
  {
   "w": "to",
   "s": 11.19,
   "e": 11.35,
   "line": "you"
  },
  {
   "w": "every",
   "s": 11.35,
   "e": 11.55,
   "line": "you"
  },
  {
   "w": "copy,",
   "s": 11.55,
   "e": 11.93,
   "line": "you"
  },
  {
   "w": "read",
   "s": 12.21,
   "e": 12.37,
   "line": "you"
  },
  {
   "w": "from",
   "s": 12.37,
   "e": 12.57,
   "line": "you"
  },
  {
   "w": "any",
   "s": 12.57,
   "e": 12.71,
   "line": "you"
  },
  {
   "w": "one.",
   "s": 12.71,
   "e": 12.87,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 13.279,
   "e": 13.499,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 13.499,
   "e": 13.779,
   "line": "slip"
  },
  {
   "w": "Here's",
   "s": 14.019,
   "e": 14.299,
   "line": "slip"
  },
  {
   "w": "where",
   "s": 14.299,
   "e": 14.399,
   "line": "slip"
  },
  {
   "w": "it",
   "s": 14.399,
   "e": 14.499,
   "line": "slip"
  },
  {
   "w": "slips.",
   "s": 14.499,
   "e": 14.639,
   "line": "slip"
  },
  {
   "w": "One",
   "s": 15.335,
   "e": 15.495,
   "line": "brk"
  },
  {
   "w": "copy",
   "s": 15.495,
   "e": 15.835,
   "line": "brk"
  },
  {
   "w": "goes",
   "s": 15.835,
   "e": 16.075,
   "line": "brk"
  },
  {
   "w": "down,",
   "s": 16.075,
   "e": 16.395,
   "line": "brk"
  },
  {
   "w": "and",
   "s": 16.735,
   "e": 16.875,
   "line": "brk"
  },
  {
   "w": "no",
   "s": 16.875,
   "e": 17.035,
   "line": "brk"
  },
  {
   "w": "write",
   "s": 17.035,
   "e": 17.215,
   "line": "brk"
  },
  {
   "w": "can",
   "s": 17.215,
   "e": 17.395,
   "line": "brk"
  },
  {
   "w": "finish.",
   "s": 17.395,
   "e": 17.635,
   "line": "brk"
  },
  {
   "w": "Write",
   "s": 18.205,
   "e": 18.365,
   "line": "brk2"
  },
  {
   "w": "to",
   "s": 18.365,
   "e": 18.585,
   "line": "brk2"
  },
  {
   "w": "just",
   "s": 18.585,
   "e": 18.785,
   "line": "brk2"
  },
  {
   "w": "one?",
   "s": 18.785,
   "e": 19.025,
   "line": "brk2"
  },
  {
   "w": "Then",
   "s": 19.405,
   "e": 19.605,
   "line": "brk2"
  },
  {
   "w": "a",
   "s": 19.605,
   "e": 19.725,
   "line": "brk2"
  },
  {
   "w": "read",
   "s": 19.725,
   "e": 19.945,
   "line": "brk2"
  },
  {
   "w": "can",
   "s": 19.945,
   "e": 20.145,
   "line": "brk2"
  },
  {
   "w": "hit",
   "s": 20.145,
   "e": 20.285,
   "line": "brk2"
  },
  {
   "w": "a",
   "s": 20.285,
   "e": 20.365,
   "line": "brk2"
  },
  {
   "w": "copy",
   "s": 20.365,
   "e": 20.685,
   "line": "brk2"
  },
  {
   "w": "that",
   "s": 20.685,
   "e": 20.925,
   "line": "brk2"
  },
  {
   "w": "never",
   "s": 20.925,
   "e": 21.105,
   "line": "brk2"
  },
  {
   "w": "got",
   "s": 21.105,
   "e": 21.385,
   "line": "brk2"
  },
  {
   "w": "it.",
   "s": 21.385,
   "e": 21.565,
   "line": "brk2"
  },
  {
   "w": "This",
   "s": 22.139,
   "e": 22.299,
   "line": "name"
  },
  {
   "w": "is",
   "s": 22.299,
   "e": 22.419,
   "line": "name"
  },
  {
   "w": "called",
   "s": 22.419,
   "e": 22.659,
   "line": "name"
  },
  {
   "w": "a",
   "s": 22.659,
   "e": 22.759,
   "line": "name"
  },
  {
   "w": "quorum.",
   "s": 22.759,
   "e": 23.159,
   "line": "name"
  },
  {
   "w": "N",
   "s": 23.499,
   "e": 23.619,
   "line": "name"
  },
  {
   "w": "copies.",
   "s": 23.619,
   "e": 23.959,
   "line": "name"
  },
  {
   "w": "A",
   "s": 24.539,
   "e": 24.659,
   "line": "name"
  },
  {
   "w": "write",
   "s": 24.659,
   "e": 24.839,
   "line": "name"
  },
  {
   "w": "waits",
   "s": 24.839,
   "e": 25.139,
   "line": "name"
  },
  {
   "w": "for",
   "s": 25.139,
   "e": 25.379,
   "line": "name"
  },
  {
   "w": "W",
   "s": 25.379,
   "e": 25.739,
   "line": "name"
  },
  {
   "w": "replies,",
   "s": 25.739,
   "e": 26.159,
   "line": "name"
  },
  {
   "w": "a",
   "s": 26.499,
   "e": 26.579,
   "line": "name"
  },
  {
   "w": "read",
   "s": 26.579,
   "e": 26.819,
   "line": "name"
  },
  {
   "w": "for",
   "s": 26.819,
   "e": 27.059,
   "line": "name"
  },
  {
   "w": "R.",
   "s": 27.059,
   "e": 27.259,
   "line": "name"
  },
  {
   "w": "Amazon's",
   "s": 27.784,
   "e": 28.444,
   "line": "nums"
  },
  {
   "w": "Dynamo",
   "s": 28.444,
   "e": 28.964,
   "line": "nums"
  },
  {
   "w": "commonly",
   "s": 28.964,
   "e": 29.324,
   "line": "nums"
  },
  {
   "w": "used",
   "s": 29.324,
   "e": 29.704,
   "line": "nums"
  },
  {
   "w": "three",
   "s": 29.704,
   "e": 30.024,
   "line": "nums"
  },
  {
   "w": "copies,",
   "s": 30.024,
   "e": 30.404,
   "line": "nums"
  },
  {
   "w": "two",
   "s": 30.904,
   "e": 31.064,
   "line": "nums"
  },
  {
   "w": "to",
   "s": 31.064,
   "e": 31.204,
   "line": "nums"
  },
  {
   "w": "read,",
   "s": 31.204,
   "e": 31.464,
   "line": "nums"
  },
  {
   "w": "two",
   "s": 31.804,
   "e": 31.944,
   "line": "nums"
  },
  {
   "w": "to",
   "s": 31.944,
   "e": 32.104,
   "line": "nums"
  },
  {
   "w": "write,",
   "s": 32.104,
   "e": 32.304,
   "line": "nums"
  },
  {
   "w": "on",
   "s": 32.644,
   "e": 32.784,
   "line": "nums"
  },
  {
   "w": "a",
   "s": 32.784,
   "e": 32.864,
   "line": "nums"
  },
  {
   "w": "couple",
   "s": 32.864,
   "e": 33.084,
   "line": "nums"
  },
  {
   "w": "hundred",
   "s": 33.084,
   "e": 33.424,
   "line": "nums"
  },
  {
   "w": "nodes.",
   "s": 33.424,
   "e": 33.744,
   "line": "nums"
  },
  {
   "w": "Two",
   "s": 34.402,
   "e": 34.602,
   "line": "lap"
  },
  {
   "w": "plus",
   "s": 34.602,
   "e": 34.862,
   "line": "lap"
  },
  {
   "w": "two",
   "s": 34.862,
   "e": 35.142,
   "line": "lap"
  },
  {
   "w": "beats",
   "s": 35.142,
   "e": 35.322,
   "line": "lap"
  },
  {
   "w": "three,",
   "s": 35.322,
   "e": 35.682,
   "line": "lap"
  },
  {
   "w": "so",
   "s": 35.902,
   "e": 36.182,
   "line": "lap"
  },
  {
   "w": "any",
   "s": 36.182,
   "e": 36.362,
   "line": "lap"
  },
  {
   "w": "two",
   "s": 36.362,
   "e": 36.562,
   "line": "lap"
  },
  {
   "w": "you",
   "s": 36.562,
   "e": 36.702,
   "line": "lap"
  },
  {
   "w": "read",
   "s": 36.702,
   "e": 36.922,
   "line": "lap"
  },
  {
   "w": "include",
   "s": 36.922,
   "e": 37.322,
   "line": "lap"
  },
  {
   "w": "one",
   "s": 37.322,
   "e": 37.622,
   "line": "lap"
  },
  {
   "w": "with",
   "s": 37.622,
   "e": 37.842,
   "line": "lap"
  },
  {
   "w": "the",
   "s": 37.842,
   "e": 37.942,
   "line": "lap"
  },
  {
   "w": "latest",
   "s": 37.942,
   "e": 38.222,
   "line": "lap"
  },
  {
   "w": "write.",
   "s": 38.222,
   "e": 38.522,
   "line": "lap"
  },
  {
   "w": "Why",
   "s": 39.109,
   "e": 39.229,
   "line": "slow"
  },
  {
   "w": "not",
   "s": 39.229,
   "e": 39.369,
   "line": "slow"
  },
  {
   "w": "all",
   "s": 39.369,
   "e": 39.529,
   "line": "slow"
  },
  {
   "w": "three?",
   "s": 39.529,
   "e": 39.749,
   "line": "slow"
  },
  {
   "w": "Each",
   "s": 40.229,
   "e": 40.409,
   "line": "slow"
  },
  {
   "w": "request",
   "s": 40.409,
   "e": 40.669,
   "line": "slow"
  },
  {
   "w": "waits",
   "s": 40.669,
   "e": 41.109,
   "line": "slow"
  },
  {
   "w": "for",
   "s": 41.109,
   "e": 41.349,
   "line": "slow"
  },
  {
   "w": "its",
   "s": 41.349,
   "e": 41.469,
   "line": "slow"
  },
  {
   "w": "slowest",
   "s": 41.469,
   "e": 41.949,
   "line": "slow"
  },
  {
   "w": "reply.",
   "s": 41.949,
   "e": 42.289,
   "line": "slow"
  },
  {
   "w": "A",
   "s": 43.014,
   "e": 43.114,
   "line": "down"
  },
  {
   "w": "node",
   "s": 43.114,
   "e": 43.374,
   "line": "down"
  },
  {
   "w": "is",
   "s": 43.374,
   "e": 43.634,
   "line": "down"
  },
  {
   "w": "down.",
   "s": 43.634,
   "e": 43.894,
   "line": "down"
  },
  {
   "w": "A",
   "s": 44.334,
   "e": 44.434,
   "line": "down"
  },
  {
   "w": "strict",
   "s": 44.434,
   "e": 44.694,
   "line": "down"
  },
  {
   "w": "quorum",
   "s": 44.694,
   "e": 45.174,
   "line": "down"
  },
  {
   "w": "would",
   "s": 45.174,
   "e": 45.334,
   "line": "down"
  },
  {
   "w": "stall.",
   "s": 45.334,
   "e": 45.654,
   "line": "down"
  },
  {
   "w": "Dynamo",
   "s": 46.274,
   "e": 46.774,
   "line": "down"
  },
  {
   "w": "writes",
   "s": 46.774,
   "e": 46.974,
   "line": "down"
  },
  {
   "w": "to",
   "s": 46.974,
   "e": 47.214,
   "line": "down"
  },
  {
   "w": "the",
   "s": 47.214,
   "e": 47.314,
   "line": "down"
  },
  {
   "w": "next",
   "s": 47.314,
   "e": 47.494,
   "line": "down"
  },
  {
   "w": "healthy",
   "s": 47.494,
   "e": 47.814,
   "line": "down"
  },
  {
   "w": "node,",
   "s": 47.814,
   "e": 48.234,
   "line": "down"
  },
  {
   "w": "with",
   "s": 48.534,
   "e": 48.674,
   "line": "down"
  },
  {
   "w": "a",
   "s": 48.674,
   "e": 48.794,
   "line": "down"
  },
  {
   "w": "hint",
   "s": 48.794,
   "e": 49.014,
   "line": "down"
  },
  {
   "w": "naming",
   "s": 49.014,
   "e": 49.294,
   "line": "down"
  },
  {
   "w": "the",
   "s": 49.294,
   "e": 49.514,
   "line": "down"
  },
  {
   "w": "owner.",
   "s": 49.514,
   "e": 49.734,
   "line": "down"
  },
  {
   "w": "When",
   "s": 50.278,
   "e": 50.378,
   "line": "back"
  },
  {
   "w": "the",
   "s": 50.378,
   "e": 50.478,
   "line": "back"
  },
  {
   "w": "owner",
   "s": 50.478,
   "e": 50.678,
   "line": "back"
  },
  {
   "w": "returns,",
   "s": 50.678,
   "e": 51.118,
   "line": "back"
  },
  {
   "w": "the",
   "s": 51.378,
   "e": 51.458,
   "line": "back"
  },
  {
   "w": "copy",
   "s": 51.458,
   "e": 51.698,
   "line": "back"
  },
  {
   "w": "is",
   "s": 51.698,
   "e": 51.878,
   "line": "back"
  },
  {
   "w": "handed",
   "s": 51.878,
   "e": 52.138,
   "line": "back"
  },
  {
   "w": "back:",
   "s": 52.138,
   "e": 52.438,
   "line": "back"
  },
  {
   "w": "hinted",
   "s": 52.798,
   "e": 53.138,
   "line": "back"
  },
  {
   "w": "handoff.",
   "s": 53.138,
   "e": 53.518,
   "line": "back"
  },
  {
   "w": "Who",
   "s": 54.146,
   "e": 54.266,
   "line": "gossip"
  },
  {
   "w": "knows",
   "s": 54.266,
   "e": 54.486,
   "line": "gossip"
  },
  {
   "w": "who's",
   "s": 54.486,
   "e": 54.746,
   "line": "gossip"
  },
  {
   "w": "up?",
   "s": 54.746,
   "e": 54.906,
   "line": "gossip"
  },
  {
   "w": "No",
   "s": 55.246,
   "e": 55.366,
   "line": "gossip"
  },
  {
   "w": "registry.",
   "s": 55.366,
   "e": 55.826,
   "line": "gossip"
  },
  {
   "w": "Every",
   "s": 56.426,
   "e": 56.726,
   "line": "gossip"
  },
  {
   "w": "second,",
   "s": 56.726,
   "e": 57.086,
   "line": "gossip"
  },
  {
   "w": "each",
   "s": 57.326,
   "e": 57.506,
   "line": "gossip"
  },
  {
   "w": "node",
   "s": 57.506,
   "e": 57.766,
   "line": "gossip"
  },
  {
   "w": "gossips",
   "s": 57.766,
   "e": 58.306,
   "line": "gossip"
  },
  {
   "w": "with",
   "s": 58.306,
   "e": 58.466,
   "line": "gossip"
  },
  {
   "w": "a",
   "s": 58.466,
   "e": 58.566,
   "line": "gossip"
  },
  {
   "w": "random",
   "s": 58.566,
   "e": 58.866,
   "line": "gossip"
  },
  {
   "w": "peer,",
   "s": 58.866,
   "e": 59.206,
   "line": "gossip"
  },
  {
   "w": "and",
   "s": 59.506,
   "e": 59.556,
   "line": "gossip"
  },
  {
   "w": "the",
   "s": 59.546,
   "e": 59.646,
   "line": "gossip"
  },
  {
   "w": "news",
   "s": 59.646,
   "e": 59.826,
   "line": "gossip"
  },
  {
   "w": "spreads.",
   "s": 59.826,
   "e": 60.146,
   "line": "gossip"
  },
  {
   "w": "The",
   "s": 60.844,
   "e": 60.944,
   "line": "cost"
  },
  {
   "w": "catch:",
   "s": 60.944,
   "e": 61.164,
   "line": "cost"
  },
  {
   "w": "it's",
   "s": 61.504,
   "e": 61.644,
   "line": "cost"
  },
  {
   "w": "quorum-like,",
   "s": 61.644,
   "e": 62.464,
   "line": "cost"
  },
  {
   "w": "not",
   "s": 62.464,
   "e": 62.544,
   "line": "cost"
  },
  {
   "w": "strict.",
   "s": 62.544,
   "e": 62.904,
   "line": "cost"
  },
  {
   "w": "A",
   "s": 63.504,
   "e": 63.624,
   "line": "cost"
  },
  {
   "w": "read",
   "s": 63.624,
   "e": 63.804,
   "line": "cost"
  },
  {
   "w": "can",
   "s": 63.804,
   "e": 64.024,
   "line": "cost"
  },
  {
   "w": "still",
   "s": 64.024,
   "e": 64.244,
   "line": "cost"
  },
  {
   "w": "miss",
   "s": 64.244,
   "e": 64.444,
   "line": "cost"
  },
  {
   "w": "the",
   "s": 64.444,
   "e": 64.624,
   "line": "cost"
  },
  {
   "w": "write",
   "s": 64.624,
   "e": 64.844,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 64.844,
   "e": 65.064,
   "line": "cost"
  },
  {
   "w": "see",
   "s": 65.064,
   "e": 65.224,
   "line": "cost"
  },
  {
   "w": "an",
   "s": 65.224,
   "e": 65.324,
   "line": "cost"
  },
  {
   "w": "old",
   "s": 65.324,
   "e": 65.464,
   "line": "cost"
  },
  {
   "w": "version.",
   "s": 65.464,
   "e": 65.784,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 66.444,
   "e": 66.544,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 66.544,
   "e": 66.644,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 66.644,
   "e": 66.984,
   "line": "intv"
  },
  {
   "w": "state",
   "s": 67.364,
   "e": 67.584,
   "line": "intv"
  },
  {
   "w": "N,",
   "s": 67.584,
   "e": 67.944,
   "line": "intv"
  },
  {
   "w": "R",
   "s": 68.144,
   "e": 68.344,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 68.344,
   "e": 68.504,
   "line": "intv"
  },
  {
   "w": "W.",
   "s": 68.504,
   "e": 68.864,
   "line": "intv"
  },
  {
   "w": "Say",
   "s": 69.384,
   "e": 69.464,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 69.464,
   "e": 69.624,
   "line": "intv"
  },
  {
   "w": "a",
   "s": 69.624,
   "e": 69.724,
   "line": "intv"
  },
  {
   "w": "down",
   "s": 69.724,
   "e": 69.864,
   "line": "intv"
  },
  {
   "w": "copy",
   "s": 69.864,
   "e": 70.244,
   "line": "intv"
  },
  {
   "w": "does,",
   "s": 70.244,
   "e": 70.544,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 70.744,
   "e": 70.824,
   "line": "intv"
  },
  {
   "w": "how",
   "s": 70.824,
   "e": 71.024,
   "line": "intv"
  },
  {
   "w": "nodes",
   "s": 71.024,
   "e": 71.324,
   "line": "intv"
  },
  {
   "w": "learn",
   "s": 71.324,
   "e": 71.604,
   "line": "intv"
  },
  {
   "w": "who's",
   "s": 71.604,
   "e": 71.904,
   "line": "intv"
  },
  {
   "w": "up.",
   "s": 71.904,
   "e": 72.044,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 72.596,
   "e": 72.716,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 72.716,
   "e": 73.136,
   "line": "turn"
  },
  {
   "w": "five",
   "s": 73.296,
   "e": 73.496,
   "line": "turn"
  },
  {
   "w": "copies.",
   "s": 73.496,
   "e": 73.936,
   "line": "turn"
  },
  {
   "w": "Pick",
   "s": 74.576,
   "e": 74.736,
   "line": "turn"
  },
  {
   "w": "R",
   "s": 74.736,
   "e": 75.016,
   "line": "turn"
  },
  {
   "w": "and",
   "s": 75.016,
   "e": 75.196,
   "line": "turn"
  },
  {
   "w": "W",
   "s": 75.196,
   "e": 75.516,
   "line": "turn"
  },
  {
   "w": "so",
   "s": 75.516,
   "e": 75.776,
   "line": "turn"
  },
  {
   "w": "reads",
   "s": 75.776,
   "e": 75.996,
   "line": "turn"
  },
  {
   "w": "always",
   "s": 75.996,
   "e": 76.376,
   "line": "turn"
  },
  {
   "w": "overlap",
   "s": 76.376,
   "e": 76.716,
   "line": "turn"
  },
  {
   "w": "writes,",
   "s": 76.716,
   "e": 77.176,
   "line": "turn"
  },
  {
   "w": "with",
   "s": 77.416,
   "e": 77.536,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 77.536,
   "e": 77.676,
   "line": "turn"
  },
  {
   "w": "smallest",
   "s": 77.676,
   "e": 78.016,
   "line": "turn"
  },
  {
   "w": "W.",
   "s": 78.016,
   "e": 78.496,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 78.896,
   "e": 79.176,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 79.176,
   "e": 79.336,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 79.336,
   "e": 79.436,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 79.436,
   "e": 79.516,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 79.516,
   "e": 79.776,
   "line": "turn"
  }
 ]
};
