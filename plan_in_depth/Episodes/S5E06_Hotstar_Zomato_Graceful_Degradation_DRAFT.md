# S5E06: "Fail gracefully, not completely"

**Status:** draft v0, written 2026-12-17 (a person must re-open the sources and tick the checklist).
**Season 5, Study link:** P6 Reliability and operations.
**Concept:** graceful degradation and kill switches: keep the core working by turning off what isn't
essential.
**Concept ID:** `reliability-observability`.
**Anchors (both READ; re-opened 2026-12-17):**
- Gaurav Kamboj (Hotstar), "Scaling hotstar.com for 25 million concurrent viewers", AWS re:Invent 2019
  (CMY302), slides read as images.
- Zomato Engineering, "A Tale of Scale: Behind the Scenes at Zomato Tech for NYE 2023", 29 Feb 2024.
Neither source lists *which* services each company turns off. Examples of what could be switched off are
**[ours]**.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

A match is at its peak. The video must keep playing. Does the "people also watched" row really need to
load right now? Your recommendations service is struggling, and if you keep calling it, it may drag the
video player down with it. Would viewers rather lose the video or lose the recommendations?

## 2. The scale (stat callouts)

| | |
|---|---|
| **25.3 million** | concurrent Hotstar viewers the system had to keep serving (2019) |
| **"P0 services must be always up"** | Hotstar's panic-mode rule |
| **300+** | Zomato microservices on New Year's Eve 2023 |
| **8,400** | Zomato orders per minute at that night's peak |

*Sources: Hotstar slides, 2019; Zomato, 2024.*

## 3. The naive approach

"Every feature is equally important. If any part fails, show an error."

[Diagram: Client -> API -> core service + three "extra" services; any red box turns the whole page red.]

## 4. Where it breaks

**[ours]** Under extreme load, everything slows together. Non-essential features still consume threads,
database reads and network. A slow optional service can block the request that also carries the essential
part (S5E03). Users then lose the thing they came for because of a thing they barely noticed.

Zomato's post states the aim of its preparation: kill switches exist "to prevent lower-tier dependencies
from impacting critical services".

## 5. The concept, simply: rank your features, and know what to drop

**Analogy:** in a storm, a ship throws cargo overboard to stay afloat, but never the lifeboats. Decide
*before* the storm which crates go first.

**The pieces [ours, summary]:**
- **Rank services:** P0 (must work: play video, place order, pay), then P1, P2…
- **Kill switches:** a flag that turns a feature off instantly, without a deploy.
- **Degraded modes:** a simpler version (cached recommendations, fewer images, no live counts) instead of
  nothing.
- **Fallbacks:** default answers when a dependency is off (S5E03).
- **Practise flipping them** before the storm (S5E09).

[Visual: a ranked list P0–P2; under load, the P2 items grey out one by one while P0 stays green.]

## 6. How the companies applied it

**Hotstar (slides, as published):**
- A **"Panic mode"** slide shows a cycle: **turn off non-critical services → P0 services must be always up
  → graceful degradation**.
- The closing slide's takeaways include **"Okay to degrade gracefully"** and **"Understand your user
  journey"**.

**Zomato (NYE 2023 post, as published):**
- "Special focus is placed on **kill switch reviews**, ensuring fail-safes for every scenario."
- "**Kill Switches and Degraded Modes:** To prevent lower-tier dependencies from impacting critical services,
  kill switches are implemented, including modes for degraded operations to maintain core business
  functions."
- Chaos tests included "**activation of kill switches to trigger degraded mode, testing system sanity**".

**[ours, illustrative only]** For a food app, a degraded mode might hide "trending near you" or reviews
while ordering and tracking keep working. Neither source names the switched-off features.

[Visual: a phone screen; under load, decorative rows collapse into "temporarily unavailable" while the
"Place order" button stays.]

## 7. What it cost them

- **Some features vanish at the worst moment [ours].** Peak traffic is when most users see the degraded
  product.
- **Switches must be built, reviewed and tested.** Zomato describes kill-switch reviews and chaos tests that
  trigger them; a switch nobody has flipped may not work.
- **Ranking is a product decision [ours].** Engineers alone can't decide that reviews matter less than
  search.

## 8. Use it yourself

When an interviewer asks "what happens under extreme load?":
1. List the P0 path (the one thing users came for).
2. List what can be switched off or simplified, and how (kill switch, cached fallback).
3. Say who flips the switch (automated threshold or a person) and how you've tested it.

## 9. Recap card and "did it stick?"

**Recap:** rank features; protect P0; switch off or simplify the rest under pressure; build and test the
switches before you need them.

1. What does Hotstar's panic mode keep always up? *(Answer: P0 services.)*
2. Why does Zomato build kill switches? *(Answer: so lower-tier dependencies can't hurt critical services.)*
3. For a video app under extreme load, name one feature you'd turn off first. *(Answer: e.g. personalised
   recommendations or comments. A practice question.)*

## 10. Sources and "as of"

- Gaurav Kamboj, "Scaling hotstar.com for 25 million concurrent viewers", AWS re:Invent 2019 (CMY302).
  https://d1.awsstatic.com/events/reinvent/2019/Scaling_Hotstar.com_for_25_million_concurrent_viewers_CMY302.pdf
- Zomato Engineering, "A Tale of Scale: Behind the Scenes at Zomato Tech for NYE 2023", 29 Feb 2024.
  https://www.zomato.com/blog/a-tale-of-scale-behind-the-scenes-at-zomato-tech-for-nye-2023
- **As of:** 2019 (Hotstar) and Dec 2023 (Zomato).
- The ship analogy and all examples of switched-off features are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] Hotstar claims re-read on the slides (panic-mode cycle; key takeaways).
- [ ] Zomato quotes re-traced to the post (kill switch reviews; kill switches and degraded modes; chaos
      test activating kill switches).
- [ ] No feature named as switched off by either company.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.
