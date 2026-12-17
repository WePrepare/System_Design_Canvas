# S5E09: "Break it on purpose"

**Status:** draft v0, written 2026-12-17 (a person must re-open the sources and tick the checklist).
**Season 5, Study link:** P6 Reliability and operations.
**Concept:** chaos engineering: controlled experiments that break things on purpose to find weaknesses
before customers do.
**Concept ID:** `reliability-observability`.
**Anchors (all READ; re-opened 2026-12-17):**
- Netflix, Chaos Monkey README (GitHub `Netflix/chaosmonkey`).
- "Principles of Chaos Engineering", principlesofchaos.org (last updated March 2019; the page names no
  author).
- Zomato Engineering, "A Tale of Scale: Behind the Scenes at Zomato Tech for NYE 2023", 29 Feb 2024.
Netflix's "Simian Army" blog post is only LISTED in the Sources file and is not used. Anything marked
**[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

Every fire station runs drills. Nobody waits for a real fire to learn that the hose is too short. Yet many
software teams first discover how their system fails during a real outage, with customers watching. What if
you started small fires on purpose, on a schedule, with the hose ready?

## 2. The scale (stat callouts)

| | |
|---|---|
| **4** | steps in a chaos experiment (Principles of Chaos) |
| **randomly** | how Chaos Monkey terminates instances and containers in production |
| **14,000 minutes** | of benchmarking across 100+ services before Zomato's NYE 2023 |
| **0** | service outages during that benchmarking ("without a single service outage") |

*Sources: Principles of Chaos; Chaos Monkey README; Zomato, 2024.*

## 3. The naive approach

"We test in staging, we have monitoring, and we fix outages fast when they happen."

[Diagram: Staging environment (green ticks) next to Production (unknown, cloudy).]

## 4. Where it breaks

The Principles page explains why that isn't enough:
- "Even when all of the individual services in a distributed system are functioning properly, the
  interactions between those services can cause unpredictable outcomes."
- Weaknesses it names: "improper fallback settings when a service is unavailable; retry storms from
  improperly tuned timeouts; outages when a downstream dependency receives too much traffic; cascading
  failures when a single point of failure crashes".
- "Systems behave differently depending on environment and traffic patterns", so it "strongly prefers to
  experiment directly on production traffic".

Zomato's post says the same in practice: "despite exhaustive reviews, surprises can lurk in the system.
Imagine a seemingly minor service causing major disruptions."

## 5. The concept, simply: a scientific experiment on your own system

**The four steps (Principles of Chaos):**
1. Define **steady state**: a measurable output that shows normal behaviour (throughput, error rate,
   latency percentiles).
2. **Hypothesise** that steady state will continue in both a control group and an experimental group.
3. **Introduce real-world events**: servers crashing, disks failing, network links severed, traffic spikes.
4. Try to **disprove** the hypothesis by finding a difference between the groups.

"The harder it is to disrupt the steady state, the more confidence we have." A difference is a weakness
found before customers find it.

**Advanced principles (same page):** focus on steady-state output, vary real-world events, run in
production, **automate experiments to run continuously**, and **minimise blast radius**.

[Visual: two lanes of traffic, control and experiment; a server in the experiment lane is switched off; the
steady-state line in both stays flat (pass) or dips (weakness found).]

## 6. How the companies applied it

**Netflix (Chaos Monkey README):**
- "Chaos Monkey randomly terminates virtual machine instances and containers that run inside of your
  production environment."
- Why: "Exposing engineers to failures more frequently incentivizes them to build resilient services."
- It is "an example of a tool that follows the Principles of Chaos Engineering", and is integrated with
  Spinnaker, Netflix's continuous delivery platform.

**Zomato (NYE 2023 post):** "chaos testing and benchmarking" were "the cornerstone" of preparation. Chaos
experiments included:
- **Upstream downtime**, by injecting "unrealistically high response times" through its service mesh (built
  with Kuma).
- **Activating kill switches** to trigger degraded mode and test system sanity (S5E06).
- **Cache-miss injections** to test database reliability under stress.
- Benchmarking with safety rules: read-only or safe writes, isolation from production workloads, gradual
  load increase, and **automatic abort** if critical alerts fire.

[Visual: a service mesh with a dial on one upstream turned to "slow"; dashboards show the core order flow
holding.]

## 7. What it cost them

- **Some real risk.** The Principles page says there "must be an allowance for some short-term negative
  impact", and makes minimising blast radius the chaos engineer's "responsibility and obligation".
- **Tooling and discipline.** Zomato built an in-house benchmarking platform and safety rules; Netflix ties
  Chaos Monkey to its deployment platform.
- **Culture [ours].** Teams must accept that someone will break their service on purpose, and treat the
  findings as work, not blame.

## 8. Use it yourself

When an interviewer asks "how do you know your system is resilient?":
1. Define steady-state metrics.
2. Name experiments: kill an instance, slow a dependency, drop a cache, spike traffic.
3. Start small (one host, one region, a slice of traffic) with an abort switch.
4. Automate it, and fix what it finds.

## 9. Recap card and "did it stick?"

**Recap:** define steady state, hypothesise it holds, inject real failures, look for differences. Start
small, automate, contain the blast radius.

1. What does Chaos Monkey do? *(Answer: randomly terminates instances and containers in production.)*
2. Name one chaos experiment Zomato ran before NYE 2023. *(Answer: injected slow upstream responses,
   triggered kill switches, or injected cache misses.)*
3. Why does the Principles page prefer experimenting in production? *(Answer: systems behave differently
   with real environments and traffic.)*

## 10. Sources and "as of"

- Netflix, Chaos Monkey README, read 17 Dec 2026. https://github.com/Netflix/chaosmonkey
- "Principles of Chaos Engineering", last updated March 2019. https://principlesofchaos.org/
- Zomato Engineering, "A Tale of Scale: Behind the Scenes at Zomato Tech for NYE 2023", 29 Feb 2024.
  https://www.zomato.com/blog/a-tale-of-scale-behind-the-scenes-at-zomato-tech-for-nye-2023
- **As of:** the dates above.
- The fire-drill analogy and the culture point are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] Every claim re-traced (README quotes and Spinnaker; the four steps and five advanced principles;
      named weaknesses; Zomato's three chaos experiments, Kuma, benchmarking rules, 14,000 minutes, 100+
      services, no outage).
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
