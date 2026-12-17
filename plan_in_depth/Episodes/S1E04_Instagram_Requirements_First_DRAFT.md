# S1E04: "What are we actually building?"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion:** the source was opened and read
in full on 2026-12-17 (via the Medium copy of Instagram Engineering's post). A person must re-read it, confirm
the claims in the Sources file, and approve promotion (series rule 1).
**Season 1, Study link:** P1 Fundamentals.
**Concept:** requirements and clarifying questions: let what you need (users, team, workload) choose the
design.
**Concept ID:** none in `concepts.json` yet. Proposed: `requirements-clarifying`.
**Anchor:** Instagram Engineering, "What Powers Instagram: Hundreds of Instances, Dozens of Technologies",
2 Dec 2011. Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. The post doesn't talk about
> "requirements" by that name. The episode reads its choices as answers to requirements; say so plainly
> ("Here's how their choices follow from their situation [ours]").

---

## 1. Hook

Two teams are asked to "build a photo-sharing app". One starts drawing a global, multi-region, sharded
system. The other asks: how many users? How many engineers? What happens when someone uploads? A year later,
the second team has millions of users, and the first is still building. What did the second team know?

## 2. The scale (stat callouts)

| | |
|---|---|
| **14 million+** | users in "a little over a year" |
| **3** | engineers |
| **100+** | instances |
| **over 25** | application servers, up from "just a few" |

*Source: Instagram Engineering, 2 Dec 2011.*

## 3. The naive approach

"Design for the biggest possible future on day one." Or the opposite: "Don't think, just build."

[Diagram: a giant, empty multi-region diagram on one side; a single box labelled "app" on the other.]

## 4. Where it breaks

**[ours]** Without requirements, there's no way to tell a good design from a bad one. "Is it scalable?" means
nothing until you know *what* has to scale (uploads? reads? notifications?), *how much*, and *who* will run it.
In an interview, jumping to boxes before asking is the most common way to lose marks (S7E01).

## 5. The concept, simply: ask before you draw

**Analogy:** an architect asked to "design a house" asks how many people will live there, the budget, the
plot, whether anyone uses a wheelchair. The answers, not the architect's taste, decide the design.

**The questions [ours]:**
1. **Who and how many?** Users, growth rate.
2. **What do they do most?** Read vs write; the heaviest operation.
3. **What must be fast, and what can wait?**
4. **What must never be lost?**
5. **Who runs it?** Team size and skills are requirements too.
6. **What is out of scope?**

## 6. How the company applied it (choices read against their situation)

The post's **stated principles**: "Keep it very simple. Don't re-invent the wheel. Go with proven and solid
technologies when you can." **[ours]** With 3 engineers, operability *is* a requirement.

Each choice in the post, and the need behind it:
- **Tiny team →** run on Amazon EC2 rather than self-host ("We've only got 3 engineers").
- **Workload is CPU-bound →** app servers on High-CPU Extra-Large instances, because "our particular work-load
  is very CPU-bound rather than memory-bound".
- **Easy growth on the busiest tier →** Django app servers "easy to horizontally scale as they are stateless"
  (S2E03).
- **Disk too slow for random reads →** EBS "doesn't support enough disk seeks per second, so having all of our
  working set in memory is extremely important".
- **Uploads must feel instant →** sharing to Twitter/Facebook and notifying subscribers go into a **task queue**
  (Gearman, about 200 workers) "so that media uploads can finish quickly". **Feed fan-out** also runs there "so
  posting is as responsive for a new user as it is for a user with many followers" (S4E06).
- **Photos must not be lost →** stored in Amazon S3, served through CloudFront; databases in master-replica
  pairs with frequent EBS snapshots.
- **Know when something breaks →** Munin graphs (including business metrics like signups per minute), Pingdom,
  PagerDuty, Sentry.

[Visual: each requirement card on the left draws a line to the component it chose on the right.]

## 7. What it cost them

- **Being on someone else's cloud.** They noted EC2 quirks (earlier Ubuntu versions froze under high traffic)
  and EBS's limited disk seeks, which forced memory-heavy instances.
- **"Simple" still means many parts.** "Dozens of technologies" in the title: Nginx, ELB, Route53, Django,
  Gunicorn, PostgreSQL, Redis, Memcached, Solr, Gearman, S3, CloudFront, monitoring tools.
- **Revisiting later.** The post says self-hosting is "something we may revisit in the future". Requirements
  change, so designs must too **[ours]**.

## 8. Use it yourself

In the first four minutes of any design interview:
1. Ask the six questions above; write the answers down.
2. Repeat back the top two requirements before drawing anything.
3. When you choose a component, say which requirement it serves.

**Canvas link:** the Clarify phase and the notes panel.

## 9. Recap card and "did it stick?"

**Recap:** requirements choose the design: users, workload, what must be fast, what must not be lost, and who
runs it.

1. What were Instagram's three stated principles? *(Answer: keep it very simple; don't reinvent the wheel; use
   proven, solid technologies.)*
2. Why did Instagram put sharing and fan-out in a task queue? *(Answer: so uploads and posting finish quickly
   while heavy work runs in the background.)*
3. Name one requirement that isn't about users. *(Answer: team size, budget, or operational skills.)*

## 10. Sources and "as of"

- Instagram Engineering, "What Powers Instagram: Hundreds of Instances, Dozens of Technologies", 2 Dec 2011.
  Read at https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad
  (original listed URL: instagram-engineering.com/…).
- **As of:** 2 Dec 2011.
- Reading the choices as answers to requirements, the house analogy and the question list are **[ours]**.
- Simplified, based on public sources, as of Dec 2011.

---

## Checklist (promotion)

- [ ] A person re-reads the post and records in the Sources file: 14M+ users; 3 engineers; 100+ instances;
      over 25 app servers; stateless; CPU-bound; EBS seeks; Gearman ~200 workers; fan-out in Gearman; S3 and
      CloudFront; master-replica with snapshots; principles.
- [ ] Framing check: "requirements" reading is labelled ours.
- [ ] Move S1E04 from the Backlog into Season 1 in the series file.
