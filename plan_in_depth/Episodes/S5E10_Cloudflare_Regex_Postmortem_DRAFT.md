# S5E10: "One regex took down the internet"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 5, Study link:** P6 Reliability and operations.
**Concept:** learning from a postmortem: contributing factors, staged rollouts, and fixing the system, not
the person.
**Concept ID:** `reliability-observability`.
**Anchor:** John Graham-Cumming, "Details of the Cloudflare outage on July 2, 2019", Cloudflare Blog,
July 2019 (READ, Sources file row S5E10; re-opened 2026-12-17). All times UTC, from the post. **Confirm
the exact publication date on the page.** Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. The title is a hook: the outage hit
> Cloudflare's network, not "the internet". Keep the body precise ("every Cloudflare domain").

---

## 1. Hook

An engineer ships a small change to a security rule. It passes every test. Within minutes, websites all
over the world show "502 Bad Gateway". The cause is a single line of pattern-matching text. A postmortem
asks the useful question: not "who did it?", but "why did the system let one line do this?"

## 2. The scale (stat callouts)

| | |
|---|---|
| **27 minutes** | of outage |
| **80%** | of traffic lost, as reported to the author during the incident |
| **~2.29 s** | p99 for a change to reach every machine worldwide via Quicksilver |
| **3,868** | WAF rules then inspected by hand for the same problem |

*Source: Cloudflare, July 2019.*

## 3. The naive approach

"Security rules must go out fast to stop new attacks, so push every rule change to every server at once."

[Diagram: engineer -> build and tests -> a global config store (Quicksilver) -> every edge server.]

## 4. Where it breaks

The timeline, as described:
1. **13:42:** a minor change to XSS-detection rules deploys automatically, after tests pass.
2. The new rule contains a **regular expression that backtracked enormously**, exhausting CPU on "every CPU
   core that handles HTTP/HTTPS traffic on the Cloudflare network worldwide". Visitors to any Cloudflare
   domain see **502 errors**.
3. **13:45:** first page (a synthetic WAF test), then many more; early speculation about an unknown attack.
4. **14:00:** the WAF is identified as the cause; **14:02** a "global terminate" of the WAF is proposed.
5. Getting there is slow: some team members had lost access because unused credentials are disabled for
   security, internal tools sat behind the affected network, and a rarely used **bypass** was needed.
6. **14:07:** global WAF termination; **14:09:** traffic and CPU back to normal worldwide.
7. **14:52:** fix confirmed in one city with a subset of traffic; WAF re-enabled globally.

## 5. The concept, simply: ask "why" until you reach the system

**Analogy:** a plane incident report doesn't stop at "pilot error". It asks why the checklist allowed it,
why the alarm sounded late, why the backup failed. Each answer is a fix.

**What a good postmortem contains [ours, summary]:** a timeline; impact; **all** contributing factors (not
one root cause); what went well; actions with owners and dates; and no blame on individuals.

**Cloudflare's own list of contributing factors (as published):**
- A CPU-protection that would have helped **had been removed by mistake** in a refactor weeks earlier.
- The **regular expression engine had no complexity guarantees** (PCRE backtracking).
- The **test suite couldn't detect excessive CPU use**.
- The process allowed a **non-emergency rule change to go global without a staged rollout**.
- The **rollback plan** required running the full WAF build twice, which took too long.
- The first global traffic-drop alert **fired too late**; the **status page** was slow to update.
- Access problems: lost credentials, an untrained **bypass**, and customers unable to reach the dashboard and
  API because those also pass through Cloudflare's edge.

[Visual: a "why?" ladder from the 502 page down through regex, tests, rollout process, rollback, alerting,
access, each rung becoming an action item.]

## 6. How the company applied it

**The contrast the post draws:** Cloudflare's software releases go through "animal PoPs": **DOG** (employee
traffic), **PIG** (a small subset of non-paying customer traffic), three **Canary** PoPs, then global, a
process taking "hours or days". WAF rules skipped this **by design**, to respond to threats fast, and
travelled through **Quicksilver**, which distributes about **350 changes per second** with a p99 of 2.29 s
to every machine.

**Actions listed in the post:**
- Re-introduce the removed CPU protection. (Done.)
- Manually inspect all **3,868** WAF rules for excessive backtracking. (Inspection complete.)
- Add **performance profiling** for all rules to the test suite.
- Switch to the **re2 or Rust regex engine**, both with run-time guarantees.
- Change the procedure to **staged rollouts** for rules, keeping emergency global deploys for active attacks.
- An emergency way to take the Dashboard and API off Cloudflare's edge.

## 7. What it cost them

- **Speed vs safety.** Staged rollouts slow down every rule change, the very speed the WAF valued.
- **A global outage after six years without one,** and the post's plain words: "We're ashamed it happened."
- **Public honesty.** Publishing the regex, the timeline and every mistake is a choice that costs pride and
  builds trust; the post opens with a 2010 email saying "100% transparency is best".

## 8. Use it yourself

When an interviewer asks "tell me about a failure" or "how do you deploy safely?":
1. Stage rollouts (internal → small slice → canaries → global) and say how you'd roll back fast.
2. Make tests check performance, not just correctness.
3. Keep a kill switch per component, and make sure people can reach it during an outage.
4. Write blameless postmortems that list all contributing factors and owned actions.

## 9. Recap card and "did it stick?"

**Recap:** outages have many contributing factors. Stage rollouts, test for cost as well as correctness,
keep working kill switches, and write blameless postmortems.

1. Why did a WAF rule reach every server in seconds? *(Answer: WAF rules skipped staged rollouts by design and
   were distributed globally through Quicksilver.)*
2. Name two of Cloudflare's follow-up actions. *(Answer: any two from the list in section 6.)*
3. What should a test suite have measured that it didn't? *(Answer: CPU cost / performance of each rule.)*

## 10. Sources and "as of"

- John Graham-Cumming, "Details of the Cloudflare outage on July 2, 2019", Cloudflare Blog, July 2019.
  https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/
- **As of:** July 2019 (the actions' ETAs were July 2019).
- The postmortem checklist and the aircraft analogy are **[ours]**.
- Simplified, based on public sources, as of Jul 2019.

---

## Checklist

- [ ] Every time and claim re-traced (13:42, 13:45, 14:00, 14:02, 14:07, 14:09, 14:52; 27 minutes; 80%;
      every HTTP core; 502s; contributing factors; DOG/PIG/Canary; 350 changes/s; p99 2.29 s; 3,868 rules;
      the action list; six years without a global outage).
- [ ] Publication date confirmed.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
