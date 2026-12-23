window.VOICE = {
 "total": 88.857,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 3.658,
   "text": "The interviewer asks: design a messaging app like WhatsApp."
  },
  {
   "id": "plan",
   "start": 3.908,
   "end": 6.691,
   "text": "Here's a full answer, phase by phase, on the clock."
  },
  {
   "id": "clar",
   "start": 6.941,
   "end": 11.72,
   "text": "Clarify: one-to-one chats, groups, offline delivery, receipts, media, and order."
  },
  {
   "id": "est1",
   "start": 11.97,
   "end": 18.156,
   "text": "Estimate, with WhatsApp's 2014 numbers: nineteen billion messages in a day, forty billion out."
  },
  {
   "id": "est2",
   "start": 18.406,
   "end": 23.584,
   "text": "On average, about two hundred twenty thousand a second in, four hundred sixty thousand out."
  },
  {
   "id": "conn",
   "start": 23.834,
   "end": 28.758,
   "text": "Connections size the chat servers: a hundred and forty-seven million, open at once."
  },
  {
   "id": "dsgn",
   "start": 29.008,
   "end": 34.448,
   "text": "Design: each phone holds a persistent connection to a chat server. A session map tracks which."
  },
  {
   "id": "send",
   "start": 34.698,
   "end": 39.051,
   "text": "Recipient online? Forward the message. Offline? Store it, and send a push."
  },
  {
   "id": "rest",
   "start": 39.301,
   "end": 43.097,
   "text": "Then groups, media, and a message ID for order and duplicates."
  },
  {
   "id": "scale",
   "start": 43.347,
   "end": 49.588,
   "text": "Scale: ten times the traffic. At about a million connections each, that's around fifteen hundred chat servers."
  },
  {
   "id": "bott",
   "start": 49.838,
   "end": 58.636,
   "text": "The bottleneck WhatsApp named: writing to offline mailboxes. Most messages are picked up quickly, so a write-back cache can absorb overloads."
  },
  {
   "id": "fail",
   "start": 58.886,
   "end": 65.668,
   "text": "Failures: a chat server dies. Its users reconnect elsewhere and resend with the same ID, so nothing doubles."
  },
  {
   "id": "trade",
   "start": 65.918,
   "end": 72.498,
   "text": "Say the trade-off out loud: millions of connections make servers stateful, and failures cause reconnection storms."
  },
  {
   "id": "intv",
   "start": 72.748,
   "end": 80.187,
   "text": "In your interview: connections size the chat tier. A session map routes. Offline storage and push catch absent users."
  },
  {
   "id": "turn",
   "start": 80.437,
   "end": 87.457,
   "text": "Your turn: one message, a group of a few hundred, most of them offline. What gets stored, and where? Tell me in the comments."
  }
 ],
 "words": [
  {
   "w": "The",
   "s": 0.4,
   "e": 0.5,
   "line": "hook"
  },
  {
   "w": "interviewer",
   "s": 0.5,
   "e": 1.02,
   "line": "hook"
  },
  {
   "w": "asks:",
   "s": 1.02,
   "e": 1.32,
   "line": "hook"
  },
  {
   "w": "design",
   "s": 1.32,
   "e": 2.02,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 2.02,
   "e": 2.2,
   "line": "hook"
  },
  {
   "w": "messaging",
   "s": 2.2,
   "e": 2.52,
   "line": "hook"
  },
  {
   "w": "app",
   "s": 2.52,
   "e": 2.84,
   "line": "hook"
  },
  {
   "w": "like",
   "s": 2.84,
   "e": 3.06,
   "line": "hook"
  },
  {
   "w": "WhatsApp.",
   "s": 3.06,
   "e": 3.3,
   "line": "hook"
  },
  {
   "w": "Here's",
   "s": 3.908,
   "e": 4.148,
   "line": "plan"
  },
  {
   "w": "a",
   "s": 4.148,
   "e": 4.228,
   "line": "plan"
  },
  {
   "w": "full",
   "s": 4.228,
   "e": 4.348,
   "line": "plan"
  },
  {
   "w": "answer,",
   "s": 4.348,
   "e": 4.688,
   "line": "plan"
  },
  {
   "w": "phase",
   "s": 5.108,
   "e": 5.288,
   "line": "plan"
  },
  {
   "w": "by",
   "s": 5.288,
   "e": 5.528,
   "line": "plan"
  },
  {
   "w": "phase,",
   "s": 5.528,
   "e": 5.848,
   "line": "plan"
  },
  {
   "w": "on",
   "s": 6.028,
   "e": 6.128,
   "line": "plan"
  },
  {
   "w": "the",
   "s": 6.128,
   "e": 6.228,
   "line": "plan"
  },
  {
   "w": "clock.",
   "s": 6.228,
   "e": 6.428,
   "line": "plan"
  },
  {
   "w": "Clarify:",
   "s": 6.941,
   "e": 7.461,
   "line": "clar"
  },
  {
   "w": "one-to-one",
   "s": 7.461,
   "e": 8.201,
   "line": "clar"
  },
  {
   "w": "chats,",
   "s": 8.201,
   "e": 8.441,
   "line": "clar"
  },
  {
   "w": "groups,",
   "s": 8.761,
   "e": 9.021,
   "line": "clar"
  },
  {
   "w": "offline",
   "s": 9.261,
   "e": 9.601,
   "line": "clar"
  },
  {
   "w": "delivery,",
   "s": 9.601,
   "e": 10.021,
   "line": "clar"
  },
  {
   "w": "receipts,",
   "s": 10.341,
   "e": 10.681,
   "line": "clar"
  },
  {
   "w": "media,",
   "s": 10.781,
   "e": 11.081,
   "line": "clar"
  },
  {
   "w": "and",
   "s": 11.221,
   "e": 11.301,
   "line": "clar"
  },
  {
   "w": "order.",
   "s": 11.301,
   "e": 11.501,
   "line": "clar"
  },
  {
   "w": "Estimate,",
   "s": 11.97,
   "e": 12.39,
   "line": "est1"
  },
  {
   "w": "with",
   "s": 12.55,
   "e": 12.61,
   "line": "est1"
  },
  {
   "w": "WhatsApp's",
   "s": 12.61,
   "e": 13.15,
   "line": "est1"
  },
  {
   "w": "2014",
   "s": 13.15,
   "e": 13.61,
   "line": "est1"
  },
  {
   "w": "numbers:",
   "s": 13.61,
   "e": 14.21,
   "line": "est1"
  },
  {
   "w": "nineteen",
   "s": 14.87,
   "e": 15.11,
   "line": "est1"
  },
  {
   "w": "billion",
   "s": 15.11,
   "e": 15.65,
   "line": "est1"
  },
  {
   "w": "messages",
   "s": 15.65,
   "e": 16.13,
   "line": "est1"
  },
  {
   "w": "in",
   "s": 16.13,
   "e": 16.39,
   "line": "est1"
  },
  {
   "w": "a",
   "s": 16.39,
   "e": 16.49,
   "line": "est1"
  },
  {
   "w": "day,",
   "s": 16.49,
   "e": 16.71,
   "line": "est1"
  },
  {
   "w": "forty",
   "s": 17.05,
   "e": 17.29,
   "line": "est1"
  },
  {
   "w": "billion",
   "s": 17.29,
   "e": 17.71,
   "line": "est1"
  },
  {
   "w": "out.",
   "s": 17.71,
   "e": 17.97,
   "line": "est1"
  },
  {
   "w": "On",
   "s": 18.406,
   "e": 18.546,
   "line": "est2"
  },
  {
   "w": "average,",
   "s": 18.546,
   "e": 18.906,
   "line": "est2"
  },
  {
   "w": "about",
   "s": 19.246,
   "e": 19.426,
   "line": "est2"
  },
  {
   "w": "two",
   "s": 19.426,
   "e": 19.706,
   "line": "est2"
  },
  {
   "w": "hundred",
   "s": 19.706,
   "e": 19.986,
   "line": "est2"
  },
  {
   "w": "twenty",
   "s": 19.986,
   "e": 20.306,
   "line": "est2"
  },
  {
   "w": "thousand",
   "s": 20.306,
   "e": 20.726,
   "line": "est2"
  },
  {
   "w": "a",
   "s": 20.726,
   "e": 20.806,
   "line": "est2"
  },
  {
   "w": "second",
   "s": 20.806,
   "e": 21.106,
   "line": "est2"
  },
  {
   "w": "in,",
   "s": 21.106,
   "e": 21.366,
   "line": "est2"
  },
  {
   "w": "four",
   "s": 21.826,
   "e": 21.986,
   "line": "est2"
  },
  {
   "w": "hundred",
   "s": 21.986,
   "e": 22.306,
   "line": "est2"
  },
  {
   "w": "sixty",
   "s": 22.306,
   "e": 22.606,
   "line": "est2"
  },
  {
   "w": "thousand",
   "s": 22.606,
   "e": 23.186,
   "line": "est2"
  },
  {
   "w": "out.",
   "s": 23.186,
   "e": 23.366,
   "line": "est2"
  },
  {
   "w": "Connections",
   "s": 23.834,
   "e": 24.394,
   "line": "conn"
  },
  {
   "w": "size",
   "s": 24.394,
   "e": 24.674,
   "line": "conn"
  },
  {
   "w": "the",
   "s": 24.674,
   "e": 24.934,
   "line": "conn"
  },
  {
   "w": "chat",
   "s": 24.934,
   "e": 25.154,
   "line": "conn"
  },
  {
   "w": "servers:",
   "s": 25.154,
   "e": 25.554,
   "line": "conn"
  },
  {
   "w": "a",
   "s": 25.934,
   "e": 26.194,
   "line": "conn"
  },
  {
   "w": "hundred",
   "s": 26.194,
   "e": 26.474,
   "line": "conn"
  },
  {
   "w": "and",
   "s": 26.474,
   "e": 26.654,
   "line": "conn"
  },
  {
   "w": "forty-seven",
   "s": 26.654,
   "e": 27.214,
   "line": "conn"
  },
  {
   "w": "million,",
   "s": 27.214,
   "e": 27.554,
   "line": "conn"
  },
  {
   "w": "open",
   "s": 27.894,
   "e": 28.114,
   "line": "conn"
  },
  {
   "w": "at",
   "s": 28.114,
   "e": 28.274,
   "line": "conn"
  },
  {
   "w": "once.",
   "s": 28.274,
   "e": 28.474,
   "line": "conn"
  },
  {
   "w": "Design:",
   "s": 29.008,
   "e": 29.288,
   "line": "dsgn"
  },
  {
   "w": "each",
   "s": 29.688,
   "e": 29.908,
   "line": "dsgn"
  },
  {
   "w": "phone",
   "s": 29.908,
   "e": 30.188,
   "line": "dsgn"
  },
  {
   "w": "holds",
   "s": 30.188,
   "e": 30.508,
   "line": "dsgn"
  },
  {
   "w": "a",
   "s": 30.508,
   "e": 30.628,
   "line": "dsgn"
  },
  {
   "w": "persistent",
   "s": 30.628,
   "e": 30.988,
   "line": "dsgn"
  },
  {
   "w": "connection",
   "s": 30.988,
   "e": 31.308,
   "line": "dsgn"
  },
  {
   "w": "to",
   "s": 31.308,
   "e": 31.668,
   "line": "dsgn"
  },
  {
   "w": "a",
   "s": 31.668,
   "e": 31.828,
   "line": "dsgn"
  },
  {
   "w": "chat",
   "s": 31.828,
   "e": 31.988,
   "line": "dsgn"
  },
  {
   "w": "server.",
   "s": 31.988,
   "e": 32.348,
   "line": "dsgn"
  },
  {
   "w": "A",
   "s": 32.888,
   "e": 33.008,
   "line": "dsgn"
  },
  {
   "w": "session",
   "s": 33.008,
   "e": 33.288,
   "line": "dsgn"
  },
  {
   "w": "map",
   "s": 33.288,
   "e": 33.548,
   "line": "dsgn"
  },
  {
   "w": "tracks",
   "s": 33.548,
   "e": 33.968,
   "line": "dsgn"
  },
  {
   "w": "which.",
   "s": 33.968,
   "e": 34.148,
   "line": "dsgn"
  },
  {
   "w": "Recipient",
   "s": 34.698,
   "e": 35.118,
   "line": "send"
  },
  {
   "w": "online?",
   "s": 35.118,
   "e": 35.418,
   "line": "send"
  },
  {
   "w": "Forward",
   "s": 35.858,
   "e": 36.018,
   "line": "send"
  },
  {
   "w": "the",
   "s": 36.018,
   "e": 36.218,
   "line": "send"
  },
  {
   "w": "message.",
   "s": 36.218,
   "e": 36.518,
   "line": "send"
  },
  {
   "w": "Offline?",
   "s": 36.978,
   "e": 37.458,
   "line": "send"
  },
  {
   "w": "Store",
   "s": 37.718,
   "e": 37.978,
   "line": "send"
  },
  {
   "w": "it,",
   "s": 37.978,
   "e": 38.158,
   "line": "send"
  },
  {
   "w": "and",
   "s": 38.258,
   "e": 38.318,
   "line": "send"
  },
  {
   "w": "send",
   "s": 38.318,
   "e": 38.498,
   "line": "send"
  },
  {
   "w": "a",
   "s": 38.498,
   "e": 38.598,
   "line": "send"
  },
  {
   "w": "push.",
   "s": 38.598,
   "e": 38.778,
   "line": "send"
  },
  {
   "w": "Then",
   "s": 39.301,
   "e": 39.441,
   "line": "rest"
  },
  {
   "w": "groups,",
   "s": 39.441,
   "e": 39.761,
   "line": "rest"
  },
  {
   "w": "media,",
   "s": 40.061,
   "e": 40.341,
   "line": "rest"
  },
  {
   "w": "and",
   "s": 40.761,
   "e": 40.901,
   "line": "rest"
  },
  {
   "w": "a",
   "s": 40.901,
   "e": 41.001,
   "line": "rest"
  },
  {
   "w": "message",
   "s": 41.001,
   "e": 41.221,
   "line": "rest"
  },
  {
   "w": "ID",
   "s": 41.221,
   "e": 41.601,
   "line": "rest"
  },
  {
   "w": "for",
   "s": 41.601,
   "e": 41.881,
   "line": "rest"
  },
  {
   "w": "order",
   "s": 41.881,
   "e": 42.181,
   "line": "rest"
  },
  {
   "w": "and",
   "s": 42.181,
   "e": 42.321,
   "line": "rest"
  },
  {
   "w": "duplicates.",
   "s": 42.321,
   "e": 42.921,
   "line": "rest"
  },
  {
   "w": "Scale:",
   "s": 43.347,
   "e": 43.707,
   "line": "scale"
  },
  {
   "w": "ten",
   "s": 43.707,
   "e": 44.087,
   "line": "scale"
  },
  {
   "w": "times",
   "s": 44.087,
   "e": 44.447,
   "line": "scale"
  },
  {
   "w": "the",
   "s": 44.447,
   "e": 44.607,
   "line": "scale"
  },
  {
   "w": "traffic.",
   "s": 44.607,
   "e": 44.967,
   "line": "scale"
  },
  {
   "w": "At",
   "s": 45.507,
   "e": 45.687,
   "line": "scale"
  },
  {
   "w": "about",
   "s": 45.687,
   "e": 45.847,
   "line": "scale"
  },
  {
   "w": "a",
   "s": 45.847,
   "e": 45.967,
   "line": "scale"
  },
  {
   "w": "million",
   "s": 45.967,
   "e": 46.267,
   "line": "scale"
  },
  {
   "w": "connections",
   "s": 46.267,
   "e": 46.787,
   "line": "scale"
  },
  {
   "w": "each,",
   "s": 46.787,
   "e": 47.167,
   "line": "scale"
  },
  {
   "w": "that's",
   "s": 47.567,
   "e": 47.807,
   "line": "scale"
  },
  {
   "w": "around",
   "s": 47.807,
   "e": 47.967,
   "line": "scale"
  },
  {
   "w": "fifteen",
   "s": 47.967,
   "e": 48.267,
   "line": "scale"
  },
  {
   "w": "hundred",
   "s": 48.267,
   "e": 48.667,
   "line": "scale"
  },
  {
   "w": "chat",
   "s": 48.667,
   "e": 48.927,
   "line": "scale"
  },
  {
   "w": "servers.",
   "s": 48.927,
   "e": 49.327,
   "line": "scale"
  },
  {
   "w": "The",
   "s": 49.838,
   "e": 49.938,
   "line": "bott"
  },
  {
   "w": "bottleneck",
   "s": 49.938,
   "e": 50.518,
   "line": "bott"
  },
  {
   "w": "WhatsApp",
   "s": 50.518,
   "e": 50.738,
   "line": "bott"
  },
  {
   "w": "named:",
   "s": 50.738,
   "e": 51.218,
   "line": "bott"
  },
  {
   "w": "writing",
   "s": 51.638,
   "e": 51.958,
   "line": "bott"
  },
  {
   "w": "to",
   "s": 51.958,
   "e": 52.198,
   "line": "bott"
  },
  {
   "w": "offline",
   "s": 52.198,
   "e": 52.658,
   "line": "bott"
  },
  {
   "w": "mailboxes.",
   "s": 52.658,
   "e": 53.518,
   "line": "bott"
  },
  {
   "w": "Most",
   "s": 54.038,
   "e": 54.238,
   "line": "bott"
  },
  {
   "w": "messages",
   "s": 54.238,
   "e": 54.718,
   "line": "bott"
  },
  {
   "w": "are",
   "s": 54.718,
   "e": 54.998,
   "line": "bott"
  },
  {
   "w": "picked",
   "s": 54.998,
   "e": 55.218,
   "line": "bott"
  },
  {
   "w": "up",
   "s": 55.218,
   "e": 55.398,
   "line": "bott"
  },
  {
   "w": "quickly,",
   "s": 55.398,
   "e": 55.738,
   "line": "bott"
  },
  {
   "w": "so",
   "s": 56.118,
   "e": 56.278,
   "line": "bott"
  },
  {
   "w": "a",
   "s": 56.278,
   "e": 56.418,
   "line": "bott"
  },
  {
   "w": "write-back",
   "s": 56.418,
   "e": 56.858,
   "line": "bott"
  },
  {
   "w": "cache",
   "s": 56.858,
   "e": 57.318,
   "line": "bott"
  },
  {
   "w": "can",
   "s": 57.318,
   "e": 57.498,
   "line": "bott"
  },
  {
   "w": "absorb",
   "s": 57.498,
   "e": 57.798,
   "line": "bott"
  },
  {
   "w": "overloads.",
   "s": 57.798,
   "e": 58.538,
   "line": "bott"
  },
  {
   "w": "Failures:",
   "s": 58.886,
   "e": 59.386,
   "line": "fail"
  },
  {
   "w": "a",
   "s": 59.586,
   "e": 59.686,
   "line": "fail"
  },
  {
   "w": "chat",
   "s": 59.686,
   "e": 59.906,
   "line": "fail"
  },
  {
   "w": "server",
   "s": 59.906,
   "e": 60.226,
   "line": "fail"
  },
  {
   "w": "dies.",
   "s": 60.226,
   "e": 60.526,
   "line": "fail"
  },
  {
   "w": "Its",
   "s": 61.206,
   "e": 61.326,
   "line": "fail"
  },
  {
   "w": "users",
   "s": 61.326,
   "e": 61.646,
   "line": "fail"
  },
  {
   "w": "reconnect",
   "s": 61.646,
   "e": 62.066,
   "line": "fail"
  },
  {
   "w": "elsewhere",
   "s": 62.066,
   "e": 62.606,
   "line": "fail"
  },
  {
   "w": "and",
   "s": 62.606,
   "e": 62.946,
   "line": "fail"
  },
  {
   "w": "resend",
   "s": 62.946,
   "e": 63.326,
   "line": "fail"
  },
  {
   "w": "with",
   "s": 63.326,
   "e": 63.466,
   "line": "fail"
  },
  {
   "w": "the",
   "s": 63.466,
   "e": 63.586,
   "line": "fail"
  },
  {
   "w": "same",
   "s": 63.586,
   "e": 63.826,
   "line": "fail"
  },
  {
   "w": "ID,",
   "s": 63.826,
   "e": 64.206,
   "line": "fail"
  },
  {
   "w": "so",
   "s": 64.586,
   "e": 64.746,
   "line": "fail"
  },
  {
   "w": "nothing",
   "s": 64.746,
   "e": 65.006,
   "line": "fail"
  },
  {
   "w": "doubles.",
   "s": 65.006,
   "e": 65.346,
   "line": "fail"
  },
  {
   "w": "Say",
   "s": 65.918,
   "e": 66.058,
   "line": "trade"
  },
  {
   "w": "the",
   "s": 66.058,
   "e": 66.178,
   "line": "trade"
  },
  {
   "w": "trade-off",
   "s": 66.178,
   "e": 66.558,
   "line": "trade"
  },
  {
   "w": "out",
   "s": 66.558,
   "e": 66.818,
   "line": "trade"
  },
  {
   "w": "loud:",
   "s": 66.818,
   "e": 67.098,
   "line": "trade"
  },
  {
   "w": "millions",
   "s": 67.678,
   "e": 68.098,
   "line": "trade"
  },
  {
   "w": "of",
   "s": 68.098,
   "e": 68.218,
   "line": "trade"
  },
  {
   "w": "connections",
   "s": 68.218,
   "e": 68.638,
   "line": "trade"
  },
  {
   "w": "make",
   "s": 68.638,
   "e": 69.018,
   "line": "trade"
  },
  {
   "w": "servers",
   "s": 69.018,
   "e": 69.438,
   "line": "trade"
  },
  {
   "w": "stateful,",
   "s": 69.438,
   "e": 70.038,
   "line": "trade"
  },
  {
   "w": "and",
   "s": 70.258,
   "e": 70.478,
   "line": "trade"
  },
  {
   "w": "failures",
   "s": 70.478,
   "e": 70.818,
   "line": "trade"
  },
  {
   "w": "cause",
   "s": 70.818,
   "e": 71.198,
   "line": "trade"
  },
  {
   "w": "reconnection",
   "s": 71.198,
   "e": 71.898,
   "line": "trade"
  },
  {
   "w": "storms.",
   "s": 71.898,
   "e": 72.118,
   "line": "trade"
  },
  {
   "w": "In",
   "s": 72.748,
   "e": 72.848,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 72.848,
   "e": 72.968,
   "line": "intv"
  },
  {
   "w": "interview:",
   "s": 72.968,
   "e": 73.348,
   "line": "intv"
  },
  {
   "w": "connections",
   "s": 73.648,
   "e": 74.008,
   "line": "intv"
  },
  {
   "w": "size",
   "s": 74.008,
   "e": 74.488,
   "line": "intv"
  },
  {
   "w": "the",
   "s": 74.488,
   "e": 74.728,
   "line": "intv"
  },
  {
   "w": "chat",
   "s": 74.728,
   "e": 74.928,
   "line": "intv"
  },
  {
   "w": "tier.",
   "s": 74.928,
   "e": 75.208,
   "line": "intv"
  },
  {
   "w": "A",
   "s": 75.668,
   "e": 75.808,
   "line": "intv"
  },
  {
   "w": "session",
   "s": 75.808,
   "e": 76.088,
   "line": "intv"
  },
  {
   "w": "map",
   "s": 76.088,
   "e": 76.408,
   "line": "intv"
  },
  {
   "w": "routes.",
   "s": 76.408,
   "e": 76.768,
   "line": "intv"
  },
  {
   "w": "Offline",
   "s": 77.268,
   "e": 77.768,
   "line": "intv"
  },
  {
   "w": "storage",
   "s": 77.768,
   "e": 78.148,
   "line": "intv"
  },
  {
   "w": "and",
   "s": 78.148,
   "e": 78.468,
   "line": "intv"
  },
  {
   "w": "push",
   "s": 78.468,
   "e": 78.728,
   "line": "intv"
  },
  {
   "w": "catch",
   "s": 78.728,
   "e": 79.048,
   "line": "intv"
  },
  {
   "w": "absent",
   "s": 79.048,
   "e": 79.488,
   "line": "intv"
  },
  {
   "w": "users.",
   "s": 79.488,
   "e": 79.848,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 80.437,
   "e": 80.557,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 80.557,
   "e": 80.956,
   "line": "turn"
  },
  {
   "w": "one",
   "s": 81.157,
   "e": 81.357,
   "line": "turn"
  },
  {
   "w": "message,",
   "s": 81.357,
   "e": 81.736,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 81.997,
   "e": 82.077,
   "line": "turn"
  },
  {
   "w": "group",
   "s": 82.077,
   "e": 82.236,
   "line": "turn"
  },
  {
   "w": "of",
   "s": 82.236,
   "e": 82.417,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 82.417,
   "e": 82.517,
   "line": "turn"
  },
  {
   "w": "few",
   "s": 82.517,
   "e": 82.637,
   "line": "turn"
  },
  {
   "w": "hundred,",
   "s": 82.637,
   "e": 82.956,
   "line": "turn"
  },
  {
   "w": "most",
   "s": 83.256,
   "e": 83.417,
   "line": "turn"
  },
  {
   "w": "of",
   "s": 83.417,
   "e": 83.617,
   "line": "turn"
  },
  {
   "w": "them",
   "s": 83.617,
   "e": 83.736,
   "line": "turn"
  },
  {
   "w": "offline.",
   "s": 83.736,
   "e": 84.077,
   "line": "turn"
  },
  {
   "w": "What",
   "s": 84.757,
   "e": 84.997,
   "line": "turn"
  },
  {
   "w": "gets",
   "s": 84.997,
   "e": 85.157,
   "line": "turn"
  },
  {
   "w": "stored,",
   "s": 85.157,
   "e": 85.517,
   "line": "turn"
  },
  {
   "w": "and",
   "s": 85.676,
   "e": 85.736,
   "line": "turn"
  },
  {
   "w": "where?",
   "s": 85.736,
   "e": 85.937,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 86.357,
   "e": 86.536,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 86.536,
   "e": 86.676,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 86.676,
   "e": 86.777,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 86.777,
   "e": 86.837,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 86.837,
   "e": 87.096,
   "line": "turn"
  }
 ]
};
