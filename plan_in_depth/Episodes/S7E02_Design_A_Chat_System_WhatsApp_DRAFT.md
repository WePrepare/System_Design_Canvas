# S7E02: "Design a chat system"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 7, Study link:** P8 Interview toolkit.
**Focus:** a full walkthrough of a chat system, using every phase of S7E01.
**Concept IDs:** `websockets`, `message-queues`, `sharding`, `capacity-estimation`.
**Anchor:** Rick Reed, "That's 'Billion' with a 'B': Scaling to the next level at WhatsApp", Erlang Factory
SF, 7 Mar 2014 (READ; re-opened 2026-12-17). Earlier episodes are reused for the parts the talk doesn't
cover: S3E08 (Slack, live delivery), S3E03 (queues), S5E04 (idempotency). The walkthrough is **[ours]**;
WhatsApp facts are the talk's 2014 figures.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. Present the "model answer" as one good
> answer, not *the* answer, and never as WhatsApp's actual design beyond what the slides show.

---

## 1. Hook

"Design a messaging app like WhatsApp." It's the most common system design question there is. Here's a full
45-minute answer, phase by phase, checked against what WhatsApp itself showed the world in 2014.

## 2. Clarify (4 min) [ours]

Questions worth asking, with the answers we'll assume:
- 1:1 and group chat? *Both; groups up to a few hundred.*
- Delivery when the recipient is offline? *Yes: store and deliver later.*
- Receipts (sent, delivered, read)? *Yes.*
- Media? *Images and voice notes, sent via a separate path.*
- Scale? *Hundreds of millions of daily users.*
- Ordering? *Messages in a conversation must appear in order.*

## 3. Estimate (3 min)

Using WhatsApp's 2014 numbers as the givens (Reed, slide 4): **19B messages in and 40B out per day; 147M
concurrent connections**.
- **[ours]** 19B / 86,400 ≈ **220K in per second**; 40B / 86,400 ≈ **460K out per second** on average. The talk's
  peaks: **342K in and 712K out per second**.
- **[ours]** "Out" exceeds "in" because one message can be delivered to several devices or group members; say
  this is your reading.
- Connections: **147M** open at once. That, not messages, sizes the chat tier.

## 4. Design (10 min) [ours, checked against the talk's "System Overview" slide]

Draw:
1. **Client** apps with a **persistent connection** (WebSocket or long-lived TCP) to a **chat server**
   (S3E08).
2. **Chat servers**, each holding many connections. A **session map** says which chat server holds which
   user's connection.
3. **Send path:** sender's chat server looks up the recipient's chat server; if online, forward; if offline,
   write to **offline storage** and trigger a **push notification**.
4. **Group service:** fans a message out to members (more "out" than "in").
5. **Account, Profile, Push** services.
6. **Media (mms) servers + Object Store** for images and voice; the message carries a reference.
7. **Message IDs** per conversation for ordering and de-duplication (S4E04, S5E04).

The talk's System Overview slide shows the same families: many **chat** servers, **Account, Profile, Push,
Group**, many **mms** servers, and **offline storage**.

## 5. Scale (6 min)

"Traffic 10x."
- **Chat tier:** connections dominate. **[ours]** At about 1M connections per server (the talk's figure: ~150
  chat servers at ~1M phones each), 1.47B connections would need ~1,500 chat servers.
- **Partition everything:** the talk's services are "usually 2-32 partitions", databases shown with 16
  partitions; records isolated to one node by hashing.
- **Offline storage is the bottleneck the talk names:** "I/O bottleneck writing to mailboxes"; since "most
  messages [are] picked up very quickly", WhatsApp added a **write-back cache with variable sync delay**, which
  "can absorb overloads".
- **Limit cluster size:** "meta-clustering" lets clusters span data centres while keeping any single cluster
  bounded; "all messages are single-hop".

## 6. Failures (4 min)

- **A chat server dies [ours]:** its users reconnect elsewhere; the session map updates; undelivered messages
  are still in offline storage. Clients resend un-acknowledged messages with the same ID (idempotency, S5E04).
- **A back-end router glitch (the talk's own example):** a 2/22 outage "began with back-end router glitch",
  caused a "mass node disconnect/reconnect", left the cluster in "a novel unstable state", and needed a "full
  stop & restart (first time in years)". It also "uncovered an overly-coupled subsystem".
- **Monitoring:** WhatsApp watches queue backlogs ("bottlenecks show as backlog") and alerts above a threshold
  (usually 500k).

## 7. Trade-offs to say out loud [ours]

- Holding millions of connections per server makes servers stateful; failures cause reconnection storms.
- Store-and-forward means messages wait somewhere; you must say how long and where.
- Group fan-out multiplies writes; very large groups may need different handling.
- Small team, big scale: the talk lists "~10 on Erlang" handling development and operations.

## 8. Use it yourself

Practise this once on the Canvas with the clock running. Then redo only phase 5 (the M08 failure drill).

## 9. Recap card and "did it stick?"

**Recap:** connections size the chat tier; a session map routes messages; offline storage and push handle
absent users; partition everything; watch backlogs.

1. Why does the chat tier scale with connections rather than messages? *(Answer: every online user holds an
   open connection, even when idle.)*
2. Which bottleneck did WhatsApp's talk name in offline storage, and its fix? *(Answer: write I/O to mailboxes;
   a write-back cache with variable sync delay.)*
3. How do you avoid duplicate messages when a client resends? *(Answer: a client-generated message ID the
   server de-duplicates on.)*

## 10. Sources and "as of"

- Rick Reed, "That's 'Billion' with a 'B': Scaling to the next level at WhatsApp", Erlang Factory SF,
  7 Mar 2014.
  https://www.erlang-factory.com/static/upload/media/1394350183453526efsf2014whatsappscaling.pdf
- **As of:** 7 Mar 2014.
- The walkthrough, assumptions and arithmetic are **[ours]**; WhatsApp facts are the slides'.
- Simplified, based on public sources.

---

## Checklist

- [ ] WhatsApp facts re-read on the slides (4, 6, 10, 15, 18, 28, 33, 37, 2).
- [ ] Model answer clearly labelled as ours, not WhatsApp's design.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
