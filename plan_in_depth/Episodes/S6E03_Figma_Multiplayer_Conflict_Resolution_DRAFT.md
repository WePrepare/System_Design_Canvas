# S6E03: "Two people edit at once"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 6, Study link:** P5 Distributed systems theory.
**Concept:** conflict resolution for live collaboration: OT, CRDTs, and a CRDT-inspired design with a server
that decides the order.
**Concept ID:** `crdt-ot`.
**Anchor:** Evan Wallace, "How Figma's multiplayer technology works", Figma Blog, **16 Oct 2019** (READ,
Sources file row S6E03; re-opened 2026-12-17). **Framing rule from the Sources file:** Figma is
**CRDT-inspired, not a pure CRDT**; the server defines the order of events. Anything marked **[ours]** is our
own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

You and a teammate open the same design. You drag a button left; at the same instant, they recolour it
blue. Both of you see your own change instantly, with no spinner. A second later, both screens agree: a blue
button, moved left. Nobody locked the file. How?

## 2. The scale (stat callouts)

| | |
|---|---|
| **1 process** | per multiplayer document on Figma's servers; everyone editing it connects there |
| **(ObjectID, Property, Value)** | the shape of every change |
| **0** | conflicts when two people change *different* properties of the same object |
| **"AB" or "BC", never "ABC"** | what happens when two people edit the same text at once |

*Source: Figma, 2019.*

## 3. The naive approach

"Lock the file while someone edits." Or: "Send whole copies of the file back and forth; last save wins."

[Diagram: two Clients and one Application Service; a padlock icon on the document.]

## 4. Where it breaks

**[ours]** Locks make collaboration take turns. "Last save wins" throws away the other person's work. And
the network adds delay: each person's change reaches the other a moment later, after they've already made
their own.

The post explains why Figma didn't use the standard answer for text, **operational transforms (OT)** as in
Google Docs: "OTs were unnecessarily complex for our problem space". It quotes a survey: formal proofs for OT
are "very complicated and error-prone".

## 5. The concept, simply: agree on the order, and keep changes small

**Analogy:** a shared whiteboard with a moderator. Everyone writes on their own sticky notes and hands them in.
The moderator sticks them up **in the order received**. If two notes change the same thing, the later one
wins. Because each note changes one small thing, most notes never clash at all.

**Three families [ours, summary, with the post's definitions]:**
- **OT:** transform each incoming edit against concurrent ones (great for text; hard to prove correct).
- **CRDTs:** data types where replicas "can update … independently, concurrently and without coordinating"
  and are "guaranteed to eventually converge". Examples the post gives: a **grow-only set**, and a
  **last-writer-wins register** (value + timestamp + peer ID).
- **Figma's choice:** borrow CRDT ideas, but let **the server be the central authority** on order, removing
  the overhead CRDTs carry for fully decentralised systems.

[Visual: two sticky notes arrive at the moderator in order; one changes "position", one changes "colour";
both go up; no clash.]

## 6. How the company applied it

As the post describes Figma's multiplayer system:
- **Architecture:** web clients talk to servers over **WebSockets**; the server runs **a separate process per
  document**. On open, the client downloads the file, then syncs updates both ways.
- **The data:** a document is a tree of objects, which can be seen as `Map<ObjectID, Map<Property, Value>>`.
  New features usually just add properties.
- **Conflicts at the property level:** the server keeps the latest value for each (object, property). Two
  people editing different properties, or the same property on different objects, never conflict. Same
  property, same object: "the last value that was sent to the server" wins, like a last-writer-wins register
  "except we don't need a timestamp because the server can define the order of events".
- **Instant local edits without flicker:** clients apply their own changes immediately, and **discard incoming
  server changes that conflict with their own unacknowledged changes**, so older values don't briefly
  overwrite newer ones.
- **Object creation and removal** are explicit; creation behaves like a last-writer-wins set.
- **Offline:** you can edit offline for any length of time; on return the client downloads a fresh copy,
  reapplies offline edits, and resumes syncing.
- **Not everything goes through it:** comments, users, teams and projects live in Postgres and sync through a
  separate system.

[Visual: the per-document server process in the middle; three clients; property-sized messages flowing; one
client greys out (offline), later reconnects and replays its edits.]

## 7. What it cost them

- **No simultaneous text merging.** If text is "B" and one person types "AB" while another types "BC", the
  result is "AB" or "BC", never "ABC". The post: "That's ok with us because Figma is a design tool, not a text
  editor."
- **A central server per document.** The design relies on the server for ordering, so it isn't peer-to-peer.
- **Custom engineering.** They built their own system and a prototype playground to test scenarios; there were
  few public case studies to copy.

## 8. Use it yourself

When an interviewer asks for "Google Docs" or "Figma"-style collaboration:
1. Decide the unit of conflict (character, property, object).
2. Choose OT (text), CRDTs (no central server, offline-first) or server-ordered last-writer-wins (central
   server, simple).
3. Say how local edits show instantly and how conflicts resolve without flicker.
4. Say what users lose (e.g. concurrent text merging).

## 9. Recap card and "did it stick?"

**Recap:** keep changes small (per property) so most don't clash; let one authority order the rest; show local
edits immediately and ignore conflicting server updates until yours are acknowledged.

1. Is Figma's system a true CRDT? *(Answer: no; it's CRDT-inspired, and the server defines the order.)*
2. Two people change the same property on the same object. Who wins? *(Answer: the last value the server
   received.)*
3. Why doesn't Figma merge simultaneous edits to the same text? *(Answer: changes are atomic per property value;
   it's a design tool, not a text editor.)*

## 10. Sources and "as of"

- Evan Wallace, "How Figma's multiplayer technology works", Figma Blog, 16 Oct 2019.
  https://www.figma.com/blog/how-figmas-multiplayer-technology-works/
- **As of:** 16 Oct 2019.
- The moderator analogy and the three-family summary are **[ours]**.
- Simplified, based on public sources, as of Oct 2019.

---

## Checklist

- [ ] Every claim re-traced (OT rejected and why; CRDT definition and examples; "isn't using true CRDTs"; server
      as central authority; WebSockets; process per document; Map<ObjectID, Map<Property, Value>>; property-
      level conflicts; no timestamp needed; AB/BC example; discarding conflicting server changes; explicit
      create/remove; offline; Postgres for other data).
- [ ] Sources file row S6E03: add the date 16 Oct 2019.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
