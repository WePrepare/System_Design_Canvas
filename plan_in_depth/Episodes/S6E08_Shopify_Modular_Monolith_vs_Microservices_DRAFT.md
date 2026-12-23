# S6E08: "Do you really need microservices?"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion.** Shopify's own post (not the
InfoQ coverage) was opened and read in full on 2026-12-17; the Envoy docs page was re-read the same day. On
2026-12-18 the **Prime Video** article was recovered from the Internet Archive (its URL now redirects elsewhere)
and read in full; it is added to section 6. A person must re-read all three, record the claims and approve.
**Review pack:** [Backlog_Review_Pack.md](Backlog_Review_Pack.md#s6e08).
**Season 6, Study link:** P7 Architecture patterns.
**Concept:** monolith, modular monolith and microservices; and the service mesh (sidecar proxies) that
microservices often need.
**Concept ID:** none in `concepts.json` yet. Proposed: `microservices-and-mesh`.
**Anchors:**
- Kirsten Westeinde, "Deconstructing the Monolith: Designing Software that Maximizes Developer Productivity",
  Shopify Engineering, **21 Feb 2019**.
- Marcin Kolny, "Scaling up the Prime Video audio/video monitoring service and reducing costs by 90%", Prime
  Video Tech, **22 Mar 2023** (read from the Internet Archive's copy).
- Envoy documentation, "What is Envoy" (read 17 Dec 2026). The page doesn't name the company that created Envoy;
  neither does this episode.
Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

Every conference talk says big companies split their code into hundreds of small services. One of the largest
Ruby on Rails codebases in the world, worked on by over a thousand developers, looked at that advice and said:
not for us, not yet. What did they do instead, and what do you need if you *do* go to microservices?

## 2. The scale (stat callouts)

| | |
|---|---|
| **over a decade** | that Shopify's codebase had been worked on (as of 2019) |
| **more than a thousand** | developers |
| **around 6,000** | Ruby classes labelled by hand into components |
| **2016** | when Shopify says it outgrew the plain monolith |

*Source: Shopify Engineering, 2019.*

## 3. The naive approach

Two opposite ones:
- "Keep everything in one codebase, with no boundaries." (A plain monolith.)
- "Split everything into microservices." (The trend.)

[Diagram A: one big Application Service with tangled internal arrows. Diagram B: twenty small services with arrows
crossing the network everywhere.]

## 4. Where it breaks

**The plain monolith, as Shopify describes it:**
- "Extremely fragile with new code having unexpected repercussions": a change to tax calculation could break
  shipping-rate tests without it being obvious why.
- Tests "difficult to write, and very slow to run on CI".
- New developers needed to understand orders, payments "and much more" to ship their first feature.
- Root cause: "a lack of boundaries between distinct functionality".

**Microservices, as Shopify weighs them:** they "would address the problems", but bring "another whole suite":
multiple test and deploy pipelines, infrastructure per service, data not always available "when we need it", and
"communicating between services means crossing the network, which adds latency and decreases reliability with every
call"; large refactors need coordinated changes and deploys across services.

## 5. The concept, simply: walls inside the house before separate houses

**Analogy:** a growing family in one house fights over every room. You can build interior walls and rules ("this is
the kitchen, knock first") before buying everyone separate houses across town, which bring travel time and separate
bills.

**Three shapes [ours, summary]:**

| | Monolith | Modular monolith | Microservices |
|---|---|---|---|
| Deploy units | 1 | 1 | many |
| Boundaries | none enforced | enforced in code | enforced by the network |
| Calls between parts | function calls | function calls through defined interfaces | network calls |
| Main cost | coupling | discipline and tooling | operations, latency, distributed failures |

**If you go to microservices, the network becomes your problem.** Envoy's docs describe one answer: an **out-of-process
proxy** "designed to run alongside every application server". "All of the Envoys form a transparent communication mesh
in which each application sends and receives messages to and from localhost and is unaware of the network topology."
That's a **service mesh**: sidecar proxies handling routing, retries, rate limiting, TLS and observability for every
service, in any language.

## 6. How the companies applied it

**Shopify (2019):**
- Chose to evolve into a **modular monolith**: "keep all of the code in one codebase, but ensure that boundaries were
  defined and respected between different components".
- **Data first:** a survey of developers identified the main pain points before choosing a solution.
- **"Componentization"** (initially "Break-Core-Up-Into-Multiple-Pieces"), started in early 2017: reorganise code by
  real-world concepts (orders, shipping, inventory, billing) instead of Rails' models/views/controllers; each component
  as its own mini Rails app; around 6,000 classes labelled into components in a spreadsheet.
- The post's stance: "there is no one size fits all best solution"; the right architecture depends "on what phase of
  its growth it is in".

**Prime Video (2023): one team went the other way.** A tool that checks the quality of every live stream was
first built "as a distributed system using serverless components (for example, AWS Step Functions or AWS
Lambda)". Two things hurt:
- **A scaling wall:** "the way we used some components caused us to hit a hard scaling limit at around **5% of the
  expected load**". The orchestration "performed multiple state transitions for every second of the stream", and
  Step Functions "charges users per state transition".
- **Paying to move data between parts:** video frames were uploaded to S3 by one microservice and downloaded by
  others, and "the high number of Tier-1 calls to the S3 bucket was expensive".

The fix: "we packed all of the components into a single process", so frames moved in memory instead of through
S3. Result: "Moving our service to a monolith reduced our infrastructure cost by **over 90%**." The cost they name:
detectors "only scale vertically because they all run within the same instance", so they run several copies of
the service, each with a different subset of detectors. Their conclusion: microservices and serverless "do work
at high scale, but whether to use them over monolith has to be made on a case-by-case basis."

**Envoy (docs):** language-independent sidecar; L3/L4 and HTTP L7 filter chains (rate limiting, routing); HTTP/2
between Envoys "to create a mesh of persistent connections"; upgraded across the infrastructure without touching
applications.

## 7. What it cost them

- **Modular monolith:** it doesn't give independent deploys or scaling per component **[ours]**, and boundaries only
  hold if tools enforce them; Shopify describes a multi-year effort.
- **Microservices + mesh:** an extra process next to every service, and a control layer to configure them all **[ours]**.

## 8. Use it yourself

When an interviewer asks "monolith or microservices?":
1. Ask about team size and how often teams block each other.
2. Suggest a modular monolith first; split out a service only where independent scaling or deployment clearly pays.
3. If you split, name the network costs and how you handle them (timeouts, retries, circuit breakers, a service mesh).

## 9. Recap card and "did it stick?"

**Recap:** the monolith's problem is missing boundaries, not one deploy. A modular monolith adds boundaries without
network costs; microservices add network costs, often handled by a sidecar mesh.

1. What did Shopify choose instead of microservices? *(Answer: a modular monolith.)*
2. Why did Prime Video's monitoring tool get over 90% cheaper as a monolith? *(Answer: it stopped paying per
   orchestration state transition and per S3 call to pass frames between services; frames moved in memory.)*
3. Name one microservices cost Shopify listed. *(Answer: any of: many pipelines; infrastructure per service; network
   latency and reliability; data access; cross-service refactors.)*
4. What is an Envoy sidecar? *(Answer: a proxy running beside each application server; together they form a mesh
   and apps just talk to localhost.)*

## 10. Sources and "as of"

- Kirsten Westeinde, "Deconstructing the Monolith: Designing Software that Maximizes Developer Productivity", Shopify
  Engineering, 21 Feb 2019. https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity
- Marcin Kolny, "Scaling up the Prime Video audio/video monitoring service and reducing costs by 90%", Prime Video
  Tech, 22 Mar 2023. Original URL now redirects to a general Amazon page; archived copy read on 2026-12-18:
  https://web.archive.org/web/20230323220106/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90
- Envoy docs, "What is Envoy", read 17 Dec 2026. https://www.envoyproxy.io/docs/envoy/latest/intro/what_is_envoy
- **As of:** Feb 2019 (Shopify); Mar 2023 (Prime Video); docs as read on 17 Dec 2026.
- The house analogy, the comparison table and section 7 are **[ours]**.

---

## Checklist (promotion)

- [ ] A person re-reads both and records: >1,000 developers; >decade; outgrown in 2016; fragility/tests/onboarding;
      microservices costs; modular monolith definition; survey; Componentization from early 2017; ~6,000 classes;
      Envoy out-of-process mesh, filters, HTTP/2 mesh.
- [ ] A person opens the archived Prime Video article and records: serverless first version; hard limit at ~5%
      of expected load; per-state-transition charges; Tier-1 S3 calls; single process; over 90% cheaper; vertical
      scaling of detectors and cloned copies; "case-by-case".
- [ ] Move S6E08 from the Backlog into Season 6.
