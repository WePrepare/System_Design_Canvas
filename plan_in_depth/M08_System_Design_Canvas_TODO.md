# M08 — TODO · System Design Canvas & Diagram Understanding

> **Completion: 0%** — 0 of 15 functional requirements met. **No repository.** The spec is written and, for several modules, reviewed; nothing is built. The requirement count is the spec's own, so this is a measure of scope ahead rather than of progress behind.
>
> _Method: `(met + ½ × partial) ÷ total`, counted from the spec, 2026-08-28. One measure applied the same way to all nineteen modules so they compare; it counts requirements, not screens or gates._

Task list for taking **M8 — System Design Canvas & Diagram Understanding** to 100% of [M08_System_Design_Canvas.md](M08_System_Design_Canvas.md).

> **This is the branch that holds the plan.** The `todo` branch carries the
> spec and this list and nothing else, so the module's own history stays
> about its code. Sync it here when something lands.

> **Read this first when starting a session on M08.** It is the running state of
> the module: what is done, what is next, and what is deliberately deferred.
> Update it as things land — a stale list is worse than no list, because the
> next session trusts it.

- **Repo:** `System_Design_Canvas`

Legend: ✅ done · 🟡 partly done · ⬜ not started

---

### 2026-10-22 — abhinav: the "System Design IRL" series plan

abhinav added a content plan beside the spec on this branch (4f2a1bf):
`plan_in_depth/Series_System_Design_IRL.md` (the episode series),
`plan_in_depth/Series_System_Design_IRL_Sources.md`, and a first draft
episode, `plan_in_depth/Episodes/S1E05_WhatsApp_Estimation_DRAFT.md`. No code;
the requirements below are unchanged.

## 0. Ideas and scouting

Things worth building that did not come from the spec — usually from reading
somebody else's implementation. **New ideas go at the top of this section.**

The rule we keep arriving at: borrow a **technique**, not a **component**. The
platform's contracts — character offsets, per-fact provenance, permanent
evidence — are more demanding than general-purpose tools assume, so integration
usually costs more than reimplementing the one idea we actually wanted.

_Nothing scouted for this module yet._

---

## 1. Where the module stands

| | |
|---|---|
| Status | **Not started.** No code exists — no backend, no frontend, no tests. |
| Spec | Written, and the source of every row below. |
| Scope | 15 functional requirements (11 of them P0), 7 acceptance metrics (2 release-blocking), 12 edge cases. |

Everything below is ⬜ because nothing is built. That is the honest state and
it is worth writing down rather than leaving three sections saying
_To fill in._ — the point of this list is that the next session can start from
it instead of re-reading a six-hundred-line spec.

---

## 2. Functional requirements

Spec §4, verbatim. This is the authoritative list.

| FR | | Priority |
|---|---|---|
| FR-8.1 | ⬜ Canvas with a typed palette (16 node kinds), directed labelled edges | P0 |
| FR-8.2 | ⬜ Structured notes panel with quantity/unit parsing | P0 |
| FR-8.3 | ⬜ Serialise to `DiagramGraph` with a full edit timeline | P0 |
| FR-8.4 | ⬜ Five-phase structure, softly enforced by the interviewer | P0 |
| FR-8.5 | ⬜ Deterministic graph rules generating probe targets | P0 |
| FR-8.6 | ⬜ Phase-gated rule evaluation (no premature firing) | P0 |
| FR-8.7 | ⬜ LLM probing over trade-offs, grounded in the graph | P0 |
| FR-8.8 | ⬜ Photo/whiteboard upload → vision parse → **mandatory confirmation** | P1 |
| FR-8.9 | ⬜ Capacity arithmetic verification from the notes panel | P1 |
| FR-8.10 | ⬜ Score articulation over artefact; evidence cites node IDs + transcript spans | P0 |
| FR-8.11 | ⬜ Canvas state synced via CRDT, autosaved, disconnect-safe | P0 |
| FR-8.12 | ⬜ Failure-mode drill: replay phase 5 on a saved design | P1 |
| FR-8.13 | ⬜ Export the design as PNG/JSON for the student to keep | P2 |
| FR-8.14 | ⬜ Canvas interaction latency < 200 ms sync | P0 |
| FR-8.15 | ⬜ Excluded at plan time on small screens | P0 |

