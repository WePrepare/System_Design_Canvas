# S2E02: "Who decides which server gets your request?"

**Status:** draft v0, written 2026-12-17 (a person must re-open the sources and tick the checklist).
**Season 2, Study link:** P2 Core building blocks.
**Concept:** load balancing: spreading requests across servers, layer 4 vs layer 7, and keeping a
connection on the same server.
**Concept ID:** `load-balancing`. Related: `consistent-hashing` (S4E02).
**Anchors (both READ, Sources file row S2E02; re-opened 2026-12-17):**
- Eisenbud et al., "Maglev: A Fast and Reliable Software Network Load Balancer", NSDI 2016 (Google).
  The **full paper** was opened this time, not only the abstract.
- Katran README (Meta, open source, GitHub `facebookincubator/katran`), read 2026-12-17.
Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

You and a million other people open the same search page at the same second. Behind one web address
sit thousands of machines. Something has to choose, for every single packet, which machine answers.
It has to be fast, fair, and never send half of your conversation to one machine and half to another.

## 2. The scale (stat callouts)

| | |
|---|---|
| **since 2008** | Maglev has served Google's traffic |
| **almost all** | of Google's incoming user traffic goes through it (as of the paper) |
| **10 Gbps** | link that a single Maglev machine can saturate, with small packets |
| **about 350 ns** | normally taken to process one packet |

*Source: Maglev paper, NSDI 2016.*

## 3. The naive approach

"Buy a big hardware load balancer and put it in front of the servers." Or even simpler: "Round-robin:
send request 1 to server A, request 2 to server B, and so on."

[Diagram: Client -> one Load Balancer box (drawn as a big appliance) -> four Application Service boxes.]

## 4. Where it breaks

The Maglev paper names the problems with hardware load balancers:
- Capacity is limited by the box, and growing it usually means **buying and physically installing new
  hardware**.
- Deployed in pairs for redundancy, they still have a single point of strain.

And round-robin per packet breaks connections **[ours, consistent with the paper's reasons]**: a TCP
connection is many packets. If packet 1 goes to server A and packet 2 to server B, server B has never
heard of this connection. Maglev's paper says it hashes each packet's **5-tuple** (source and
destination IP and port, plus protocol) instead of round-robin, partly to avoid reordering and so that
one connection's backend is chosen once.

[Visual: a dot-stream (one connection) gets split by round-robin across two servers; server B shows a
puzzled "?" and drops it.]

## 5. The concept, simply: a host at the door who remembers you

**Analogy:** a busy restaurant with several waiters. The host at the door seats each new party at a
waiter's table, spreading parties evenly. Once you are seated, every course comes from the *same*
waiter. If a waiter goes home sick, only their tables are reseated; everyone else is left alone.

**The pieces [ours, summary]:**
- **Spread:** pick a server for each new connection, evenly (or weighted by capacity).
- **Stick:** keep every packet of a connection on the same server (connection tracking).
- **Survive change:** when servers are added or removed, move as few existing connections as possible
  (consistent hashing, S4E02).
- **Layer 4 vs layer 7:** an L4 balancer looks only at addresses and ports and moves packets fast; an
  L7 balancer reads the HTTP request (host, path, cookies) and can route by content. Big sites often
  put L4 in front of a fleet of L7 balancers.

[Visual: the host at the door (L4) seating parties; inside, a maître d' (L7) reading each party's
booking and sending them to the right room.]

## 6. How the companies applied it

**Google Maglev (as described in the paper):**
- **Software on ordinary servers**, not special hardware: "a large distributed software system that
  runs on commodity Linux servers". Capacity grows by **adding machines** (scale out), with **N+1
  redundancy**.
- **Routers spread packets across Maglev machines** using ECMP (Equal Cost Multipath): every Maglev
  machine announces the same service address (VIP) at the same cost.
- **Each Maglev machine picks a backend** with a new form of **consistent hashing** that spreads load
  very evenly, then **records the choice in a connection tracking table**, so later packets of the same
  connection reuse it.
- **Built for speed:** line rate on 10 Gbps links; the paper notes that with 100-byte packets that is
  about 9.06 million packets per second to keep up with.

**Meta Katran (as described in its README):**
- A **layer 4** load balancer whose job is to let Meta "easily scale out Layer7 load balancers".
- Runs inside the Linux kernel using **XDP/BPF** for fast packet processing; performance scales with the
  network card's receive queues.
- Checks whether it has seen a packet's session before and, if so, sends it to the **same** backend;
  otherwise picks one with a **modified Maglev hashing**, which also supports unequal weights.
- Works in **DSR (direct service response)** mode: replies go from the server straight back to the
  user, not back through the load balancer.

[Visual: routers fanning packets across a row of Maglev boxes; each box with a small "connection
table"; then Katran in front of a row of L7 balancers, with reply arrows bypassing Katran.]

## 7. What it cost them

- **Building your own is a big project.** The Maglev paper exists because Google built and operated a
  whole distributed system to replace a box you can buy. That makes sense at Google's scale, rarely at
  a startup's **[ours]**.
- **Remembering connections costs memory, and memory is finite.** The paper describes a fixed-size
  connection tracking table per machine.
- **Changes move some connections anyway [ours].** Consistent hashing *minimises* moved connections when
  backends change; it does not make the number zero.

## 8. Use it yourself

When an interviewer's diagram needs a load balancer:
1. Say where it sits and whether it is L4 or L7, and why.
2. Say how it picks a server (round-robin, least connections, hashing) and how it keeps a connection
   on one server if that matters.
3. Say what happens when a server dies or is added (health checks; consistent hashing).
4. Don't let the load balancer itself be the single point of failure: run several.

**Canvas link:** the Load Balancer node; label the edge into it "L4" or "L7".

## 9. Recap card and "did it stick?"

**Recap:** spread connections evenly, keep each connection on one server, move as few as possible when
servers change. L4 is fast and blind to content; L7 reads the request.

1. Why does Maglev hash the 5-tuple instead of using round-robin per packet? *(Answer: so all packets
   of a connection go to the same backend and arrive in order.)*
2. How do Google's routers spread traffic across Maglev machines? *(Answer: ECMP; each machine
   announces the same VIP at equal cost.)*
3. What is Katran's main job at Meta? *(Answer: a layer 4 balancer that lets Meta scale out its
   layer 7 load balancers.)*

## 10. Sources and "as of"

- D. E. Eisenbud et al., "Maglev: A Fast and Reliable Software Network Load Balancer", NSDI 2016.
  https://research.google/pubs/maglev-a-fast-and-reliable-software-network-load-balancer/
  (paper PDF: https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/44824.pdf)
- Katran README, Meta (facebookincubator), read 17 Dec 2026. https://github.com/facebookincubator/katran
- **As of:** Maglev, 2016 paper; Katran, README as read on 17 Dec 2026.
- The restaurant analogy and the L4/L7 summary are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] Maglev claims re-traced to the paper (since 2008; almost all incoming user traffic; commodity
      Linux servers; ECMP; N+1; consistent hashing + connection tracking; 10 Gbps with small packets;
      9.06 Mpps at 100-byte packets; about 350 ns per packet).
- [ ] Katran claims re-traced to the README (L4 to scale out L7; XDP/BPF; same-session backend;
      modified Maglev hashing with weights; DSR only).
- [ ] Sources file row S2E02 updated: full Maglev paper now READ.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
