# S2E04: "Who answers when you knock?"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion, with a new anchor.** The Sources
file had only Cloudflare's learning-centre page (blocked then; it names no engineering story). This draft uses
two Cloudflare sources read in full on 2026-12-17: the learning page "What is a reverse proxy?" for the
definitions, and the engineering post on **Pingora**, Cloudflare's own reverse proxy, for the real story. A
person must re-read both, record the claims, and approve.
**Season 2, Study link:** P2 Core building blocks.
**Concept:** forward and reverse proxies; why connection reuse in a proxy matters.
**Concept ID:** none in `concepts.json` yet. Proposed: `proxies`. Related: `load-balancing`, `cdn`.
**Anchors:**
- Cloudflare Learning Center, "What is a reverse proxy?" (undated page; read 17 Dec 2026).
- Cloudflare Blog, "How we built Pingora, the proxy that connects Cloudflare to the Internet" (**14 Sep
  2022**, from the page's own metadata).
Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

When you open a website, you rarely talk to the website's own server. Something in between answers first,
checks you, maybe serves a saved copy, and only then, if it must, knocks on the real server's door. Who is
that middleman, and why did one company decide to rebuild its own from scratch?

## 2. The scale (stat callouts)

| | |
|---|---|
| **over 1 trillion** | requests a day served by Pingora |
| **a third** | as many new connections per second as the old proxy |
| **~70% / ~67%** | less CPU / memory than the old service, for the same traffic |
| **434 years** | of TCP/TLS handshake time saved for customers and users **every day** |

*Source: Cloudflare Blog, Pingora post.*

## 3. The naive approach

"Let browsers connect straight to the application servers."

[Diagram: Client -> Application Service (origin), no middle box.]

## 4. Where it breaks

**[ours]** Every origin then faces the whole Internet directly: attacks, TLS work, slow clients, repeated
requests for the same content. There's no single place to cache, filter, balance load, or move traffic when a
server fails.

## 5. The concept, simply: whose side is the middleman on?

The learning page's definitions:
- A **forward proxy** "sits in front of a group of client machines" and talks to websites on the clients'
  behalf (used, for example, to get around browsing restrictions or to hide the client's IP).
- A **reverse proxy** "sits in front of one or more web servers, intercepting requests from clients", so "no
  client ever communicates directly with that origin server". It's typically used for security, performance
  and reliability: load balancing, protection from attacks, caching, and handling TLS.

**Analogy [ours]:** a forward proxy is your personal assistant making calls for you; a reverse proxy is a
company's receptionist answering calls for the company.

**Why connection reuse matters [ours, plus the post's explanation]:** opening a fresh connection to an origin
costs a TCP and a TLS handshake. A proxy that keeps a **pool** of open connections can skip that for later
requests, cutting time-to-first-byte.

[Visual: two diagrams side by side: assistant in front of a household (forward), receptionist in front of an
office (reverse). Then the receptionist holding a few open phone lines to the back office.]

## 6. How the company applied it

As the Pingora post describes it:
- Cloudflare's network is a proxy between HTTP clients and origin servers. The service that proxies traffic to
  origins "powers our CDN, Workers fetch, Tunnel, Stream, R2 and many, many other features".
- **Why NGINX stopped fitting:** each request is served by a single worker process, which unbalanced CPU load;
  and, "most critical", **connection pools were per worker**, so adding workers scattered connections and
  **worsened reuse**. Some behaviours (like retrying to a different origin with different headers) weren't
  possible, and C wasn't memory safe.
- **Options weighed every quarter:** keep investing in or fork NGINX; move to another proxy (the post names
  Envoy); or build their own. They chose to build.
- **Design choices:** written in **Rust**; their own permissive HTTP library (the real Internet sends
  non-standard traffic); **multithreading** so connection pools are shared across threads; work stealing on
  the **Tokio** runtime; a "life of a request" programmable interface familiar to NGINX developers.
- **Results:** a third as many new connections per second; for one major customer, reuse rose from **87.1% to
  99.92%** (160x fewer new connections); 5 ms lower median TTFB; **~70% less CPU and ~67% less memory**; and
  "a few hundred trillion requests" served without a crash caused by the service code.

## 7. What it cost them

- **The largest upfront investment of the three options.** The post says building in-house "requires the most
  upfront investment in terms of engineering effort".
- **Owning an HTTP library.** Accepting "bizarre and non-RFC compliant" traffic means maintaining that
  permissiveness themselves.
- **Years of workarounds first.** They took "the path of the least resistance" for several years before the
  return on investment seemed worth it.

## 8. Use it yourself

When an interviewer's design faces the Internet:
1. Put a reverse proxy (or CDN/API gateway) in front of your servers; say what it does: TLS, caching,
   filtering, balancing.
2. Mention connection pooling to origins and why it matters for latency.
3. Distinguish it from a forward proxy if asked.

**Canvas link:** CDN / Load Balancer / API Gateway nodes are all reverse proxies with different jobs.

## 9. Recap card and "did it stick?"

**Recap:** a forward proxy acts for clients; a reverse proxy acts for servers. A good reverse proxy reuses
connections to origins to save handshakes.

1. Which kind of proxy sits in front of web servers? *(Answer: a reverse proxy.)*
2. What was the "most critical problem" with NGINX for Cloudflare? *(Answer: poor connection reuse, because
   pools were per worker.)*
3. Why does connection reuse speed up the first byte? *(Answer: it skips new TCP and TLS handshakes.)*

## 10. Sources and "as of"

- Cloudflare Learning Center, "What is a reverse proxy?", read 17 Dec 2026.
  https://www.cloudflare.com/learning/cdn/glossary/reverse-proxy/
- Cloudflare Blog, "How we built Pingora, the proxy that connects Cloudflare to the Internet", 14 Sep 2022.
  https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/
- **As of:** 14 Sep 2022 (post) and Dec 2026 (learning page).
- The assistant/receptionist analogy is **[ours]**.
- Simplified, based on public sources.

---

## Checklist (promotion)

- [ ] A person re-reads both sources and records the claims in the Sources file (definitions; 1 trillion/day;
      NGINX limits; three options; Rust, Tokio, shared pools; a third as many connections; 87.1% → 99.92%,
      160x; 434 years; 5 ms; 70%/67%; no crash from service code).
- [ ] See the Pingora post's date on the page (metadata: 14 Sep 2022).
- [ ] Move S2E04 from the Backlog into Season 2.
