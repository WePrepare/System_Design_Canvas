# S5E08: "How do you know it's working?"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion.** The two needed chapters of the
Google SRE book ("Service Level Objectives" and "Monitoring Distributed Systems") were opened and read in full on
2026-12-17. A person must re-read them, record the claims and approve.
**Season 5, Study link:** P6 Reliability and operations.
**Concept:** monitoring and service levels: SLIs, SLOs and SLAs; the four golden signals; symptoms vs causes;
percentiles not averages.
**Concept ID:** `reliability-observability`.
**Anchors:** Google, *Site Reliability Engineering* (O'Reilly, 2016; free online at sre.google):
Chapter 4 "Service Level Objectives" and Chapter 6 "Monitoring Distributed Systems". Anything marked **[ours]** is
our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. Tracing (also in the backlog title) is not
> covered by these two chapters; leave it to the Study track or find a source.

---

## 1. Hook

Your dashboard has 400 graphs and they're all green. Users are complaining the app is slow. Another day, a
graph goes red at 3 a.m. and wakes someone up, and users notice nothing. Which numbers actually tell you
whether your service is working for the people using it?

## 2. The scale (stat callouts)

| | |
|---|---|
| **4** | golden signals: latency, traffic, errors, saturation |
| **99.95%** | "three and a half nines": the published Google Compute Engine availability target cited in the book |
| **100 ms** | the book's example SLO for average search latency |
| **every quarter** | Google takes global Chubby down on purpose if it has been *too* reliable |

*Source: Google SRE book, chapters 4 and 6.*

## 3. The naive approach

"Graph everything. Alert when anything looks unusual. Report the average response time."

[Diagram: a wall of graphs; a pager going off constantly.]

## 4. Where it breaks

The book's warnings:
- **Too many indicators:** "Choosing too many indicators makes it hard to pay the right level of attention to the
  indicators that matter."
- **Averages hide pain:** "A simple average can obscure these tail latencies"; better to think of metrics "as
  distributions rather than averages", using percentiles (the 99th or 99.9th shows "a plausible worst-case
  value").
- **Noisy paging:** "When pages occur too frequently, employees second-guess, skim, or even ignore incoming
  alerts", sometimes missing a real one.
- **Over-reliance on a too-reliable service:** global **Chubby** failed so rarely that teams added dependencies
  "assuming that it would never go down", and then couldn't cope when it did.

## 5. The concept, simply: pick a few promises, measure them well

**Definitions (from chapter 4):**
- **SLI (indicator):** "a carefully defined quantitative measure of some aspect of the level of service", e.g.
  request latency, error rate, throughput, availability.
- **SLO (objective):** "a target value or range of values for a service level that is measured by an SLI", e.g.
  "average search request latency should be less than 100 milliseconds".
- **SLA (agreement):** a contract with consequences for missing the SLOs. The test: "what happens if the SLOs
  aren't met?" If there's no explicit consequence, it's an SLO.

**The four golden signals (chapter 6):** "If you can only measure four metrics of your user-facing system, focus
on these four":
- **Latency** (and track the latency of errors separately; "a slow error is even worse than a fast error").
- **Traffic** (demand, e.g. requests per second).
- **Errors** (explicit like HTTP 500s, implicit like a 200 with wrong content, or by policy).
- **Saturation** (how "full" the service is).

**Symptoms vs causes:** monitoring answers "what's broken?" (symptom: "I'm serving HTTP 500s") and "why?" (cause:
"database servers are refusing connections"). Page people on symptoms users feel **[ours, reading of the chapter's
emphasis]**.

**White-box vs black-box:** heavy white-box (internals: logs, metrics) plus "modest but critical" black-box
(testing from outside, the way users see it).

**Analogy [ours]:** a doctor checks a few vital signs (pulse, temperature, blood pressure, breathing) before ordering
a hundred tests.

## 6. How the company applied it

As the chapters describe Google SRE practice:
- **SLOs drive behaviour**, including deliberately *not* exceeding them. For global Chubby, "SRE makes sure that
  global Chubby meets, but does not significantly exceed, its service level objective". If a quarter passes without
  a real failure pushing availability below target, "a controlled outage will be synthesized", to flush out
  unreasonable dependencies early.
- **Dashboards answer basic questions** and "normally include some form of the four golden signals".
- **Paging rules stay simple:** the parts of monitoring that page a human "need to be very simple and robust", and
  should "represent a clear failure".
- **SRE generally stays out of writing SLAs**, which are business contracts.

[Visual: four large dials (latency p99, traffic, errors, saturation) replace the wall of graphs; one SLO line across
the latency dial; a symptom alert pages, a cause graph helps debug.]

## 7. What it cost them

- **Choosing few metrics means ignoring some.** The book warns that too few "may leave significant behaviors of your
  system unexamined"; it's a judgement call.
- **Planned outages.** Taking Chubby down on purpose causes real, if controlled, disruption.
- **Percentiles need more data and care than averages [ours].**

## 8. Use it yourself

When an interviewer asks "how would you monitor this?":
1. Name 2–4 SLIs users feel (e.g. p99 latency, error rate) and an SLO for each.
2. Mention the four golden signals for every service.
3. Page on symptoms; use cause-level metrics for debugging.
4. Use percentiles, not averages, for latency.

## 9. Recap card and "did it stick?"

**Recap:** SLI = what you measure; SLO = the target; SLA = the contract. Watch latency, traffic, errors,
saturation. Alert on symptoms. Use percentiles.

1. What's the difference between an SLO and an SLA? *(Answer: an SLA has explicit consequences if the SLO is missed.)*
2. Name the four golden signals. *(Answer: latency, traffic, errors, saturation.)*
3. Why did Google take global Chubby down on purpose? *(Answer: it was so reliable that teams depended on it never
   failing; planned outages flushed out those dependencies.)*

## 10. Sources and "as of"

- Google, *Site Reliability Engineering*, Chapter 4 "Service Level Objectives".
  https://sre.google/sre-book/service-level-objectives/
- Google, *Site Reliability Engineering*, Chapter 6 "Monitoring Distributed Systems".
  https://sre.google/sre-book/monitoring-distributed-systems/
- **As of:** book published 2016; chapters read 17 Dec 2026.
- The vital-signs analogy and the "page on symptoms" reading are **[ours]**.
- Simplified, based on public sources.

---

## Checklist (promotion)

- [ ] A person re-reads both chapters and records: SLI/SLO/SLA definitions and test; 99.95% GCE example; 100 ms
      example; distributions not averages; too many indicators; four golden signals and error latency; symptoms vs
      causes; white-box vs black-box; simple paging rules; Chubby planned outages.
- [ ] Decide what to do about "tracing" in the backlog title (not covered by these chapters).
- [ ] Move S5E08 from the Backlog into Season 5.
