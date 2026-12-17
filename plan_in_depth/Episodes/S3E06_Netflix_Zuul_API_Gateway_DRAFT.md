# S3E06: "One front door for a thousand devices"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion.** The planned source was opened
and read in full on 2026-12-17. A person must re-read it, record the claims (including the figures the Sources
file said to confirm), and approve.
**Season 3, Study link:** P2 Core building blocks.
**Concept:** the API gateway / edge service: one programmable front door for routing, auth, insight and
protection.
**Concept ID:** none in `concepts.json` yet. Proposed: `api-gateway`. Related: `load-balancing`,
`rate-limiting`.
**Anchor:** Netflix Technology Blog, "Announcing Zuul: Edge Service in the Cloud", **12 Jun 2013**. Anything
marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. The Sources file's snippet figures
> (1,000+ device types; 50,000+ requests/sec at peak) are **confirmed** by the post.

---

## 1. Hook

Netflix runs on TVs, phones, game consoles, laptops and set-top boxes, thousands of kinds of device. Every one
of them knocks on the same door. Behind it are hundreds of services. If one model of device starts
misbehaving and flooding the system, how do you slow down just that one, today, without shipping new code?

## 2. The scale (stat callouts)

| | |
|---|---|
| **over 1,000** | different device types supported by the Netflix API |
| **over 50,000** | requests per second at peak |
| **4** | standard filter stages: PRE, ROUTING, POST, ERROR |
| **0–20 s** | random delay in the post's example filter for a misbehaving device |

*Source: Netflix Technology Blog, 12 Jun 2013.*

## 3. The naive approach

"Let each device talk to whichever back-end services it needs, directly. Each service handles its own auth,
logging and limits."

[Diagram: many Client types -> arrows straight to many Application Service boxes.]

## 4. Where it breaks

**[ours]** Every service re-implements auth, logging, limits and routing rules, slightly differently. Clients
must know the internal layout. Changing routing (to test a new build, move a region, or isolate a bad device)
means changing many services or many clients.

The post names Netflix's pressures: UI teams "continuously push changes" for new features and A/B tests; new
AWS regions and countries are added; and the system must stay resilient. That needs "a robust edge service that
enables rapid development, great flexibility, expansive insights, and resiliency".

## 5. The concept, simply: a front desk with rules you can change on the fly

**Analogy:** a building's front desk. Every visitor passes it. The desk checks ID, signs people in, directs
them to the right floor, turns some away, and can follow new instructions the moment management changes the
rules, without rebuilding the building.

**An API gateway [ours, summary]:** the single entry point that applies cross-cutting rules (authentication,
routing, rate limiting, logging, metrics) before requests reach services.

## 6. How the company applied it

As the post describes Zuul:
- **Filters are the core.** Each has a **type** (when it runs), an **order**, **criteria** (when it applies) and an
  **action**. Filters share state through a per-request **RequestContext**.
- **Standard stages:** **PRE** (authentication, choosing origins, debug logging), **ROUTING** (build and send the
  origin request, via Apache HttpClient or Netflix Ribbon), **POST** (add headers, gather metrics, stream the
  response back), **ERROR**. Custom types too, like **STATIC** responses generated inside Zuul.
- **Changed at run time:** filters are written in Groovy, dropped into watched directories, and "dynamically
  compiled into the running server" for subsequent requests.
- **What Netflix uses it for:** authentication, insights, stress testing, canary testing, dynamic routing, load
  shedding, security, static responses, multi-region resiliency.
- **Examples from the post:**
  - Delaying requests from a malfunctioning device type to spread load on the origin (the 0–20 s random sleep).
  - A "SurgicalDebugFilter" that routes matching customers or devices to an isolated debug cluster, so a
    problem affecting a few users can be watched in real time instead of searching billions of logged requests
    in Hadoop.
  - **Stress testing:** a filter steadily increases traffic to a small cluster to measure capacity and inform
    EC2 needs and autoscaling policies.
- **Built from other Netflix tools:** Hystrix around calls to origins (S5E03), Ribbon for outbound calls and
  load balancing, Turbine for real-time metrics, Archaius for dynamic configuration.

[Visual: a request passes PRE → ROUTING → origin → POST; a new filter card slides in at run time and one
device's requests turn amber and slow down.]

## 7. What it cost them

- **A critical choke point [ours].** Every request crosses the gateway; it must be highly available and fast,
  which is why it wraps origins in Hystrix and is run as a cluster.
- **Power to change production instantly.** Run-time filters let you fix things fast, and break things fast
  **[ours]**; changes need review and observability.
- **Language and runtime ties.** Filters were Groovy on the JVM at the time.

## 8. Use it yourself

When an interviewer's design has many clients and many services:
1. Put an API gateway at the edge.
2. List what it does: auth, routing, rate limiting (S3E05), metrics, canary routing.
3. Keep business logic out of it; keep it horizontally scalable and protected with timeouts and circuit
   breakers.

**Canvas link:** the API Gateway node between Load Balancer and services.

## 9. Recap card and "did it stick?"

**Recap:** one programmable front door applies shared rules (auth, routing, limits, insight) to every request,
and can be changed without redeploying services.

1. Name Zuul's four standard filter types. *(Answer: PRE, ROUTING, POST, ERROR.)*
2. How did Netflix change Zuul's behaviour without redeploying? *(Answer: Groovy filters dropped into watched
   directories, compiled into the running server.)*
3. What did the SurgicalDebugFilter do? *(Answer: routed matching requests to an isolated debug cluster.)*

## 10. Sources and "as of"

- Netflix Technology Blog, "Announcing Zuul: Edge Service in the Cloud", 12 Jun 2013.
  https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee
- **As of:** 12 Jun 2013. Zuul was later rewritten (Zuul 2); not covered here.
- The front-desk analogy and section 7 points marked ours are **[ours]**.
- Simplified, based on public sources, as of Jun 2013.

---

## Checklist (promotion)

- [ ] A person re-reads the post and records: 1,000+ device types; 50,000+ req/s at peak; filter model; four
      stages + STATIC; run-time Groovy filters; uses list; device-delay, SurgicalDebugFilter and stress-test
      examples; Hystrix, Ribbon, Turbine, Archaius.
- [ ] Move S3E06 from the Backlog into Season 3.
