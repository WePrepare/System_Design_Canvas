window.VOICE = {
 "total": 86.373,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook1",
   "start": 0.4,
   "end": 4.861,
   "text": "A colleague abroad types \u201cReady?\u201d It's on your screen almost before they hit Enter."
  },
  {
   "id": "hook2",
   "start": 5.161,
   "end": 7.339,
   "text": "Your app never asked. So how did it know?"
  },
  {
   "id": "ask",
   "start": 7.739,
   "end": 10.769,
   "text": "Your interviewer asks: how do messages show up live?"
  },
  {
   "id": "stat",
   "start": 11.069,
   "end": 17.605,
   "text": "Slack delivers messages across the world in 500 milliseconds, to tens of millions of connected clients."
  },
  {
   "id": "you",
   "start": 18.005,
   "end": 21.034,
   "text": "You say: every few seconds, the app asks, anything new?"
  },
  {
   "id": "break1",
   "start": 21.334,
   "end": 26.2,
   "text": "Sounds fine. Ask every 10 seconds? Messages arrive up to 10 seconds late."
  },
  {
   "id": "break2",
   "start": 26.5,
   "end": 31.151,
   "text": "Every second? Almost every answer is \u201cnothing new\u201d, times millions of clients."
  },
  {
   "id": "longpoll",
   "start": 31.501,
   "end": 37.982,
   "text": "Long-polling: the server holds the request until there's news. But after each message, the app must ask again."
  },
  {
   "id": "name",
   "start": 38.382,
   "end": 43.693,
   "text": "So keep the line open. A WebSocket stays open, and either side can send any time."
  },
  {
   "id": "slack",
   "start": 44.093,
   "end": 49.575,
   "text": "At Slack, every client keeps one WebSocket to a nearby Gateway Server, which tracks your channels."
  },
  {
   "id": "channel",
   "start": 49.925,
   "end": 56.251,
   "text": "Consistent hashing gives each channel one Channel Server. About 16 million channels per host, at peak."
  },
  {
   "id": "send",
   "start": 56.601,
   "end": 63.29,
   "text": "Your colleague hits Enter. The Channel Server pushes it to every subscribed Gateway, then down each open line."
  },
  {
   "id": "cost",
   "start": 63.69,
   "end": 70.431,
   "text": "The cost? All this state lives in memory. Lose a Channel Server, and a replacement is ready in under 20 seconds."
  },
  {
   "id": "tips",
   "start": 70.831,
   "end": 78.314,
   "text": "In your interview: polling or WebSockets, and why. Who holds connections, how messages find them, what happens when one dies."
  },
  {
   "id": "twist",
   "start": 78.714,
   "end": 84.973,
   "text": "Your message is stored. But \u201cuser is typing\u201d never touches the database. Why not? Tell me in the comments."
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
   "w": "colleague",
   "s": 0.5,
   "e": 0.9,
   "line": "hook1"
  },
  {
   "w": "abroad",
   "s": 0.9,
   "e": 1.18,
   "line": "hook1"
  },
  {
   "w": "types",
   "s": 1.18,
   "e": 1.66,
   "line": "hook1"
  },
  {
   "w": "\u201cReady?\u201d",
   "s": 1.66,
   "e": 2.06,
   "line": "hook1"
  },
  {
   "w": "It's",
   "s": 2.06,
   "e": 2.8,
   "line": "hook1"
  },
  {
   "w": "on",
   "s": 2.8,
   "e": 2.9,
   "line": "hook1"
  },
  {
   "w": "your",
   "s": 2.9,
   "e": 3.0,
   "line": "hook1"
  },
  {
   "w": "screen",
   "s": 3.0,
   "e": 3.28,
   "line": "hook1"
  },
  {
   "w": "almost",
   "s": 3.28,
   "e": 3.66,
   "line": "hook1"
  },
  {
   "w": "before",
   "s": 3.66,
   "e": 4.02,
   "line": "hook1"
  },
  {
   "w": "they",
   "s": 4.02,
   "e": 4.22,
   "line": "hook1"
  },
  {
   "w": "hit",
   "s": 4.22,
   "e": 4.36,
   "line": "hook1"
  },
  {
   "w": "Enter.",
   "s": 4.36,
   "e": 4.64,
   "line": "hook1"
  },
  {
   "w": "Your",
   "s": 5.161,
   "e": 5.281,
   "line": "hook2"
  },
  {
   "w": "app",
   "s": 5.281,
   "e": 5.521,
   "line": "hook2"
  },
  {
   "w": "never",
   "s": 5.521,
   "e": 5.741,
   "line": "hook2"
  },
  {
   "w": "asked.",
   "s": 5.741,
   "e": 6.161,
   "line": "hook2"
  },
  {
   "w": "So",
   "s": 6.481,
   "e": 6.561,
   "line": "hook2"
  },
  {
   "w": "how",
   "s": 6.561,
   "e": 6.741,
   "line": "hook2"
  },
  {
   "w": "did",
   "s": 6.741,
   "e": 6.901,
   "line": "hook2"
  },
  {
   "w": "it",
   "s": 6.901,
   "e": 7.001,
   "line": "hook2"
  },
  {
   "w": "know?",
   "s": 7.001,
   "e": 7.141,
   "line": "hook2"
  },
  {
   "w": "Your",
   "s": 7.739,
   "e": 7.859,
   "line": "ask"
  },
  {
   "w": "interviewer",
   "s": 7.859,
   "e": 8.379,
   "line": "ask"
  },
  {
   "w": "asks:",
   "s": 8.379,
   "e": 8.659,
   "line": "ask"
  },
  {
   "w": "how",
   "s": 8.659,
   "e": 9.179,
   "line": "ask"
  },
  {
   "w": "do",
   "s": 9.179,
   "e": 9.339,
   "line": "ask"
  },
  {
   "w": "messages",
   "s": 9.339,
   "e": 9.819,
   "line": "ask"
  },
  {
   "w": "show",
   "s": 9.819,
   "e": 10.099,
   "line": "ask"
  },
  {
   "w": "up",
   "s": 10.099,
   "e": 10.259,
   "line": "ask"
  },
  {
   "w": "live?",
   "s": 10.259,
   "e": 10.499,
   "line": "ask"
  },
  {
   "w": "Slack",
   "s": 11.069,
   "e": 11.309,
   "line": "stat"
  },
  {
   "w": "delivers",
   "s": 11.309,
   "e": 11.869,
   "line": "stat"
  },
  {
   "w": "messages",
   "s": 11.869,
   "e": 12.449,
   "line": "stat"
  },
  {
   "w": "across",
   "s": 12.449,
   "e": 12.809,
   "line": "stat"
  },
  {
   "w": "the",
   "s": 12.809,
   "e": 13.089,
   "line": "stat"
  },
  {
   "w": "world",
   "s": 13.089,
   "e": 13.349,
   "line": "stat"
  },
  {
   "w": "in",
   "s": 13.349,
   "e": 13.589,
   "line": "stat"
  },
  {
   "w": "500",
   "s": 13.589,
   "e": 14.029,
   "line": "stat"
  },
  {
   "w": "milliseconds,",
   "s": 14.029,
   "e": 14.669,
   "line": "stat"
  },
  {
   "w": "to",
   "s": 14.669,
   "e": 15.469,
   "line": "stat"
  },
  {
   "w": "tens",
   "s": 15.469,
   "e": 15.729,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 15.729,
   "e": 15.889,
   "line": "stat"
  },
  {
   "w": "millions",
   "s": 15.889,
   "e": 16.169,
   "line": "stat"
  },
  {
   "w": "of",
   "s": 16.169,
   "e": 16.469,
   "line": "stat"
  },
  {
   "w": "connected",
   "s": 16.469,
   "e": 16.849,
   "line": "stat"
  },
  {
   "w": "clients.",
   "s": 16.849,
   "e": 17.329,
   "line": "stat"
  },
  {
   "w": "You",
   "s": 18.005,
   "e": 18.105,
   "line": "you"
  },
  {
   "w": "say:",
   "s": 18.105,
   "e": 18.325,
   "line": "you"
  },
  {
   "w": "every",
   "s": 18.585,
   "e": 18.805,
   "line": "you"
  },
  {
   "w": "few",
   "s": 18.805,
   "e": 19.005,
   "line": "you"
  },
  {
   "w": "seconds,",
   "s": 19.005,
   "e": 19.285,
   "line": "you"
  },
  {
   "w": "the",
   "s": 19.485,
   "e": 19.535,
   "line": "you"
  },
  {
   "w": "app",
   "s": 19.505,
   "e": 19.725,
   "line": "you"
  },
  {
   "w": "asks,",
   "s": 19.725,
   "e": 20.085,
   "line": "you"
  },
  {
   "w": "anything",
   "s": 20.285,
   "e": 20.505,
   "line": "you"
  },
  {
   "w": "new?",
   "s": 20.505,
   "e": 20.865,
   "line": "you"
  },
  {
   "w": "Sounds",
   "s": 21.334,
   "e": 21.594,
   "line": "break1"
  },
  {
   "w": "fine.",
   "s": 21.594,
   "e": 21.974,
   "line": "break1"
  },
  {
   "w": "Ask",
   "s": 22.354,
   "e": 22.614,
   "line": "break1"
  },
  {
   "w": "every",
   "s": 22.614,
   "e": 22.914,
   "line": "break1"
  },
  {
   "w": "10",
   "s": 22.914,
   "e": 23.174,
   "line": "break1"
  },
  {
   "w": "seconds?",
   "s": 23.174,
   "e": 23.534,
   "line": "break1"
  },
  {
   "w": "Messages",
   "s": 23.974,
   "e": 24.514,
   "line": "break1"
  },
  {
   "w": "arrive",
   "s": 24.514,
   "e": 24.894,
   "line": "break1"
  },
  {
   "w": "up",
   "s": 24.894,
   "e": 25.074,
   "line": "break1"
  },
  {
   "w": "to",
   "s": 25.074,
   "e": 25.214,
   "line": "break1"
  },
  {
   "w": "10",
   "s": 25.214,
   "e": 25.434,
   "line": "break1"
  },
  {
   "w": "seconds",
   "s": 25.434,
   "e": 25.774,
   "line": "break1"
  },
  {
   "w": "late.",
   "s": 25.774,
   "e": 25.994,
   "line": "break1"
  },
  {
   "w": "Every",
   "s": 26.5,
   "e": 26.7,
   "line": "break2"
  },
  {
   "w": "second?",
   "s": 26.7,
   "e": 27.06,
   "line": "break2"
  },
  {
   "w": "Almost",
   "s": 27.54,
   "e": 27.76,
   "line": "break2"
  },
  {
   "w": "every",
   "s": 27.76,
   "e": 28.16,
   "line": "break2"
  },
  {
   "w": "answer",
   "s": 28.16,
   "e": 28.5,
   "line": "break2"
  },
  {
   "w": "is",
   "s": 28.5,
   "e": 28.72,
   "line": "break2"
  },
  {
   "w": "\u201cnothing",
   "s": 28.72,
   "e": 28.98,
   "line": "break2"
  },
  {
   "w": "new\u201d,",
   "s": 28.98,
   "e": 29.64,
   "line": "break2"
  },
  {
   "w": "times",
   "s": 29.72,
   "e": 29.98,
   "line": "break2"
  },
  {
   "w": "millions",
   "s": 29.98,
   "e": 30.28,
   "line": "break2"
  },
  {
   "w": "of",
   "s": 30.28,
   "e": 30.5,
   "line": "break2"
  },
  {
   "w": "clients.",
   "s": 30.5,
   "e": 30.84,
   "line": "break2"
  },
  {
   "w": "Long-polling:",
   "s": 31.501,
   "e": 32.521,
   "line": "longpoll"
  },
  {
   "w": "the",
   "s": 32.521,
   "e": 32.641,
   "line": "longpoll"
  },
  {
   "w": "server",
   "s": 32.641,
   "e": 32.86,
   "line": "longpoll"
  },
  {
   "w": "holds",
   "s": 32.86,
   "e": 33.14,
   "line": "longpoll"
  },
  {
   "w": "the",
   "s": 33.14,
   "e": 33.36,
   "line": "longpoll"
  },
  {
   "w": "request",
   "s": 33.36,
   "e": 33.76,
   "line": "longpoll"
  },
  {
   "w": "until",
   "s": 33.76,
   "e": 34.12,
   "line": "longpoll"
  },
  {
   "w": "there's",
   "s": 34.12,
   "e": 34.44,
   "line": "longpoll"
  },
  {
   "w": "news.",
   "s": 34.44,
   "e": 34.701,
   "line": "longpoll"
  },
  {
   "w": "But",
   "s": 35.26,
   "e": 35.44,
   "line": "longpoll"
  },
  {
   "w": "after",
   "s": 35.44,
   "e": 35.66,
   "line": "longpoll"
  },
  {
   "w": "each",
   "s": 35.66,
   "e": 35.9,
   "line": "longpoll"
  },
  {
   "w": "message,",
   "s": 35.9,
   "e": 36.3,
   "line": "longpoll"
  },
  {
   "w": "the",
   "s": 36.66,
   "e": 36.78,
   "line": "longpoll"
  },
  {
   "w": "app",
   "s": 36.78,
   "e": 36.981,
   "line": "longpoll"
  },
  {
   "w": "must",
   "s": 36.981,
   "e": 37.201,
   "line": "longpoll"
  },
  {
   "w": "ask",
   "s": 37.201,
   "e": 37.481,
   "line": "longpoll"
  },
  {
   "w": "again.",
   "s": 37.481,
   "e": 37.76,
   "line": "longpoll"
  },
  {
   "w": "So",
   "s": 38.382,
   "e": 38.542,
   "line": "name"
  },
  {
   "w": "keep",
   "s": 38.542,
   "e": 38.742,
   "line": "name"
  },
  {
   "w": "the",
   "s": 38.742,
   "e": 38.922,
   "line": "name"
  },
  {
   "w": "line",
   "s": 38.922,
   "e": 39.162,
   "line": "name"
  },
  {
   "w": "open.",
   "s": 39.162,
   "e": 39.542,
   "line": "name"
  },
  {
   "w": "A",
   "s": 40.182,
   "e": 40.262,
   "line": "name"
  },
  {
   "w": "WebSocket",
   "s": 40.262,
   "e": 40.802,
   "line": "name"
  },
  {
   "w": "stays",
   "s": 40.802,
   "e": 41.062,
   "line": "name"
  },
  {
   "w": "open,",
   "s": 41.062,
   "e": 41.462,
   "line": "name"
  },
  {
   "w": "and",
   "s": 41.802,
   "e": 41.962,
   "line": "name"
  },
  {
   "w": "either",
   "s": 41.962,
   "e": 42.182,
   "line": "name"
  },
  {
   "w": "side",
   "s": 42.182,
   "e": 42.542,
   "line": "name"
  },
  {
   "w": "can",
   "s": 42.542,
   "e": 42.802,
   "line": "name"
  },
  {
   "w": "send",
   "s": 42.802,
   "e": 43.002,
   "line": "name"
  },
  {
   "w": "any",
   "s": 43.002,
   "e": 43.202,
   "line": "name"
  },
  {
   "w": "time.",
   "s": 43.202,
   "e": 43.482,
   "line": "name"
  },
  {
   "w": "At",
   "s": 44.093,
   "e": 44.213,
   "line": "slack"
  },
  {
   "w": "Slack,",
   "s": 44.213,
   "e": 44.453,
   "line": "slack"
  },
  {
   "w": "every",
   "s": 44.793,
   "e": 44.993,
   "line": "slack"
  },
  {
   "w": "client",
   "s": 44.993,
   "e": 45.353,
   "line": "slack"
  },
  {
   "w": "keeps",
   "s": 45.353,
   "e": 45.613,
   "line": "slack"
  },
  {
   "w": "one",
   "s": 45.613,
   "e": 45.893,
   "line": "slack"
  },
  {
   "w": "WebSocket",
   "s": 45.893,
   "e": 46.393,
   "line": "slack"
  },
  {
   "w": "to",
   "s": 46.393,
   "e": 46.633,
   "line": "slack"
  },
  {
   "w": "a",
   "s": 46.633,
   "e": 46.773,
   "line": "slack"
  },
  {
   "w": "nearby",
   "s": 46.773,
   "e": 47.013,
   "line": "slack"
  },
  {
   "w": "Gateway",
   "s": 47.013,
   "e": 47.453,
   "line": "slack"
  },
  {
   "w": "Server,",
   "s": 47.453,
   "e": 47.873,
   "line": "slack"
  },
  {
   "w": "which",
   "s": 48.213,
   "e": 48.433,
   "line": "slack"
  },
  {
   "w": "tracks",
   "s": 48.433,
   "e": 48.813,
   "line": "slack"
  },
  {
   "w": "your",
   "s": 48.813,
   "e": 48.933,
   "line": "slack"
  },
  {
   "w": "channels.",
   "s": 48.933,
   "e": 49.253,
   "line": "slack"
  },
  {
   "w": "Consistent",
   "s": 49.925,
   "e": 50.385,
   "line": "channel"
  },
  {
   "w": "hashing",
   "s": 50.385,
   "e": 50.905,
   "line": "channel"
  },
  {
   "w": "gives",
   "s": 50.905,
   "e": 51.225,
   "line": "channel"
  },
  {
   "w": "each",
   "s": 51.225,
   "e": 51.445,
   "line": "channel"
  },
  {
   "w": "channel",
   "s": 51.445,
   "e": 51.785,
   "line": "channel"
  },
  {
   "w": "one",
   "s": 51.785,
   "e": 52.025,
   "line": "channel"
  },
  {
   "w": "Channel",
   "s": 52.025,
   "e": 52.385,
   "line": "channel"
  },
  {
   "w": "Server.",
   "s": 52.385,
   "e": 52.765,
   "line": "channel"
  },
  {
   "w": "About",
   "s": 53.345,
   "e": 53.565,
   "line": "channel"
  },
  {
   "w": "16",
   "s": 53.565,
   "e": 54.045,
   "line": "channel"
  },
  {
   "w": "million",
   "s": 54.045,
   "e": 54.385,
   "line": "channel"
  },
  {
   "w": "channels",
   "s": 54.385,
   "e": 54.865,
   "line": "channel"
  },
  {
   "w": "per",
   "s": 54.865,
   "e": 55.125,
   "line": "channel"
  },
  {
   "w": "host,",
   "s": 55.125,
   "e": 55.505,
   "line": "channel"
  },
  {
   "w": "at",
   "s": 55.585,
   "e": 55.805,
   "line": "channel"
  },
  {
   "w": "peak.",
   "s": 55.805,
   "e": 56.025,
   "line": "channel"
  },
  {
   "w": "Your",
   "s": 56.601,
   "e": 56.721,
   "line": "send"
  },
  {
   "w": "colleague",
   "s": 56.721,
   "e": 57.161,
   "line": "send"
  },
  {
   "w": "hits",
   "s": 57.161,
   "e": 57.501,
   "line": "send"
  },
  {
   "w": "Enter.",
   "s": 57.501,
   "e": 57.821,
   "line": "send"
  },
  {
   "w": "The",
   "s": 58.401,
   "e": 58.521,
   "line": "send"
  },
  {
   "w": "Channel",
   "s": 58.521,
   "e": 58.821,
   "line": "send"
  },
  {
   "w": "Server",
   "s": 58.821,
   "e": 59.181,
   "line": "send"
  },
  {
   "w": "pushes",
   "s": 59.181,
   "e": 59.541,
   "line": "send"
  },
  {
   "w": "it",
   "s": 59.541,
   "e": 59.781,
   "line": "send"
  },
  {
   "w": "to",
   "s": 59.781,
   "e": 59.941,
   "line": "send"
  },
  {
   "w": "every",
   "s": 59.941,
   "e": 60.201,
   "line": "send"
  },
  {
   "w": "subscribed",
   "s": 60.201,
   "e": 60.641,
   "line": "send"
  },
  {
   "w": "Gateway,",
   "s": 60.641,
   "e": 61.121,
   "line": "send"
  },
  {
   "w": "then",
   "s": 61.121,
   "e": 61.861,
   "line": "send"
  },
  {
   "w": "down",
   "s": 61.861,
   "e": 62.101,
   "line": "send"
  },
  {
   "w": "each",
   "s": 62.101,
   "e": 62.421,
   "line": "send"
  },
  {
   "w": "open",
   "s": 62.421,
   "e": 62.761,
   "line": "send"
  },
  {
   "w": "line.",
   "s": 62.761,
   "e": 63.101,
   "line": "send"
  },
  {
   "w": "The",
   "s": 63.69,
   "e": 63.77,
   "line": "cost"
  },
  {
   "w": "cost?",
   "s": 63.77,
   "e": 64.11,
   "line": "cost"
  },
  {
   "w": "All",
   "s": 64.41,
   "e": 64.59,
   "line": "cost"
  },
  {
   "w": "this",
   "s": 64.59,
   "e": 64.77,
   "line": "cost"
  },
  {
   "w": "state",
   "s": 64.77,
   "e": 65.03,
   "line": "cost"
  },
  {
   "w": "lives",
   "s": 65.03,
   "e": 65.33,
   "line": "cost"
  },
  {
   "w": "in",
   "s": 65.33,
   "e": 65.51,
   "line": "cost"
  },
  {
   "w": "memory.",
   "s": 65.51,
   "e": 65.81,
   "line": "cost"
  },
  {
   "w": "Lose",
   "s": 66.25,
   "e": 66.69,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 66.69,
   "e": 66.79,
   "line": "cost"
  },
  {
   "w": "Channel",
   "s": 66.79,
   "e": 67.03,
   "line": "cost"
  },
  {
   "w": "Server,",
   "s": 67.03,
   "e": 67.39,
   "line": "cost"
  },
  {
   "w": "and",
   "s": 67.75,
   "e": 67.87,
   "line": "cost"
  },
  {
   "w": "a",
   "s": 67.87,
   "e": 67.95,
   "line": "cost"
  },
  {
   "w": "replacement",
   "s": 67.95,
   "e": 68.33,
   "line": "cost"
  },
  {
   "w": "is",
   "s": 68.33,
   "e": 68.73,
   "line": "cost"
  },
  {
   "w": "ready",
   "s": 68.73,
   "e": 68.99,
   "line": "cost"
  },
  {
   "w": "in",
   "s": 68.99,
   "e": 69.29,
   "line": "cost"
  },
  {
   "w": "under",
   "s": 69.29,
   "e": 69.49,
   "line": "cost"
  },
  {
   "w": "20",
   "s": 69.49,
   "e": 69.83,
   "line": "cost"
  },
  {
   "w": "seconds.",
   "s": 69.83,
   "e": 70.13,
   "line": "cost"
  },
  {
   "w": "In",
   "s": 70.831,
   "e": 70.951,
   "line": "tips"
  },
  {
   "w": "your",
   "s": 70.951,
   "e": 71.051,
   "line": "tips"
  },
  {
   "w": "interview:",
   "s": 71.051,
   "e": 71.431,
   "line": "tips"
  },
  {
   "w": "polling",
   "s": 71.751,
   "e": 72.091,
   "line": "tips"
  },
  {
   "w": "or",
   "s": 72.091,
   "e": 72.371,
   "line": "tips"
  },
  {
   "w": "WebSockets,",
   "s": 72.371,
   "e": 73.111,
   "line": "tips"
  },
  {
   "w": "and",
   "s": 73.211,
   "e": 73.311,
   "line": "tips"
  },
  {
   "w": "why.",
   "s": 73.311,
   "e": 73.571,
   "line": "tips"
  },
  {
   "w": "Who",
   "s": 74.111,
   "e": 74.331,
   "line": "tips"
  },
  {
   "w": "holds",
   "s": 74.331,
   "e": 74.591,
   "line": "tips"
  },
  {
   "w": "connections,",
   "s": 74.591,
   "e": 75.071,
   "line": "tips"
  },
  {
   "w": "how",
   "s": 75.431,
   "e": 75.531,
   "line": "tips"
  },
  {
   "w": "messages",
   "s": 75.531,
   "e": 75.931,
   "line": "tips"
  },
  {
   "w": "find",
   "s": 75.931,
   "e": 76.331,
   "line": "tips"
  },
  {
   "w": "them,",
   "s": 76.331,
   "e": 76.531,
   "line": "tips"
  },
  {
   "w": "what",
   "s": 76.771,
   "e": 76.911,
   "line": "tips"
  },
  {
   "w": "happens",
   "s": 76.911,
   "e": 77.251,
   "line": "tips"
  },
  {
   "w": "when",
   "s": 77.251,
   "e": 77.491,
   "line": "tips"
  },
  {
   "w": "one",
   "s": 77.491,
   "e": 77.671,
   "line": "tips"
  },
  {
   "w": "dies.",
   "s": 77.671,
   "e": 77.971,
   "line": "tips"
  },
  {
   "w": "Your",
   "s": 78.714,
   "e": 78.834,
   "line": "twist"
  },
  {
   "w": "message",
   "s": 78.834,
   "e": 79.114,
   "line": "twist"
  },
  {
   "w": "is",
   "s": 79.114,
   "e": 79.374,
   "line": "twist"
  },
  {
   "w": "stored.",
   "s": 79.374,
   "e": 79.714,
   "line": "twist"
  },
  {
   "w": "But",
   "s": 80.154,
   "e": 80.254,
   "line": "twist"
  },
  {
   "w": "\u201cuser",
   "s": 80.254,
   "e": 80.534,
   "line": "twist"
  },
  {
   "w": "is",
   "s": 80.534,
   "e": 80.754,
   "line": "twist"
  },
  {
   "w": "typing\u201d",
   "s": 80.754,
   "e": 81.314,
   "line": "twist"
  },
  {
   "w": "never",
   "s": 81.314,
   "e": 81.514,
   "line": "twist"
  },
  {
   "w": "touches",
   "s": 81.514,
   "e": 81.994,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 81.994,
   "e": 82.134,
   "line": "twist"
  },
  {
   "w": "database.",
   "s": 82.134,
   "e": 82.474,
   "line": "twist"
  },
  {
   "w": "Why",
   "s": 83.054,
   "e": 83.274,
   "line": "twist"
  },
  {
   "w": "not?",
   "s": 83.274,
   "e": 83.494,
   "line": "twist"
  },
  {
   "w": "Tell",
   "s": 83.854,
   "e": 84.034,
   "line": "twist"
  },
  {
   "w": "me",
   "s": 84.034,
   "e": 84.194,
   "line": "twist"
  },
  {
   "w": "in",
   "s": 84.194,
   "e": 84.294,
   "line": "twist"
  },
  {
   "w": "the",
   "s": 84.294,
   "e": 84.374,
   "line": "twist"
  },
  {
   "w": "comments.",
   "s": 84.374,
   "e": 84.634,
   "line": "twist"
  }
 ]
};
