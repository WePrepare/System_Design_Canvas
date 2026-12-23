window.VOICE = {
 "total": 84.032,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 5.796,
   "text": "You order dinner. The restaurant's tablet beeps, a delivery rider is found, an SMS goes out."
  },
  {
   "id": "ask",
   "start": 6.096,
   "end": 9.048,
   "text": "Your interviewer asks: should Order placed wait for all that?"
  },
  {
   "id": "you",
   "start": 9.298,
   "end": 12.621,
   "text": "You say: yes. Call each service in turn, then reply."
  },
  {
   "id": "stat",
   "start": 12.921,
   "end": 18.426,
   "text": "Then New Year's Eve 2023: Zomato peaked at 8,400 orders a minute."
  },
  {
   "id": "kafka",
   "start": 18.676,
   "end": 24.948,
   "text": "Kafka moved over 450 million messages a minute. About 7.5 million a second."
  },
  {
   "id": "chain",
   "start": 25.298,
   "end": 27.782,
   "text": "In a chain, you wait for every step, added up."
  },
  {
   "id": "hang",
   "start": 27.982,
   "end": 31.293,
   "text": "One slow service, even analytics, and every order hangs."
  },
  {
   "id": "name",
   "start": 31.693,
   "end": 34.972,
   "text": "The fix is a message queue. Answer now, do the rest later."
  },
  {
   "id": "kitchen",
   "start": 35.272,
   "end": 40.203,
   "text": "Like a kitchen: the waiter pins a ticket and walks back. Cooks take it at their own pace."
  },
  {
   "id": "flow",
   "start": 40.503,
   "end": 45.792,
   "text": "A typical design: the order service saves the order, publishes one event, and replies."
  },
  {
   "id": "subs",
   "start": 46.042,
   "end": 52.406,
   "text": "Restaurant, delivery rider, SMS, analytics: each reads it when ready. A spike queues, then drains."
  },
  {
   "id": "zomato",
   "start": 52.756,
   "end": 57.055,
   "text": "Zomato's post calls Kafka the backbone of its event-driven architecture."
  },
  {
   "id": "chaos",
   "start": 57.255,
   "end": 62.129,
   "text": "Its chaos tests made services unrealistically slow, to check the core survived."
  },
  {
   "id": "cost",
   "start": 62.479,
   "end": 68.637,
   "text": "The cost: placed isn't done. Retries can deliver an event twice, so handlers must be safe to repeat."
  },
  {
   "id": "tips",
   "start": 68.987,
   "end": 74.932,
   "text": "In your interview: split now from later, queue the rest, say what happens when a consumer slows or fails."
  },
  {
   "id": "turn",
   "start": 75.282,
   "end": 82.632,
   "text": "Your turn: the SMS service crashes and gets the same event twice. How do you avoid a second text? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "You",
   "s": 0.4,
   "e": 0.52,
   "line": "hook"
  },
  {
   "w": "order",
   "s": 0.52,
   "e": 0.76,
   "line": "hook"
  },
  {
   "w": "dinner.",
   "s": 0.76,
   "e": 1.02,
   "line": "hook"
  },
  {
   "w": "The",
   "s": 1.56,
   "e": 1.64,
   "line": "hook"
  },
  {
   "w": "restaurant's",
   "s": 1.64,
   "e": 2.18,
   "line": "hook"
  },
  {
   "w": "tablet",
   "s": 2.18,
   "e": 2.54,
   "line": "hook"
  },
  {
   "w": "beeps,",
   "s": 2.54,
   "e": 2.76,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 3.04,
   "e": 3.1,
   "line": "hook"
  },
  {
   "w": "delivery",
   "s": 3.1,
   "e": 3.42,
   "line": "hook"
  },
  {
   "w": "rider",
   "s": 3.42,
   "e": 3.74,
   "line": "hook"
  },
  {
   "w": "is",
   "s": 3.74,
   "e": 3.98,
   "line": "hook"
  },
  {
   "w": "found,",
   "s": 3.98,
   "e": 4.26,
   "line": "hook"
  },
  {
   "w": "an",
   "s": 4.58,
   "e": 4.66,
   "line": "hook"
  },
  {
   "w": "SMS",
   "s": 4.66,
   "e": 4.98,
   "line": "hook"
  },
  {
   "w": "goes",
   "s": 4.98,
   "e": 5.32,
   "line": "hook"
  },
  {
   "w": "out.",
   "s": 5.32,
   "e": 5.58,
   "line": "hook"
  },
  {
   "w": "Your",
   "s": 6.096,
   "e": 6.216,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 6.216,
   "e": 6.756,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 6.756,
   "e": 7.056,
   "line": "ask"
  },
  {
   "w": "should",
   "s": 7.056,
   "e": 7.536,
   "line": "ask"
  },
  {
   "w": "Order",
   "s": 7.536,
   "e": 7.756,
   "line": "ask"
  },
  {
   "w": "placed",
   "s": 7.756,
   "e": 8.056,
   "line": "ask"
  },
  {
   "w": "wait",
   "s": 8.056,
   "e": 8.336,
   "line": "ask"
  },
  {
   "w": "for",
   "s": 8.336,
   "e": 8.576,
   "line": "ask"
  },
  {
   "w": "all",
   "s": 8.576,
   "e": 8.716,
   "line": "ask"
  },
  {
   "w": "that?",
   "s": 8.716,
   "e": 8.876,
   "line": "ask"
  },
  {
   "w": "You",
   "s": 9.298,
   "e": 9.398,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 9.398,
   "e": 9.618,
   "line": "you"
  },
  {
   "w": "yes.",
   "s": 9.618,
   "e": 10.018,
   "line": "you"
  },
  {
   "w": "Call",
   "s": 10.518,
   "e": 10.678,
   "line": "you"
  },
  {
   "w": "each",
   "s": 10.678,
   "e": 10.918,
   "line": "you"
  },
  {
   "w": "service",
   "s": 10.918,
   "e": 11.218,
   "line": "you"
  },
  {
   "w": "in",
   "s": 11.218,
   "e": 11.458,
   "line": "you"
  },
  {
   "w": "turn,",
   "s": 11.458,
   "e": 11.738,
   "line": "you"
  },
  {
   "w": "then",
   "s": 11.878,
   "e": 11.958,
   "line": "you"
  },
  {
   "w": "reply.",
   "s": 11.958,
   "e": 12.198,
   "line": "you"
  },
  {
   "w": "Then",
   "s": 12.921,
   "e": 13.061,
   "line": "stat"
  },
  {
   "w": "New",
   "s": 13.061,
   "e": 13.281,
   "line": "stat"
  },
  {
   "w": "Year's",
   "s": 13.281,
   "e": 13.601,
   "line": "stat"
  },
  {
   "w": "Eve",
   "s": 13.601,
   "e": 13.821,
   "line": "stat"
  },
  {
   "w": "2023:",
   "s": 13.821,
   "e": 14.901,
   "line": "stat"
  },
  {
   "w": "Zomato",
   "s": 15.441,
   "e": 16.022,
   "line": "stat"
  },
  {
   "w": "peaked",
   "s": 16.022,
   "e": 16.402,
   "line": "stat"
  },
  {
   "w": "at",
   "s": 16.402,
   "e": 16.522,
   "line": "stat"
  },
  {
   "w": "8,400",
   "s": 16.522,
   "e": 17.521,
   "line": "stat"
  },
  {
   "w": "orders",
   "s": 17.521,
   "e": 17.822,
   "line": "stat"
  },
  {
   "w": "a",
   "s": 17.822,
   "e": 18.002,
   "line": "stat"
  },
  {
   "w": "minute.",
   "s": 18.002,
   "e": 18.182,
   "line": "stat"
  },
  {
   "w": "Kafka",
   "s": 18.676,
   "e": 18.916,
   "line": "kafka"
  },
  {
   "w": "moved",
   "s": 18.916,
   "e": 19.356,
   "line": "kafka"
  },
  {
   "w": "over",
   "s": 19.356,
   "e": 19.636,
   "line": "kafka"
  },
  {
   "w": "450",
   "s": 19.636,
   "e": 20.476,
   "line": "kafka"
  },
  {
   "w": "million",
   "s": 20.476,
   "e": 20.956,
   "line": "kafka"
  },
  {
   "w": "messages",
   "s": 20.956,
   "e": 21.396,
   "line": "kafka"
  },
  {
   "w": "a",
   "s": 21.396,
   "e": 21.696,
   "line": "kafka"
  },
  {
   "w": "minute.",
   "s": 21.696,
   "e": 21.916,
   "line": "kafka"
  },
  {
   "w": "About",
   "s": 22.536,
   "e": 22.696,
   "line": "kafka"
  },
  {
   "w": "7.5",
   "s": 22.696,
   "e": 23.836,
   "line": "kafka"
  },
  {
   "w": "million",
   "s": 23.836,
   "e": 24.196,
   "line": "kafka"
  },
  {
   "w": "a",
   "s": 24.196,
   "e": 24.416,
   "line": "kafka"
  },
  {
   "w": "second.",
   "s": 24.416,
   "e": 24.696,
   "line": "kafka"
  },
  {
   "w": "In",
   "s": 25.298,
   "e": 25.398,
   "line": "chain"
  },
  {
   "w": "a",
   "s": 25.398,
   "e": 25.478,
   "line": "chain"
  },
  {
   "w": "chain,",
   "s": 25.478,
   "e": 25.778,
   "line": "chain"
  },
  {
   "w": "you",
   "s": 26.078,
   "e": 26.158,
   "line": "chain"
  },
  {
   "w": "wait",
   "s": 26.158,
   "e": 26.298,
   "line": "chain"
  },
  {
   "w": "for",
   "s": 26.298,
   "e": 26.458,
   "line": "chain"
  },
  {
   "w": "every",
   "s": 26.458,
   "e": 26.698,
   "line": "chain"
  },
  {
   "w": "step,",
   "s": 26.698,
   "e": 26.998,
   "line": "chain"
  },
  {
   "w": "added",
   "s": 27.158,
   "e": 27.398,
   "line": "chain"
  },
  {
   "w": "up.",
   "s": 27.398,
   "e": 27.598,
   "line": "chain"
  },
  {
   "w": "One",
   "s": 27.982,
   "e": 28.142,
   "line": "hang"
  },
  {
   "w": "slow",
   "s": 28.142,
   "e": 28.402,
   "line": "hang"
  },
  {
   "w": "service,",
   "s": 28.402,
   "e": 28.862,
   "line": "hang"
  },
  {
   "w": "even",
   "s": 29.202,
   "e": 29.362,
   "line": "hang"
  },
  {
   "w": "analytics,",
   "s": 29.362,
   "e": 29.842,
   "line": "hang"
  },
  {
   "w": "and",
   "s": 30.042,
   "e": 30.122,
   "line": "hang"
  },
  {
   "w": "every",
   "s": 30.122,
   "e": 30.402,
   "line": "hang"
  },
  {
   "w": "order",
   "s": 30.402,
   "e": 30.662,
   "line": "hang"
  },
  {
   "w": "hangs.",
   "s": 30.662,
   "e": 30.962,
   "line": "hang"
  },
  {
   "w": "The",
   "s": 31.693,
   "e": 31.793,
   "line": "name"
  },
  {
   "w": "fix",
   "s": 31.793,
   "e": 32.013,
   "line": "name"
  },
  {
   "w": "is",
   "s": 32.013,
   "e": 32.233,
   "line": "name"
  },
  {
   "w": "a",
   "s": 32.233,
   "e": 32.313,
   "line": "name"
  },
  {
   "w": "message",
   "s": 32.313,
   "e": 32.533,
   "line": "name"
  },
  {
   "w": "queue.",
   "s": 32.533,
   "e": 32.873,
   "line": "name"
  },
  {
   "w": "Answer",
   "s": 33.253,
   "e": 33.653,
   "line": "name"
  },
  {
   "w": "now,",
   "s": 33.653,
   "e": 33.953,
   "line": "name"
  },
  {
   "w": "do",
   "s": 34.153,
   "e": 34.233,
   "line": "name"
  },
  {
   "w": "the",
   "s": 34.233,
   "e": 34.353,
   "line": "name"
  },
  {
   "w": "rest",
   "s": 34.353,
   "e": 34.533,
   "line": "name"
  },
  {
   "w": "later.",
   "s": 34.533,
   "e": 34.753,
   "line": "name"
  },
  {
   "w": "Like",
   "s": 35.272,
   "e": 35.392,
   "line": "kitchen"
  },
  {
   "w": "a",
   "s": 35.392,
   "e": 35.512,
   "line": "kitchen"
  },
  {
   "w": "kitchen:",
   "s": 35.512,
   "e": 35.792,
   "line": "kitchen"
  },
  {
   "w": "the",
   "s": 36.272,
   "e": 36.332,
   "line": "kitchen"
  },
  {
   "w": "waiter",
   "s": 36.332,
   "e": 36.572,
   "line": "kitchen"
  },
  {
   "w": "pins",
   "s": 36.572,
   "e": 36.972,
   "line": "kitchen"
  },
  {
   "w": "a",
   "s": 36.972,
   "e": 37.112,
   "line": "kitchen"
  },
  {
   "w": "ticket",
   "s": 37.112,
   "e": 37.372,
   "line": "kitchen"
  },
  {
   "w": "and",
   "s": 37.372,
   "e": 37.592,
   "line": "kitchen"
  },
  {
   "w": "walks",
   "s": 37.592,
   "e": 37.812,
   "line": "kitchen"
  },
  {
   "w": "back.",
   "s": 37.812,
   "e": 38.132,
   "line": "kitchen"
  },
  {
   "w": "Cooks",
   "s": 38.572,
   "e": 38.892,
   "line": "kitchen"
  },
  {
   "w": "take",
   "s": 38.892,
   "e": 39.092,
   "line": "kitchen"
  },
  {
   "w": "it",
   "s": 39.092,
   "e": 39.212,
   "line": "kitchen"
  },
  {
   "w": "at",
   "s": 39.212,
   "e": 39.352,
   "line": "kitchen"
  },
  {
   "w": "their",
   "s": 39.352,
   "e": 39.492,
   "line": "kitchen"
  },
  {
   "w": "own",
   "s": 39.492,
   "e": 39.632,
   "line": "kitchen"
  },
  {
   "w": "pace.",
   "s": 39.632,
   "e": 39.892,
   "line": "kitchen"
  },
  {
   "w": "A",
   "s": 40.503,
   "e": 40.603,
   "line": "flow"
  },
  {
   "w": "typical",
   "s": 40.603,
   "e": 40.983,
   "line": "flow"
  },
  {
   "w": "design:",
   "s": 40.983,
   "e": 41.383,
   "line": "flow"
  },
  {
   "w": "the",
   "s": 41.943,
   "e": 42.043,
   "line": "flow"
  },
  {
   "w": "order",
   "s": 42.043,
   "e": 42.263,
   "line": "flow"
  },
  {
   "w": "service",
   "s": 42.263,
   "e": 42.643,
   "line": "flow"
  },
  {
   "w": "saves",
   "s": 42.643,
   "e": 42.943,
   "line": "flow"
  },
  {
   "w": "the",
   "s": 42.943,
   "e": 43.183,
   "line": "flow"
  },
  {
   "w": "order,",
   "s": 43.183,
   "e": 43.443,
   "line": "flow"
  },
  {
   "w": "publishes",
   "s": 43.763,
   "e": 44.283,
   "line": "flow"
  },
  {
   "w": "one",
   "s": 44.283,
   "e": 44.483,
   "line": "flow"
  },
  {
   "w": "event,",
   "s": 44.483,
   "e": 44.783,
   "line": "flow"
  },
  {
   "w": "and",
   "s": 45.023,
   "e": 45.073,
   "line": "flow"
  },
  {
   "w": "replies.",
   "s": 45.063,
   "e": 45.323,
   "line": "flow"
  },
  {
   "w": "Restaurant,",
   "s": 46.042,
   "e": 46.482,
   "line": "subs"
  },
  {
   "w": "delivery",
   "s": 46.702,
   "e": 46.962,
   "line": "subs"
  },
  {
   "w": "rider,",
   "s": 46.962,
   "e": 47.382,
   "line": "subs"
  },
  {
   "w": "SMS,",
   "s": 47.622,
   "e": 47.942,
   "line": "subs"
  },
  {
   "w": "analytics:",
   "s": 48.282,
   "e": 48.642,
   "line": "subs"
  },
  {
   "w": "each",
   "s": 49.102,
   "e": 49.342,
   "line": "subs"
  },
  {
   "w": "reads",
   "s": 49.342,
   "e": 49.622,
   "line": "subs"
  },
  {
   "w": "it",
   "s": 49.622,
   "e": 49.762,
   "line": "subs"
  },
  {
   "w": "when",
   "s": 49.762,
   "e": 49.882,
   "line": "subs"
  },
  {
   "w": "ready.",
   "s": 49.882,
   "e": 50.122,
   "line": "subs"
  },
  {
   "w": "A",
   "s": 50.662,
   "e": 50.762,
   "line": "subs"
  },
  {
   "w": "spike",
   "s": 50.762,
   "e": 50.982,
   "line": "subs"
  },
  {
   "w": "queues,",
   "s": 50.982,
   "e": 51.562,
   "line": "subs"
  },
  {
   "w": "then",
   "s": 51.562,
   "e": 51.742,
   "line": "subs"
  },
  {
   "w": "drains.",
   "s": 51.742,
   "e": 52.042,
   "line": "subs"
  },
  {
   "w": "Zomato's",
   "s": 52.756,
   "e": 53.276,
   "line": "zomato"
  },
  {
   "w": "post",
   "s": 53.276,
   "e": 53.516,
   "line": "zomato"
  },
  {
   "w": "calls",
   "s": 53.516,
   "e": 53.916,
   "line": "zomato"
  },
  {
   "w": "Kafka",
   "s": 53.916,
   "e": 54.256,
   "line": "zomato"
  },
  {
   "w": "the",
   "s": 54.256,
   "e": 54.476,
   "line": "zomato"
  },
  {
   "w": "backbone",
   "s": 54.476,
   "e": 54.876,
   "line": "zomato"
  },
  {
   "w": "of",
   "s": 54.876,
   "e": 55.476,
   "line": "zomato"
  },
  {
   "w": "its",
   "s": 55.476,
   "e": 55.596,
   "line": "zomato"
  },
  {
   "w": "event-driven",
   "s": 55.596,
   "e": 56.156,
   "line": "zomato"
  },
  {
   "w": "architecture.",
   "s": 56.156,
   "e": 56.616,
   "line": "zomato"
  },
  {
   "w": "Its",
   "s": 57.255,
   "e": 57.375,
   "line": "chaos"
  },
  {
   "w": "chaos",
   "s": 57.375,
   "e": 57.695,
   "line": "chaos"
  },
  {
   "w": "tests",
   "s": 57.695,
   "e": 58.175,
   "line": "chaos"
  },
  {
   "w": "made",
   "s": 58.175,
   "e": 58.415,
   "line": "chaos"
  },
  {
   "w": "services",
   "s": 58.415,
   "e": 58.875,
   "line": "chaos"
  },
  {
   "w": "unrealistically",
   "s": 58.875,
   "e": 59.855,
   "line": "chaos"
  },
  {
   "w": "slow,",
   "s": 59.855,
   "e": 60.175,
   "line": "chaos"
  },
  {
   "w": "to",
   "s": 60.175,
   "e": 60.815,
   "line": "chaos"
  },
  {
   "w": "check",
   "s": 60.815,
   "e": 61.055,
   "line": "chaos"
  },
  {
   "w": "the",
   "s": 61.055,
   "e": 61.215,
   "line": "chaos"
  },
  {
   "w": "core",
   "s": 61.215,
   "e": 61.415,
   "line": "chaos"
  },
  {
   "w": "survived.",
   "s": 61.415,
   "e": 61.755,
   "line": "chaos"
  },
  {
   "w": "The",
   "s": 62.479,
   "e": 62.559,
   "line": "cost"
  },
  {
   "w": "cost:",
   "s": 62.559,
   "e": 62.899,
   "line": "cost"
  },
  {
   "w": "placed",
   "s": 63.119,
   "e": 63.359,
   "line": "cost"
  },
  {
   "w": "isn't",
   "s": 63.359,
   "e": 63.819,
   "line": "cost"
  },
  {
   "w": "done.",
   "s": 63.819,
   "e": 63.979,
   "line": "cost"
  },
  {
   "w": "Retries",
   "s": 64.579,
   "e": 65.019,
   "line": "cost"
  },
  {
   "w": "can",
   "s": 65.019,
   "e": 65.239,
   "line": "cost"
  },
  {
   "w": "deliver",
   "s": 65.239,
   "e": 65.579,
   "line": "cost"
  },
  {
   "w": "an",
   "s": 65.579,
   "e": 65.779,
   "line": "cost"
  },
  {
   "w": "event",
   "s": 65.779,
   "e": 65.899,
   "line": "cost"
  },
  {
   "w": "twice,",
   "s": 65.899,
   "e": 66.579,
   "line": "cost"
  },
  {
   "w": "so",
   "s": 66.799,
   "e": 66.899,
   "line": "cost"
  },
  {
   "w": "handlers",
   "s": 66.899,
   "e": 67.299,
   "line": "cost"
  },
  {
   "w": "must",
   "s": 67.299,
   "e": 67.539,
   "line": "cost"
  },
  {
   "w": "be",
   "s": 67.539,
   "e": 67.719,
   "line": "cost"
  },
  {
   "w": "safe",
   "s": 67.719,
   "e": 67.939,
   "line": "cost"
  },
  {
   "w": "to",
   "s": 67.939,
   "e": 68.119,
   "line": "cost"
  },
  {
   "w": "repeat.",
   "s": 68.119,
   "e": 68.399,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 68.987,
   "e": 69.087,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 69.087,
   "e": 69.187,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 69.187,
   "e": 69.587,
   "line": "tips"
  },
  {
   "w": "split",
   "s": 70.027,
   "e": 70.327,
   "line": "tips"
  },
  {
   "w": "now",
   "s": 70.327,
   "e": 70.527,
   "line": "tips"
  },
  {
   "w": "from",
   "s": 70.527,
   "e": 70.707,
   "line": "tips"
  },
  {
   "w": "later,",
   "s": 70.707,
   "e": 71.007,
   "line": "tips"
  },
  {
   "w": "queue",
   "s": 71.247,
   "e": 71.367,
   "line": "tips"
  },
  {
   "w": "the",
   "s": 71.367,
   "e": 71.507,
   "line": "tips"
  },
  {
   "w": "rest,",
   "s": 71.507,
   "e": 71.827,
   "line": "tips"
  },
  {
   "w": "say",
   "s": 72.107,
   "e": 72.307,
   "line": "tips"
  },
  {
   "w": "what",
   "s": 72.307,
   "e": 72.507,
   "line": "tips"
  },
  {
   "w": "happens",
   "s": 72.507,
   "e": 72.887,
   "line": "tips"
  },
  {
   "w": "when",
   "s": 72.887,
   "e": 73.087,
   "line": "tips"
  },
  {
   "w": "a",
   "s": 73.087,
   "e": 73.167,
   "line": "tips"
  },
  {
   "w": "consumer",
   "s": 73.167,
   "e": 73.567,
   "line": "tips"
  },
  {
   "w": "slows",
   "s": 73.567,
   "e": 73.967,
   "line": "tips"
  },
  {
   "w": "or",
   "s": 73.967,
   "e": 74.307,
   "line": "tips"
  },
  {
   "w": "fails.",
   "s": 74.307,
   "e": 74.607,
   "line": "tips"
  },
  {
   "w": "Your",
   "s": 75.282,
   "e": 75.402,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 75.402,
   "e": 75.802,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 76.062,
   "e": 76.142,
   "line": "turn"
  },
  {
   "w": "SMS",
   "s": 76.142,
   "e": 76.542,
   "line": "turn"
  },
  {
   "w": "service",
   "s": 76.542,
   "e": 76.942,
   "line": "turn"
  },
  {
   "w": "crashes",
   "s": 76.942,
   "e": 77.422,
   "line": "turn"
  },
  {
   "w": "and",
   "s": 77.422,
   "e": 77.742,
   "line": "turn"
  },
  {
   "w": "gets",
   "s": 77.742,
   "e": 77.922,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 77.922,
   "e": 78.162,
   "line": "turn"
  },
  {
   "w": "same",
   "s": 78.162,
   "e": 78.442,
   "line": "turn"
  },
  {
   "w": "event",
   "s": 78.442,
   "e": 78.642,
   "line": "turn"
  },
  {
   "w": "twice.",
   "s": 78.642,
   "e": 79.222,
   "line": "turn"
  },
  {
   "w": "How",
   "s": 79.682,
   "e": 79.842,
   "line": "turn"
  },
  {
   "w": "do",
   "s": 79.842,
   "e": 79.962,
   "line": "turn"
  },
  {
   "w": "you",
   "s": 79.962,
   "e": 80.062,
   "line": "turn"
  },
  {
   "w": "avoid",
   "s": 80.062,
   "e": 80.322,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 80.322,
   "e": 80.522,
   "line": "turn"
  },
  {
   "w": "second",
   "s": 80.522,
   "e": 80.742,
   "line": "turn"
  },
  {
   "w": "text?",
   "s": 80.742,
   "e": 81.122,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 81.522,
   "e": 81.682,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 81.682,
   "e": 81.862,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 81.862,
   "e": 81.962,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 81.962,
   "e": 82.042,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 82.042,
   "e": 82.302,
   "line": "turn"
  }
 ]
};
