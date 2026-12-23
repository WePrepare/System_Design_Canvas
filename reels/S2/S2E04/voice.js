window.VOICE = {
 "total": 85.081,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 5.763,
   "text": "You open a website, but you rarely talk to its own server. Something in between answers first."
  },
  {
   "id": "stat",
   "start": 6.063,
   "end": 9.557,
   "text": "At Cloudflare, that middleman serves over a trillion requests a day."
  },
  {
   "id": "ask",
   "start": 9.857,
   "end": 12.549,
   "text": "Your interviewer asks: why put anything in between?"
  },
  {
   "id": "you",
   "start": 12.799,
   "end": 16.179,
   "text": "You say: skip it. Browsers can connect straight to the servers."
  },
  {
   "id": "break",
   "start": 16.529,
   "end": 22.994,
   "text": "Then every server faces the whole Internet: attacks, TLS work, the same requests again and again."
  },
  {
   "id": "name",
   "start": 23.394,
   "end": 26.994,
   "text": "That's a proxy: one place in between. But whose side is it on?"
  },
  {
   "id": "fwd",
   "start": 27.294,
   "end": 31.931,
   "text": "A forward proxy sits in front of clients: your assistant, making calls for you."
  },
  {
   "id": "rev",
   "start": 32.231,
   "end": 38.466,
   "text": "A reverse proxy sits in front of servers: the company's receptionist. No client reaches them directly."
  },
  {
   "id": "pool",
   "start": 38.866,
   "end": 43.097,
   "text": "It can also pool open connections, so later requests skip the handshakes."
  },
  {
   "id": "ngx",
   "start": 43.497,
   "end": 49.892,
   "text": "Cloudflare outgrew NGINX: each worker kept its own connection pool, so more workers meant worse reuse."
  },
  {
   "id": "build",
   "start": 50.292,
   "end": 53.87,
   "text": "So they built Pingora, in Rust, with pools shared across threads."
  },
  {
   "id": "res1",
   "start": 54.22,
   "end": 61.184,
   "text": "For one major customer, connection reuse rose from 87.1 to 99.92 percent."
  },
  {
   "id": "res2",
   "start": 61.484,
   "end": 66.344,
   "text": "Cloudflare says it saves 434 years of handshake time, every day."
  },
  {
   "id": "cost",
   "start": 66.744,
   "end": 71.412,
   "text": "The cost? Building it took the most upfront engineering effort of any option they weighed."
  },
  {
   "id": "intv",
   "start": 71.812,
   "end": 77.018,
   "text": "In your interview: put a reverse proxy in front, say what it does, and mention connection pooling."
  },
  {
   "id": "turn",
   "start": 77.418,
   "end": 83.681,
   "text": "A CDN, a load balancer, an API gateway: which kind of proxy is each? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "You",
   "s": 0.4,
   "e": 0.5,
   "line": "hook"
  },
  {
   "w": "open",
   "s": 0.5,
   "e": 0.76,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 0.76,
   "e": 0.88,
   "line": "hook"
  },
  {
   "w": "website,",
   "s": 0.88,
   "e": 1.18,
   "line": "hook"
  },
  {
   "w": "but",
   "s": 1.6,
   "e": 1.72,
   "line": "hook"
  },
  {
   "w": "you",
   "s": 1.72,
   "e": 1.86,
   "line": "hook"
  },
  {
   "w": "rarely",
   "s": 1.86,
   "e": 2.08,
   "line": "hook"
  },
  {
   "w": "talk",
   "s": 2.08,
   "e": 2.52,
   "line": "hook"
  },
  {
   "w": "to",
   "s": 2.52,
   "e": 2.68,
   "line": "hook"
  },
  {
   "w": "its",
   "s": 2.68,
   "e": 2.78,
   "line": "hook"
  },
  {
   "w": "own",
   "s": 2.78,
   "e": 2.94,
   "line": "hook"
  },
  {
   "w": "server.",
   "s": 2.94,
   "e": 3.32,
   "line": "hook"
  },
  {
   "w": "Something",
   "s": 3.8,
   "e": 4.16,
   "line": "hook"
  },
  {
   "w": "in",
   "s": 4.16,
   "e": 4.44,
   "line": "hook"
  },
  {
   "w": "between",
   "s": 4.44,
   "e": 4.68,
   "line": "hook"
  },
  {
   "w": "answers",
   "s": 4.68,
   "e": 5.1,
   "line": "hook"
  },
  {
   "w": "first.",
   "s": 5.1,
   "e": 5.44,
   "line": "hook"
  },
  {
   "w": "At",
   "s": 6.063,
   "e": 6.163,
   "line": "stat"
  },
  {
   "w": "Cloudflare,",
   "s": 6.163,
   "e": 6.743,
   "line": "stat"
  },
  {
   "w": "that",
   "s": 7.063,
   "e": 7.163,
   "line": "stat"
  },
  {
   "w": "middleman",
   "s": 7.163,
   "e": 7.603,
   "line": "stat"
  },
  {
   "w": "serves",
   "s": 7.603,
   "e": 7.943,
   "line": "stat"
  },
  {
   "w": "over",
   "s": 7.943,
   "e": 8.203,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 8.203,
   "e": 8.323,
   "line": "stat"
  },
  {
   "w": "trillion",
   "s": 8.323,
   "e": 8.663,
   "line": "stat"
  },
  {
   "w": "requests",
   "s": 8.663,
   "e": 8.983,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 8.983,
   "e": 9.243,
   "line": "stat"
  },
  {
   "w": "day.",
   "s": 9.243,
   "e": 9.403,
   "line": "stat"
  },
  {
   "w": "Your",
   "s": 9.857,
   "e": 9.977,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 9.977,
   "e": 10.497,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 10.497,
   "e": 10.797,
   "line": "ask"
  },
  {
   "w": "why",
   "s": 10.797,
   "e": 11.297,
   "line": "ask"
  },
  {
   "w": "put",
   "s": 11.297,
   "e": 11.517,
   "line": "ask"
  },
  {
   "w": "anything",
   "s": 11.517,
   "e": 11.797,
   "line": "ask"
  },
  {
   "w": "in",
   "s": 11.797,
   "e": 11.937,
   "line": "ask"
  },
  {
   "w": "between?",
   "s": 11.937,
   "e": 12.177,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 12.799,
   "e": 12.899,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 12.899,
   "e": 13.139,
   "line": "you"
  },
  {
   "w": "skip",
   "s": 13.139,
   "e": 13.459,
   "line": "you"
  },
  {
   "w": "it.",
   "s": 13.459,
   "e": 13.699,
   "line": "you"
  },
  {
   "w": "Browsers",
   "s": 14.079,
   "e": 14.479,
   "line": "you"
  },
  {
   "w": "can",
   "s": 14.479,
   "e": 14.659,
   "line": "you"
  },
  {
   "w": "connect",
   "s": 14.659,
   "e": 14.999,
   "line": "you"
  },
  {
   "w": "straight",
   "s": 14.999,
   "e": 15.259,
   "line": "you"
  },
  {
   "w": "to",
   "s": 15.259,
   "e": 15.459,
   "line": "you"
  },
  {
   "w": "the",
   "s": 15.459,
   "e": 15.579,
   "line": "you"
  },
  {
   "w": "servers.",
   "s": 15.579,
   "e": 15.819,
   "line": "you"
  },
  {
   "w": "Then",
   "s": 16.529,
   "e": 16.669,
   "line": "break"
  },
  {
   "w": "every",
   "s": 16.669,
   "e": 16.989,
   "line": "break"
  },
  {
   "w": "server",
   "s": 16.989,
   "e": 17.289,
   "line": "break"
  },
  {
   "w": "faces",
   "s": 17.289,
   "e": 17.609,
   "line": "break"
  },
  {
   "w": "the",
   "s": 17.609,
   "e": 17.949,
   "line": "break"
  },
  {
   "w": "whole",
   "s": 17.949,
   "e": 18.109,
   "line": "break"
  },
  {
   "w": "Internet:",
   "s": 18.109,
   "e": 18.469,
   "line": "break"
  },
  {
   "w": "attacks,",
   "s": 19.049,
   "e": 19.489,
   "line": "break"
  },
  {
   "w": "TLS",
   "s": 19.889,
   "e": 20.349,
   "line": "break"
  },
  {
   "w": "work,",
   "s": 20.349,
   "e": 20.729,
   "line": "break"
  },
  {
   "w": "the",
   "s": 21.049,
   "e": 21.209,
   "line": "break"
  },
  {
   "w": "same",
   "s": 21.209,
   "e": 21.469,
   "line": "break"
  },
  {
   "w": "requests",
   "s": 21.469,
   "e": 21.849,
   "line": "break"
  },
  {
   "w": "again",
   "s": 21.849,
   "e": 22.289,
   "line": "break"
  },
  {
   "w": "and",
   "s": 22.289,
   "e": 22.529,
   "line": "break"
  },
  {
   "w": "again.",
   "s": 22.529,
   "e": 22.769,
   "line": "break"
  },
  {
   "w": "That's",
   "s": 23.394,
   "e": 23.654,
   "line": "name"
  },
  {
   "w": "a",
   "s": 23.654,
   "e": 23.704,
   "line": "name"
  },
  {
   "w": "proxy:",
   "s": 23.674,
   "e": 24.054,
   "line": "name"
  },
  {
   "w": "one",
   "s": 24.474,
   "e": 24.594,
   "line": "name"
  },
  {
   "w": "place",
   "s": 24.594,
   "e": 24.854,
   "line": "name"
  },
  {
   "w": "in",
   "s": 24.854,
   "e": 25.014,
   "line": "name"
  },
  {
   "w": "between.",
   "s": 25.014,
   "e": 25.234,
   "line": "name"
  },
  {
   "w": "But",
   "s": 25.674,
   "e": 25.914,
   "line": "name"
  },
  {
   "w": "whose",
   "s": 25.914,
   "e": 26.074,
   "line": "name"
  },
  {
   "w": "side",
   "s": 26.074,
   "e": 26.394,
   "line": "name"
  },
  {
   "w": "is",
   "s": 26.394,
   "e": 26.554,
   "line": "name"
  },
  {
   "w": "it",
   "s": 26.554,
   "e": 26.654,
   "line": "name"
  },
  {
   "w": "on?",
   "s": 26.654,
   "e": 26.794,
   "line": "name"
  },
  {
   "w": "A",
   "s": 27.294,
   "e": 27.394,
   "line": "fwd"
  },
  {
   "w": "forward",
   "s": 27.394,
   "e": 27.694,
   "line": "fwd"
  },
  {
   "w": "proxy",
   "s": 27.694,
   "e": 28.114,
   "line": "fwd"
  },
  {
   "w": "sits",
   "s": 28.114,
   "e": 28.394,
   "line": "fwd"
  },
  {
   "w": "in",
   "s": 28.394,
   "e": 28.594,
   "line": "fwd"
  },
  {
   "w": "front",
   "s": 28.594,
   "e": 28.754,
   "line": "fwd"
  },
  {
   "w": "of",
   "s": 28.754,
   "e": 28.874,
   "line": "fwd"
  },
  {
   "w": "clients:",
   "s": 28.874,
   "e": 29.254,
   "line": "fwd"
  },
  {
   "w": "your",
   "s": 29.814,
   "e": 29.974,
   "line": "fwd"
  },
  {
   "w": "assistant,",
   "s": 29.974,
   "e": 30.414,
   "line": "fwd"
  },
  {
   "w": "making",
   "s": 30.814,
   "e": 31.034,
   "line": "fwd"
  },
  {
   "w": "calls",
   "s": 31.034,
   "e": 31.374,
   "line": "fwd"
  },
  {
   "w": "for",
   "s": 31.374,
   "e": 31.614,
   "line": "fwd"
  },
  {
   "w": "you.",
   "s": 31.614,
   "e": 31.754,
   "line": "fwd"
  },
  {
   "w": "A",
   "s": 32.231,
   "e": 32.311,
   "line": "rev"
  },
  {
   "w": "reverse",
   "s": 32.311,
   "e": 32.651,
   "line": "rev"
  },
  {
   "w": "proxy",
   "s": 32.651,
   "e": 33.211,
   "line": "rev"
  },
  {
   "w": "sits",
   "s": 33.211,
   "e": 33.551,
   "line": "rev"
  },
  {
   "w": "in",
   "s": 33.551,
   "e": 33.751,
   "line": "rev"
  },
  {
   "w": "front",
   "s": 33.751,
   "e": 33.911,
   "line": "rev"
  },
  {
   "w": "of",
   "s": 33.911,
   "e": 34.031,
   "line": "rev"
  },
  {
   "w": "servers:",
   "s": 34.031,
   "e": 34.351,
   "line": "rev"
  },
  {
   "w": "the",
   "s": 34.751,
   "e": 34.931,
   "line": "rev"
  },
  {
   "w": "company's",
   "s": 34.931,
   "e": 35.471,
   "line": "rev"
  },
  {
   "w": "receptionist.",
   "s": 35.471,
   "e": 36.231,
   "line": "rev"
  },
  {
   "w": "No",
   "s": 36.611,
   "e": 36.851,
   "line": "rev"
  },
  {
   "w": "client",
   "s": 36.851,
   "e": 37.171,
   "line": "rev"
  },
  {
   "w": "reaches",
   "s": 37.171,
   "e": 37.451,
   "line": "rev"
  },
  {
   "w": "them",
   "s": 37.451,
   "e": 37.811,
   "line": "rev"
  },
  {
   "w": "directly.",
   "s": 37.811,
   "e": 38.071,
   "line": "rev"
  },
  {
   "w": "It",
   "s": 38.866,
   "e": 38.966,
   "line": "pool"
  },
  {
   "w": "can",
   "s": 38.966,
   "e": 39.046,
   "line": "pool"
  },
  {
   "w": "also",
   "s": 39.046,
   "e": 39.306,
   "line": "pool"
  },
  {
   "w": "pool",
   "s": 39.306,
   "e": 39.646,
   "line": "pool"
  },
  {
   "w": "open",
   "s": 39.646,
   "e": 39.986,
   "line": "pool"
  },
  {
   "w": "connections,",
   "s": 39.986,
   "e": 40.566,
   "line": "pool"
  },
  {
   "w": "so",
   "s": 40.906,
   "e": 41.166,
   "line": "pool"
  },
  {
   "w": "later",
   "s": 41.166,
   "e": 41.366,
   "line": "pool"
  },
  {
   "w": "requests",
   "s": 41.366,
   "e": 41.746,
   "line": "pool"
  },
  {
   "w": "skip",
   "s": 41.746,
   "e": 42.186,
   "line": "pool"
  },
  {
   "w": "the",
   "s": 42.186,
   "e": 42.366,
   "line": "pool"
  },
  {
   "w": "handshakes.",
   "s": 42.366,
   "e": 42.926,
   "line": "pool"
  },
  {
   "w": "Cloudflare",
   "s": 43.497,
   "e": 44.057,
   "line": "ngx"
  },
  {
   "w": "outgrew",
   "s": 44.057,
   "e": 44.477,
   "line": "ngx"
  },
  {
   "w": "NGINX:",
   "s": 44.477,
   "e": 45.217,
   "line": "ngx"
  },
  {
   "w": "each",
   "s": 45.677,
   "e": 45.917,
   "line": "ngx"
  },
  {
   "w": "worker",
   "s": 45.917,
   "e": 46.237,
   "line": "ngx"
  },
  {
   "w": "kept",
   "s": 46.237,
   "e": 46.517,
   "line": "ngx"
  },
  {
   "w": "its",
   "s": 46.517,
   "e": 46.717,
   "line": "ngx"
  },
  {
   "w": "own",
   "s": 46.717,
   "e": 46.877,
   "line": "ngx"
  },
  {
   "w": "connection",
   "s": 46.877,
   "e": 47.257,
   "line": "ngx"
  },
  {
   "w": "pool,",
   "s": 47.257,
   "e": 47.617,
   "line": "ngx"
  },
  {
   "w": "so",
   "s": 47.937,
   "e": 48.097,
   "line": "ngx"
  },
  {
   "w": "more",
   "s": 48.097,
   "e": 48.317,
   "line": "ngx"
  },
  {
   "w": "workers",
   "s": 48.317,
   "e": 48.677,
   "line": "ngx"
  },
  {
   "w": "meant",
   "s": 48.677,
   "e": 48.937,
   "line": "ngx"
  },
  {
   "w": "worse",
   "s": 48.937,
   "e": 49.217,
   "line": "ngx"
  },
  {
   "w": "reuse.",
   "s": 49.217,
   "e": 49.517,
   "line": "ngx"
  },
  {
   "w": "So",
   "s": 50.292,
   "e": 50.412,
   "line": "build"
  },
  {
   "w": "they",
   "s": 50.412,
   "e": 50.552,
   "line": "build"
  },
  {
   "w": "built",
   "s": 50.552,
   "e": 50.752,
   "line": "build"
  },
  {
   "w": "Pingora,",
   "s": 50.752,
   "e": 51.212,
   "line": "build"
  },
  {
   "w": "in",
   "s": 51.352,
   "e": 51.452,
   "line": "build"
  },
  {
   "w": "Rust,",
   "s": 51.452,
   "e": 51.792,
   "line": "build"
  },
  {
   "w": "with",
   "s": 52.092,
   "e": 52.232,
   "line": "build"
  },
  {
   "w": "pools",
   "s": 52.232,
   "e": 52.592,
   "line": "build"
  },
  {
   "w": "shared",
   "s": 52.592,
   "e": 52.952,
   "line": "build"
  },
  {
   "w": "across",
   "s": 52.952,
   "e": 53.212,
   "line": "build"
  },
  {
   "w": "threads.",
   "s": 53.212,
   "e": 53.812,
   "line": "build"
  },
  {
   "w": "For",
   "s": 54.22,
   "e": 54.34,
   "line": "res1"
  },
  {
   "w": "one",
   "s": 54.34,
   "e": 54.56,
   "line": "res1"
  },
  {
   "w": "major",
   "s": 54.56,
   "e": 54.84,
   "line": "res1"
  },
  {
   "w": "customer,",
   "s": 54.84,
   "e": 55.36,
   "line": "res1"
  },
  {
   "w": "connection",
   "s": 55.84,
   "e": 56.2,
   "line": "res1"
  },
  {
   "w": "reuse",
   "s": 56.2,
   "e": 56.68,
   "line": "res1"
  },
  {
   "w": "rose",
   "s": 56.68,
   "e": 57.12,
   "line": "res1"
  },
  {
   "w": "from",
   "s": 57.12,
   "e": 57.42,
   "line": "res1"
  },
  {
   "w": "87.1",
   "s": 57.42,
   "e": 58.6,
   "line": "res1"
  },
  {
   "w": "to",
   "s": 58.6,
   "e": 59.1,
   "line": "res1"
  },
  {
   "w": "99.92",
   "s": 59.1,
   "e": 60.48,
   "line": "res1"
  },
  {
   "w": "percent.",
   "s": 60.48,
   "e": 60.96,
   "line": "res1"
  },
  {
   "w": "Cloudflare",
   "s": 61.484,
   "e": 62.024,
   "line": "res2"
  },
  {
   "w": "says",
   "s": 62.024,
   "e": 62.204,
   "line": "res2"
  },
  {
   "w": "it",
   "s": 62.204,
   "e": 62.404,
   "line": "res2"
  },
  {
   "w": "saves",
   "s": 62.404,
   "e": 62.744,
   "line": "res2"
  },
  {
   "w": "434",
   "s": 62.744,
   "e": 63.884,
   "line": "res2"
  },
  {
   "w": "years",
   "s": 63.884,
   "e": 64.364,
   "line": "res2"
  },
  {
   "w": "of",
   "s": 64.364,
   "e": 64.564,
   "line": "res2"
  },
  {
   "w": "handshake",
   "s": 64.564,
   "e": 64.984,
   "line": "res2"
  },
  {
   "w": "time,",
   "s": 64.984,
   "e": 65.664,
   "line": "res2"
  },
  {
   "w": "every",
   "s": 65.664,
   "e": 65.904,
   "line": "res2"
  },
  {
   "w": "day.",
   "s": 65.904,
   "e": 66.164,
   "line": "res2"
  },
  {
   "w": "The",
   "s": 66.744,
   "e": 66.824,
   "line": "cost"
  },
  {
   "w": "cost?",
   "s": 66.824,
   "e": 67.224,
   "line": "cost"
  },
  {
   "w": "Building",
   "s": 67.544,
   "e": 67.884,
   "line": "cost"
  },
  {
   "w": "it",
   "s": 67.884,
   "e": 68.124,
   "line": "cost"
  },
  {
   "w": "took",
   "s": 68.124,
   "e": 68.304,
   "line": "cost"
  },
  {
   "w": "the",
   "s": 68.304,
   "e": 68.444,
   "line": "cost"
  },
  {
   "w": "most",
   "s": 68.444,
   "e": 68.584,
   "line": "cost"
  },
  {
   "w": "upfront",
   "s": 68.584,
   "e": 69.084,
   "line": "cost"
  },
  {
   "w": "engineering",
   "s": 69.084,
   "e": 69.584,
   "line": "cost"
  },
  {
   "w": "effort",
   "s": 69.584,
   "e": 70.104,
   "line": "cost"
  },
  {
   "w": "of",
   "s": 70.104,
   "e": 70.344,
   "line": "cost"
  },
  {
   "w": "any",
   "s": 70.344,
   "e": 70.504,
   "line": "cost"
  },
  {
   "w": "option",
   "s": 70.504,
   "e": 70.784,
   "line": "cost"
  },
  {
   "w": "they",
   "s": 70.784,
   "e": 71.024,
   "line": "cost"
  },
  {
   "w": "weighed.",
   "s": 71.024,
   "e": 71.184,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 71.812,
   "e": 71.932,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 71.932,
   "e": 72.032,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 72.032,
   "e": 72.412,
   "line": "intv"
  },
  {
   "w": "put",
   "s": 72.792,
   "e": 72.932,
   "line": "intv"
  },
  {
   "w": "a",
   "s": 72.932,
   "e": 73.032,
   "line": "intv"
  },
  {
   "w": "reverse",
   "s": 73.032,
   "e": 73.312,
   "line": "intv"
  },
  {
   "w": "proxy",
   "s": 73.312,
   "e": 73.812,
   "line": "intv"
  },
  {
   "w": "in",
   "s": 73.812,
   "e": 73.932,
   "line": "intv"
  },
  {
   "w": "front,",
   "s": 73.932,
   "e": 74.232,
   "line": "intv"
  },
  {
   "w": "say",
   "s": 74.552,
   "e": 74.752,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 74.752,
   "e": 74.912,
   "line": "intv"
  },
  {
   "w": "it",
   "s": 74.912,
   "e": 75.012,
   "line": "intv"
  },
  {
   "w": "does,",
   "s": 75.012,
   "e": 75.252,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 75.512,
   "e": 75.612,
   "line": "intv"
  },
  {
   "w": "mention",
   "s": 75.612,
   "e": 75.892,
   "line": "intv"
  },
  {
   "w": "connection",
   "s": 75.892,
   "e": 76.372,
   "line": "intv"
  },
  {
   "w": "pooling.",
   "s": 76.372,
   "e": 76.892,
   "line": "intv"
  },
  {
   "w": "A",
   "s": 77.418,
   "e": 77.518,
   "line": "turn"
  },
  {
   "w": "CDN,",
   "s": 77.518,
   "e": 78.258,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 78.518,
   "e": 78.578,
   "line": "turn"
  },
  {
   "w": "load",
   "s": 78.578,
   "e": 78.758,
   "line": "turn"
  },
  {
   "w": "balancer,",
   "s": 78.758,
   "e": 79.298,
   "line": "turn"
  },
  {
   "w": "an",
   "s": 79.538,
   "e": 79.598,
   "line": "turn"
  },
  {
   "w": "API",
   "s": 79.598,
   "e": 80.058,
   "line": "turn"
  },
  {
   "w": "gateway:",
   "s": 80.058,
   "e": 80.558,
   "line": "turn"
  },
  {
   "w": "which",
   "s": 80.958,
   "e": 81.098,
   "line": "turn"
  },
  {
   "w": "kind",
   "s": 81.098,
   "e": 81.298,
   "line": "turn"
  },
  {
   "w": "of",
   "s": 81.298,
   "e": 81.378,
   "line": "turn"
  },
  {
   "w": "proxy",
   "s": 81.378,
   "e": 81.698,
   "line": "turn"
  },
  {
   "w": "is",
   "s": 81.698,
   "e": 81.938,
   "line": "turn"
  },
  {
   "w": "each?",
   "s": 81.938,
   "e": 82.118,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 82.538,
   "e": 82.758,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 82.758,
   "e": 82.898,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 82.898,
   "e": 82.998,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 82.998,
   "e": 83.078,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 83.078,
   "e": 83.338,
   "line": "turn"
  }
 ]
};