---

## 3. Acceptance gates

Spec §13. A **[GATE]** is release-blocking; the rest are tracked.

| AC | | Target |
|---|---|---|
| AC-8.1 **[GATE]** | ⬜ Vision parses are never scored without confirmation | 100% |
| AC-8.2 **[GATE]** | ⬜ No rule fires before its phase | unit tested |
| AC-8.3 | ⬜ Rule-derived probes precision vs human reviewer | ≥ 0.80 |
| AC-8.4 | ⬜ Canvas sync latency | ≤ 200 ms p95 |
| AC-8.5 | ⬜ Vision node/edge F1 | ≥ 0.75 (and confirmation covers the rest) |
| AC-8.6 | ⬜ Students who state ≥1 explicit trade-off | tracked; the coaching KPI |
| AC-8.7 | ⬜ Round completion rate | ≥ 75% |

---

## 4. Edge cases

Spec §12. Listed in full, because several are one afternoon each and are the
difference between a demo and a product.

| EC | | Expected behaviour |
|---|---|---|
| EC-8.1 | ⬜ Empty canvas at time limit | Score on the verbal design; note "didn't use the canvas" as an observation, not a penalty (some people design out loud) |
| EC-8.2 | ⬜ 60-node diagram | Rules still run; interviewer probes the 3 highest-severity findings only |
| EC-8.3 | ⬜ Student draws something nonsensical | No judgement in the round; the report explains the specific issue |
| EC-8.4 | ⬜ Vision parse confidence < 0.5 | Strong confirmation prompt; if unconfirmed, canvas path only |
| EC-8.5 | ⬜ Student uses labels for everything ("box1", "box2") | Probe: "what is box1?" — labels drive most rules |
| EC-8.6 | ⬜ Arithmetic in notes is wrong | Probe, never penalise directly; the *response* to the probe is what's scored |
| EC-8.7 | ⬜ Disconnect mid-design | Yjs local state + server snapshot; restore on reconnect |
| EC-8.8 | ⬜ Student finishes in 8 minutes | Interviewer escalates: adds a requirement ("now support analytics") |
| EC-8.9 | ⬜ Student asks for the "right answer" | Post-round only; the report includes one reference architecture with trade-offs |
| EC-8.10 | ⬜ Structured text mode used | Identical scoring path; graph derived from the outline |
| EC-8.11 | ⬜ Two rules fire on the same node | Highest severity wins; the other appears in the report |
| EC-8.12 | ⬜ Student addresses a finding before being asked | Marked `addressed_proactively`, scored higher |

---

## 5. Data model

Spec §5 declares 6 types. None exist.

| Type | | |
|---|---|---|
| `DiagramNode` | ⬜ | Not written |
| `NodeAnnotations` | ⬜ | Not written |
| `DiagramEdge` | ⬜ | Not written |
| `DesignNote` | ⬜ | Not written |
| `DiagramGraph` | ⬜ | Not written |
| `DesignFinding` | ⬜ | Not written |

---

## 6. Deferred — inter-module

Not gaps in this module. Each needs a module that is not built or not wired
yet, and each is listed so it is not mistaken for an oversight.

The spec names **M12, M13, M17, M19**. Until those are wired, anything
depending on them is blocked rather than unstarted, and the distinction
matters: one is work waiting to be done and the other is work that cannot
begin.

---

## 7. First moves

When work begins, the order that has worked on M01 and M02:

1. **The manifest and the ports.** `module.json` with `depends_on` declaring
   every upstream as OPTIONAL, each with an `on_missing` sentence a student
   can act on. Rule 2: a missing dependency narrows scope, never quality, and
   never silently.
2. **Identity before endpoints.** Router-level `enforce_access` on
   `ai_core.identity`, so no route can be written without it. A per-route
   check is the one somebody omits on the sixteenth endpoint, and the
   sixteenth endpoint is the one that leaks.
3. **The P0 that carries the module's name**, not the easiest one.
4. **Contract gates from the first commit** — every route has a client, every
   hook has a screen, every response field is declared on the frontend. M01
   shipped ten routes nobody could reach before these existed.
5. **A golden corpus before the third extraction fix**, not after. On M02 it
   found four real bugs within an hour of existing.

