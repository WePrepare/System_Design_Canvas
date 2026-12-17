# S3E08: "From refreshing the page to live updates"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 3, Study link:** P2 Core building blocks.
**Concept:** getting updates to clients: polling, long-polling, and persistent connections (WebSockets).
**Concept ID:** `websockets`.
**Anchor:** Sameera Thangudu, "Real-time Messaging", Engineering at Slack, **11 Apr 2023** (READ,
Sources file row S3E08; re-opened 2026-12-17). Polling and long-polling are not in the post; they are
background, marked **[ours]**.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

A colleague in another country types "Ready?" in a shared channel. On your screen it appears almost
before they hit Enter, along with a little "…is typing" a second earlier. Your app never asked "any new
messages?". So how did it know?

## 2. The scale (stat callouts)

| | |
|---|---|
| **500 ms** | to deliver messages across the world |
| **tens of millions** | of connected clients |
| **about 16 million** | channels served per Channel Server host at peak |
| **under 20 seconds** | for a replacement Channel Server to be ready |

*Source: Slack Engineering, 2023.*

## 3. The naive approach

"Every few seconds, the app asks the server: any new messages?" (polling)

[Diagram: Client -> Load Balancer -> Application Service, with a repeating arrow labelled "anything new?
… no … no … no … yes".]

## 4. Where it breaks

**[ours]**
- **Too slow or too wasteful.** Ask every 10 seconds and messages arrive up to 10 seconds late. Ask every
  second and almost every request comes back "nothing new", multiplied by millions of clients.
- **Long-polling** improves this: the server holds the request open until something arrives, then answers.
  But every message still needs a fresh request afterwards, and holding many half-finished requests is
  awkward for ordinary web servers.
- Chat also needs **many small events**: typing, reactions, presence dots. Asking for each would drown
  the servers.

## 5. The concept, simply: keep the line open

**Analogy:** instead of phoning the newsroom every minute to ask for news, you keep a radio on. The
station broadcasts the moment something happens, and you hear it at once.

**The options [ours]:**

| Approach | How updates arrive | Good for | Cost |
|---|---|---|---|
| Polling | client asks on a timer | rare updates, simple systems | delay or wasted requests |
| Long-polling | server holds the request until there's news | moderate updates | a new request after each update |
| WebSocket | one connection stays open; either side can send any time | chat, live dashboards, games | servers must hold millions of open connections and track who's on which |

[Visual: three lanes, same message: polling (late), long-polling (on time, then reconnect), WebSocket
(instant, line stays open).]

## 6. How the company applied it

As the post describes Slack's real-time system:

- **Every client keeps one persistent WebSocket** to Slack's servers for real-time events. On start-up it
  gets a token and connection details from the web app back end, then connects to the **nearest edge
  region**, through **Envoy** (load balancing and TLS termination).
- **Gateway Servers (GS)** hold the user's connection and channel subscriptions, in memory, **deployed in
  multiple regions** so clients connect nearby. A bad region can be drained to the nearest good one.
- **Channel Servers (CS)** are stateful and in-memory; each owns a subset of channels via **consistent
  hashing** (S4E02). At peak about **16 million channels per host**. A replacement CS is ready in **under
  20 seconds**, and affected users see higher latency for less than that.
- **Sending a message:** client → web app API → Admin Server → the CS that owns the channel → **every
  Gateway Server subscribed to that channel**, worldwide → every connected client subscribed to it.
- **Events, not just messages:** "hundreds of different types" (reactions, bookmarks, joins). **Transient
  events** like "user is typing" are not stored in the database and go straight over the WebSocket to
  the Gateway and on.
- **Presence Servers** track who's online (the green dots); clients only get presence updates for users
  visible on screen.

[Visual: a world map; a message dot leaves client A, goes to one Channel Server, then fans out to
Gateway Servers in several regions, then to clients B and C. A small "typing…" dot skips the database
entirely.]

## 7. What it cost them

- **Stateful servers.** Gateway and Channel Servers hold state in memory, so a failed host loses what it
  held and must be rebuilt; the post describes replacement in under 20 seconds with briefly higher latency.
- **Many moving parts.** Webapp, Admin, Channel, Gateway and Presence servers, a hash-ring manager and
  service discovery (Consul): far more than "one server answers requests" **[ours]**.
- **Predictable spikes.** Reminders, scheduled messages and calendar events cause traffic spikes "at the
  top of the hour", which the system must absorb.

## 8. Use it yourself

When an interviewer's design needs live updates:
1. Choose polling, long-polling or WebSockets, and say why (update rate, scale, simplicity).
2. With WebSockets: say which servers hold connections, how a message finds the servers holding the
   recipients' connections (subscriptions, consistent hashing), and what happens when one dies.
3. Separate durable messages (stored) from transient events (typing, presence).

**Canvas link:** Client -- WebSocket --> Gateway (Application Service) -> Pub/Sub -> Channel owner.

## 9. Recap card and "did it stick?"

**Recap:** polling asks, long-polling waits, WebSockets keep the line open. At scale, someone has to
hold the connections and route each message to the servers that hold its recipients.

1. Which Slack servers hold the clients' WebSocket connections? *(Answer: Gateway Servers.)*
2. How does Slack decide which Channel Server owns a channel? *(Answer: consistent hashing of the channel
   ID.)*
3. Why is "user is typing" not stored in the database? *(Answer: it's a transient event; it only matters
   for a moment.)*

## 10. Sources and "as of"

- Sameera Thangudu, "Real-time Messaging", Engineering at Slack, 11 Apr 2023.
  https://slack.engineering/real-time-messaging/
- **As of:** 11 Apr 2023.
- Polling and long-polling, the radio analogy and the comparison table are **[ours]**.
- Simplified, based on public sources, as of Apr 2023.

---

## Checklist

- [ ] Every claim re-traced to the post (persistent WebSocket; nearest edge region; Envoy; GS multi-region
      and draining; CS stateful, consistent hashing, ~16M channels/host, <20 s replacement; message path;
      hundreds of event types; transient events; presence; 500 ms; tens of millions of clients; top-of-hour
      spikes).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
