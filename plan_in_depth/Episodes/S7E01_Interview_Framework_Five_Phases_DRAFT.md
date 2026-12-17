# S7E01: "Forty-five minutes, five phases"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 7, Study link:** P8 Interview toolkit.
**Focus:** the interview framework and running the clock: Clarify, Estimate, Design, Scale, Failures.
**Concept ID:** `capacity-estimation` (estimate phase); the framework itself has no concept ID. Proposed:
`interview-framework`.
**Anchor:** Rick Reed, "That's 'Billion' with a 'B': Scaling to the next level at WhatsApp", Erlang Factory
SF, 7 Mar 2014 (READ; re-opened 2026-12-17) as the worked example. The phases and timings come from the
**M08 module plan (§2.2)**, the Canvas's own interview round, not from the talk. The talk's takeaway
("decouple, parallelise, optimise, monitor") was reserved for this episode by S1E05.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. Keep timings in step with M08 §2.2
> if the Canvas changes them.

---

## 1. Hook

"Design WhatsApp." You have 45 minutes and a blank whiteboard. Most people panic and draw a database. The
people who do well do the same five things, in the same order, every time. That order is a skill, and you can
practise it.

## 2. The clock (from the Canvas interview round, M08 §2.2)

| Phase | Minutes | What you produce |
|---|---|---|
| **Clarify** | 4 | the questions you asked and the answers, written down |
| **Estimate** | 3 | per-second numbers and storage, with units |
| **Design** | 10 | the boxes and arrows that meet the requirements |
| **Scale** | 6 | what breaks at 10x, and the fix |
| **Failures** | 4 | what happens when two chosen parts die |

*[ours]* That's 27 minutes of structure; the rest of a 45-minute slot goes on introductions, deeper
follow-ups and your questions.

## 3. The naive approach

"Start drawing. Talk while you draw. Hope the interviewer likes it."

**[ours]** What goes wrong: you design for the wrong product (no clarifying), for the wrong size (no numbers),
and run out of time before scale and failures, which is where most of the marks are.

## 4. Phase by phase, with WhatsApp as the worked example

**1. Clarify (4 min).** Ask what matters: one-to-one or groups? Media? Delivery receipts? Online status?
How many users? Write each answer down.
*Worked example [ours, as a candidate would ask]:* "1:1 and group text, delivered in under a second when both
are online, stored until delivered when not."

**2. Estimate (3 min).** Use S1E05's recipe. With the talk's **2014** figures as your "given" numbers:
19 billion messages in and 40 billion out per day; 147 million concurrent connections (Reed, slide 4).
**[ours]** 40B / 86,400 ≈ 460,000 messages out per second on average; peaks higher (the talk gives 712K out per
second at peak). Connections: 147M held open at once.

**3. Design (10 min).** Phones hold a persistent connection to **chat servers**; messages for offline phones go
to **offline storage**; supporting services handle accounts, profiles, push and groups; media goes through
separate **mms** servers (the talk's "System Overview" slide names chat, Account, Profile, Push, Group, mms,
and offline storage).

**4. Scale (6 min).** "Traffic 10x." **[ours]** Per-connection servers scale out (more chat servers); offline
storage and databases must be partitioned. The talk's own numbers: about **150 chat servers at about 1 million
phones each**, about **550 servers** in all; services partitioned (usually 2 to 32 partitions); databases
split into **16 partitions** in the slides shown.

**5. Failures (4 min).** Pick two parts. "A chat server dies": its phones reconnect to others. "Offline storage
is slow": the talk describes a write-back cache that "can absorb overloads via sync delay". Name what users see.

## 5. The concept, simply: process scaffolds, not answers

**Analogy:** a doctor's examination. They don't guess the diagnosis first; they ask questions, take
measurements, then examine, then consider complications. The order is what makes it reliable.

**WhatsApp's own four habits (Reed, slide 12): Decouple, Parallelize, Optimize/Patch, Monitor/Measure.** They
fit the phases:
- *Decouple* (Design/Failures): isolate bottlenecks; prefer asynchrony; separate read and write queues;
  "avoid blocking when single node has problem".
- *Parallelize* (Scale): spread work over workers and partitions; pick workers by key.
- *Optimize* (Scale): find the real bottleneck (e.g. offline storage I/O) and fix that.
- *Monitor/Measure* (Failures): per-node metrics every second and minute; "bottlenecks show as backlog"; alert on
  queue backlog above a threshold (usually 500k).

## 6. What the talk shows about real scale (as publicly described)

- **465M monthly users; 19B in, 40B out per day; 147M concurrent connections; 230K peak logins/sec; 342K peak
  messages in/sec, 712K out/sec** (slide 4).
- **~550 servers; ~150 chat servers (~1M phones each); ~250 mms servers; over 11,000 cores** (slide 10).
- **A small team:** "~10 on Erlang", handling development and operations (slide 2).

## 7. What it costs you in an interview [ours]

- **Time discipline means leaving things unfinished.** Five phases in 27 minutes means rough edges everywhere.
  Say so out loud: "I'd go deeper here given time."
- **Numbers can be wrong.** That's fine if your method is right and your units are written down.

## 8. Use it yourself

1. Write the five phase names at the top of the board before you start.
2. Keep the notes area visible: questions, answers, numbers.
3. Move on when the time for a phase is up; come back if there's time.

**Canvas link:** this is exactly the Canvas interview round's phase bar.

## 9. Recap card and "did it stick?"

**Recap:** Clarify, Estimate, Design, Scale, Failures. Write answers and numbers down. Move on when the clock
says so.

1. Which phase do candidates most often skip, according to the M08 plan? *(Answer: estimation; they jump
   straight to the database.)*
2. Name WhatsApp's four habits from Reed's talk. *(Answer: decouple, parallelize, optimize/patch,
   monitor/measure.)*
3. At about 1 million phones per chat server, how many chat servers hold 147 million connections? *(Answer:
   about 150, as in the talk.)*

## 10. Sources and "as of"

- Rick Reed, "That's 'Billion' with a 'B': Scaling to the next level at WhatsApp", Erlang Factory SF,
  7 Mar 2014.
  https://www.erlang-factory.com/static/upload/media/1394350183453526efsf2014whatsappscaling.pdf
- M08 module plan, §2.2 (phase timings) and §6.3 (what each phase does), in this repo.
- **As of:** 7 Mar 2014 for WhatsApp figures.
- The worked-example answers and the doctor analogy are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] Every WhatsApp figure re-read on the slides (slides 2, 4, 6, 10, 12, 13, 15, 17, 18, 37).
- [ ] Phase timings match M08 §2.2.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
