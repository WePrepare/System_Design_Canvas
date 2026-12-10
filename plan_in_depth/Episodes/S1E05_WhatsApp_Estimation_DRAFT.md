# S1E05: "How many messages is *a lot*?"

**Status:** pilot draft v0 (for B to edit and time). **Season 1, Study link:** P1 Fundamentals.
**Concept:** back-of-envelope estimation.
**Anchor:** Rick Reed, "That's 'Billion' with a 'B': Scaling to the next level at WhatsApp",
Erlang Factory SF, 7 Mar 2014 (READ, see Sources file row S1E05). All company numbers below
are from that talk and are **2014 figures**. Anything marked **[ours]** is our own arithmetic.

> Writing notes for B are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

You open a chat app and send "hi". It arrives before you put the phone down.
Now imagine doing that for hundreds of millions of people at once. How would you even
know whether one server is enough, or a hundred, or ten thousand?

## 2. The scale (stat callouts)

| | |
|---|---|
| **465 million** | monthly users |
| **19 billion** | messages received per day |
| **40 billion** | messages sent out per day |
| **147 million** | connected at the same time |

*Source: Reed, 2014. [Visual: four big numbers, each counting up as it scrolls in.]*

[Why "in" is smaller than "out": the talk reports both. Do not explain the gap beyond
what the slides say. If you want to say "group chats fan out", mark it as our reading.]

## 3. The naive approach

"One server, one database, every phone asks it for new messages."

[Diagram: Phone -> Server -> Database. Use the Canvas node kinds: client, app server,
database.]

## 4. Where it breaks

Before building anything, do the sums. This is the whole skill of the episode.

**Step 1: per day to per second [ours].**
There are 86,400 seconds in a day.

- Messages in: 19,000,000,000 / 86,400 = about **220,000 per second**.
- Messages out: 40,000,000,000 / 86,400 = about **460,000 per second**.

**Step 2: sanity check against one machine [ours].**
A single server handling hundreds of thousands of messages per second, plus
holding open a connection for every online phone, is not realistic for the
"one server" picture. [Do **not** state a single-server capacity number unless B
finds a cited source. For the pilot, say "far beyond one ordinary server" and stop.]

**Step 3: connections, not just messages.**
147 million phones are connected *at the same time*. Each one is an open line the
server must remember, even when nobody is typing. The naive design has to hold all
of them.

[Visual: the dot moves through the naive diagram, then thousands of dots pile up at
the single server and it turns red.]

## 5. The concept, simply: back-of-envelope estimation

**Analogy:** before a wedding, the caterer does not cook first and count later.
They multiply guests by plates by minutes, and know within minutes whether one kitchen
is enough.

**The recipe (four moves):**
1. **Write down the givens** (users, actions per user).
2. **Convert to per-second** (divide by 86,400).
3. **Split into the two loads that matter**: how much *work* per second, and how many
   things must be *held open* or *stored* at once.
4. **Compare to one machine**, then divide to get "how many machines".

**Habit to teach:** round hard (86,400 becomes about 100,000 when you are speeding),
keep units on every line, and say your assumptions out loud.

[Visual: an animated four-step ladder; each step lights up as the sums above are done
on the right.]

## 6. How the company applied it

The talk's own numbers let us check the sum:

- About **150 chat servers**, each holding about **1 million phones** (Reed, 2014).
- Check **[ours]**: 147,000,000 / 150 = about 980,000 phones per server. That matches
  "about 1 million". The estimate and the real design agree.
- Total fleet in the talk: about **550 servers** (this includes more than chat servers;
  the slides do not give a per-role breakdown that we rely on here).
- Rough per-chat-server load **[ours, assumes even spread]**: 460,000 / 150 = about
  **3,000 messages out per second per chat server**.

The point: once you cut the problem into "connections per machine" and "messages per
second per machine", the design stops looking impossible. It is a few hundred
ordinary-sized pieces.

[Visual: the single server in the naive diagram splits into 150 chat servers, each with
a "1M phones" badge. Dots spread across them.]

[Reed's talk also lists engineering practices. Per the Sources file the talk's
takeaway is "decouple, parallelise, optimise, monitor". That is reserved for S7E01.
Do not preview it here.]

## 7. What it cost them

Honest trade-off, keep to what the source supports:

- Spreading load over many chat servers means a phone's connection lives on *one*
  of them, so the system must know which one when a message arrives for that phone.
  [This is our reasoning, not a quote from the talk. If B cannot tie it to a slide,
  label it "[ours]" in the published text.]
- Estimates can be wrong. Round numbers hide peaks: a day's average is not the
  busiest second. The talk's daily figures are averages, but slide 4 also gives the
  peaks: **230K logins/sec, 342K msgs in/sec and 712K out/sec**. Against our averages
  (about 220K in, 463K out per second, **[ours]**) that is about 1.5x. In an interview
  the peak is an assumption you state; here we can check it against the source.
  [Corrected 2026-12-09: an earlier draft said "peak is not given", which was wrong.]

## 8. Use it yourself

When an interviewer says "design a chat app for 100 million users":
1. Ask the numbers (users, messages per user per day).
2. Divide by 86,400.
3. Say "that's about X per second, so one machine can't / can do it".
4. Only then draw boxes.

**Canvas link:** the Estimate phase of the interview round is exactly this. [Later,
add a deep link to the Canvas Studio's estimation exercise once it exists.]

## 9. Recap card and "did it stick?"

**Recap:** per-day to per-second means divide by about 86,400. Count work per second
*and* things held open. Compare to one machine, then divide.

1. A product sends 8.64 billion messages a day. About how many per second?
   *(Answer: about 100,000.)*
2. Why did the estimate for connections matter as much as messages per second?
   *(Answer: each online phone holds an open connection, regardless of activity.)*
3. You estimated 2 million phones online and each server holds 1 million.
   How many servers, at minimum? *(Answer: 2, plus spare for failures.)*

[Q1 and Q3 are made-up exercises, not company facts. Keep them visibly framed as
practice.]

## 10. Sources and "as of"

- Rick Reed, "That's 'Billion' with a 'B': Scaling to the next level at WhatsApp",
  Erlang Factory SF, 7 Mar 2014.
  https://www.erlang-factory.com/static/upload/media/1394350183453526efsf2014whatsappscaling.pdf
- **As of:** 7 Mar 2014 (the talk date). Current WhatsApp numbers differ and are
  not claimed here.
- Our arithmetic is marked **[ours]**.

---

## Pilot checklist (for Gate 1)

- [ ] Every company number traced to the Reed slides (re-open the PDF and tick each).
- [ ] Every **[ours]** line is labelled as such in the published version.
- [ ] No single-server capacity number without a cited source.
- [ ] A fresher can follow the sums without help (test on someone not on the team).
- [ ] Time spent writing: ______ h (target 4 to 6). Time spent on diagrams: ______ h.
- [ ] Open question: does the episode need a latency-numbers table? If yes, find
      a cited source first (none in the Sources file for this episode).
