window.VOICE = {
 "total": 85.265,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 6.025,
   "text": "Every click on LinkedIn makes a tiny record. Search and ads want it now. The warehouse, tonight."
  },
  {
   "id": "ask",
   "start": 6.325,
   "end": 9.61,
   "text": "Your interviewer asks: how does every team get every record?"
  },
  {
   "id": "you",
   "start": 9.86,
   "end": 14.503,
   "text": "You say: a message queue. Push each message, wait for the acknowledgement, delete it."
  },
  {
   "id": "stat",
   "start": 14.853,
   "end": 22.038,
   "text": "LinkedIn's 2011 Kafka paper: hundreds of gigabytes a day. Real-time uses needed it within a few seconds."
  },
  {
   "id": "break",
   "start": 22.388,
   "end": 26.911,
   "text": "The paper says classic queues didn't fit. A round trip per message is too slow."
  },
  {
   "id": "pile",
   "start": 27.161,
   "end": 33.229,
   "text": "They expect messages read almost at once. Pile them up for the nightly warehouse, and performance suffers."
  },
  {
   "id": "pull",
   "start": 33.529,
   "end": 38.734,
   "text": "Pushing can flood a consumer. Kafka consumers pull, as fast as each can sustain."
  },
  {
   "id": "name",
   "start": 39.084,
   "end": 45.119,
   "text": "This is called a log, split into partitions. Messages are only appended, each numbered by its offset."
  },
  {
   "id": "book",
   "start": 45.419,
   "end": 51.613,
   "text": "Each consumer keeps its own bookmark. The broker keeps messages, read or not, typically seven days."
  },
  {
   "id": "rewind",
   "start": 51.863,
   "end": 53.9,
   "text": "Found a bug? Rewind and read again."
  },
  {
   "id": "groups",
   "start": 54.2,
   "end": 59.873,
   "text": "In one consumer group, each message goes to one reader. Separate groups each get every message."
  },
  {
   "id": "cost",
   "start": 60.223,
   "end": 64.791,
   "text": "The cost? In the paper's words, Kafka only guarantees at-least-once delivery."
  },
  {
   "id": "dup",
   "start": 65.041,
   "end": 69.894,
   "text": "After a crash, some messages may come twice. Order holds only within a partition."
  },
  {
   "id": "tips",
   "start": 70.244,
   "end": 75.38,
   "text": "In your interview: name the partition key, say at-least-once, and how you handle duplicates."
  },
  {
   "id": "turn",
   "start": 75.73,
   "end": 83.865,
   "text": "Your turn: a user follows, then unfollows. The events land in different partitions. What might a consumer see? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "Every",
   "s": 0.4,
   "e": 0.62,
   "line": "hook"
  },
  {
   "w": "click",
   "s": 0.62,
   "e": 0.86,
   "line": "hook"
  },
  {
   "w": "on",
   "s": 0.86,
   "e": 1.06,
   "line": "hook"
  },
  {
   "w": "LinkedIn",
   "s": 1.06,
   "e": 1.32,
   "line": "hook"
  },
  {
   "w": "makes",
   "s": 1.32,
   "e": 1.68,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 1.68,
   "e": 1.84,
   "line": "hook"
  },
  {
   "w": "tiny",
   "s": 1.84,
   "e": 2.06,
   "line": "hook"
  },
  {
   "w": "record.",
   "s": 2.06,
   "e": 2.42,
   "line": "hook"
  },
  {
   "w": "Search",
   "s": 2.88,
   "e": 3.18,
   "line": "hook"
  },
  {
   "w": "and",
   "s": 3.18,
   "e": 3.42,
   "line": "hook"
  },
  {
   "w": "ads",
   "s": 3.42,
   "e": 3.74,
   "line": "hook"
  },
  {
   "w": "want",
   "s": 3.74,
   "e": 3.98,
   "line": "hook"
  },
  {
   "w": "it",
   "s": 3.98,
   "e": 4.1,
   "line": "hook"
  },
  {
   "w": "now.",
   "s": 4.1,
   "e": 4.3,
   "line": "hook"
  },
  {
   "w": "The",
   "s": 4.78,
   "e": 4.86,
   "line": "hook"
  },
  {
   "w": "warehouse,",
   "s": 4.86,
   "e": 5.22,
   "line": "hook"
  },
  {
   "w": "tonight.",
   "s": 5.46,
   "e": 5.84,
   "line": "hook"
  },
  {
   "w": "Your",
   "s": 6.325,
   "e": 6.445,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 6.445,
   "e": 6.985,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 6.985,
   "e": 7.285,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 7.665,
   "e": 7.825,
   "line": "ask"
  },
  {
   "w": "does",
   "s": 7.825,
   "e": 7.985,
   "line": "ask"
  },
  {
   "w": "every",
   "s": 7.985,
   "e": 8.265,
   "line": "ask"
  },
  {
   "w": "team",
   "s": 8.265,
   "e": 8.605,
   "line": "ask"
  },
  {
   "w": "get",
   "s": 8.605,
   "e": 8.765,
   "line": "ask"
  },
  {
   "w": "every",
   "s": 8.765,
   "e": 9.025,
   "line": "ask"
  },
  {
   "w": "record?",
   "s": 9.025,
   "e": 9.345,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 9.86,
   "e": 9.98,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 9.98,
   "e": 10.22,
   "line": "you"
  },
  {
   "w": "a",
   "s": 10.22,
   "e": 10.48,
   "line": "you"
  },
  {
   "w": "message",
   "s": 10.48,
   "e": 10.72,
   "line": "you"
  },
  {
   "w": "queue.",
   "s": 10.72,
   "e": 11.08,
   "line": "you"
  },
  {
   "w": "Push",
   "s": 11.52,
   "e": 11.82,
   "line": "you"
  },
  {
   "w": "each",
   "s": 11.82,
   "e": 12.02,
   "line": "you"
  },
  {
   "w": "message,",
   "s": 12.02,
   "e": 12.4,
   "line": "you"
  },
  {
   "w": "wait",
   "s": 12.72,
   "e": 12.94,
   "line": "you"
  },
  {
   "w": "for",
   "s": 12.94,
   "e": 13.14,
   "line": "you"
  },
  {
   "w": "the",
   "s": 13.14,
   "e": 13.24,
   "line": "you"
  },
  {
   "w": "acknowledgement,",
   "s": 13.24,
   "e": 13.76,
   "line": "you"
  },
  {
   "w": "delete",
   "s": 13.98,
   "e": 14.14,
   "line": "you"
  },
  {
   "w": "it.",
   "s": 14.14,
   "e": 14.36,
   "line": "you"
  },
  {
   "w": "LinkedIn's",
   "s": 14.853,
   "e": 15.473,
   "line": "stat"
  },
  {
   "w": "2011",
   "s": 15.473,
   "e": 16.073,
   "line": "stat"
  },
  {
   "w": "Kafka",
   "s": 16.073,
   "e": 16.593,
   "line": "stat"
  },
  {
   "w": "paper:",
   "s": 16.593,
   "e": 17.073,
   "line": "stat"
  },
  {
   "w": "hundreds",
   "s": 17.513,
   "e": 17.813,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 17.813,
   "e": 18.033,
   "line": "stat"
  },
  {
   "w": "gigabytes",
   "s": 18.033,
   "e": 18.373,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 18.373,
   "e": 18.673,
   "line": "stat"
  },
  {
   "w": "day.",
   "s": 18.673,
   "e": 18.893,
   "line": "stat"
  },
  {
   "w": "Real-time",
   "s": 18.893,
   "e": 20.033,
   "line": "stat"
  },
  {
   "w": "uses",
   "s": 20.033,
   "e": 20.333,
   "line": "stat"
  },
  {
   "w": "needed",
   "s": 20.333,
   "e": 20.733,
   "line": "stat"
  },
  {
   "w": "it",
   "s": 20.733,
   "e": 20.933,
   "line": "stat"
  },
  {
   "w": "within",
   "s": 20.933,
   "e": 21.153,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 21.153,
   "e": 21.293,
   "line": "stat"
  },
  {
   "w": "few",
   "s": 21.293,
   "e": 21.433,
   "line": "stat"
  },
  {
   "w": "seconds.",
   "s": 21.433,
   "e": 21.753,
   "line": "stat"
  },
  {
   "w": "The",
   "s": 22.388,
   "e": 22.468,
   "line": "break"
  },
  {
   "w": "paper",
   "s": 22.468,
   "e": 22.708,
   "line": "break"
  },
  {
   "w": "says",
   "s": 22.708,
   "e": 22.968,
   "line": "break"
  },
  {
   "w": "classic",
   "s": 22.968,
   "e": 23.368,
   "line": "break"
  },
  {
   "w": "queues",
   "s": 23.368,
   "e": 23.828,
   "line": "break"
  },
  {
   "w": "didn't",
   "s": 23.828,
   "e": 24.108,
   "line": "break"
  },
  {
   "w": "fit.",
   "s": 24.108,
   "e": 24.268,
   "line": "break"
  },
  {
   "w": "A",
   "s": 24.728,
   "e": 24.848,
   "line": "break"
  },
  {
   "w": "round",
   "s": 24.848,
   "e": 25.048,
   "line": "break"
  },
  {
   "w": "trip",
   "s": 25.048,
   "e": 25.368,
   "line": "break"
  },
  {
   "w": "per",
   "s": 25.368,
   "e": 25.548,
   "line": "break"
  },
  {
   "w": "message",
   "s": 25.548,
   "e": 25.848,
   "line": "break"
  },
  {
   "w": "is",
   "s": 25.848,
   "e": 26.128,
   "line": "break"
  },
  {
   "w": "too",
   "s": 26.128,
   "e": 26.368,
   "line": "break"
  },
  {
   "w": "slow.",
   "s": 26.368,
   "e": 26.628,
   "line": "break"
  },
  {
   "w": "They",
   "s": 27.161,
   "e": 27.261,
   "line": "pile"
  },
  {
   "w": "expect",
   "s": 27.261,
   "e": 27.621,
   "line": "pile"
  },
  {
   "w": "messages",
   "s": 27.621,
   "e": 28.161,
   "line": "pile"
  },
  {
   "w": "read",
   "s": 28.161,
   "e": 28.461,
   "line": "pile"
  },
  {
   "w": "almost",
   "s": 28.461,
   "e": 28.821,
   "line": "pile"
  },
  {
   "w": "at",
   "s": 28.821,
   "e": 29.041,
   "line": "pile"
  },
  {
   "w": "once.",
   "s": 29.041,
   "e": 29.381,
   "line": "pile"
  },
  {
   "w": "Pile",
   "s": 29.641,
   "e": 30.201,
   "line": "pile"
  },
  {
   "w": "them",
   "s": 30.201,
   "e": 30.321,
   "line": "pile"
  },
  {
   "w": "up",
   "s": 30.321,
   "e": 30.481,
   "line": "pile"
  },
  {
   "w": "for",
   "s": 30.481,
   "e": 30.621,
   "line": "pile"
  },
  {
   "w": "the",
   "s": 30.621,
   "e": 30.741,
   "line": "pile"
  },
  {
   "w": "nightly",
   "s": 30.741,
   "e": 31.121,
   "line": "pile"
  },
  {
   "w": "warehouse,",
   "s": 31.121,
   "e": 31.521,
   "line": "pile"
  },
  {
   "w": "and",
   "s": 31.861,
   "e": 32.021,
   "line": "pile"
  },
  {
   "w": "performance",
   "s": 32.021,
   "e": 32.461,
   "line": "pile"
  },
  {
   "w": "suffers.",
   "s": 32.461,
   "e": 32.881,
   "line": "pile"
  },
  {
   "w": "Pushing",
   "s": 33.529,
   "e": 33.849,
   "line": "pull"
  },
  {
   "w": "can",
   "s": 33.849,
   "e": 34.069,
   "line": "pull"
  },
  {
   "w": "flood",
   "s": 34.069,
   "e": 34.329,
   "line": "pull"
  },
  {
   "w": "a",
   "s": 34.329,
   "e": 34.429,
   "line": "pull"
  },
  {
   "w": "consumer.",
   "s": 34.429,
   "e": 34.849,
   "line": "pull"
  },
  {
   "w": "Kafka",
   "s": 35.289,
   "e": 35.629,
   "line": "pull"
  },
  {
   "w": "consumers",
   "s": 35.629,
   "e": 36.249,
   "line": "pull"
  },
  {
   "w": "pull,",
   "s": 36.249,
   "e": 36.569,
   "line": "pull"
  },
  {
   "w": "as",
   "s": 36.909,
   "e": 37.109,
   "line": "pull"
  },
  {
   "w": "fast",
   "s": 37.109,
   "e": 37.409,
   "line": "pull"
  },
  {
   "w": "as",
   "s": 37.409,
   "e": 37.589,
   "line": "pull"
  },
  {
   "w": "each",
   "s": 37.589,
   "e": 37.789,
   "line": "pull"
  },
  {
   "w": "can",
   "s": 37.789,
   "e": 38.009,
   "line": "pull"
  },
  {
   "w": "sustain.",
   "s": 38.009,
   "e": 38.389,
   "line": "pull"
  },
  {
   "w": "This",
   "s": 39.084,
   "e": 39.224,
   "line": "name"
  },
  {
   "w": "is",
   "s": 39.224,
   "e": 39.364,
   "line": "name"
  },
  {
   "w": "called",
   "s": 39.364,
   "e": 39.624,
   "line": "name"
  },
  {
   "w": "a",
   "s": 39.624,
   "e": 39.804,
   "line": "name"
  },
  {
   "w": "log,",
   "s": 39.804,
   "e": 40.104,
   "line": "name"
  },
  {
   "w": "split",
   "s": 40.404,
   "e": 40.624,
   "line": "name"
  },
  {
   "w": "into",
   "s": 40.624,
   "e": 40.824,
   "line": "name"
  },
  {
   "w": "partitions.",
   "s": 40.824,
   "e": 41.364,
   "line": "name"
  },
  {
   "w": "Messages",
   "s": 41.984,
   "e": 42.464,
   "line": "name"
  },
  {
   "w": "are",
   "s": 42.464,
   "e": 42.704,
   "line": "name"
  },
  {
   "w": "only",
   "s": 42.704,
   "e": 42.964,
   "line": "name"
  },
  {
   "w": "appended,",
   "s": 42.964,
   "e": 43.464,
   "line": "name"
  },
  {
   "w": "each",
   "s": 43.764,
   "e": 43.984,
   "line": "name"
  },
  {
   "w": "numbered",
   "s": 43.984,
   "e": 44.264,
   "line": "name"
  },
  {
   "w": "by",
   "s": 44.264,
   "e": 44.504,
   "line": "name"
  },
  {
   "w": "its",
   "s": 44.504,
   "e": 44.644,
   "line": "name"
  },
  {
   "w": "offset.",
   "s": 44.644,
   "e": 44.884,
   "line": "name"
  },
  {
   "w": "Each",
   "s": 45.419,
   "e": 45.599,
   "line": "book"
  },
  {
   "w": "consumer",
   "s": 45.599,
   "e": 46.099,
   "line": "book"
  },
  {
   "w": "keeps",
   "s": 46.099,
   "e": 46.339,
   "line": "book"
  },
  {
   "w": "its",
   "s": 46.339,
   "e": 46.519,
   "line": "book"
  },
  {
   "w": "own",
   "s": 46.519,
   "e": 46.679,
   "line": "book"
  },
  {
   "w": "bookmark.",
   "s": 46.679,
   "e": 47.099,
   "line": "book"
  },
  {
   "w": "The",
   "s": 47.699,
   "e": 47.799,
   "line": "book"
  },
  {
   "w": "broker",
   "s": 47.799,
   "e": 48.039,
   "line": "book"
  },
  {
   "w": "keeps",
   "s": 48.039,
   "e": 48.379,
   "line": "book"
  },
  {
   "w": "messages,",
   "s": 48.379,
   "e": 48.859,
   "line": "book"
  },
  {
   "w": "read",
   "s": 49.219,
   "e": 49.539,
   "line": "book"
  },
  {
   "w": "or",
   "s": 49.539,
   "e": 49.779,
   "line": "book"
  },
  {
   "w": "not,",
   "s": 49.779,
   "e": 50.099,
   "line": "book"
  },
  {
   "w": "typically",
   "s": 50.439,
   "e": 50.759,
   "line": "book"
  },
  {
   "w": "seven",
   "s": 50.759,
   "e": 51.039,
   "line": "book"
  },
  {
   "w": "days.",
   "s": 51.039,
   "e": 51.339,
   "line": "book"
  },
  {
   "w": "Found",
   "s": 51.863,
   "e": 52.063,
   "line": "rewind"
  },
  {
   "w": "a",
   "s": 52.063,
   "e": 52.223,
   "line": "rewind"
  },
  {
   "w": "bug?",
   "s": 52.223,
   "e": 52.443,
   "line": "rewind"
  },
  {
   "w": "Rewind",
   "s": 52.723,
   "e": 53.123,
   "line": "rewind"
  },
  {
   "w": "and",
   "s": 53.123,
   "e": 53.263,
   "line": "rewind"
  },
  {
   "w": "read",
   "s": 53.263,
   "e": 53.423,
   "line": "rewind"
  },
  {
   "w": "again.",
   "s": 53.423,
   "e": 53.683,
   "line": "rewind"
  },
  {
   "w": "In",
   "s": 54.2,
   "e": 54.32,
   "line": "groups"
  },
  {
   "w": "one",
   "s": 54.32,
   "e": 54.52,
   "line": "groups"
  },
  {
   "w": "consumer",
   "s": 54.52,
   "e": 54.92,
   "line": "groups"
  },
  {
   "w": "group,",
   "s": 54.92,
   "e": 55.28,
   "line": "groups"
  },
  {
   "w": "each",
   "s": 55.58,
   "e": 55.8,
   "line": "groups"
  },
  {
   "w": "message",
   "s": 55.8,
   "e": 56.1,
   "line": "groups"
  },
  {
   "w": "goes",
   "s": 56.1,
   "e": 56.46,
   "line": "groups"
  },
  {
   "w": "to",
   "s": 56.46,
   "e": 56.7,
   "line": "groups"
  },
  {
   "w": "one",
   "s": 56.7,
   "e": 56.9,
   "line": "groups"
  },
  {
   "w": "reader.",
   "s": 56.9,
   "e": 57.18,
   "line": "groups"
  },
  {
   "w": "Separate",
   "s": 57.74,
   "e": 58.16,
   "line": "groups"
  },
  {
   "w": "groups",
   "s": 58.16,
   "e": 58.4,
   "line": "groups"
  },
  {
   "w": "each",
   "s": 58.4,
   "e": 58.66,
   "line": "groups"
  },
  {
   "w": "get",
   "s": 58.66,
   "e": 58.92,
   "line": "groups"
  },
  {
   "w": "every",
   "s": 58.92,
   "e": 59.2,
   "line": "groups"
  },
  {
   "w": "message.",
   "s": 59.2,
   "e": 59.56,
   "line": "groups"
  },
  {
   "w": "The",
   "s": 60.223,
   "e": 60.303,
   "line": "cost"
  },
  {
   "w": "cost?",
   "s": 60.303,
   "e": 60.683,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 60.943,
   "e": 61.083,
   "line": "cost"
  },
  {
   "w": "the",
   "s": 61.083,
   "e": 61.163,
   "line": "cost"
  },
  {
   "w": "paper's",
   "s": 61.163,
   "e": 61.563,
   "line": "cost"
  },
  {
   "w": "words,",
   "s": 61.563,
   "e": 61.803,
   "line": "cost"
  },
  {
   "w": "Kafka",
   "s": 62.183,
   "e": 62.423,
   "line": "cost"
  },
  {
   "w": "only",
   "s": 62.423,
   "e": 62.823,
   "line": "cost"
  },
  {
   "w": "guarantees",
   "s": 62.823,
   "e": 63.323,
   "line": "cost"
  },
  {
   "w": "at-least-once",
   "s": 63.323,
   "e": 64.123,
   "line": "cost"
  },
  {
   "w": "delivery.",
   "s": 64.123,
   "e": 64.483,
   "line": "cost"
  },
  {
   "w": "After",
   "s": 65.041,
   "e": 65.261,
   "line": "dup"
  },
  {
   "w": "a",
   "s": 65.261,
   "e": 65.401,
   "line": "dup"
  },
  {
   "w": "crash,",
   "s": 65.401,
   "e": 65.741,
   "line": "dup"
  },
  {
   "w": "some",
   "s": 66.001,
   "e": 66.121,
   "line": "dup"
  },
  {
   "w": "messages",
   "s": 66.121,
   "e": 66.541,
   "line": "dup"
  },
  {
   "w": "may",
   "s": 66.541,
   "e": 66.861,
   "line": "dup"
  },
  {
   "w": "come",
   "s": 66.861,
   "e": 67.041,
   "line": "dup"
  },
  {
   "w": "twice.",
   "s": 67.041,
   "e": 67.581,
   "line": "dup"
  },
  {
   "w": "Order",
   "s": 67.941,
   "e": 68.161,
   "line": "dup"
  },
  {
   "w": "holds",
   "s": 68.161,
   "e": 68.521,
   "line": "dup"
  },
  {
   "w": "only",
   "s": 68.521,
   "e": 68.901,
   "line": "dup"
  },
  {
   "w": "within",
   "s": 68.901,
   "e": 69.141,
   "line": "dup"
  },
  {
   "w": "a",
   "s": 69.141,
   "e": 69.261,
   "line": "dup"
  },
  {
   "w": "partition.",
   "s": 69.261,
   "e": 69.541,
   "line": "dup"
  },
  {
   "w": "In",
   "s": 70.244,
   "e": 70.364,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 70.364,
   "e": 70.464,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 70.464,
   "e": 70.864,
   "line": "tips"
  },
  {
   "w": "name",
   "s": 71.324,
   "e": 71.544,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 71.544,
   "e": 71.704,
   "line": "tips"
  },
  {
   "w": "partition",
   "s": 71.704,
   "e": 72.064,
   "line": "tips"
  },
  {
   "w": "key,",
   "s": 72.064,
   "e": 72.444,
   "line": "tips"
  },
  {
   "w": "say",
   "s": 72.704,
   "e": 72.904,
   "line": "tips"
  },
  {
   "w": "at-least-once,",
   "s": 72.904,
   "e": 73.864,
   "line": "tips"
  },
  {
   "w": "and",
   "s": 73.864,
   "e": 73.924,
   "line": "tips"
  },
  {
   "w": "how",
   "s": 73.924,
   "e": 74.084,
   "line": "tips"
  },
  {
   "w": "you",
   "s": 74.084,
   "e": 74.204,
   "line": "tips"
  },
  {
   "w": "handle",
   "s": 74.204,
   "e": 74.504,
   "line": "tips"
  },
  {
   "w": "duplicates.",
   "s": 74.504,
   "e": 75.184,
   "line": "tips"
  },
  {
   "w": "Your",
   "s": 75.73,
   "e": 75.85,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 75.85,
   "e": 76.27,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 76.27,
   "e": 76.49,
   "line": "turn"
  },
  {
   "w": "user",
   "s": 76.49,
   "e": 76.75,
   "line": "turn"
  },
  {
   "w": "follows,",
   "s": 76.75,
   "e": 77.19,
   "line": "turn"
  },
  {
   "w": "then",
   "s": 77.47,
   "e": 77.57,
   "line": "turn"
  },
  {
   "w": "unfollows.",
   "s": 77.57,
   "e": 78.35,
   "line": "turn"
  },
  {
   "w": "The",
   "s": 78.75,
   "e": 78.85,
   "line": "turn"
  },
  {
   "w": "events",
   "s": 78.85,
   "e": 79.13,
   "line": "turn"
  },
  {
   "w": "land",
   "s": 79.13,
   "e": 79.53,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 79.53,
   "e": 79.77,
   "line": "turn"
  },
  {
   "w": "different",
   "s": 79.77,
   "e": 80.03,
   "line": "turn"
  },
  {
   "w": "partitions.",
   "s": 80.03,
   "e": 80.57,
   "line": "turn"
  },
  {
   "w": "What",
   "s": 81.13,
   "e": 81.31,
   "line": "turn"
  },
  {
   "w": "might",
   "s": 81.31,
   "e": 81.53,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 81.53,
   "e": 81.63,
   "line": "turn"
  },
  {
   "w": "consumer",
   "s": 81.63,
   "e": 82.03,
   "line": "turn"
  },
  {
   "w": "see?",
   "s": 82.03,
   "e": 82.41,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 82.87,
   "e": 82.93,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 82.93,
   "e": 83.09,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 83.09,
   "e": 83.19,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 83.19,
   "e": 83.27,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 83.27,
   "e": 83.53,
   "line": "turn"
  }
 ]
};
