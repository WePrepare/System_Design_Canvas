# S6E05: "Remember every change, not just the latest"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion.** Episodes 1 and 2 of Netflix's
"Scaling Event Sourcing for Netflix Downloads" were opened and read in full on 2026-12-17. A person must re-read
them, record the claims and approve. Note: the Sources file's snippet said "Cassandra-backed"; **Cassandra is not
named in Episodes 1–2**, so it isn't claimed here.
**Season 6, Study link:** P7 Architecture patterns.
**Concept:** event sourcing: store the sequence of changes (events) and rebuild state from them; commands,
events and aggregates.
**Concept ID:** none in `concepts.json` yet. Proposed: `event-sourcing`. Related: `event-streaming`.
**Anchors:** Karen Casella, Phillipa Avery, Robert Reta and Joseph Breuer, "Scaling Event Sourcing for Netflix
Downloads", Netflix Technology Blog: Episode 1 (**11 Sep 2017**) and Episode 2 (**18 Sep 2017**). Anything marked
**[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

A member downloads a film for a flight. The download's licence has rules: how long it lasts, how many devices,
how many times it can be renewed, all varying by studio. A month later the member asks support: "Why can't I
download this again?" If your database only stores the current state, all you can say is "because the counter
says 3". How did it get to 3?

## 2. The scale (stat callouts)

| | |
|---|---|
| **9 months** | from "what would it take?" (early 2016) to launching downloads (late Nov 2016) |
| **all members worldwide** | got the feature at the same time |
| **stateless → stateful** | the licensing service had to change its nature |
| **0 fallbacks** | for licensing: "If licensing goes down, there is no playback." |

*Source: Netflix Technology Blog, Sept 2017.*

## 3. The naive approach

"Store each licence as a row. When something changes, update the row."

[Diagram: Application Service -> Relational DB row `license(id, downloads_used=3, expires=...)`; an UPDATE arrow.]

## 4. Where it breaks

As the posts describe it:
- Downloads needed a **stateful** licensing service, "when all of our existing systems were stateless".
- Studio rules are "a maze of restrictions": limits per device, per member, on downloads and renewals, which
  differ by studio and change.
- Relational schema changes "are not easily accessible, require a deep knowledge of SQL". And "once the data is
  mutated you lose valuable context to the cause of the change and what the previous state was."
- A document database gave flexibility but not **traceability**: "Given the longevity of the data, we wanted the
  ability to look back in time to debug a change in state."

## 5. The concept, simply: a bank statement, not just a balance

**Analogy:** your bank doesn't only store "balance: ₹2,340". It stores every deposit and withdrawal. The balance
is just the sum. If the balance looks wrong, the statement explains why.

**Event sourcing (from the posts):** "Instead of persisting the data model itself, you persist the events that lead
to a change in the data. These events are then played in order, building up an aggregate view." Replaying "to any
point in time is also an excellent debugging tool".

**The three parts the posts describe:**
- **Command:** a client's request to change state ("renew licence").
- **Event:** "an immutable representation of a change of state", always in the past tense ("licence renewed").
- **Aggregate:** the current state, built from the stream of events.

## 6. How the company applied it

As Episode 2 describes the flow:
1. A **REST service** receives the request and passes it to the **Aggregate Service**.
2. The Aggregate Service loads (or creates) the **aggregate**, builds the **command**, and hands both to the
   **Command Handler**.
3. The Command Handler checks whether the state transition is **valid** for the aggregate's current state; if so,
   it creates **events**.
4. The **Event Handler** applies the events to produce the new aggregate state.
5. The **Repository Service** saves the events to the **Event Store**, an abstraction over the backing database.

For downloads, events follow the licence lifecycle: acquired, played, paused, renewed, released (when content is
deleted, the licence is "securely closed"). The posts say this design let them "rapidly innovate and react to
changing requirements" and get "a brand new service out and serving millions of users around the world in a relatively
short time". Episode 2 says the next post covers **data versioning and snapshotting**. *[Not read here; don't
describe them beyond naming them.]*

[Visual: a licence timeline of event cards (Acquired → Played → Renewed → Released); a slider replays the cards
and the aggregate state on the right updates at each step.]

## 7. What it cost them

- **A new way of building, under deadline.** The posts describe moving a stateless team to a stateful,
  event-sourced design in nine months.
- **Replaying gets slower as history grows [ours].** That's why the series mentions **snapshotting** (saving
  aggregate state periodically) for scale.
- **Events are forever [ours].** Changing what an old event means needs **versioning**, which the series also names.

## 8. Use it yourself

When an interviewer's design needs audit trails, "why is it in this state?", or undo/replay (payments, licences,
orders):
1. Store events (immutable, past tense) in an append-only store; derive current state.
2. Validate commands against current state before emitting events.
3. Mention snapshots for fast rebuilds and versioning for evolving events.
4. Mention read models built from events if queries need different shapes.

## 9. Recap card and "did it stick?"

**Recap:** store what happened, not just where you ended up. Commands are requests, events are facts, aggregates
are the current state rebuilt from events.

1. Why did Netflix want event sourcing for download licences? *(Answer: flexible rules and the ability to look back in
   time to debug how a licence reached its state.)*
2. What tense are events written in? *(Answer: past tense, e.g. "licence renewed".)*
3. What does the Command Handler check before creating events? *(Answer: that the state transition is valid for the
   aggregate's current state.)*

## 10. Sources and "as of"

- K. Casella, P. Avery, R. Reta and J. Breuer, "Scaling Event Sourcing for Netflix Downloads, Episode 1", Netflix
  Technology Blog, 11 Sep 2017. https://netflixtechblog.com/scaling-event-sourcing-for-netflix-downloads-episode-1-6bc1595c5595
- Same authors, "… Episode 2", 18 Sep 2017. https://netflixtechblog.com/scaling-event-sourcing-for-netflix-downloads-episode-2-ce1b54d46eec
- **As of:** Sept 2017.
- The bank-statement analogy and section 7's marked points are **[ours]**.
- Simplified, based on public sources.

---

## Checklist (promotion)

- [ ] A person re-reads both episodes and records: early 2016 question; late Nov 2016 launch; stateless → stateful;
      no fallbacks for licensing; maze of restrictions; schema and traceability problems; definition and replay;
      command/event/aggregate; the five-step flow; licence lifecycle.
- [ ] Don't claim Cassandra unless a later episode is read and says so.
- [ ] Move S6E05 from the Backlog into Season 6.
