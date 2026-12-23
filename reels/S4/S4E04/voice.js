window.VOICE = {
 "total": 89.151,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 3.745,
   "text": "You hit post. It needs a number no other post will ever have."
  },
  {
   "id": "hook2",
   "start": 3.995,
   "end": 6.658,
   "text": "On one database, that's easy: one, two, three."
  },
  {
   "id": "hook3",
   "start": 6.858,
   "end": 9.227,
   "text": "But now posts land on many machines at once."
  },
  {
   "id": "ask",
   "start": 9.627,
   "end": 12.193,
   "text": "The interviewer asks: who hands out the next number?"
  },
  {
   "id": "you",
   "start": 12.393,
   "end": 15.805,
   "text": "You say: let the database count. Or random UUIDs."
  },
  {
   "id": "stat",
   "start": 16.155,
   "end": 21.961,
   "text": "Twitter hit this moving from MySQL to Cassandra, which offers no sequential ID generator."
  },
  {
   "id": "needs",
   "start": 22.211,
   "end": 30.193,
   "text": "They needed at least 10,000 IDs a second per process. No coordination. Sortable by time. Under 64 bits."
  },
  {
   "id": "brk1",
   "start": 30.543,
   "end": 34.377,
   "text": "One central counter? A bottleneck, and a single point of failure."
  },
  {
   "id": "brk2",
   "start": 34.577,
   "end": 38.887,
   "text": "Random UUIDs? 128 bits, and no time order."
  },
  {
   "id": "name",
   "start": 39.287,
   "end": 42.012,
   "text": "So build the number from parts. This is Snowflake."
  },
  {
   "id": "bits",
   "start": 42.312,
   "end": 46.159,
   "text": "41 bits of time, 10 of machine ID, 12 of sequence."
  },
  {
   "id": "sizes",
   "start": 46.409,
   "end": 55.26,
   "text": "About 69 years, up to 1,024 machines, and 4,096 IDs each before the sequence rolls over."
  },
  {
   "id": "two",
   "start": 55.56,
   "end": 59.527,
   "text": "Two machines, one millisecond? Their machine bits differ, so no clash."
  },
  {
   "id": "sort",
   "start": 59.777,
   "end": 63.007,
   "text": "Time comes first, so the IDs sort roughly by time."
  },
  {
   "id": "clock",
   "start": 63.407,
   "end": 68.638,
   "text": "The catch: if a clock runs backwards, Snowflake refuses to work until time catches up."
  },
  {
   "id": "cost",
   "start": 69.038,
   "end": 75.6,
   "text": "The cost? Order is only rough, machine IDs must be handed out, and every ID leaks its creation time."
  },
  {
   "id": "intv",
   "start": 76.05,
   "end": 82.251,
   "text": "In your interview: rule out one counter, compare UUIDs with Snowflake, plan for backwards clocks."
  },
  {
   "id": "turn",
   "start": 82.601,
   "end": 87.751,
   "text": "Your turn: two generators get the same machine ID. What happens? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "You",
   "s": 0.4,
   "e": 0.52,
   "line": "hook1"
  },
  {
   "w": "hit",
   "s": 0.52,
   "e": 0.7,
   "line": "hook1"
  },
  {
   "w": "post.",
   "s": 0.7,
   "e": 1.06,
   "line": "hook1"
  },
  {
   "w": "It",
   "s": 1.42,
   "e": 1.54,
   "line": "hook1"
  },
  {
   "w": "needs",
   "s": 1.54,
   "e": 1.72,
   "line": "hook1"
  },
  {
   "w": "a",
   "s": 1.72,
   "e": 1.84,
   "line": "hook1"
  },
  {
   "w": "number",
   "s": 1.84,
   "e": 2.02,
   "line": "hook1"
  },
  {
   "w": "no",
   "s": 2.02,
   "e": 2.26,
   "line": "hook1"
  },
  {
   "w": "other",
   "s": 2.26,
   "e": 2.52,
   "line": "hook1"
  },
  {
   "w": "post",
   "s": 2.52,
   "e": 2.86,
   "line": "hook1"
  },
  {
   "w": "will",
   "s": 2.86,
   "e": 3.02,
   "line": "hook1"
  },
  {
   "w": "ever",
   "s": 3.02,
   "e": 3.2,
   "line": "hook1"
  },
  {
   "w": "have.",
   "s": 3.2,
   "e": 3.5,
   "line": "hook1"
  },
  {
   "w": "On",
   "s": 3.995,
   "e": 4.115,
   "line": "hook2"
  },
  {
   "w": "one",
   "s": 4.115,
   "e": 4.315,
   "line": "hook2"
  },
  {
   "w": "database,",
   "s": 4.315,
   "e": 4.635,
   "line": "hook2"
  },
  {
   "w": "that's",
   "s": 4.935,
   "e": 5.135,
   "line": "hook2"
  },
  {
   "w": "easy:",
   "s": 5.135,
   "e": 5.355,
   "line": "hook2"
  },
  {
   "w": "one,",
   "s": 5.715,
   "e": 5.935,
   "line": "hook2"
  },
  {
   "w": "two,",
   "s": 6.075,
   "e": 6.155,
   "line": "hook2"
  },
  {
   "w": "three.",
   "s": 6.255,
   "e": 6.475,
   "line": "hook2"
  },
  {
   "w": "But",
   "s": 6.858,
   "e": 6.958,
   "line": "hook3"
  },
  {
   "w": "now",
   "s": 6.958,
   "e": 7.158,
   "line": "hook3"
  },
  {
   "w": "posts",
   "s": 7.158,
   "e": 7.498,
   "line": "hook3"
  },
  {
   "w": "land",
   "s": 7.498,
   "e": 7.878,
   "line": "hook3"
  },
  {
   "w": "on",
   "s": 7.878,
   "e": 8.038,
   "line": "hook3"
  },
  {
   "w": "many",
   "s": 8.038,
   "e": 8.238,
   "line": "hook3"
  },
  {
   "w": "machines",
   "s": 8.238,
   "e": 8.578,
   "line": "hook3"
  },
  {
   "w": "at",
   "s": 8.578,
   "e": 8.758,
   "line": "hook3"
  },
  {
   "w": "once.",
   "s": 8.758,
   "e": 8.938,
   "line": "hook3"
  },
  {
   "w": "The",
   "s": 9.627,
   "e": 9.727,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 9.727,
   "e": 10.247,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 10.247,
   "e": 10.547,
   "line": "ask"
  },
  {
   "w": "who",
   "s": 10.547,
   "e": 11.027,
   "line": "ask"
  },
  {
   "w": "hands",
   "s": 11.027,
   "e": 11.247,
   "line": "ask"
  },
  {
   "w": "out",
   "s": 11.247,
   "e": 11.407,
   "line": "ask"
  },
  {
   "w": "the",
   "s": 11.407,
   "e": 11.527,
   "line": "ask"
  },
  {
   "w": "next",
   "s": 11.527,
   "e": 11.707,
   "line": "ask"
  },
  {
   "w": "number?",
   "s": 11.707,
   "e": 11.967,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 12.393,
   "e": 12.493,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 12.493,
   "e": 12.733,
   "line": "you"
  },
  {
   "w": "let",
   "s": 12.893,
   "e": 12.973,
   "line": "you"
  },
  {
   "w": "the",
   "s": 12.973,
   "e": 13.093,
   "line": "you"
  },
  {
   "w": "database",
   "s": 13.093,
   "e": 13.433,
   "line": "you"
  },
  {
   "w": "count.",
   "s": 13.433,
   "e": 13.853,
   "line": "you"
  },
  {
   "w": "Or",
   "s": 14.193,
   "e": 14.413,
   "line": "you"
  },
  {
   "w": "random",
   "s": 14.413,
   "e": 14.753,
   "line": "you"
  },
  {
   "w": "UUIDs.",
   "s": 14.753,
   "e": 15.693,
   "line": "you"
  },
  {
   "w": "Twitter",
   "s": 16.155,
   "e": 16.335,
   "line": "stat"
  },
  {
   "w": "hit",
   "s": 16.335,
   "e": 16.615,
   "line": "stat"
  },
  {
   "w": "this",
   "s": 16.615,
   "e": 16.875,
   "line": "stat"
  },
  {
   "w": "moving",
   "s": 16.875,
   "e": 17.175,
   "line": "stat"
  },
  {
   "w": "from",
   "s": 17.175,
   "e": 17.435,
   "line": "stat"
  },
  {
   "w": "MySQL",
   "s": 17.435,
   "e": 17.955,
   "line": "stat"
  },
  {
   "w": "to",
   "s": 17.955,
   "e": 18.615,
   "line": "stat"
  },
  {
   "w": "Cassandra,",
   "s": 18.615,
   "e": 19.155,
   "line": "stat"
  },
  {
   "w": "which",
   "s": 19.575,
   "e": 19.735,
   "line": "stat"
  },
  {
   "w": "offers",
   "s": 19.735,
   "e": 20.035,
   "line": "stat"
  },
  {
   "w": "no",
   "s": 20.035,
   "e": 20.335,
   "line": "stat"
  },
  {
   "w": "sequential",
   "s": 20.335,
   "e": 20.795,
   "line": "stat"
  },
  {
   "w": "ID",
   "s": 20.795,
   "e": 21.195,
   "line": "stat"
  },
  {
   "w": "generator.",
   "s": 21.195,
   "e": 21.655,
   "line": "stat"
  },
  {
   "w": "They",
   "s": 22.211,
   "e": 22.311,
   "line": "needs"
  },
  {
   "w": "needed",
   "s": 22.311,
   "e": 22.551,
   "line": "needs"
  },
  {
   "w": "at",
   "s": 22.551,
   "e": 22.731,
   "line": "needs"
  },
  {
   "w": "least",
   "s": 22.731,
   "e": 22.911,
   "line": "needs"
  },
  {
   "w": "10,000",
   "s": 22.911,
   "e": 23.671,
   "line": "needs"
  },
  {
   "w": "IDs",
   "s": 23.671,
   "e": 24.011,
   "line": "needs"
  },
  {
   "w": "a",
   "s": 24.011,
   "e": 24.531,
   "line": "needs"
  },
  {
   "w": "second",
   "s": 24.531,
   "e": 24.831,
   "line": "needs"
  },
  {
   "w": "per",
   "s": 24.831,
   "e": 25.031,
   "line": "needs"
  },
  {
   "w": "process.",
   "s": 25.031,
   "e": 25.451,
   "line": "needs"
  },
  {
   "w": "No",
   "s": 26.111,
   "e": 26.271,
   "line": "needs"
  },
  {
   "w": "coordination.",
   "s": 26.271,
   "e": 26.791,
   "line": "needs"
  },
  {
   "w": "Sortable",
   "s": 27.431,
   "e": 27.931,
   "line": "needs"
  },
  {
   "w": "by",
   "s": 27.931,
   "e": 28.131,
   "line": "needs"
  },
  {
   "w": "time.",
   "s": 28.131,
   "e": 28.591,
   "line": "needs"
  },
  {
   "w": "Under",
   "s": 28.771,
   "e": 29.051,
   "line": "needs"
  },
  {
   "w": "64",
   "s": 29.051,
   "e": 29.571,
   "line": "needs"
  },
  {
   "w": "bits.",
   "s": 29.571,
   "e": 29.891,
   "line": "needs"
  },
  {
   "w": "One",
   "s": 30.543,
   "e": 30.743,
   "line": "brk1"
  },
  {
   "w": "central",
   "s": 30.743,
   "e": 31.063,
   "line": "brk1"
  },
  {
   "w": "counter?",
   "s": 31.063,
   "e": 31.483,
   "line": "brk1"
  },
  {
   "w": "A",
   "s": 32.043,
   "e": 32.123,
   "line": "brk1"
  },
  {
   "w": "bottleneck,",
   "s": 32.123,
   "e": 32.803,
   "line": "brk1"
  },
  {
   "w": "and",
   "s": 32.903,
   "e": 32.963,
   "line": "brk1"
  },
  {
   "w": "a",
   "s": 32.963,
   "e": 33.063,
   "line": "brk1"
  },
  {
   "w": "single",
   "s": 33.063,
   "e": 33.343,
   "line": "brk1"
  },
  {
   "w": "point",
   "s": 33.343,
   "e": 33.683,
   "line": "brk1"
  },
  {
   "w": "of",
   "s": 33.683,
   "e": 33.783,
   "line": "brk1"
  },
  {
   "w": "failure.",
   "s": 33.783,
   "e": 34.063,
   "line": "brk1"
  },
  {
   "w": "Random",
   "s": 34.577,
   "e": 34.837,
   "line": "brk2"
  },
  {
   "w": "UUIDs?",
   "s": 34.837,
   "e": 35.917,
   "line": "brk2"
  },
  {
   "w": "128",
   "s": 36.457,
   "e": 37.137,
   "line": "brk2"
  },
  {
   "w": "bits,",
   "s": 37.137,
   "e": 37.537,
   "line": "brk2"
  },
  {
   "w": "and",
   "s": 37.897,
   "e": 37.947,
   "line": "brk2"
  },
  {
   "w": "no",
   "s": 37.917,
   "e": 38.097,
   "line": "brk2"
  },
  {
   "w": "time",
   "s": 38.097,
   "e": 38.437,
   "line": "brk2"
  },
  {
   "w": "order.",
   "s": 38.437,
   "e": 38.657,
   "line": "brk2"
  },
  {
   "w": "So",
   "s": 39.287,
   "e": 39.427,
   "line": "name"
  },
  {
   "w": "build",
   "s": 39.427,
   "e": 39.627,
   "line": "name"
  },
  {
   "w": "the",
   "s": 39.627,
   "e": 39.787,
   "line": "name"
  },
  {
   "w": "number",
   "s": 39.787,
   "e": 39.987,
   "line": "name"
  },
  {
   "w": "from",
   "s": 39.987,
   "e": 40.207,
   "line": "name"
  },
  {
   "w": "parts.",
   "s": 40.207,
   "e": 40.527,
   "line": "name"
  },
  {
   "w": "This",
   "s": 40.887,
   "e": 41.087,
   "line": "name"
  },
  {
   "w": "is",
   "s": 41.087,
   "e": 41.207,
   "line": "name"
  },
  {
   "w": "Snowflake.",
   "s": 41.207,
   "e": 41.847,
   "line": "name"
  },
  {
   "w": "41",
   "s": 42.312,
   "e": 42.612,
   "line": "bits"
  },
  {
   "w": "bits",
   "s": 42.612,
   "e": 42.992,
   "line": "bits"
  },
  {
   "w": "of",
   "s": 42.992,
   "e": 43.132,
   "line": "bits"
  },
  {
   "w": "time,",
   "s": 43.132,
   "e": 43.512,
   "line": "bits"
  },
  {
   "w": "10",
   "s": 43.732,
   "e": 43.932,
   "line": "bits"
  },
  {
   "w": "of",
   "s": 43.932,
   "e": 44.032,
   "line": "bits"
  },
  {
   "w": "machine",
   "s": 44.032,
   "e": 44.312,
   "line": "bits"
  },
  {
   "w": "ID,",
   "s": 44.312,
   "e": 44.752,
   "line": "bits"
  },
  {
   "w": "12",
   "s": 45.192,
   "e": 45.392,
   "line": "bits"
  },
  {
   "w": "of",
   "s": 45.392,
   "e": 45.572,
   "line": "bits"
  },
  {
   "w": "sequence.",
   "s": 45.572,
   "e": 45.812,
   "line": "bits"
  },
  {
   "w": "About",
   "s": 46.409,
   "e": 46.629,
   "line": "sizes"
  },
  {
   "w": "69",
   "s": 46.629,
   "e": 47.189,
   "line": "sizes"
  },
  {
   "w": "years,",
   "s": 47.189,
   "e": 47.569,
   "line": "sizes"
  },
  {
   "w": "up",
   "s": 48.029,
   "e": 48.149,
   "line": "sizes"
  },
  {
   "w": "to",
   "s": 48.149,
   "e": 48.309,
   "line": "sizes"
  },
  {
   "w": "1,024",
   "s": 48.309,
   "e": 49.489,
   "line": "sizes"
  },
  {
   "w": "machines,",
   "s": 49.489,
   "e": 49.969,
   "line": "sizes"
  },
  {
   "w": "and",
   "s": 50.389,
   "e": 50.669,
   "line": "sizes"
  },
  {
   "w": "4,096",
   "s": 50.669,
   "e": 52.269,
   "line": "sizes"
  },
  {
   "w": "IDs",
   "s": 52.269,
   "e": 52.589,
   "line": "sizes"
  },
  {
   "w": "each",
   "s": 52.589,
   "e": 53.289,
   "line": "sizes"
  },
  {
   "w": "before",
   "s": 53.289,
   "e": 53.869,
   "line": "sizes"
  },
  {
   "w": "the",
   "s": 53.869,
   "e": 54.049,
   "line": "sizes"
  },
  {
   "w": "sequence",
   "s": 54.049,
   "e": 54.369,
   "line": "sizes"
  },
  {
   "w": "rolls",
   "s": 54.369,
   "e": 54.729,
   "line": "sizes"
  },
  {
   "w": "over.",
   "s": 54.729,
   "e": 55.049,
   "line": "sizes"
  },
  {
   "w": "Two",
   "s": 55.56,
   "e": 55.68,
   "line": "two"
  },
  {
   "w": "machines,",
   "s": 55.68,
   "e": 56.08,
   "line": "two"
  },
  {
   "w": "one",
   "s": 56.3,
   "e": 56.42,
   "line": "two"
  },
  {
   "w": "millisecond?",
   "s": 56.42,
   "e": 56.98,
   "line": "two"
  },
  {
   "w": "Their",
   "s": 57.42,
   "e": 57.52,
   "line": "two"
  },
  {
   "w": "machine",
   "s": 57.52,
   "e": 57.8,
   "line": "two"
  },
  {
   "w": "bits",
   "s": 57.8,
   "e": 58.06,
   "line": "two"
  },
  {
   "w": "differ,",
   "s": 58.06,
   "e": 58.38,
   "line": "two"
  },
  {
   "w": "so",
   "s": 58.66,
   "e": 58.82,
   "line": "two"
  },
  {
   "w": "no",
   "s": 58.82,
   "e": 58.92,
   "line": "two"
  },
  {
   "w": "clash.",
   "s": 58.92,
   "e": 59.18,
   "line": "two"
  },
  {
   "w": "Time",
   "s": 59.777,
   "e": 60.017,
   "line": "sort"
  },
  {
   "w": "comes",
   "s": 60.017,
   "e": 60.277,
   "line": "sort"
  },
  {
   "w": "first,",
   "s": 60.277,
   "e": 60.577,
   "line": "sort"
  },
  {
   "w": "so",
   "s": 60.837,
   "e": 61.077,
   "line": "sort"
  },
  {
   "w": "the",
   "s": 61.077,
   "e": 61.217,
   "line": "sort"
  },
  {
   "w": "IDs",
   "s": 61.217,
   "e": 61.537,
   "line": "sort"
  },
  {
   "w": "sort",
   "s": 61.537,
   "e": 61.937,
   "line": "sort"
  },
  {
   "w": "roughly",
   "s": 61.937,
   "e": 62.257,
   "line": "sort"
  },
  {
   "w": "by",
   "s": 62.257,
   "e": 62.497,
   "line": "sort"
  },
  {
   "w": "time.",
   "s": 62.497,
   "e": 62.777,
   "line": "sort"
  },
  {
   "w": "The",
   "s": 63.407,
   "e": 63.487,
   "line": "clock"
  },
  {
   "w": "catch:",
   "s": 63.487,
   "e": 63.807,
   "line": "clock"
  },
  {
   "w": "if",
   "s": 64.167,
   "e": 64.287,
   "line": "clock"
  },
  {
   "w": "a",
   "s": 64.287,
   "e": 64.347,
   "line": "clock"
  },
  {
   "w": "clock",
   "s": 64.347,
   "e": 64.587,
   "line": "clock"
  },
  {
   "w": "runs",
   "s": 64.587,
   "e": 64.887,
   "line": "clock"
  },
  {
   "w": "backwards,",
   "s": 64.887,
   "e": 65.327,
   "line": "clock"
  },
  {
   "w": "Snowflake",
   "s": 65.787,
   "e": 66.387,
   "line": "clock"
  },
  {
   "w": "refuses",
   "s": 66.387,
   "e": 66.607,
   "line": "clock"
  },
  {
   "w": "to",
   "s": 66.607,
   "e": 67.027,
   "line": "clock"
  },
  {
   "w": "work",
   "s": 67.027,
   "e": 67.227,
   "line": "clock"
  },
  {
   "w": "until",
   "s": 67.227,
   "e": 67.447,
   "line": "clock"
  },
  {
   "w": "time",
   "s": 67.447,
   "e": 67.867,
   "line": "clock"
  },
  {
   "w": "catches",
   "s": 67.867,
   "e": 68.227,
   "line": "clock"
  },
  {
   "w": "up.",
   "s": 68.227,
   "e": 68.487,
   "line": "clock"
  },
  {
   "w": "The",
   "s": 69.038,
   "e": 69.118,
   "line": "cost"
  },
  {
   "w": "cost?",
   "s": 69.118,
   "e": 69.498,
   "line": "cost"
  },
  {
   "w": "Order",
   "s": 69.858,
   "e": 70.038,
   "line": "cost"
  },
  {
   "w": "is",
   "s": 70.038,
   "e": 70.278,
   "line": "cost"
  },
  {
   "w": "only",
   "s": 70.278,
   "e": 70.458,
   "line": "cost"
  },
  {
   "w": "rough,",
   "s": 70.458,
   "e": 70.778,
   "line": "cost"
  },
  {
   "w": "machine",
   "s": 71.178,
   "e": 71.558,
   "line": "cost"
  },
  {
   "w": "IDs",
   "s": 71.558,
   "e": 71.998,
   "line": "cost"
  },
  {
   "w": "must",
   "s": 71.998,
   "e": 72.398,
   "line": "cost"
  },
  {
   "w": "be",
   "s": 72.398,
   "e": 72.578,
   "line": "cost"
  },
  {
   "w": "handed",
   "s": 72.578,
   "e": 72.778,
   "line": "cost"
  },
  {
   "w": "out,",
   "s": 72.778,
   "e": 73.058,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 73.398,
   "e": 73.558,
   "line": "cost"
  },
  {
   "w": "every",
   "s": 73.558,
   "e": 73.878,
   "line": "cost"
  },
  {
   "w": "ID",
   "s": 73.878,
   "e": 74.218,
   "line": "cost"
  },
  {
   "w": "leaks",
   "s": 74.218,
   "e": 74.498,
   "line": "cost"
  },
  {
   "w": "its",
   "s": 74.498,
   "e": 74.678,
   "line": "cost"
  },
  {
   "w": "creation",
   "s": 74.678,
   "e": 75.038,
   "line": "cost"
  },
  {
   "w": "time.",
   "s": 75.038,
   "e": 75.378,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 76.05,
   "e": 76.15,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 76.15,
   "e": 76.25,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 76.25,
   "e": 76.59,
   "line": "intv"
  },
  {
   "w": "rule",
   "s": 77.05,
   "e": 77.31,
   "line": "intv"
  },
  {
   "w": "out",
   "s": 77.31,
   "e": 77.51,
   "line": "intv"
  },
  {
   "w": "one",
   "s": 77.51,
   "e": 77.71,
   "line": "intv"
  },
  {
   "w": "counter,",
   "s": 77.71,
   "e": 78.11,
   "line": "intv"
  },
  {
   "w": "compare",
   "s": 78.43,
   "e": 78.73,
   "line": "intv"
  },
  {
   "w": "UUIDs",
   "s": 78.73,
   "e": 79.67,
   "line": "intv"
  },
  {
   "w": "with",
   "s": 79.67,
   "e": 79.81,
   "line": "intv"
  },
  {
   "w": "Snowflake,",
   "s": 79.81,
   "e": 80.45,
   "line": "intv"
  },
  {
   "w": "plan",
   "s": 80.71,
   "e": 80.97,
   "line": "intv"
  },
  {
   "w": "for",
   "s": 80.97,
   "e": 81.19,
   "line": "intv"
  },
  {
   "w": "backwards",
   "s": 81.19,
   "e": 81.53,
   "line": "intv"
  },
  {
   "w": "clocks.",
   "s": 81.53,
   "e": 81.91,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 82.601,
   "e": 82.721,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 82.721,
   "e": 83.121,
   "line": "turn"
  },
  {
   "w": "two",
   "s": 83.121,
   "e": 83.441,
   "line": "turn"
  },
  {
   "w": "generators",
   "s": 83.441,
   "e": 83.901,
   "line": "turn"
  },
  {
   "w": "get",
   "s": 83.901,
   "e": 84.221,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 84.221,
   "e": 84.361,
   "line": "turn"
  },
  {
   "w": "same",
   "s": 84.361,
   "e": 84.601,
   "line": "turn"
  },
  {
   "w": "machine",
   "s": 84.601,
   "e": 84.921,
   "line": "turn"
  },
  {
   "w": "ID.",
   "s": 84.921,
   "e": 85.241,
   "line": "turn"
  },
  {
   "w": "What",
   "s": 85.721,
   "e": 85.901,
   "line": "turn"
  },
  {
   "w": "happens?",
   "s": 85.901,
   "e": 86.241,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 86.641,
   "e": 86.801,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 86.801,
   "e": 86.961,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 86.961,
   "e": 87.061,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 87.061,
   "e": 87.141,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 87.141,
   "e": 87.381,
   "line": "turn"
  }
 ]
};
