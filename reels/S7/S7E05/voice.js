window.VOICE = {
 "total": 87.314,
 "voice": "af_heart",
 "lines": [
  {
   "id": "hook",
   "start": 0.4,
   "end": 5.61,
   "text": "The interviewer asks: design checkout for a marketplace. Charge the buyer, pay the seller."
  },
  {
   "id": "why",
   "start": 5.91,
   "end": 10.836,
   "text": "Every failure is expensive. Strong answers spend more time there than on the happy path."
  },
  {
   "id": "clar",
   "start": 11.136,
   "end": 17.13,
   "text": "Clarify: buyer charged at booking, seller paid later. Card processor, bank transfers, refunds."
  },
  {
   "id": "rule",
   "start": 17.38,
   "end": 21.672,
   "text": "The rule: never charge twice, never pay out twice, never lose a record."
  },
  {
   "id": "est",
   "start": 21.972,
   "end": 27.903,
   "text": "Estimate: a million bookings a day is about twelve a second. The hard part is correctness, not throughput."
  },
  {
   "id": "d1",
   "start": 28.203,
   "end": 33.579,
   "text": "Design: checkout calls payments, with an idempotency table in a relational database."
  },
  {
   "id": "d2",
   "start": 33.829,
   "end": 36.916,
   "text": "An adapter calls the card processor, passing the key on."
  },
  {
   "id": "d3",
   "start": 37.166,
   "end": 42.79,
   "text": "Every money movement lands in an append-only ledger. Payouts run later, also idempotent."
  },
  {
   "id": "d4",
   "start": 43.04,
   "end": 45.903,
   "text": "An event stream tells booking, email and analytics."
  },
  {
   "id": "scale",
   "start": 46.203,
   "end": 52.366,
   "text": "Scale is isolation, not size: split charges from payouts, shard by account or payment ID."
  },
  {
   "id": "fail",
   "start": 52.666,
   "end": 57.7,
   "text": "Failures: a timeout? Retry with the same key. A double click? A lease makes it wait."
  },
  {
   "id": "saga",
   "start": 57.95,
   "end": 65.698,
   "text": "Charge, then payout, is a saga: booking fails, refund. The cost, per Uber: inconsistent states, often fixed by hand."
  },
  {
   "id": "trade",
   "start": 65.998,
   "end": 72.902,
   "text": "Trade-offs: strong consistency for the ledger, eventual for notifications, and reconciliation as a backstop."
  },
  {
   "id": "intv",
   "start": 73.202,
   "end": 77.144,
   "text": "In your interview, lead with the requirement: at-most-once money movement."
  },
  {
   "id": "turn",
   "start": 77.494,
   "end": 84.714,
   "text": "Your turn: the payout worker crashes after paying, before recording it. What stops a second payout? Tell me in the comments."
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
   "e": 0.98,
   "line": "hook"
  },
  {
   "w": "asks:",
   "s": 0.98,
   "e": 1.3,
   "line": "hook"
  },
  {
   "w": "design",
   "s": 1.3,
   "e": 1.98,
   "line": "hook"
  },
  {
   "w": "checkout",
   "s": 1.98,
   "e": 2.36,
   "line": "hook"
  },
  {
   "w": "for",
   "s": 2.36,
   "e": 2.7,
   "line": "hook"
  },
  {
   "w": "a",
   "s": 2.7,
   "e": 2.82,
   "line": "hook"
  },
  {
   "w": "marketplace.",
   "s": 2.82,
   "e": 3.28,
   "line": "hook"
  },
  {
   "w": "Charge",
   "s": 3.7,
   "e": 4.12,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 4.12,
   "e": 4.36,
   "line": "hook"
  },
  {
   "w": "buyer,",
   "s": 4.36,
   "e": 4.64,
   "line": "hook"
  },
  {
   "w": "pay",
   "s": 4.88,
   "e": 5.0,
   "line": "hook"
  },
  {
   "w": "the",
   "s": 5.0,
   "e": 5.16,
   "line": "hook"
  },
  {
   "w": "seller.",
   "s": 5.16,
   "e": 5.38,
   "line": "hook"
  },
  {
   "w": "Every",
   "s": 5.91,
   "e": 6.11,
   "line": "why"
  },
  {
   "w": "failure",
   "s": 6.11,
   "e": 6.51,
   "line": "why"
  },
  {
   "w": "is",
   "s": 6.51,
   "e": 6.77,
   "line": "why"
  },
  {
   "w": "expensive.",
   "s": 6.77,
   "e": 7.15,
   "line": "why"
  },
  {
   "w": "Strong",
   "s": 7.95,
   "e": 8.23,
   "line": "why"
  },
  {
   "w": "answers",
   "s": 8.23,
   "e": 8.67,
   "line": "why"
  },
  {
   "w": "spend",
   "s": 8.67,
   "e": 9.07,
   "line": "why"
  },
  {
   "w": "more",
   "s": 9.07,
   "e": 9.27,
   "line": "why"
  },
  {
   "w": "time",
   "s": 9.27,
   "e": 9.63,
   "line": "why"
  },
  {
   "w": "there",
   "s": 9.63,
   "e": 9.81,
   "line": "why"
  },
  {
   "w": "than",
   "s": 9.81,
   "e": 9.97,
   "line": "why"
  },
  {
   "w": "on",
   "s": 9.97,
   "e": 10.09,
   "line": "why"
  },
  {
   "w": "the",
   "s": 10.09,
   "e": 10.19,
   "line": "why"
  },
  {
   "w": "happy",
   "s": 10.19,
   "e": 10.41,
   "line": "why"
  },
  {
   "w": "path.",
   "s": 10.41,
   "e": 10.69,
   "line": "why"
  },
  {
   "w": "Clarify:",
   "s": 11.136,
   "e": 11.656,
   "line": "clar"
  },
  {
   "w": "buyer",
   "s": 11.976,
   "e": 12.216,
   "line": "clar"
  },
  {
   "w": "charged",
   "s": 12.216,
   "e": 12.576,
   "line": "clar"
  },
  {
   "w": "at",
   "s": 12.576,
   "e": 12.816,
   "line": "clar"
  },
  {
   "w": "booking,",
   "s": 12.816,
   "e": 13.076,
   "line": "clar"
  },
  {
   "w": "seller",
   "s": 13.376,
   "e": 13.576,
   "line": "clar"
  },
  {
   "w": "paid",
   "s": 13.576,
   "e": 13.856,
   "line": "clar"
  },
  {
   "w": "later.",
   "s": 13.856,
   "e": 14.196,
   "line": "clar"
  },
  {
   "w": "Card",
   "s": 14.676,
   "e": 14.936,
   "line": "clar"
  },
  {
   "w": "processor,",
   "s": 14.936,
   "e": 15.416,
   "line": "clar"
  },
  {
   "w": "bank",
   "s": 15.676,
   "e": 15.816,
   "line": "clar"
  },
  {
   "w": "transfers,",
   "s": 15.816,
   "e": 16.436,
   "line": "clar"
  },
  {
   "w": "refunds.",
   "s": 16.516,
   "e": 17.036,
   "line": "clar"
  },
  {
   "w": "The",
   "s": 17.38,
   "e": 17.48,
   "line": "rule"
  },
  {
   "w": "rule:",
   "s": 17.48,
   "e": 17.74,
   "line": "rule"
  },
  {
   "w": "never",
   "s": 17.98,
   "e": 18.16,
   "line": "rule"
  },
  {
   "w": "charge",
   "s": 18.16,
   "e": 18.48,
   "line": "rule"
  },
  {
   "w": "twice,",
   "s": 18.48,
   "e": 19.08,
   "line": "rule"
  },
  {
   "w": "never",
   "s": 19.3,
   "e": 19.46,
   "line": "rule"
  },
  {
   "w": "pay",
   "s": 19.46,
   "e": 19.74,
   "line": "rule"
  },
  {
   "w": "out",
   "s": 19.74,
   "e": 19.9,
   "line": "rule"
  },
  {
   "w": "twice,",
   "s": 19.9,
   "e": 20.38,
   "line": "rule"
  },
  {
   "w": "never",
   "s": 20.6,
   "e": 20.8,
   "line": "rule"
  },
  {
   "w": "lose",
   "s": 20.8,
   "e": 21.06,
   "line": "rule"
  },
  {
   "w": "a",
   "s": 21.06,
   "e": 21.2,
   "line": "rule"
  },
  {
   "w": "record.",
   "s": 21.2,
   "e": 21.44,
   "line": "rule"
  },
  {
   "w": "Estimate:",
   "s": 21.972,
   "e": 22.392,
   "line": "est"
  },
  {
   "w": "a",
   "s": 22.392,
   "e": 22.632,
   "line": "est"
  },
  {
   "w": "million",
   "s": 22.632,
   "e": 22.932,
   "line": "est"
  },
  {
   "w": "bookings",
   "s": 22.932,
   "e": 23.452,
   "line": "est"
  },
  {
   "w": "a",
   "s": 23.452,
   "e": 23.532,
   "line": "est"
  },
  {
   "w": "day",
   "s": 23.532,
   "e": 23.712,
   "line": "est"
  },
  {
   "w": "is",
   "s": 23.712,
   "e": 23.912,
   "line": "est"
  },
  {
   "w": "about",
   "s": 23.912,
   "e": 24.072,
   "line": "est"
  },
  {
   "w": "twelve",
   "s": 24.072,
   "e": 24.432,
   "line": "est"
  },
  {
   "w": "a",
   "s": 24.432,
   "e": 24.512,
   "line": "est"
  },
  {
   "w": "second.",
   "s": 24.512,
   "e": 24.772,
   "line": "est"
  },
  {
   "w": "The",
   "s": 25.312,
   "e": 25.432,
   "line": "est"
  },
  {
   "w": "hard",
   "s": 25.432,
   "e": 25.652,
   "line": "est"
  },
  {
   "w": "part",
   "s": 25.652,
   "e": 25.932,
   "line": "est"
  },
  {
   "w": "is",
   "s": 25.932,
   "e": 26.152,
   "line": "est"
  },
  {
   "w": "correctness,",
   "s": 26.152,
   "e": 26.832,
   "line": "est"
  },
  {
   "w": "not",
   "s": 27.092,
   "e": 27.252,
   "line": "est"
  },
  {
   "w": "throughput.",
   "s": 27.252,
   "e": 27.732,
   "line": "est"
  },
  {
   "w": "Design:",
   "s": 28.203,
   "e": 28.523,
   "line": "d1"
  },
  {
   "w": "checkout",
   "s": 28.963,
   "e": 29.263,
   "line": "d1"
  },
  {
   "w": "calls",
   "s": 29.263,
   "e": 29.663,
   "line": "d1"
  },
  {
   "w": "payments,",
   "s": 29.663,
   "e": 30.063,
   "line": "d1"
  },
  {
   "w": "with",
   "s": 30.463,
   "e": 30.683,
   "line": "d1"
  },
  {
   "w": "an",
   "s": 30.683,
   "e": 30.783,
   "line": "d1"
  },
  {
   "w": "idempotency",
   "s": 30.783,
   "e": 31.463,
   "line": "d1"
  },
  {
   "w": "table",
   "s": 31.463,
   "e": 31.883,
   "line": "d1"
  },
  {
   "w": "in",
   "s": 31.883,
   "e": 32.143,
   "line": "d1"
  },
  {
   "w": "a",
   "s": 32.143,
   "e": 32.223,
   "line": "d1"
  },
  {
   "w": "relational",
   "s": 32.223,
   "e": 32.683,
   "line": "d1"
  },
  {
   "w": "database.",
   "s": 32.683,
   "e": 33.143,
   "line": "d1"
  },
  {
   "w": "An",
   "s": 33.829,
   "e": 33.929,
   "line": "d2"
  },
  {
   "w": "adapter",
   "s": 33.929,
   "e": 34.269,
   "line": "d2"
  },
  {
   "w": "calls",
   "s": 34.269,
   "e": 34.589,
   "line": "d2"
  },
  {
   "w": "the",
   "s": 34.589,
   "e": 34.809,
   "line": "d2"
  },
  {
   "w": "card",
   "s": 34.809,
   "e": 35.029,
   "line": "d2"
  },
  {
   "w": "processor,",
   "s": 35.029,
   "e": 35.549,
   "line": "d2"
  },
  {
   "w": "passing",
   "s": 35.889,
   "e": 36.169,
   "line": "d2"
  },
  {
   "w": "the",
   "s": 36.169,
   "e": 36.369,
   "line": "d2"
  },
  {
   "w": "key",
   "s": 36.369,
   "e": 36.549,
   "line": "d2"
  },
  {
   "w": "on.",
   "s": 36.549,
   "e": 36.749,
   "line": "d2"
  },
  {
   "w": "Every",
   "s": 37.166,
   "e": 37.386,
   "line": "d3"
  },
  {
   "w": "money",
   "s": 37.386,
   "e": 37.606,
   "line": "d3"
  },
  {
   "w": "movement",
   "s": 37.606,
   "e": 37.906,
   "line": "d3"
  },
  {
   "w": "lands",
   "s": 37.906,
   "e": 38.366,
   "line": "d3"
  },
  {
   "w": "in",
   "s": 38.366,
   "e": 38.586,
   "line": "d3"
  },
  {
   "w": "an",
   "s": 38.586,
   "e": 38.666,
   "line": "d3"
  },
  {
   "w": "append-only",
   "s": 38.666,
   "e": 39.326,
   "line": "d3"
  },
  {
   "w": "ledger.",
   "s": 39.326,
   "e": 39.766,
   "line": "d3"
  },
  {
   "w": "Payouts",
   "s": 40.286,
   "e": 40.746,
   "line": "d3"
  },
  {
   "w": "run",
   "s": 40.746,
   "e": 40.966,
   "line": "d3"
  },
  {
   "w": "later,",
   "s": 40.966,
   "e": 41.286,
   "line": "d3"
  },
  {
   "w": "also",
   "s": 41.606,
   "e": 41.886,
   "line": "d3"
  },
  {
   "w": "idempotent.",
   "s": 41.886,
   "e": 42.646,
   "line": "d3"
  },
  {
   "w": "An",
   "s": 43.04,
   "e": 43.16,
   "line": "d4"
  },
  {
   "w": "event",
   "s": 43.16,
   "e": 43.34,
   "line": "d4"
  },
  {
   "w": "stream",
   "s": 43.34,
   "e": 43.6,
   "line": "d4"
  },
  {
   "w": "tells",
   "s": 43.6,
   "e": 43.88,
   "line": "d4"
  },
  {
   "w": "booking,",
   "s": 43.88,
   "e": 44.24,
   "line": "d4"
  },
  {
   "w": "email",
   "s": 44.64,
   "e": 44.9,
   "line": "d4"
  },
  {
   "w": "and",
   "s": 44.9,
   "e": 45.22,
   "line": "d4"
  },
  {
   "w": "analytics.",
   "s": 45.22,
   "e": 45.54,
   "line": "d4"
  },
  {
   "w": "Scale",
   "s": 46.203,
   "e": 46.503,
   "line": "scale"
  },
  {
   "w": "is",
   "s": 46.503,
   "e": 46.723,
   "line": "scale"
  },
  {
   "w": "isolation,",
   "s": 46.723,
   "e": 47.243,
   "line": "scale"
  },
  {
   "w": "not",
   "s": 47.563,
   "e": 47.663,
   "line": "scale"
  },
  {
   "w": "size:",
   "s": 47.663,
   "e": 47.983,
   "line": "scale"
  },
  {
   "w": "split",
   "s": 48.463,
   "e": 48.843,
   "line": "scale"
  },
  {
   "w": "charges",
   "s": 48.843,
   "e": 49.223,
   "line": "scale"
  },
  {
   "w": "from",
   "s": 49.223,
   "e": 49.483,
   "line": "scale"
  },
  {
   "w": "payouts,",
   "s": 49.483,
   "e": 49.983,
   "line": "scale"
  },
  {
   "w": "shard",
   "s": 50.223,
   "e": 50.603,
   "line": "scale"
  },
  {
   "w": "by",
   "s": 50.603,
   "e": 50.803,
   "line": "scale"
  },
  {
   "w": "account",
   "s": 50.803,
   "e": 51.163,
   "line": "scale"
  },
  {
   "w": "or",
   "s": 51.163,
   "e": 51.423,
   "line": "scale"
  },
  {
   "w": "payment",
   "s": 51.423,
   "e": 51.723,
   "line": "scale"
  },
  {
   "w": "ID.",
   "s": 51.723,
   "e": 52.083,
   "line": "scale"
  },
  {
   "w": "Failures:",
   "s": 52.666,
   "e": 53.146,
   "line": "fail"
  },
  {
   "w": "a",
   "s": 53.146,
   "e": 53.306,
   "line": "fail"
  },
  {
   "w": "timeout?",
   "s": 53.306,
   "e": 53.766,
   "line": "fail"
  },
  {
   "w": "Retry",
   "s": 54.146,
   "e": 54.446,
   "line": "fail"
  },
  {
   "w": "with",
   "s": 54.446,
   "e": 54.746,
   "line": "fail"
  },
  {
   "w": "the",
   "s": 54.746,
   "e": 54.866,
   "line": "fail"
  },
  {
   "w": "same",
   "s": 54.866,
   "e": 55.066,
   "line": "fail"
  },
  {
   "w": "key.",
   "s": 55.066,
   "e": 55.346,
   "line": "fail"
  },
  {
   "w": "A",
   "s": 55.686,
   "e": 55.786,
   "line": "fail"
  },
  {
   "w": "double",
   "s": 55.786,
   "e": 56.006,
   "line": "fail"
  },
  {
   "w": "click?",
   "s": 56.006,
   "e": 56.326,
   "line": "fail"
  },
  {
   "w": "A",
   "s": 56.626,
   "e": 56.746,
   "line": "fail"
  },
  {
   "w": "lease",
   "s": 56.746,
   "e": 56.906,
   "line": "fail"
  },
  {
   "w": "makes",
   "s": 56.906,
   "e": 57.166,
   "line": "fail"
  },
  {
   "w": "it",
   "s": 57.166,
   "e": 57.306,
   "line": "fail"
  },
  {
   "w": "wait.",
   "s": 57.306,
   "e": 57.466,
   "line": "fail"
  },
  {
   "w": "Charge,",
   "s": 57.95,
   "e": 58.19,
   "line": "saga"
  },
  {
   "w": "then",
   "s": 58.39,
   "e": 58.45,
   "line": "saga"
  },
  {
   "w": "payout,",
   "s": 58.45,
   "e": 58.91,
   "line": "saga"
  },
  {
   "w": "is",
   "s": 59.05,
   "e": 59.15,
   "line": "saga"
  },
  {
   "w": "a",
   "s": 59.15,
   "e": 59.23,
   "line": "saga"
  },
  {
   "w": "saga:",
   "s": 59.23,
   "e": 59.57,
   "line": "saga"
  },
  {
   "w": "booking",
   "s": 59.97,
   "e": 60.15,
   "line": "saga"
  },
  {
   "w": "fails,",
   "s": 60.15,
   "e": 60.63,
   "line": "saga"
  },
  {
   "w": "refund.",
   "s": 60.79,
   "e": 61.03,
   "line": "saga"
  },
  {
   "w": "The",
   "s": 61.75,
   "e": 61.85,
   "line": "saga"
  },
  {
   "w": "cost,",
   "s": 61.85,
   "e": 62.23,
   "line": "saga"
  },
  {
   "w": "per",
   "s": 62.35,
   "e": 62.49,
   "line": "saga"
  },
  {
   "w": "Uber:",
   "s": 62.49,
   "e": 62.73,
   "line": "saga"
  },
  {
   "w": "inconsistent",
   "s": 63.19,
   "e": 63.57,
   "line": "saga"
  },
  {
   "w": "states,",
   "s": 63.57,
   "e": 64.09,
   "line": "saga"
  },
  {
   "w": "often",
   "s": 64.39,
   "e": 64.61,
   "line": "saga"
  },
  {
   "w": "fixed",
   "s": 64.61,
   "e": 64.95,
   "line": "saga"
  },
  {
   "w": "by",
   "s": 64.95,
   "e": 65.19,
   "line": "saga"
  },
  {
   "w": "hand.",
   "s": 65.19,
   "e": 65.49,
   "line": "saga"
  },
  {
   "w": "Trade-offs:",
   "s": 65.998,
   "e": 66.898,
   "line": "trade"
  },
  {
   "w": "strong",
   "s": 66.898,
   "e": 67.258,
   "line": "trade"
  },
  {
   "w": "consistency",
   "s": 67.258,
   "e": 67.818,
   "line": "trade"
  },
  {
   "w": "for",
   "s": 67.818,
   "e": 68.198,
   "line": "trade"
  },
  {
   "w": "the",
   "s": 68.198,
   "e": 68.298,
   "line": "trade"
  },
  {
   "w": "ledger,",
   "s": 68.298,
   "e": 68.698,
   "line": "trade"
  },
  {
   "w": "eventual",
   "s": 69.058,
   "e": 69.498,
   "line": "trade"
  },
  {
   "w": "for",
   "s": 69.498,
   "e": 69.778,
   "line": "trade"
  },
  {
   "w": "notifications,",
   "s": 69.778,
   "e": 70.338,
   "line": "trade"
  },
  {
   "w": "and",
   "s": 70.938,
   "e": 71.078,
   "line": "trade"
  },
  {
   "w": "reconciliation",
   "s": 71.078,
   "e": 71.598,
   "line": "trade"
  },
  {
   "w": "as",
   "s": 71.598,
   "e": 72.158,
   "line": "trade"
  },
  {
   "w": "a",
   "s": 72.158,
   "e": 72.238,
   "line": "trade"
  },
  {
   "w": "backstop.",
   "s": 72.238,
   "e": 72.678,
   "line": "trade"
  },
  {
   "w": "In",
   "s": 73.202,
   "e": 73.302,
   "line": "intv"
  },
  {
   "w": "your",
   "s": 73.302,
   "e": 73.402,
   "line": "intv"
  },
  {
   "w": "interview,",
   "s": 73.402,
   "e": 73.802,
   "line": "intv"
  },
  {
   "w": "lead",
   "s": 74.082,
   "e": 74.282,
   "line": "intv"
  },
  {
   "w": "with",
   "s": 74.282,
   "e": 74.482,
   "line": "intv"
  },
  {
   "w": "the",
   "s": 74.482,
   "e": 74.562,
   "line": "intv"
  },
  {
   "w": "requirement:",
   "s": 74.562,
   "e": 75.042,
   "line": "intv"
  },
  {
   "w": "at-most-once",
   "s": 75.042,
   "e": 76.242,
   "line": "intv"
  },
  {
   "w": "money",
   "s": 76.242,
   "e": 76.542,
   "line": "intv"
  },
  {
   "w": "movement.",
   "s": 76.542,
   "e": 76.842,
   "line": "intv"
  },
  {
   "w": "Your",
   "s": 77.494,
   "e": 77.614,
   "line": "turn"
  },
  {
   "w": "turn:",
   "s": 77.614,
   "e": 78.014,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 78.334,
   "e": 78.414,
   "line": "turn"
  },
  {
   "w": "payout",
   "s": 78.414,
   "e": 78.774,
   "line": "turn"
  },
  {
   "w": "worker",
   "s": 78.774,
   "e": 79.114,
   "line": "turn"
  },
  {
   "w": "crashes",
   "s": 79.114,
   "e": 79.614,
   "line": "turn"
  },
  {
   "w": "after",
   "s": 79.614,
   "e": 79.994,
   "line": "turn"
  },
  {
   "w": "paying,",
   "s": 79.994,
   "e": 80.314,
   "line": "turn"
  },
  {
   "w": "before",
   "s": 80.534,
   "e": 80.694,
   "line": "turn"
  },
  {
   "w": "recording",
   "s": 80.694,
   "e": 81.174,
   "line": "turn"
  },
  {
   "w": "it.",
   "s": 81.174,
   "e": 81.434,
   "line": "turn"
  },
  {
   "w": "What",
   "s": 81.914,
   "e": 82.114,
   "line": "turn"
  },
  {
   "w": "stops",
   "s": 82.114,
   "e": 82.394,
   "line": "turn"
  },
  {
   "w": "a",
   "s": 82.394,
   "e": 82.594,
   "line": "turn"
  },
  {
   "w": "second",
   "s": 82.594,
   "e": 82.814,
   "line": "turn"
  },
  {
   "w": "payout?",
   "s": 82.814,
   "e": 83.314,
   "line": "turn"
  },
  {
   "w": "Tell",
   "s": 83.554,
   "e": 83.774,
   "line": "turn"
  },
  {
   "w": "me",
   "s": 83.774,
   "e": 83.934,
   "line": "turn"
  },
  {
   "w": "in",
   "s": 83.934,
   "e": 84.034,
   "line": "turn"
  },
  {
   "w": "the",
   "s": 84.034,
   "e": 84.114,
   "line": "turn"
  },
  {
   "w": "comments.",
   "s": 84.114,
   "e": 84.374,
   "line": "turn"
  }
 ]
};
