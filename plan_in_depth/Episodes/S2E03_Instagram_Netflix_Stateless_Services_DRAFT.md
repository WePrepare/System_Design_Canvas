# S2E03: "Any server can answer"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion, with a changed anchor.** The
planned Netflix post was never pinned. This draft uses two sources read in full on 2026-12-17:
Instagram's 2011 stack post (stateless app servers, sessions in Redis) and Netflix's Eureka wiki (service
discovery for servers that come and go). A person must re-read both, record the claims and approve the anchor
change.
**Season 2, Study link:** P2 Core building blocks.
**Concept:** stateless services and where sessions live; discovering servers that come and go.
**Concept ID:** none in `concepts.json` yet. Proposed: `stateless-services`. Related: `load-balancing`.
**Anchors:**
- Instagram Engineering, "What Powers Instagram: Hundreds of Instances, Dozens of Technologies", 2 Dec 2011.
- Netflix, "Eureka at a glance", Eureka wiki on GitHub (undated; read 17 Dec 2026).
Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. The Sources file's snippet ("most
> mid-tier services are stateless and prefer non-sticky load balancing") was never traced to a Netflix page;
> do not use it.

---

## 1. Hook

You're logged in to an app. Your next tap lands on a different server than your last one; the one after that,
a third. None of them asks you to log in again. How do servers that have never seen you know who you are?
And when servers appear and disappear every few minutes, how does anyone find them?

## 2. The scale (stat callouts)

| | |
|---|---|
| **over 25** | Instagram app servers, grown from "just a few" because they're stateless |
| **30 seconds** | how often a Netflix service renews its registration with Eureka |
| **about 90 seconds** | until a service that stops renewing is removed |
| **1 Redis** | system holding Instagram's sessions (its Django session backend) |

*Sources: Instagram, 2011; Netflix Eureka wiki.*

## 3. The naive approach

"Keep each user's login session in the memory of the server they first talked to, and send them back there
every time (sticky sessions)."

[Diagram: Client -> Load Balancer -> three Application Service boxes; each box holds a little stack of
"session" cards.]

## 4. Where it breaks

**[ours]**
- If that server dies or is replaced, everyone on it is logged out.
- Load can't be evened out: users are glued to servers.
- Deploys and scaling down mean draining users off servers carefully.

The Eureka wiki adds the cloud reality: "servers come and go", so a fixed list of server addresses goes stale.

## 5. The concept, simply: keep the state somewhere else

**Analogy:** a hotel where any receptionist can help you because your booking is in the shared system, not in
one receptionist's notebook. Receptionists change shifts; the booking stays.

**The pattern [ours, summary]:**
- **Stateless servers** keep nothing about a user between requests that they can't rebuild.
- **State moves to a shared store**: sessions in a cache like Redis, data in databases, files in object storage.
- Then **any server can answer any request**, so you add or remove servers freely (S2E01's "scale out").
- **Service discovery** keeps the list of live servers current: servers register, send heartbeats, and are
  dropped when they stop.

## 6. How the companies applied it

**Instagram (2011 post):**
- App servers run **Django**; "as our usage grows we've gone from just a few of these machines to over 25 of
  them (luckily, this is one area that's easy to horizontally scale as they are stateless)".
- **Redis** "powers our main feed, our activity feed, our sessions system", with a link to their Django session
  backend.
- Requests reach them through **load balancers**: Amazon ELB in front of NGINX instances that are "automatically
  taken out of rotation if they fail a health check".

**Netflix (Eureka wiki):**
- Eureka is a REST service "for locating services for the purpose of load balancing and failover of middle-tier
  servers", needed because in the cloud "servers come and go".
- Services **register** and send **heartbeats every 30 seconds**; one that stops renewing is removed "in about
  90 seconds".
- Load balancing happens **in the client**: clients cache the registry, so they "can operate reasonably well,
  even when all of the eureka servers go down".

[Visual: servers pop in and out of a pool; each new one registers with a directory and starts receiving
requests; one stops heartbeating and fades from the directory; sessions sit safely in a Redis box beside it.]

## 7. What it cost them

- **An extra hop for state [ours].** Every request that needs the session reads it from Redis instead of local
  memory.
- **The state store becomes critical.** Instagram runs Redis in master-replica pairs with snapshots, because
  sessions and feeds depend on it.
- **Stale discovery data.** With 30-second heartbeats and ~90-second removal, clients may briefly try servers
  that are already gone; client-side caching also means clients can act on slightly old information.

## 8. Use it yourself

When an interviewer asks "how do you scale the app tier?":
1. Make app servers stateless; put sessions in a shared store (Redis) or a signed token.
2. Put them behind a load balancer with health checks.
3. Say how new servers are discovered and dead ones removed.

## 9. Recap card and "did it stick?"

**Recap:** keep servers stateless and put state in shared stores; then any server can answer, and servers can
come and go, found through discovery with heartbeats.

1. Why could Instagram add app servers easily? *(Answer: they were stateless.)*
2. Where did Instagram keep sessions? *(Answer: in Redis.)*
3. In Eureka, what happens if a service stops sending heartbeats? *(Answer: it's removed from the registry in
   about 90 seconds.)*

## 10. Sources and "as of"

- Instagram Engineering, "What Powers Instagram: Hundreds of Instances, Dozens of Technologies", 2 Dec 2011.
  https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad
- Netflix, "Eureka at a glance", GitHub wiki, read 17 Dec 2026. https://github.com/Netflix/eureka/wiki/Eureka-at-a-glance
- **As of:** Dec 2011 (Instagram); wiki as read on 17 Dec 2026 (Netflix).
- The hotel analogy and the pattern summary are **[ours]**.
- Simplified, based on public sources.

---

## Checklist (promotion)

- [ ] A person re-reads both sources and records the claims in the Sources file.
- [ ] Approve the anchor change (Instagram + Netflix Eureka instead of an unpinned Netflix post).
- [ ] Move S2E03 from the Backlog into Season 2.
