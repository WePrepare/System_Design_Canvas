window.VOICE = {
 "total": 85.957,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 3.592,
   "text": "A big story breaks. Within seconds, people search for it."
  },
  {
   "id": "hook2",
   "start": 3.892,
   "end": 6.6,
   "text": "They want posts from a moment ago, not an hour ago."
  },
  {
   "id": "ask",
   "start": 7.0,
   "end": 10.157,
   "text": "Your interviewer asks: design search for a site like Twitter."
  },
  {
   "id": "you",
   "start": 10.457,
   "end": 13.528,
   "text": "You say: put tweets in a database, and scan for the word."
  },
  {
   "id": "stat",
   "start": 13.928,
   "end": 20.358,
   "text": "Twitter, fall 2011: over 250 million tweets a day. Over 2 billion searches a day."
  },
  {
   "id": "brk",
   "start": 20.758,
   "end": 27.426,
   "text": "Scan every row, for every search? Hopeless. And a normal database index can't find a word inside the text."
  },
  {
   "id": "name",
   "start": 27.876,
   "end": 31.353,
   "text": "You need an inverted index, like the index at the back of a book."
  },
  {
   "id": "inv",
   "start": 31.653,
   "end": 37.187,
   "text": "Each word points to the tweets that contain it. A search looks up each word's list, and combines them."
  },
  {
   "id": "early",
   "start": 37.637,
   "end": 44.22,
   "text": "Twitter's Earlybird is built on Lucene. New tweets are split across servers by a hash, and indexed as they arrive."
  },
  {
   "id": "blend",
   "start": 44.52,
   "end": 50.68,
   "text": "A front end, the Blender, sends each query to multiple servers, then merges and re-ranks the results."
  },
  {
   "id": "seg",
   "start": 51.08,
   "end": 57.61,
   "text": "Each server fills one small segment at a time, about 8.4 million tweets, while searches keep reading."
  },
  {
   "id": "new",
   "start": 58.01,
   "end": 62.901,
   "text": "Each word's list is read newest first. An average query takes 50 milliseconds."
  },
  {
   "id": "fresh",
   "start": 63.201,
   "end": 66.409,
   "text": "And a new tweet is usually searchable within 10 seconds."
  },
  {
   "id": "cost",
   "start": 66.859,
   "end": 72.896,
   "text": "The cost? An engine built only for tweets. And every search hits every partition, then waits to merge."
  },
  {
   "id": "tips",
   "start": 73.346,
   "end": 79.374,
   "text": "In your interview: use an inverted index. Say how fast posts reach it, and how each search fans out."
  },
  {
   "id": "turn",
   "start": 79.774,
   "end": 84.157,
   "text": "Your turn: what if you split tweets by time, not by hash? Tell me in the comments."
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
   "w": "big",
   "s": 0.5,
   "e": 0.72,
   "line": "hook1"
  },
  {
   "w": "story",
   "s": 0.72,
   "e": 1.04,
   "line": "hook1"
  },
  {
   "w": "breaks.",
   "s": 1.04,
   "e": 1.46,
   "line": "hook1"
  },
  {
   "w": "Within",
   "s": 1.74,
   "e": 2.02,
   "line": "hook1"
  },
  {
   "w": "seconds,",
   "s": 2.02,
   "e": 2.38,
   "line": "hook1"
  },
  {
   "w": "people",
   "s": 2.56,
   "e": 2.8,
   "line": "hook1"
  },
  {
   "w": "search",
   "s": 2.8,
   "e": 3.12,
   "line": "hook1"
  },
  {
   "w": "for",
   "s": 3.12,
   "e": 3.38,
   "line": "hook1"
  },
  {
   "w": "it.",
   "s": 3.38,
   "e": 3.56,
   "line": "hook1"
  },
  {
   "w": "They",
   "s": 3.892,
   "e": 3.992,
   "line": "hook2"
  },
  {
   "w": "want",
   "s": 3.992,
   "e": 4.152,
   "line": "hook2"
  },
  {
   "w": "posts",
   "s": 4.152,
   "e": 4.512,
   "line": "hook2"
  },
  {
   "w": "from",
   "s": 4.512,
   "e": 4.712,
   "line": "hook2"
  },
  {
   "w": "a",
   "s": 4.712,
   "e": 4.792,
   "line": "hook2"
  },
  {
   "w": "moment",
   "s": 4.792,
   "e": 4.972,
   "line": "hook2"
  },
  {
   "w": "ago,",
   "s": 4.972,
   "e": 5.312,
   "line": "hook2"
  },
  {
   "w": "not",
   "s": 5.612,
   "e": 5.792,
   "line": "hook2"
  },
  {
   "w": "an",
   "s": 5.792,
   "e": 5.952,
   "line": "hook2"
  },
  {
   "w": "hour",
   "s": 5.952,
   "e": 6.132,
   "line": "hook2"
  },
  {
   "w": "ago.",
   "s": 6.132,
   "e": 6.372,
   "line": "hook2"
  },
  {
   "w": "Your",
   "s": 7.0,
   "e": 7.12,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 7.12,
   "e": 7.6,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 7.6,
   "e": 7.9,
   "line": "ask"
  },
  {
   "w": "design",
   "s": 7.9,
   "e": 8.46,
   "line": "ask"
  },
  {
   "w": "search",
   "s": 8.46,
   "e": 8.84,
   "line": "ask"
  },
  {
   "w": "for",
   "s": 8.84,
   "e": 9.08,
   "line": "ask"
  },
  {
   "w": "a",
   "s": 9.08,
   "e": 9.2,
   "line": "ask"
  },
  {
   "w": "site",
   "s": 9.2,
   "e": 9.4,
   "line": "ask"
  },
  {
   "w": "like",
   "s": 9.4,
   "e": 9.64,
   "line": "ask"
  },
  {
   "w": "Twitter.",
   "s": 9.64,
   "e": 9.88,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 10.457,
   "e": 10.577,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 10.577,
   "e": 10.817,
   "line": "you"
  },
  {
   "w": "put",
   "s": 11.077,
   "e": 11.217,
   "line": "you"
  },
  {
   "w": "tweets",
   "s": 11.217,
   "e": 11.517,
   "line": "you"
  },
  {
   "w": "in",
   "s": 11.517,
   "e": 11.637,
   "line": "you"
  },
  {
   "w": "a",
   "s": 11.637,
   "e": 11.697,
   "line": "you"
  },
  {
   "w": "database,",
   "s": 11.697,
   "e": 12.037,
   "line": "you"
  },
  {
   "w": "and",
   "s": 12.437,
   "e": 12.517,
   "line": "you"
  },
  {
   "w": "scan",
   "s": 12.517,
   "e": 12.797,
   "line": "you"
  },
  {
   "w": "for",
   "s": 12.797,
   "e": 13.017,
   "line": "you"
  },
  {
   "w": "the",
   "s": 13.017,
   "e": 13.117,
   "line": "you"
  },
  {
   "w": "word.",
   "s": 13.117,
   "e": 13.297,
   "line": "you"
  },
  {
   "w": "Twitter,",
   "s": 13.928,
   "e": 14.168,
   "line": "stat"
  },
  {
   "w": "fall",
   "s": 14.428,
   "e": 14.628,
   "line": "stat"
  },
  {
   "w": "2011:",
   "s": 14.628,
   "e": 15.328,
   "line": "stat"
  },
  {
   "w": "over",
   "s": 15.808,
   "e": 15.968,
   "line": "stat"
  },
  {
   "w": "250",
   "s": 15.968,
   "e": 16.908,
   "line": "stat"
  },
  {
   "w": "million",
   "s": 16.908,
   "e": 17.368,
   "line": "stat"
  },
  {
   "w": "tweets",
   "s": 17.368,
   "e": 17.848,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 17.848,
   "e": 17.968,
   "line": "stat"
  },
  {
   "w": "day.",
   "s": 17.968,
   "e": 18.168,
   "line": "stat"
  },
  {
   "w": "Over",
   "s": 18.608,
   "e": 18.788,
   "line": "stat"
  },
  {
   "w": "2",
   "s": 18.788,
   "e": 19.088,
   "line": "stat"
  },
  {
   "w": "billion",
   "s": 19.088,
   "e": 19.388,
   "line": "stat"
  },
  {
   "w": "searches",
   "s": 19.388,
   "e": 19.748,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 19.748,
   "e": 20.048,
   "line": "stat"
  },
  {
   "w": "day.",
   "s": 20.048,
   "e": 20.208,
   "line": "stat"
  },
  {
   "w": "Scan",
   "s": 20.758,
   "e": 21.018,
   "line": "brk"
  },
  {
   "w": "every",
   "s": 21.018,
   "e": 21.398,
   "line": "brk"
  },
  {
   "w": "row,",
   "s": 21.398,
   "e": 21.678,
   "line": "brk"
  },
  {
   "w": "for",
   "s": 21.898,
   "e": 21.958,
   "line": "brk"
  },
  {
   "w": "every",
   "s": 21.958,
   "e": 22.218,
   "line": "brk"
  },
  {
   "w": "search?",
   "s": 22.218,
   "e": 22.518,
   "line": "brk"
  },
  {
   "w": "Hopeless.",
   "s": 23.038,
   "e": 23.518,
   "line": "brk"
  },
  {
   "w": "And",
   "s": 23.898,
   "e": 24.158,
   "line": "brk"
  },
  {
   "w": "a",
   "s": 24.158,
   "e": 24.238,
   "line": "brk"
  },
  {
   "w": "normal",
   "s": 24.238,
   "e": 24.478,
   "line": "brk"
  },
  {
   "w": "database",
   "s": 24.478,
   "e": 24.958,
   "line": "brk"
  },
  {
   "w": "index",
   "s": 24.958,
   "e": 25.358,
   "line": "brk"
  },
  {
   "w": "can't",
   "s": 25.358,
   "e": 25.898,
   "line": "brk"
  },
  {
   "w": "find",
   "s": 25.898,
   "e": 26.038,
   "line": "brk"
  },
  {
   "w": "a",
   "s": 26.038,
   "e": 26.158,
   "line": "brk"
  },
  {
   "w": "word",
   "s": 26.158,
   "e": 26.378,
   "line": "brk"
  },
  {
   "w": "inside",
   "s": 26.378,
   "e": 26.678,
   "line": "brk"
  },
  {
   "w": "the",
   "s": 26.678,
   "e": 26.918,
   "line": "brk"
  },
  {
   "w": "text.",
   "s": 26.918,
   "e": 27.238,
   "line": "brk"
  },
  {
   "w": "You",
   "s": 27.876,
   "e": 27.996,
   "line": "name"
  },
  {
   "w": "need",
   "s": 27.996,
   "e": 28.196,
   "line": "name"
  },
  {
   "w": "an",
   "s": 28.196,
   "e": 28.336,
   "line": "name"
  },
  {
   "w": "inverted",
   "s": 28.336,
   "e": 28.676,
   "line": "name"
  },
  {
   "w": "index,",
   "s": 28.676,
   "e": 29.236,
   "line": "name"
  },
  {
   "w": "like",
   "s": 29.516,
   "e": 29.756,
   "line": "name"
  },
  {
   "w": "the",
   "s": 29.756,
   "e": 29.896,
   "line": "name"
  },
  {
   "w": "index",
   "s": 29.896,
   "e": 30.256,
   "line": "name"
  },
  {
   "w": "at",
   "s": 30.256,
   "e": 30.416,
   "line": "name"
  },
  {
   "w": "the",
   "s": 30.416,
   "e": 30.496,
   "line": "name"
  },
  {
   "w": "back",
   "s": 30.496,
   "e": 30.696,
   "line": "name"
  },
  {
   "w": "of",
   "s": 30.696,
   "e": 30.856,
   "line": "name"
  },
  {
   "w": "a",
   "s": 30.856,
   "e": 30.936,
   "line": "name"
  },
  {
   "w": "book.",
   "s": 30.936,
   "e": 31.116,
   "line": "name"
  },
  {
   "w": "Each",
   "s": 31.653,
   "e": 31.833,
   "line": "inv"
  },
  {
   "w": "word",
   "s": 31.833,
   "e": 32.093,
   "line": "inv"
  },
  {
   "w": "points",
   "s": 32.093,
   "e": 32.373,
   "line": "inv"
  },
  {
   "w": "to",
   "s": 32.373,
   "e": 32.613,
   "line": "inv"
  },
  {
   "w": "the",
   "s": 32.613,
   "e": 32.693,
   "line": "inv"
  },
  {
   "w": "tweets",
   "s": 32.693,
   "e": 33.053,
   "line": "inv"
  },
  {
   "w": "that",
   "s": 33.053,
   "e": 33.233,
   "line": "inv"
  },
  {
   "w": "contain",
   "s": 33.233,
   "e": 33.533,
   "line": "inv"
  },
  {
   "w": "it.",
   "s": 33.533,
   "e": 33.813,
   "line": "inv"
  },
  {
   "w": "A",
   "s": 34.213,
   "e": 34.433,
   "line": "inv"
  },
  {
   "w": "search",
   "s": 34.433,
   "e": 34.653,
   "line": "inv"
  },
  {
   "w": "looks",
   "s": 34.653,
   "e": 34.933,
   "line": "inv"
  },
  {
   "w": "up",
   "s": 34.933,
   "e": 35.173,
   "line": "inv"
  },
  {
   "w": "each",
   "s": 35.173,
   "e": 35.413,
   "line": "inv"
  },
  {
   "w": "word's",
   "s": 35.413,
   "e": 35.793,
   "line": "inv"
  },
  {
   "w": "list,",
   "s": 35.793,
   "e": 36.073,
   "line": "inv"
  },
  {
   "w": "and",
   "s": 36.313,
   "e": 36.393,
   "line": "inv"
  },
  {
   "w": "combines",
   "s": 36.393,
   "e": 36.713,
   "line": "inv"
  },
  {
   "w": "them.",
   "s": 36.713,
   "e": 37.033,
   "line": "inv"
  },
  {
   "w": "Twitter's",
   "s": 37.637,
   "e": 38.037,
   "line": "early"
  },
  {
   "w": "Earlybird",
   "s": 38.037,
   "e": 38.477,
   "line": "early"
  },
  {
   "w": "is",
   "s": 38.477,
   "e": 38.717,
   "line": "early"
  },
  {
   "w": "built",
   "s": 38.717,
   "e": 38.937,
   "line": "early"
  },
  {
   "w": "on",
   "s": 38.937,
   "e": 39.097,
   "line": "early"
  },
  {
   "w": "Lucene.",
   "s": 39.097,
   "e": 39.557,
   "line": "early"
  },
  {
   "w": "New",
   "s": 40.077,
   "e": 40.257,
   "line": "early"
  },
  {
   "w": "tweets",
   "s": 40.257,
   "e": 40.617,
   "line": "early"
  },
  {
   "w": "are",
   "s": 40.617,
   "e": 40.717,
   "line": "early"
  },
  {
   "w": "split",
   "s": 40.717,
   "e": 40.997,
   "line": "early"
  },
  {
   "w": "across",
   "s": 40.997,
   "e": 41.197,
   "line": "early"
  },
  {
   "w": "servers",
   "s": 41.197,
   "e": 41.637,
   "line": "early"
  },
  {
   "w": "by",
   "s": 41.637,
   "e": 41.937,
   "line": "early"
  },
  {
   "w": "a",
   "s": 41.937,
   "e": 42.037,
   "line": "early"
  },
  {
   "w": "hash,",
   "s": 42.037,
   "e": 42.377,
   "line": "early"
  },
  {
   "w": "and",
   "s": 42.677,
   "e": 42.777,
   "line": "early"
  },
  {
   "w": "indexed",
   "s": 42.777,
   "e": 43.357,
   "line": "early"
  },
  {
   "w": "as",
   "s": 43.357,
   "e": 43.457,
   "line": "early"
  },
  {
   "w": "they",
   "s": 43.457,
   "e": 43.617,
   "line": "early"
  },
  {
   "w": "arrive.",
   "s": 43.617,
   "e": 43.937,
   "line": "early"
  },
  {
   "w": "A",
   "s": 44.52,
   "e": 44.62,
   "line": "blend"
  },
  {
   "w": "front",
   "s": 44.62,
   "e": 44.82,
   "line": "blend"
  },
  {
   "w": "end,",
   "s": 44.82,
   "e": 45.14,
   "line": "blend"
  },
  {
   "w": "the",
   "s": 45.3,
   "e": 45.36,
   "line": "blend"
  },
  {
   "w": "Blender,",
   "s": 45.36,
   "e": 45.7,
   "line": "blend"
  },
  {
   "w": "sends",
   "s": 46.0,
   "e": 46.26,
   "line": "blend"
  },
  {
   "w": "each",
   "s": 46.26,
   "e": 46.58,
   "line": "blend"
  },
  {
   "w": "query",
   "s": 46.58,
   "e": 46.86,
   "line": "blend"
  },
  {
   "w": "to",
   "s": 46.86,
   "e": 47.14,
   "line": "blend"
  },
  {
   "w": "multiple",
   "s": 47.14,
   "e": 47.44,
   "line": "blend"
  },
  {
   "w": "servers,",
   "s": 47.44,
   "e": 47.92,
   "line": "blend"
  },
  {
   "w": "then",
   "s": 48.38,
   "e": 48.64,
   "line": "blend"
  },
  {
   "w": "merges",
   "s": 48.64,
   "e": 49.1,
   "line": "blend"
  },
  {
   "w": "and",
   "s": 49.1,
   "e": 49.36,
   "line": "blend"
  },
  {
   "w": "re-ranks",
   "s": 49.36,
   "e": 49.88,
   "line": "blend"
  },
  {
   "w": "the",
   "s": 49.88,
   "e": 50.06,
   "line": "blend"
  },
  {
   "w": "results.",
   "s": 50.06,
   "e": 50.36,
   "line": "blend"
  },
  {
   "w": "Each",
   "s": 51.08,
   "e": 51.26,
   "line": "seg"
  },
  {
   "w": "server",
   "s": 51.26,
   "e": 51.56,
   "line": "seg"
  },
  {
   "w": "fills",
   "s": 51.56,
   "e": 51.92,
   "line": "seg"
  },
  {
   "w": "one",
   "s": 51.92,
   "e": 52.24,
   "line": "seg"
  },
  {
   "w": "small",
   "s": 52.24,
   "e": 52.52,
   "line": "seg"
  },
  {
   "w": "segment",
   "s": 52.52,
   "e": 52.9,
   "line": "seg"
  },
  {
   "w": "at",
   "s": 52.9,
   "e": 53.1,
   "line": "seg"
  },
  {
   "w": "a",
   "s": 53.1,
   "e": 53.2,
   "line": "seg"
  },
  {
   "w": "time,",
   "s": 53.2,
   "e": 53.58,
   "line": "seg"
  },
  {
   "w": "about",
   "s": 53.94,
   "e": 54.12,
   "line": "seg"
  },
  {
   "w": "8.4",
   "s": 54.12,
   "e": 55.06,
   "line": "seg"
  },
  {
   "w": "million",
   "s": 55.06,
   "e": 55.34,
   "line": "seg"
  },
  {
   "w": "tweets,",
   "s": 55.34,
   "e": 55.92,
   "line": "seg"
  },
  {
   "w": "while",
   "s": 56.24,
   "e": 56.36,
   "line": "seg"
  },
  {
   "w": "searches",
   "s": 56.36,
   "e": 56.76,
   "line": "seg"
  },
  {
   "w": "keep",
   "s": 56.76,
   "e": 57.04,
   "line": "seg"
  },
  {
   "w": "reading.",
   "s": 57.04,
   "e": 57.36,
   "line": "seg"
  },
  {
   "w": "Each",
   "s": 58.01,
   "e": 58.19,
   "line": "new"
  },
  {
   "w": "word's",
   "s": 58.19,
   "e": 58.59,
   "line": "new"
  },
  {
   "w": "list",
   "s": 58.59,
   "e": 58.83,
   "line": "new"
  },
  {
   "w": "is",
   "s": 58.83,
   "e": 59.07,
   "line": "new"
  },
  {
   "w": "read",
   "s": 59.07,
   "e": 59.33,
   "line": "new"
  },
  {
   "w": "newest",
   "s": 59.33,
   "e": 59.59,
   "line": "new"
  },
  {
   "w": "first.",
   "s": 59.59,
   "e": 59.93,
   "line": "new"
  },
  {
   "w": "An",
   "s": 60.53,
   "e": 60.65,
   "line": "new"
  },
  {
   "w": "average",
   "s": 60.65,
   "e": 60.99,
   "line": "new"
  },
  {
   "w": "query",
   "s": 60.99,
   "e": 61.33,
   "line": "new"
  },
  {
   "w": "takes",
   "s": 61.33,
   "e": 61.79,
   "line": "new"
  },
  {
   "w": "50",
   "s": 61.79,
   "e": 62.11,
   "line": "new"
  },
  {
   "w": "milliseconds.",
   "s": 62.11,
   "e": 62.51,
   "line": "new"
  },
  {
   "w": "And",
   "s": 63.201,
   "e": 63.301,
   "line": "fresh"
  },
  {
   "w": "a",
   "s": 63.301,
   "e": 63.401,
   "line": "fresh"
  },
  {
   "w": "new",
   "s": 63.401,
   "e": 63.561,
   "line": "fresh"
  },
  {
   "w": "tweet",
   "s": 63.561,
   "e": 63.861,
   "line": "fresh"
  },
  {
   "w": "is",
   "s": 63.861,
   "e": 64.281,
   "line": "fresh"
  },
  {
   "w": "usually",
   "s": 64.281,
   "e": 64.621,
   "line": "fresh"
  },
  {
   "w": "searchable",
   "s": 64.621,
   "e": 65.181,
   "line": "fresh"
  },
  {
   "w": "within",
   "s": 65.181,
   "e": 65.461,
   "line": "fresh"
  },
  {
   "w": "10",
   "s": 65.461,
   "e": 65.781,
   "line": "fresh"
  },
  {
   "w": "seconds.",
   "s": 65.781,
   "e": 66.101,
   "line": "fresh"
  },
  {
   "w": "The",
   "s": 66.859,
   "e": 66.939,
   "line": "cost"
  },
  {
   "w": "cost?",
   "s": 66.939,
   "e": 67.359,
   "line": "cost"
  },
  {
   "w": "An",
   "s": 67.579,
   "e": 67.639,
   "line": "cost"
  },
  {
   "w": "engine",
   "s": 67.639,
   "e": 67.959,
   "line": "cost"
  },
  {
   "w": "built",
   "s": 67.959,
   "e": 68.299,
   "line": "cost"
  },
  {
   "w": "only",
   "s": 68.299,
   "e": 68.679,
   "line": "cost"
  },
  {
   "w": "for",
   "s": 68.679,
   "e": 68.879,
   "line": "cost"
  },
  {
   "w": "tweets.",
   "s": 68.879,
   "e": 69.319,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 69.659,
   "e": 69.899,
   "line": "cost"
  },
  {
   "w": "every",
   "s": 69.899,
   "e": 70.139,
   "line": "cost"
  },
  {
   "w": "search",
   "s": 70.139,
   "e": 70.419,
   "line": "cost"
  },
  {
   "w": "hits",
   "s": 70.419,
   "e": 70.719,
   "line": "cost"
  },
  {
   "w": "every",
   "s": 70.719,
   "e": 71.039,
   "line": "cost"
  },
  {
   "w": "partition,",
   "s": 71.039,
   "e": 71.379,
   "line": "cost"
  },
  {
   "w": "then",
   "s": 71.379,
   "e": 71.979,
   "line": "cost"
  },
  {
   "w": "waits",
   "s": 71.979,
   "e": 72.159,
   "line": "cost"
  },
  {
   "w": "to",
   "s": 72.159,
   "e": 72.419,
   "line": "cost"
  },
  {
   "w": "merge.",
   "s": 72.419,
   "e": 72.599,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 73.346,
   "e": 73.446,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 73.446,
   "e": 73.546,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 73.546,
   "e": 73.926,
   "line": "tips"
  },
  {
   "w": "use",
   "s": 74.286,
   "e": 74.466,
   "line": "tips"
  },
  {
   "w": "an",
   "s": 74.466,
   "e": 74.606,
   "line": "tips"
  },
  {
   "w": "inverted",
   "s": 74.606,
   "e": 74.966,
   "line": "tips"
  },
  {
   "w": "index.",
   "s": 74.966,
   "e": 75.506,
   "line": "tips"
  },
  {
   "w": "Say",
   "s": 75.966,
   "e": 76.146,
   "line": "tips"
  },
  {
   "w": "how",
   "s": 76.146,
   "e": 76.346,
   "line": "tips"
  },
  {
   "w": "fast",
   "s": 76.346,
   "e": 76.726,
   "line": "tips"
  },
  {
   "w": "posts",
   "s": 76.726,
   "e": 77.026,
   "line": "tips"
  },
  {
   "w": "reach",
   "s": 77.026,
   "e": 77.386,
   "line": "tips"
  },
  {
   "w": "it,",
   "s": 77.386,
   "e": 77.606,
   "line": "tips"
  },
  {
   "w": "and",
   "s": 77.826,
   "e": 77.886,
   "line": "tips"
  },
  {
   "w": "how",
   "s": 77.886,
   "e": 78.086,
   "line": "tips"
  },
  {
   "w": "each",
   "s": 78.086,
   "e": 78.326,
   "line": "tips"
  },
  {
   "w": "search",
   "s": 78.326,
   "e": 78.586,
   "line": "tips"
  },
  {
   "w": "fans",
   "s": 78.586,
   "e": 78.886,
   "line": "tips"
  },
  {
   "w": "out.",
   "s": 78.886,
   "e": 79.186,
   "line": "tips"
  },
  {
   "w": "Your",
   "s": 79.774,
   "e": 79.894,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 79.894,
   "e": 80.254,
   "line": "turn"
  },
  {
   "w": "what",
   "s": 80.514,
   "e": 80.634,
   "line": "turn"
  },
  {
   "w": "if",
   "s": 80.634,
   "e": 80.734,
   "line": "turn"
  },
  {
   "w": "you",
   "s": 80.734,
   "e": 80.814,
   "line": "turn"
  },
  {
   "w": "split",
   "s": 80.814,
   "e": 81.034,
   "line": "turn"
  },
  {
   "w": "tweets",
   "s": 81.034,
   "e": 81.354,
   "line": "turn"
  },
  {
   "w": "by",
   "s": 81.354,
   "e": 81.554,
   "line": "turn"
  },
  {
   "w": "time,",
   "s": 81.554,
   "e": 81.854,
   "line": "turn"
  },
  {
   "w": "not",
   "s": 82.014,
   "e": 82.154,
   "line": "turn"
  },
  {
   "w": "by",
   "s": 82.154,
   "e": 82.334,
   "line": "turn"
  },
  {
   "w": "hash?",
   "s": 82.334,
   "e": 82.654,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 82.994,
   "e": 83.234,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 83.234,
   "e": 83.374,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 83.374,
   "e": 83.474,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 83.474,
   "e": 83.554,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 83.554,
   "e": 83.814,
   "line": "turn"
  }
 ]
};
