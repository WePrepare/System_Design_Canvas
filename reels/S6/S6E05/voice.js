window.VOICE = {
 "total": 84.938,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 6.659,
   "text": "You download a film for a flight. Its licence has rules: how long, how many devices, how many renewals."
  },
  {
   "id": "hook2",
   "start": 6.959,
   "end": 9.504,
   "text": "A month later: why can't I download this again?"
  },
  {
   "id": "ask",
   "start": 9.854,
   "end": 12.484,
   "text": "The interviewer asks: how do you store licences?"
  },
  {
   "id": "you",
   "start": 12.734,
   "end": 16.023,
   "text": "You say: one row per licence. Update it when it changes."
  },
  {
   "id": "slip",
   "start": 16.273,
   "end": 17.979,
   "text": "Sounds right. Here's where it slips."
  },
  {
   "id": "brk",
   "start": 18.379,
   "end": 24.033,
   "text": "The row says three downloads used. How did it get to three? Each update erased the step before."
  },
  {
   "id": "stat",
   "start": 24.433,
   "end": 29.201,
   "text": "Netflix went from \u201cwhat would it take?\u201d to launch in nine months, for every member at once."
  },
  {
   "id": "stat2",
   "start": 29.501,
   "end": 33.255,
   "text": "Licensing had to turn stateful, under a maze of studio rules."
  },
  {
   "id": "look",
   "start": 33.555,
   "end": 36.45,
   "text": "And they wanted to look back in time, to debug a change."
  },
  {
   "id": "name",
   "start": 36.85,
   "end": 41.38,
   "text": "This is called event sourcing. Don't store the state. Store the events that changed it."
  },
  {
   "id": "replay",
   "start": 41.73,
   "end": 46.383,
   "text": "Play them in order to rebuild the state. Replay to any point in time to debug it."
  },
  {
   "id": "parts",
   "start": 46.733,
   "end": 51.477,
   "text": "A command asks for a change. An event records it, past tense: licence renewed."
  },
  {
   "id": "flow",
   "start": 51.877,
   "end": 58.092,
   "text": "Netflix's command handler checks each change is valid for the current state. Only then are events created."
  },
  {
   "id": "cost",
   "start": 58.492,
   "end": 65.216,
   "text": "The cost: history only grows, so replays slow down. Snapshots save the state, so you replay only what's newer."
  },
  {
   "id": "cost2",
   "start": 65.566,
   "end": 69.383,
   "text": "And events are forever. Changing an old one's meaning needs versioning."
  },
  {
   "id": "intv",
   "start": 69.783,
   "end": 76.639,
   "text": "In your interview: append immutable, past-tense events. Validate commands first. Mention snapshots and versioning."
  },
  {
   "id": "turn",
   "start": 77.039,
   "end": 83.338,
   "text": "Your turn: a licence was renewed by mistake. Delete the event, or add a new one? Tell me in the comments."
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
   "w": "download",
   "s": 0.5,
   "e": 0.84,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 0.84,
   "e": 1.0,
   "line": "hook"
  },
  {
   "w": "film",
   "s": 1.0,
   "e": 1.28,
   "line": "hook"
  },
  {
   "w": "for",
   "s": 1.28,
   "e": 1.48,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 1.48,
   "e": 1.58,
   "line": "hook"
  },
  {
   "w": "flight.",
   "s": 1.58,
   "e": 1.82,
   "line": "hook"
  },
  {
   "w": "Its",
   "s": 2.36,
   "e": 2.5,
   "line": "hook"
  },
  {
   "w": "licence",
   "s": 2.5,
   "e": 2.86,
   "line": "hook"
  },
  {
   "w": "has",
   "s": 2.86,
   "e": 3.14,
   "line": "hook"
  },
  {
   "w": "rules:",
   "s": 3.14,
   "e": 3.42,
   "line": "hook"
  },
  {
   "w": "how",
   "s": 3.96,
   "e": 4.14,
   "line": "hook"
  },
  {
   "w": "long,",
   "s": 4.14,
   "e": 4.4,
   "line": "hook"
  },
  {
   "w": "how",
   "s": 4.64,
   "e": 4.76,
   "line": "hook"
  },
  {
   "w": "many",
   "s": 4.76,
   "e": 4.92,
   "line": "hook"
  },
  {
   "w": "devices,",
   "s": 4.92,
   "e": 5.38,
   "line": "hook"
  },
  {
   "w": "how",
   "s": 5.68,
   "e": 5.78,
   "line": "hook"
  },
  {
   "w": "many",
   "s": 5.78,
   "e": 5.96,
   "line": "hook"
  },
  {
   "w": "renewals.",
   "s": 5.96,
   "e": 6.46,
   "line": "hook"
  },
  {
   "w": "A",
   "s": 6.959,
   "e": 7.059,
   "line": "hook2"
  },
  {
   "w": "month",
   "s": 7.059,
   "e": 7.219,
   "line": "hook2"
  },
  {
   "w": "later:",
   "s": 7.219,
   "e": 7.539,
   "line": "hook2"
  },
  {
   "w": "why",
   "s": 7.859,
   "e": 8.059,
   "line": "hook2"
  },
  {
   "w": "can't",
   "s": 8.059,
   "e": 8.379,
   "line": "hook2"
  },
  {
   "w": "I",
   "s": 8.379,
   "e": 8.429,
   "line": "hook2"
  },
  {
   "w": "download",
   "s": 8.419,
   "e": 8.739,
   "line": "hook2"
  },
  {
   "w": "this",
   "s": 8.739,
   "e": 9.059,
   "line": "hook2"
  },
  {
   "w": "again?",
   "s": 9.059,
   "e": 9.279,
   "line": "hook2"
  },
  {
   "w": "The",
   "s": 9.854,
   "e": 9.954,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 9.954,
   "e": 10.434,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 10.434,
   "e": 10.734,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 10.734,
   "e": 11.234,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 11.234,
   "e": 11.354,
   "line": "ask"
  },
  {
   "w": "you",
   "s": 11.354,
   "e": 11.434,
   "line": "ask"
  },
  {
   "w": "store",
   "s": 11.434,
   "e": 11.674,
   "line": "ask"
  },
  {
   "w": "licences?",
   "s": 11.674,
   "e": 12.214,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 12.734,
   "e": 12.834,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 12.834,
   "e": 13.054,
   "line": "you"
  },
  {
   "w": "one",
   "s": 13.054,
   "e": 13.374,
   "line": "you"
  },
  {
   "w": "row",
   "s": 13.374,
   "e": 13.594,
   "line": "you"
  },
  {
   "w": "per",
   "s": 13.594,
   "e": 13.774,
   "line": "you"
  },
  {
   "w": "licence.",
   "s": 13.774,
   "e": 14.174,
   "line": "you"
  },
  {
   "w": "Update",
   "s": 14.654,
   "e": 14.954,
   "line": "you"
  },
  {
   "w": "it",
   "s": 14.954,
   "e": 15.114,
   "line": "you"
  },
  {
   "w": "when",
   "s": 15.114,
   "e": 15.214,
   "line": "you"
  },
  {
   "w": "it",
   "s": 15.214,
   "e": 15.314,
   "line": "you"
  },
  {
   "w": "changes.",
   "s": 15.314,
   "e": 15.634,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 16.273,
   "e": 16.493,
   "line": "slip"
  },
  {
   "w": "right.",
   "s": 16.493,
   "e": 16.773,
   "line": "slip"
  },
  {
   "w": "Here's",
   "s": 17.013,
   "e": 17.293,
   "line": "slip"
  },
  {
   "w": "where",
   "s": 17.293,
   "e": 17.393,
   "line": "slip"
  },
  {
   "w": "it",
   "s": 17.393,
   "e": 17.493,
   "line": "slip"
  },
  {
   "w": "slips.",
   "s": 17.493,
   "e": 17.633,
   "line": "slip"
  },
  {
   "w": "The",
   "s": 18.379,
   "e": 18.479,
   "line": "brk"
  },
  {
   "w": "row",
   "s": 18.479,
   "e": 18.679,
   "line": "brk"
  },
  {
   "w": "says",
   "s": 18.679,
   "e": 18.939,
   "line": "brk"
  },
  {
   "w": "three",
   "s": 18.939,
   "e": 19.279,
   "line": "brk"
  },
  {
   "w": "downloads",
   "s": 19.279,
   "e": 19.699,
   "line": "brk"
  },
  {
   "w": "used.",
   "s": 19.699,
   "e": 20.099,
   "line": "brk"
  },
  {
   "w": "How",
   "s": 20.559,
   "e": 20.699,
   "line": "brk"
  },
  {
   "w": "did",
   "s": 20.699,
   "e": 20.839,
   "line": "brk"
  },
  {
   "w": "it",
   "s": 20.839,
   "e": 20.919,
   "line": "brk"
  },
  {
   "w": "get",
   "s": 20.919,
   "e": 21.039,
   "line": "brk"
  },
  {
   "w": "to",
   "s": 21.039,
   "e": 21.179,
   "line": "brk"
  },
  {
   "w": "three?",
   "s": 21.179,
   "e": 21.439,
   "line": "brk"
  },
  {
   "w": "Each",
   "s": 21.979,
   "e": 22.199,
   "line": "brk"
  },
  {
   "w": "update",
   "s": 22.199,
   "e": 22.539,
   "line": "brk"
  },
  {
   "w": "erased",
   "s": 22.539,
   "e": 22.859,
   "line": "brk"
  },
  {
   "w": "the",
   "s": 22.859,
   "e": 23.219,
   "line": "brk"
  },
  {
   "w": "step",
   "s": 23.219,
   "e": 23.439,
   "line": "brk"
  },
  {
   "w": "before.",
   "s": 23.439,
   "e": 23.759,
   "line": "brk"
  },
  {
   "w": "Netflix",
   "s": 24.433,
   "e": 24.753,
   "line": "stat"
  },
  {
   "w": "went",
   "s": 24.753,
   "e": 25.093,
   "line": "stat"
  },
  {
   "w": "from",
   "s": 25.093,
   "e": 25.373,
   "line": "stat"
  },
  {
   "w": "\u201cwhat",
   "s": 25.373,
   "e": 25.813,
   "line": "stat"
  },
  {
   "w": "would",
   "s": 25.813,
   "e": 25.933,
   "line": "stat"
  },
  {
   "w": "it",
   "s": 25.933,
   "e": 26.013,
   "line": "stat"
  },
  {
   "w": "take?\u201d",
   "s": 26.013,
   "e": 26.353,
   "line": "stat"
  },
  {
   "w": "to",
   "s": 26.553,
   "e": 26.693,
   "line": "stat"
  },
  {
   "w": "launch",
   "s": 26.693,
   "e": 26.953,
   "line": "stat"
  },
  {
   "w": "in",
   "s": 26.953,
   "e": 27.133,
   "line": "stat"
  },
  {
   "w": "nine",
   "s": 27.133,
   "e": 27.353,
   "line": "stat"
  },
  {
   "w": "months,",
   "s": 27.353,
   "e": 27.693,
   "line": "stat"
  },
  {
   "w": "for",
   "s": 27.873,
   "e": 27.973,
   "line": "stat"
  },
  {
   "w": "every",
   "s": 27.973,
   "e": 28.273,
   "line": "stat"
  },
  {
   "w": "member",
   "s": 28.273,
   "e": 28.573,
   "line": "stat"
  },
  {
   "w": "at",
   "s": 28.573,
   "e": 28.733,
   "line": "stat"
  },
  {
   "w": "once.",
   "s": 28.733,
   "e": 28.933,
   "line": "stat"
  },
  {
   "w": "Licensing",
   "s": 29.501,
   "e": 30.061,
   "line": "stat2"
  },
  {
   "w": "had",
   "s": 30.061,
   "e": 30.301,
   "line": "stat2"
  },
  {
   "w": "to",
   "s": 30.301,
   "e": 30.461,
   "line": "stat2"
  },
  {
   "w": "turn",
   "s": 30.461,
   "e": 30.721,
   "line": "stat2"
  },
  {
   "w": "stateful,",
   "s": 30.721,
   "e": 31.241,
   "line": "stat2"
  },
  {
   "w": "under",
   "s": 31.541,
   "e": 31.761,
   "line": "stat2"
  },
  {
   "w": "a",
   "s": 31.761,
   "e": 31.921,
   "line": "stat2"
  },
  {
   "w": "maze",
   "s": 31.921,
   "e": 32.181,
   "line": "stat2"
  },
  {
   "w": "of",
   "s": 32.181,
   "e": 32.341,
   "line": "stat2"
  },
  {
   "w": "studio",
   "s": 32.341,
   "e": 32.641,
   "line": "stat2"
  },
  {
   "w": "rules.",
   "s": 32.641,
   "e": 32.981,
   "line": "stat2"
  },
  {
   "w": "And",
   "s": 33.555,
   "e": 33.655,
   "line": "look"
  },
  {
   "w": "they",
   "s": 33.655,
   "e": 33.775,
   "line": "look"
  },
  {
   "w": "wanted",
   "s": 33.775,
   "e": 33.955,
   "line": "look"
  },
  {
   "w": "to",
   "s": 33.955,
   "e": 34.135,
   "line": "look"
  },
  {
   "w": "look",
   "s": 34.135,
   "e": 34.295,
   "line": "look"
  },
  {
   "w": "back",
   "s": 34.295,
   "e": 34.515,
   "line": "look"
  },
  {
   "w": "in",
   "s": 34.515,
   "e": 34.695,
   "line": "look"
  },
  {
   "w": "time,",
   "s": 34.695,
   "e": 35.015,
   "line": "look"
  },
  {
   "w": "to",
   "s": 35.275,
   "e": 35.415,
   "line": "look"
  },
  {
   "w": "debug",
   "s": 35.415,
   "e": 35.675,
   "line": "look"
  },
  {
   "w": "a",
   "s": 35.675,
   "e": 35.895,
   "line": "look"
  },
  {
   "w": "change.",
   "s": 35.895,
   "e": 36.175,
   "line": "look"
  },
  {
   "w": "This",
   "s": 36.85,
   "e": 37.01,
   "line": "name"
  },
  {
   "w": "is",
   "s": 37.01,
   "e": 37.13,
   "line": "name"
  },
  {
   "w": "called",
   "s": 37.13,
   "e": 37.39,
   "line": "name"
  },
  {
   "w": "event",
   "s": 37.39,
   "e": 37.69,
   "line": "name"
  },
  {
   "w": "sourcing.",
   "s": 37.69,
   "e": 38.21,
   "line": "name"
  },
  {
   "w": "Don't",
   "s": 38.67,
   "e": 38.85,
   "line": "name"
  },
  {
   "w": "store",
   "s": 38.85,
   "e": 39.03,
   "line": "name"
  },
  {
   "w": "the",
   "s": 39.03,
   "e": 39.15,
   "line": "name"
  },
  {
   "w": "state.",
   "s": 39.15,
   "e": 39.41,
   "line": "name"
  },
  {
   "w": "Store",
   "s": 39.77,
   "e": 39.97,
   "line": "name"
  },
  {
   "w": "the",
   "s": 39.97,
   "e": 40.17,
   "line": "name"
  },
  {
   "w": "events",
   "s": 40.17,
   "e": 40.41,
   "line": "name"
  },
  {
   "w": "that",
   "s": 40.41,
   "e": 40.67,
   "line": "name"
  },
  {
   "w": "changed",
   "s": 40.67,
   "e": 40.97,
   "line": "name"
  },
  {
   "w": "it.",
   "s": 40.97,
   "e": 41.23,
   "line": "name"
  },
  {
   "w": "Play",
   "s": 41.73,
   "e": 41.89,
   "line": "replay"
  },
  {
   "w": "them",
   "s": 41.89,
   "e": 42.11,
   "line": "replay"
  },
  {
   "w": "in",
   "s": 42.11,
   "e": 42.27,
   "line": "replay"
  },
  {
   "w": "order",
   "s": 42.27,
   "e": 42.51,
   "line": "replay"
  },
  {
   "w": "to",
   "s": 42.51,
   "e": 42.69,
   "line": "replay"
  },
  {
   "w": "rebuild",
   "s": 42.69,
   "e": 42.93,
   "line": "replay"
  },
  {
   "w": "the",
   "s": 42.93,
   "e": 43.21,
   "line": "replay"
  },
  {
   "w": "state.",
   "s": 43.21,
   "e": 43.49,
   "line": "replay"
  },
  {
   "w": "Replay",
   "s": 43.91,
   "e": 44.39,
   "line": "replay"
  },
  {
   "w": "to",
   "s": 44.39,
   "e": 44.63,
   "line": "replay"
  },
  {
   "w": "any",
   "s": 44.63,
   "e": 44.81,
   "line": "replay"
  },
  {
   "w": "point",
   "s": 44.81,
   "e": 45.07,
   "line": "replay"
  },
  {
   "w": "in",
   "s": 45.07,
   "e": 45.31,
   "line": "replay"
  },
  {
   "w": "time",
   "s": 45.31,
   "e": 45.55,
   "line": "replay"
  },
  {
   "w": "to",
   "s": 45.55,
   "e": 45.73,
   "line": "replay"
  },
  {
   "w": "debug",
   "s": 45.73,
   "e": 45.97,
   "line": "replay"
  },
  {
   "w": "it.",
   "s": 45.97,
   "e": 46.23,
   "line": "replay"
  },
  {
   "w": "A",
   "s": 46.733,
   "e": 46.833,
   "line": "parts"
  },
  {
   "w": "command",
   "s": 46.833,
   "e": 47.073,
   "line": "parts"
  },
  {
   "w": "asks",
   "s": 47.073,
   "e": 47.453,
   "line": "parts"
  },
  {
   "w": "for",
   "s": 47.453,
   "e": 47.673,
   "line": "parts"
  },
  {
   "w": "a",
   "s": 47.673,
   "e": 47.833,
   "line": "parts"
  },
  {
   "w": "change.",
   "s": 47.833,
   "e": 48.073,
   "line": "parts"
  },
  {
   "w": "An",
   "s": 48.493,
   "e": 48.613,
   "line": "parts"
  },
  {
   "w": "event",
   "s": 48.613,
   "e": 48.833,
   "line": "parts"
  },
  {
   "w": "records",
   "s": 48.833,
   "e": 49.213,
   "line": "parts"
  },
  {
   "w": "it,",
   "s": 49.213,
   "e": 49.373,
   "line": "parts"
  },
  {
   "w": "past",
   "s": 49.413,
   "e": 49.593,
   "line": "parts"
  },
  {
   "w": "tense:",
   "s": 49.593,
   "e": 49.993,
   "line": "parts"
  },
  {
   "w": "licence",
   "s": 50.333,
   "e": 50.733,
   "line": "parts"
  },
  {
   "w": "renewed.",
   "s": 50.733,
   "e": 51.133,
   "line": "parts"
  },
  {
   "w": "Netflix's",
   "s": 51.877,
   "e": 52.497,
   "line": "flow"
  },
  {
   "w": "command",
   "s": 52.497,
   "e": 52.757,
   "line": "flow"
  },
  {
   "w": "handler",
   "s": 52.757,
   "e": 53.237,
   "line": "flow"
  },
  {
   "w": "checks",
   "s": 53.237,
   "e": 53.597,
   "line": "flow"
  },
  {
   "w": "each",
   "s": 53.597,
   "e": 54.117,
   "line": "flow"
  },
  {
   "w": "change",
   "s": 54.117,
   "e": 54.497,
   "line": "flow"
  },
  {
   "w": "is",
   "s": 54.497,
   "e": 54.717,
   "line": "flow"
  },
  {
   "w": "valid",
   "s": 54.717,
   "e": 55.017,
   "line": "flow"
  },
  {
   "w": "for",
   "s": 55.017,
   "e": 55.277,
   "line": "flow"
  },
  {
   "w": "the",
   "s": 55.277,
   "e": 55.357,
   "line": "flow"
  },
  {
   "w": "current",
   "s": 55.357,
   "e": 55.597,
   "line": "flow"
  },
  {
   "w": "state.",
   "s": 55.597,
   "e": 55.897,
   "line": "flow"
  },
  {
   "w": "Only",
   "s": 56.317,
   "e": 56.737,
   "line": "flow"
  },
  {
   "w": "then",
   "s": 56.737,
   "e": 56.977,
   "line": "flow"
  },
  {
   "w": "are",
   "s": 56.977,
   "e": 57.157,
   "line": "flow"
  },
  {
   "w": "events",
   "s": 57.157,
   "e": 57.397,
   "line": "flow"
  },
  {
   "w": "created.",
   "s": 57.397,
   "e": 57.817,
   "line": "flow"
  },
  {
   "w": "The",
   "s": 58.492,
   "e": 58.572,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 58.572,
   "e": 58.872,
   "line": "cost"
  },
  {
   "w": "history",
   "s": 59.152,
   "e": 59.352,
   "line": "cost"
  },
  {
   "w": "only",
   "s": 59.352,
   "e": 59.652,
   "line": "cost"
  },
  {
   "w": "grows,",
   "s": 59.652,
   "e": 60.012,
   "line": "cost"
  },
  {
   "w": "so",
   "s": 60.292,
   "e": 60.392,
   "line": "cost"
  },
  {
   "w": "replays",
   "s": 60.392,
   "e": 60.872,
   "line": "cost"
  },
  {
   "w": "slow",
   "s": 60.872,
   "e": 61.092,
   "line": "cost"
  },
  {
   "w": "down.",
   "s": 61.092,
   "e": 61.412,
   "line": "cost"
  },
  {
   "w": "Snapshots",
   "s": 62.032,
   "e": 62.592,
   "line": "cost"
  },
  {
   "w": "save",
   "s": 62.592,
   "e": 62.872,
   "line": "cost"
  },
  {
   "w": "the",
   "s": 62.872,
   "e": 63.032,
   "line": "cost"
  },
  {
   "w": "state,",
   "s": 63.032,
   "e": 63.272,
   "line": "cost"
  },
  {
   "w": "so",
   "s": 63.532,
   "e": 63.672,
   "line": "cost"
  },
  {
   "w": "you",
   "s": 63.672,
   "e": 63.792,
   "line": "cost"
  },
  {
   "w": "replay",
   "s": 63.792,
   "e": 64.092,
   "line": "cost"
  },
  {
   "w": "only",
   "s": 64.092,
   "e": 64.452,
   "line": "cost"
  },
  {
   "w": "what's",
   "s": 64.452,
   "e": 64.812,
   "line": "cost"
  },
  {
   "w": "newer.",
   "s": 64.812,
   "e": 64.952,
   "line": "cost"
  },
  {
   "w": "And",
   "s": 65.566,
   "e": 65.686,
   "line": "cost2"
  },
  {
   "w": "events",
   "s": 65.686,
   "e": 65.946,
   "line": "cost2"
  },
  {
   "w": "are",
   "s": 65.946,
   "e": 66.206,
   "line": "cost2"
  },
  {
   "w": "forever.",
   "s": 66.206,
   "e": 66.546,
   "line": "cost2"
  },
  {
   "w": "Changing",
   "s": 67.066,
   "e": 67.386,
   "line": "cost2"
  },
  {
   "w": "an",
   "s": 67.386,
   "e": 67.606,
   "line": "cost2"
  },
  {
   "w": "old",
   "s": 67.606,
   "e": 67.766,
   "line": "cost2"
  },
  {
   "w": "one's",
   "s": 67.766,
   "e": 68.106,
   "line": "cost2"
  },
  {
   "w": "meaning",
   "s": 68.106,
   "e": 68.306,
   "line": "cost2"
  },
  {
   "w": "needs",
   "s": 68.306,
   "e": 68.706,
   "line": "cost2"
  },
  {
   "w": "versioning.",
   "s": 68.706,
   "e": 69.246,
   "line": "cost2"
  },
  {
   "w": "In",
   "s": 69.783,
   "e": 69.903,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 69.903,
   "e": 70.003,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 70.003,
   "e": 70.403,
   "line": "intv"
  },
  {
   "w": "append",
   "s": 70.723,
   "e": 70.963,
   "line": "intv"
  },
  {
   "w": "immutable,",
   "s": 70.963,
   "e": 71.543,
   "line": "intv"
  },
  {
   "w": "past-tense",
   "s": 71.543,
   "e": 72.183,
   "line": "intv"
  },
  {
   "w": "events.",
   "s": 72.183,
   "e": 72.583,
   "line": "intv"
  },
  {
   "w": "Validate",
   "s": 73.123,
   "e": 73.683,
   "line": "intv"
  },
  {
   "w": "commands",
   "s": 73.683,
   "e": 73.863,
   "line": "intv"
  },
  {
   "w": "first.",
   "s": 73.863,
   "e": 74.303,
   "line": "intv"
  },
  {
   "w": "Mention",
   "s": 74.763,
   "e": 75.083,
   "line": "intv"
  },
  {
   "w": "snapshots",
   "s": 75.083,
   "e": 75.803,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 75.803,
   "e": 76.003,
   "line": "intv"
  },
  {
   "w": "versioning.",
   "s": 76.003,
   "e": 76.523,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 77.039,
   "e": 77.159,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 77.159,
   "e": 77.559,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 77.759,
   "e": 77.879,
   "line": "turn"
  },
  {
   "w": "licence",
   "s": 77.879,
   "e": 78.219,
   "line": "turn"
  },
  {
   "w": "was",
   "s": 78.219,
   "e": 78.499,
   "line": "turn"
  },
  {
   "w": "renewed",
   "s": 78.499,
   "e": 78.839,
   "line": "turn"
  },
  {
   "w": "by",
   "s": 78.839,
   "e": 79.119,
   "line": "turn"
  },
  {
   "w": "mistake.",
   "s": 79.119,
   "e": 79.479,
   "line": "turn"
  },
  {
   "w": "Delete",
   "s": 79.979,
   "e": 80.299,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 80.299,
   "e": 80.559,
   "line": "turn"
  },
  {
   "w": "event,",
   "s": 80.559,
   "e": 80.859,
   "line": "turn"
  },
  {
   "w": "or",
   "s": 81.059,
   "e": 81.179,
   "line": "turn"
  },
  {
   "w": "add",
   "s": 81.179,
   "e": 81.439,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 81.439,
   "e": 81.539,
   "line": "turn"
  },
  {
   "w": "new",
   "s": 81.539,
   "e": 81.659,
   "line": "turn"
  },
  {
   "w": "one?",
   "s": 81.659,
   "e": 81.839,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 82.279,
   "e": 82.379,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 82.379,
   "e": 82.539,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 82.539,
   "e": 82.639,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 82.639,
   "e": 82.719,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 82.719,
   "e": 82.979,
   "line": "turn"
  }
 ]
};
