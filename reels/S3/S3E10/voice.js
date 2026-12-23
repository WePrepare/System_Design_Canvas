window.VOICE = {
 "total": 86.424,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 4.757,
   "text": "You add a show to My List on your phone. Later you turn on the TV: it's there."
  },
  {
   "id": "ask",
   "start": 5.057,
   "end": 8.706,
   "text": "Your interviewer asks: design the service that tells every device."
  },
  {
   "id": "brief",
   "start": 9.006,
   "end": 15.746,
   "text": "Practice numbers, not Netflix's: 50 million users, three devices each. A million active in the peak hour."
  },
  {
   "id": "est",
   "start": 15.946,
   "end": 20.78,
   "text": "Twenty events each an hour: about 5,600 a second, before fan-out."
  },
  {
   "id": "draw",
   "start": 21.13,
   "end": 24.461,
   "text": "Draw it. Services publish every change to one event stream."
  },
  {
   "id": "queues",
   "start": 24.661,
   "end": 27.712,
   "text": "Queues by priority feed workers that apply the rules."
  },
  {
   "id": "deliver",
   "start": 27.912,
   "end": 33.669,
   "text": "Then deliver: push to phones, a live connection to online devices, and pull when an app opens."
  },
  {
   "id": "decide",
   "start": 34.019,
   "end": 38.567,
   "text": "Now decide: push or pull? What if a spike hits? Or Apple's push service slows?"
  },
  {
   "id": "reno",
   "start": 38.917,
   "end": 48.083,
   "text": "Netflix's RENO, as publicly described: over 220 million active members, about 150,000 events a second at peak."
  },
  {
   "id": "prio",
   "start": 48.383,
   "end": 52.949,
   "text": "Each use case gets a priority, and each priority its own queues and cluster."
  },
  {
   "id": "both",
   "start": 53.199,
   "end": 58.776,
   "text": "Both push and pull. Pull alone is chatty on phones. Push alone misses a TV that's off."
  },
  {
   "id": "spike",
   "start": 59.026,
   "end": 65.41,
   "text": "In a spike: drop stale events and duplicates, target only online devices, scale up faster than down."
  },
  {
   "id": "bulk",
   "start": 65.76,
   "end": 73.472,
   "text": "Each platform is walled off, best effort. If FCM fails, Android pushes fail, but iOS still works, and so does pull."
  },
  {
   "id": "intv",
   "start": 73.822,
   "end": 79.085,
   "text": "In your interview: one stream, priority queues, push plus pull, and what you drop under load."
  },
  {
   "id": "turn",
   "start": 79.385,
   "end": 85.024,
   "text": "Your turn: a burst of duplicate progress events. When is dropping one safe? Tell me in the comments."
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
   "w": "add",
   "s": 0.5,
   "e": 0.66,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 0.66,
   "e": 0.74,
   "line": "hook"
  },
  {
   "w": "show",
   "s": 0.74,
   "e": 0.94,
   "line": "hook"
  },
  {
   "w": "to",
   "s": 0.94,
   "e": 1.08,
   "line": "hook"
  },
  {
   "w": "My",
   "s": 1.08,
   "e": 1.24,
   "line": "hook"
  },
  {
   "w": "List",
   "s": 1.24,
   "e": 1.48,
   "line": "hook"
  },
  {
   "w": "on",
   "s": 1.48,
   "e": 1.62,
   "line": "hook"
  },
  {
   "w": "your",
   "s": 1.62,
   "e": 1.72,
   "line": "hook"
  },
  {
   "w": "phone.",
   "s": 1.72,
   "e": 2.0,
   "line": "hook"
  },
  {
   "w": "Later",
   "s": 2.48,
   "e": 2.74,
   "line": "hook"
  },
  {
   "w": "you",
   "s": 2.74,
   "e": 2.98,
   "line": "hook"
  },
  {
   "w": "turn",
   "s": 2.98,
   "e": 3.2,
   "line": "hook"
  },
  {
   "w": "on",
   "s": 3.2,
   "e": 3.38,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 3.38,
   "e": 3.48,
   "line": "hook"
  },
  {
   "w": "TV:",
   "s": 3.48,
   "e": 3.78,
   "line": "hook"
  },
  {
   "w": "it's",
   "s": 4.16,
   "e": 4.4,
   "line": "hook"
  },
  {
   "w": "there.",
   "s": 4.4,
   "e": 4.54,
   "line": "hook"
  },
  {
   "w": "Your",
   "s": 5.057,
   "e": 5.177,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 5.177,
   "e": 5.637,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 5.637,
   "e": 5.917,
   "line": "ask"
  },
  {
   "w": "design",
   "s": 5.917,
   "e": 6.497,
   "line": "ask"
  },
  {
   "w": "the",
   "s": 6.497,
   "e": 6.817,
   "line": "ask"
  },
  {
   "w": "service",
   "s": 6.817,
   "e": 7.157,
   "line": "ask"
  },
  {
   "w": "that",
   "s": 7.157,
   "e": 7.417,
   "line": "ask"
  },
  {
   "w": "tells",
   "s": 7.417,
   "e": 7.677,
   "line": "ask"
  },
  {
   "w": "every",
   "s": 7.677,
   "e": 8.017,
   "line": "ask"
  },
  {
   "w": "device.",
   "s": 8.017,
   "e": 8.397,
   "line": "ask"
  },
  {
   "w": "Practice",
   "s": 9.006,
   "e": 9.266,
   "line": "brief"
  },
  {
   "w": "numbers,",
   "s": 9.266,
   "e": 9.646,
   "line": "brief"
  },
  {
   "w": "not",
   "s": 9.946,
   "e": 10.046,
   "line": "brief"
  },
  {
   "w": "Netflix's:",
   "s": 10.046,
   "e": 10.746,
   "line": "brief"
  },
  {
   "w": "50",
   "s": 11.086,
   "e": 11.406,
   "line": "brief"
  },
  {
   "w": "million",
   "s": 11.406,
   "e": 11.746,
   "line": "brief"
  },
  {
   "w": "users,",
   "s": 11.746,
   "e": 12.026,
   "line": "brief"
  },
  {
   "w": "three",
   "s": 12.026,
   "e": 12.566,
   "line": "brief"
  },
  {
   "w": "devices",
   "s": 12.566,
   "e": 12.986,
   "line": "brief"
  },
  {
   "w": "each.",
   "s": 12.986,
   "e": 13.306,
   "line": "brief"
  },
  {
   "w": "A",
   "s": 13.866,
   "e": 13.966,
   "line": "brief"
  },
  {
   "w": "million",
   "s": 13.966,
   "e": 14.246,
   "line": "brief"
  },
  {
   "w": "active",
   "s": 14.246,
   "e": 14.726,
   "line": "brief"
  },
  {
   "w": "in",
   "s": 14.726,
   "e": 14.986,
   "line": "brief"
  },
  {
   "w": "the",
   "s": 14.986,
   "e": 15.066,
   "line": "brief"
  },
  {
   "w": "peak",
   "s": 15.066,
   "e": 15.266,
   "line": "brief"
  },
  {
   "w": "hour.",
   "s": 15.266,
   "e": 15.526,
   "line": "brief"
  },
  {
   "w": "Twenty",
   "s": 15.946,
   "e": 16.206,
   "line": "est"
  },
  {
   "w": "events",
   "s": 16.206,
   "e": 16.646,
   "line": "est"
  },
  {
   "w": "each",
   "s": 16.646,
   "e": 16.946,
   "line": "est"
  },
  {
   "w": "an",
   "s": 16.946,
   "e": 17.126,
   "line": "est"
  },
  {
   "w": "hour:",
   "s": 17.126,
   "e": 17.346,
   "line": "est"
  },
  {
   "w": "about",
   "s": 17.846,
   "e": 18.066,
   "line": "est"
  },
  {
   "w": "5,600",
   "s": 18.066,
   "e": 19.226,
   "line": "est"
  },
  {
   "w": "a",
   "s": 19.226,
   "e": 19.386,
   "line": "est"
  },
  {
   "w": "second,",
   "s": 19.386,
   "e": 19.666,
   "line": "est"
  },
  {
   "w": "before",
   "s": 19.886,
   "e": 20.086,
   "line": "est"
  },
  {
   "w": "fan-out.",
   "s": 20.086,
   "e": 20.78,
   "line": "est"
  },
  {
   "w": "Draw",
   "s": 21.13,
   "e": 21.35,
   "line": "draw"
  },
  {
   "w": "it.",
   "s": 21.35,
   "e": 21.53,
   "line": "draw"
  },
  {
   "w": "Services",
   "s": 21.77,
   "e": 22.09,
   "line": "draw"
  },
  {
   "w": "publish",
   "s": 22.09,
   "e": 22.57,
   "line": "draw"
  },
  {
   "w": "every",
   "s": 22.57,
   "e": 22.95,
   "line": "draw"
  },
  {
   "w": "change",
   "s": 22.95,
   "e": 23.25,
   "line": "draw"
  },
  {
   "w": "to",
   "s": 23.25,
   "e": 23.51,
   "line": "draw"
  },
  {
   "w": "one",
   "s": 23.51,
   "e": 23.73,
   "line": "draw"
  },
  {
   "w": "event",
   "s": 23.73,
   "e": 23.91,
   "line": "draw"
  },
  {
   "w": "stream.",
   "s": 23.91,
   "e": 24.25,
   "line": "draw"
  },
  {
   "w": "Queues",
   "s": 24.661,
   "e": 25.041,
   "line": "queues"
  },
  {
   "w": "by",
   "s": 25.041,
   "e": 25.201,
   "line": "queues"
  },
  {
   "w": "priority",
   "s": 25.201,
   "e": 25.621,
   "line": "queues"
  },
  {
   "w": "feed",
   "s": 25.621,
   "e": 25.921,
   "line": "queues"
  },
  {
   "w": "workers",
   "s": 25.921,
   "e": 26.201,
   "line": "queues"
  },
  {
   "w": "that",
   "s": 26.201,
   "e": 26.761,
   "line": "queues"
  },
  {
   "w": "apply",
   "s": 26.761,
   "e": 27.021,
   "line": "queues"
  },
  {
   "w": "the",
   "s": 27.021,
   "e": 27.161,
   "line": "queues"
  },
  {
   "w": "rules.",
   "s": 27.161,
   "e": 27.421,
   "line": "queues"
  },
  {
   "w": "Then",
   "s": 27.912,
   "e": 28.072,
   "line": "deliver"
  },
  {
   "w": "deliver:",
   "s": 28.072,
   "e": 28.432,
   "line": "deliver"
  },
  {
   "w": "push",
   "s": 28.872,
   "e": 29.092,
   "line": "deliver"
  },
  {
   "w": "to",
   "s": 29.092,
   "e": 29.292,
   "line": "deliver"
  },
  {
   "w": "phones,",
   "s": 29.292,
   "e": 29.652,
   "line": "deliver"
  },
  {
   "w": "a",
   "s": 30.072,
   "e": 30.172,
   "line": "deliver"
  },
  {
   "w": "live",
   "s": 30.172,
   "e": 30.432,
   "line": "deliver"
  },
  {
   "w": "connection",
   "s": 30.432,
   "e": 30.732,
   "line": "deliver"
  },
  {
   "w": "to",
   "s": 30.732,
   "e": 31.092,
   "line": "deliver"
  },
  {
   "w": "online",
   "s": 31.092,
   "e": 31.392,
   "line": "deliver"
  },
  {
   "w": "devices,",
   "s": 31.392,
   "e": 31.912,
   "line": "deliver"
  },
  {
   "w": "and",
   "s": 32.212,
   "e": 32.312,
   "line": "deliver"
  },
  {
   "w": "pull",
   "s": 32.312,
   "e": 32.552,
   "line": "deliver"
  },
  {
   "w": "when",
   "s": 32.552,
   "e": 32.712,
   "line": "deliver"
  },
  {
   "w": "an",
   "s": 32.712,
   "e": 32.832,
   "line": "deliver"
  },
  {
   "w": "app",
   "s": 32.832,
   "e": 32.992,
   "line": "deliver"
  },
  {
   "w": "opens.",
   "s": 32.992,
   "e": 33.352,
   "line": "deliver"
  },
  {
   "w": "Now",
   "s": 34.019,
   "e": 34.199,
   "line": "decide"
  },
  {
   "w": "decide:",
   "s": 34.199,
   "e": 34.579,
   "line": "decide"
  },
  {
   "w": "push",
   "s": 34.859,
   "e": 35.019,
   "line": "decide"
  },
  {
   "w": "or",
   "s": 35.019,
   "e": 35.199,
   "line": "decide"
  },
  {
   "w": "pull?",
   "s": 35.199,
   "e": 35.459,
   "line": "decide"
  },
  {
   "w": "What",
   "s": 35.779,
   "e": 35.919,
   "line": "decide"
  },
  {
   "w": "if",
   "s": 35.919,
   "e": 35.999,
   "line": "decide"
  },
  {
   "w": "a",
   "s": 35.999,
   "e": 36.099,
   "line": "decide"
  },
  {
   "w": "spike",
   "s": 36.099,
   "e": 36.279,
   "line": "decide"
  },
  {
   "w": "hits?",
   "s": 36.279,
   "e": 36.579,
   "line": "decide"
  },
  {
   "w": "Or",
   "s": 36.839,
   "e": 36.959,
   "line": "decide"
  },
  {
   "w": "Apple's",
   "s": 36.959,
   "e": 37.419,
   "line": "decide"
  },
  {
   "w": "push",
   "s": 37.419,
   "e": 37.579,
   "line": "decide"
  },
  {
   "w": "service",
   "s": 37.579,
   "e": 37.939,
   "line": "decide"
  },
  {
   "w": "slows?",
   "s": 37.939,
   "e": 38.239,
   "line": "decide"
  },
  {
   "w": "Netflix's",
   "s": 38.917,
   "e": 39.537,
   "line": "reno"
  },
  {
   "w": "RENO,",
   "s": 39.537,
   "e": 40.077,
   "line": "reno"
  },
  {
   "w": "as",
   "s": 40.257,
   "e": 40.357,
   "line": "reno"
  },
  {
   "w": "publicly",
   "s": 40.357,
   "e": 40.757,
   "line": "reno"
  },
  {
   "w": "described:",
   "s": 40.757,
   "e": 41.437,
   "line": "reno"
  },
  {
   "w": "over",
   "s": 41.977,
   "e": 42.157,
   "line": "reno"
  },
  {
   "w": "220",
   "s": 42.157,
   "e": 42.897,
   "line": "reno"
  },
  {
   "w": "million",
   "s": 42.897,
   "e": 43.657,
   "line": "reno"
  },
  {
   "w": "active",
   "s": 43.657,
   "e": 43.977,
   "line": "reno"
  },
  {
   "w": "members,",
   "s": 43.977,
   "e": 44.397,
   "line": "reno"
  },
  {
   "w": "about",
   "s": 44.857,
   "e": 45.057,
   "line": "reno"
  },
  {
   "w": "150,000",
   "s": 45.057,
   "e": 46.397,
   "line": "reno"
  },
  {
   "w": "events",
   "s": 46.397,
   "e": 46.657,
   "line": "reno"
  },
  {
   "w": "a",
   "s": 46.657,
   "e": 47.137,
   "line": "reno"
  },
  {
   "w": "second",
   "s": 47.137,
   "e": 47.457,
   "line": "reno"
  },
  {
   "w": "at",
   "s": 47.457,
   "e": 47.657,
   "line": "reno"
  },
  {
   "w": "peak.",
   "s": 47.657,
   "e": 47.877,
   "line": "reno"
  },
  {
   "w": "Each",
   "s": 48.383,
   "e": 48.563,
   "line": "prio"
  },
  {
   "w": "use",
   "s": 48.563,
   "e": 48.723,
   "line": "prio"
  },
  {
   "w": "case",
   "s": 48.723,
   "e": 48.943,
   "line": "prio"
  },
  {
   "w": "gets",
   "s": 48.943,
   "e": 49.223,
   "line": "prio"
  },
  {
   "w": "a",
   "s": 49.223,
   "e": 49.343,
   "line": "prio"
  },
  {
   "w": "priority,",
   "s": 49.343,
   "e": 49.823,
   "line": "prio"
  },
  {
   "w": "and",
   "s": 50.303,
   "e": 50.443,
   "line": "prio"
  },
  {
   "w": "each",
   "s": 50.443,
   "e": 50.663,
   "line": "prio"
  },
  {
   "w": "priority",
   "s": 50.663,
   "e": 51.203,
   "line": "prio"
  },
  {
   "w": "its",
   "s": 51.203,
   "e": 51.503,
   "line": "prio"
  },
  {
   "w": "own",
   "s": 51.503,
   "e": 51.723,
   "line": "prio"
  },
  {
   "w": "queues",
   "s": 51.723,
   "e": 52.263,
   "line": "prio"
  },
  {
   "w": "and",
   "s": 52.263,
   "e": 52.383,
   "line": "prio"
  },
  {
   "w": "cluster.",
   "s": 52.383,
   "e": 52.663,
   "line": "prio"
  },
  {
   "w": "Both",
   "s": 53.199,
   "e": 53.339,
   "line": "both"
  },
  {
   "w": "push",
   "s": 53.339,
   "e": 53.679,
   "line": "both"
  },
  {
   "w": "and",
   "s": 53.679,
   "e": 53.939,
   "line": "both"
  },
  {
   "w": "pull.",
   "s": 53.939,
   "e": 54.219,
   "line": "both"
  },
  {
   "w": "Pull",
   "s": 54.599,
   "e": 54.839,
   "line": "both"
  },
  {
   "w": "alone",
   "s": 54.839,
   "e": 55.099,
   "line": "both"
  },
  {
   "w": "is",
   "s": 55.099,
   "e": 55.379,
   "line": "both"
  },
  {
   "w": "chatty",
   "s": 55.379,
   "e": 55.779,
   "line": "both"
  },
  {
   "w": "on",
   "s": 55.779,
   "e": 55.899,
   "line": "both"
  },
  {
   "w": "phones.",
   "s": 55.899,
   "e": 56.199,
   "line": "both"
  },
  {
   "w": "Push",
   "s": 56.679,
   "e": 56.939,
   "line": "both"
  },
  {
   "w": "alone",
   "s": 56.939,
   "e": 57.259,
   "line": "both"
  },
  {
   "w": "misses",
   "s": 57.259,
   "e": 57.539,
   "line": "both"
  },
  {
   "w": "a",
   "s": 57.539,
   "e": 57.759,
   "line": "both"
  },
  {
   "w": "TV",
   "s": 57.759,
   "e": 58.039,
   "line": "both"
  },
  {
   "w": "that's",
   "s": 58.039,
   "e": 58.439,
   "line": "both"
  },
  {
   "w": "off.",
   "s": 58.439,
   "e": 58.579,
   "line": "both"
  },
  {
   "w": "In",
   "s": 59.026,
   "e": 59.126,
   "line": "spike"
  },
  {
   "w": "a",
   "s": 59.126,
   "e": 59.206,
   "line": "spike"
  },
  {
   "w": "spike:",
   "s": 59.206,
   "e": 59.466,
   "line": "spike"
  },
  {
   "w": "drop",
   "s": 59.986,
   "e": 60.106,
   "line": "spike"
  },
  {
   "w": "stale",
   "s": 60.106,
   "e": 60.526,
   "line": "spike"
  },
  {
   "w": "events",
   "s": 60.526,
   "e": 60.826,
   "line": "spike"
  },
  {
   "w": "and",
   "s": 60.826,
   "e": 61.046,
   "line": "spike"
  },
  {
   "w": "duplicates,",
   "s": 61.046,
   "e": 61.666,
   "line": "spike"
  },
  {
   "w": "target",
   "s": 62.006,
   "e": 62.366,
   "line": "spike"
  },
  {
   "w": "only",
   "s": 62.366,
   "e": 62.606,
   "line": "spike"
  },
  {
   "w": "online",
   "s": 62.606,
   "e": 62.926,
   "line": "spike"
  },
  {
   "w": "devices,",
   "s": 62.926,
   "e": 63.526,
   "line": "spike"
  },
  {
   "w": "scale",
   "s": 63.866,
   "e": 64.186,
   "line": "spike"
  },
  {
   "w": "up",
   "s": 64.186,
   "e": 64.366,
   "line": "spike"
  },
  {
   "w": "faster",
   "s": 64.366,
   "e": 64.606,
   "line": "spike"
  },
  {
   "w": "than",
   "s": 64.606,
   "e": 64.926,
   "line": "spike"
  },
  {
   "w": "down.",
   "s": 64.926,
   "e": 65.206,
   "line": "spike"
  },
  {
   "w": "Each",
   "s": 65.76,
   "e": 65.96,
   "line": "bulk"
  },
  {
   "w": "platform",
   "s": 65.96,
   "e": 66.42,
   "line": "bulk"
  },
  {
   "w": "is",
   "s": 66.42,
   "e": 66.72,
   "line": "bulk"
  },
  {
   "w": "walled",
   "s": 66.72,
   "e": 67.08,
   "line": "bulk"
  },
  {
   "w": "off,",
   "s": 67.08,
   "e": 67.22,
   "line": "bulk"
  },
  {
   "w": "best",
   "s": 67.38,
   "e": 67.52,
   "line": "bulk"
  },
  {
   "w": "effort.",
   "s": 67.52,
   "e": 67.84,
   "line": "bulk"
  },
  {
   "w": "If",
   "s": 68.46,
   "e": 68.6,
   "line": "bulk"
  },
  {
   "w": "FCM",
   "s": 68.6,
   "e": 69.18,
   "line": "bulk"
  },
  {
   "w": "fails,",
   "s": 69.18,
   "e": 69.54,
   "line": "bulk"
  },
  {
   "w": "Android",
   "s": 69.86,
   "e": 70.1,
   "line": "bulk"
  },
  {
   "w": "pushes",
   "s": 70.1,
   "e": 70.44,
   "line": "bulk"
  },
  {
   "w": "fail,",
   "s": 70.44,
   "e": 70.8,
   "line": "bulk"
  },
  {
   "w": "but",
   "s": 71.22,
   "e": 71.3,
   "line": "bulk"
  },
  {
   "w": "iOS",
   "s": 71.3,
   "e": 71.74,
   "line": "bulk"
  },
  {
   "w": "still",
   "s": 71.74,
   "e": 72.12,
   "line": "bulk"
  },
  {
   "w": "works,",
   "s": 72.12,
   "e": 72.44,
   "line": "bulk"
  },
  {
   "w": "and",
   "s": 72.64,
   "e": 72.74,
   "line": "bulk"
  },
  {
   "w": "so",
   "s": 72.74,
   "e": 72.88,
   "line": "bulk"
  },
  {
   "w": "does",
   "s": 72.88,
   "e": 73.02,
   "line": "bulk"
  },
  {
   "w": "pull.",
   "s": 73.02,
   "e": 73.26,
   "line": "bulk"
  },
  {
   "w": "In",
   "s": 73.822,
   "e": 73.922,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 73.922,
   "e": 74.022,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 74.022,
   "e": 74.362,
   "line": "intv"
  },
  {
   "w": "one",
   "s": 74.802,
   "e": 75.022,
   "line": "intv"
  },
  {
   "w": "stream,",
   "s": 75.022,
   "e": 75.362,
   "line": "intv"
  },
  {
   "w": "priority",
   "s": 75.682,
   "e": 76.042,
   "line": "intv"
  },
  {
   "w": "queues,",
   "s": 76.042,
   "e": 76.662,
   "line": "intv"
  },
  {
   "w": "push",
   "s": 76.762,
   "e": 76.882,
   "line": "intv"
  },
  {
   "w": "plus",
   "s": 76.882,
   "e": 77.122,
   "line": "intv"
  },
  {
   "w": "pull,",
   "s": 77.122,
   "e": 77.462,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 77.742,
   "e": 77.862,
   "line": "intv"
  },
  {
   "w": "what",
   "s": 77.862,
   "e": 78.022,
   "line": "intv"
  },
  {
   "w": "you",
   "s": 78.022,
   "e": 78.162,
   "line": "intv"
  },
  {
   "w": "drop",
   "s": 78.162,
   "e": 78.402,
   "line": "intv"
  },
  {
   "w": "under",
   "s": 78.402,
   "e": 78.602,
   "line": "intv"
  },
  {
   "w": "load.",
   "s": 78.602,
   "e": 78.882,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 79.385,
   "e": 79.505,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 79.505,
   "e": 79.885,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 80.105,
   "e": 80.185,
   "line": "turn"
  },
  {
   "w": "burst",
   "s": 80.185,
   "e": 80.405,
   "line": "turn"
  },
  {
   "w": "of",
   "s": 80.405,
   "e": 80.585,
   "line": "turn"
  },
  {
   "w": "duplicate",
   "s": 80.585,
   "e": 81.005,
   "line": "turn"
  },
  {
   "w": "progress",
   "s": 81.005,
   "e": 81.445,
   "line": "turn"
  },
  {
   "w": "events.",
   "s": 81.445,
   "e": 81.905,
   "line": "turn"
  },
  {
   "w": "When",
   "s": 82.385,
   "e": 82.545,
   "line": "turn"
  },
  {
   "w": "is",
   "s": 82.545,
   "e": 82.685,
   "line": "turn"
  },
  {
   "w": "dropping",
   "s": 82.685,
   "e": 82.985,
   "line": "turn"
  },
  {
   "w": "one",
   "s": 82.985,
   "e": 83.245,
   "line": "turn"
  },
  {
   "w": "safe?",
   "s": 83.245,
   "e": 83.545,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 83.985,
   "e": 84.085,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 84.085,
   "e": 84.245,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 84.245,
   "e": 84.345,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 84.345,
   "e": 84.425,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 84.425,
   "e": 84.665,
   "line": "turn"
  }
 ]
};
