# M08 — TODO · System Design Canvas & Diagram Understanding

> **Completion: 77%** — 9 of 15 functional requirements met, 6 partly met, 0 not started. The app is built (canvas, 30 problems, grader, interviewer console, phases, rule engine, drill, export); the **spec's Python/Yjs/vision architecture is not**: the app is a standalone Node + React build that follows the spec's *behaviour* where it can.
>
> _Method: `(met + ½ × partial) ÷ total`, counted against the spec and the code, 2026-12-17 (was 0% on 2026-08-28, before any code existed). One measure applied the same way to all nineteen modules so they compare; it counts requirements, not screens or gates._

Task list for taking **M8 — System Design Canvas & Diagram Understanding** to 100% of [M08_System_Design_Canvas.md](M08_System_Design_Canvas.md).

> **Plan and app live together now.** The app was merged into this branch
> (`Merge initial-setup`), so this list sits beside the code it describes.
> Update it in the same change that moves a requirement.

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
| Status | **Built and tested, partly to spec.** `npm test`: 56 core + 48 API tests pass; `npm run validate`: 30/30 problems valid. |
| Repo | `System_Design_Canvas` (this folder's parent). See its README for run and test commands. |
| Shape | TypeScript: Hono API on Node's SQLite, React + React Flow UI, a pure `packages/core`, Yjs over a WebSocket. Not the spec's FastAPI/Pydantic stack. |
| Biggest gaps | A real-model run of the photo reader and of the probe wording, a human check of the eval lists, a screen-reader pass on outline mode, sync latency over a real network. |

### 2026-12-17: phases, rules, arithmetic, drill, export

Added to the app, each with tests (all in `packages/core` unless noted):

- `rules.ts`: the five phases, 38 deterministic rules (18, then 20 more the same day), `evaluateRules` (phase-gated, AC-8.2 tested over every phase on a design that breaks everything), `planProbes` (one finding per component, EC-8.11; top 3 only at 60+ nodes, EC-8.2), `failureTargets`.
- `quantities.ts`: quantity parser (sizes, rates, counts, per-period) and arithmetic checker. A wrong sum only ever becomes a probe; anything it cannot read returns "unknown", never "wrong".
- API (`apps/api`): `GET/POST /api/sessions/:id/phase`, `GET /report`, `GET /export`, `POST/GET /drill`; interviewer: `GET /findings`, `POST /probe`, `POST /phase`, three new agent tools. Phase is derived from the event log, so no schema change.
- UI: phase bar with a one-line explainer per phase and a forward-only "Next" button; "Your design, reviewed" in the Score tab; Save as JSON/PNG; failure-drill tab; interviewer Findings tab with an "Ask this" button per probe.

Reading `/report` does not log `reference_opened`: the report is not the reference answer.

---

## 2. Functional requirements

Spec §4. Legend: ✅ met · 🟡 partly · ⬜ not started.

| FR | | Priority | Where it stands |
|---|---|---|---|
| FR-8.1 | ✅ | P0 | Typed palette (26 kinds, not 16) with directed, labelled, styled arrows. Annotations (text, note, frame) are not graded. |
| FR-8.2 | 🟡 | P0 | Written sections (requirements, estimation, api, data model, trade-offs, notes) and a calculator; quantities and arithmetic are parsed from the estimation text. No per-note kinds (assumption/estimate/…) and no `DesignNote` records. |
| FR-8.3 | 🟡 | P0 | The design saves as JSON with a full event timeline (`diff.ts`). It is not the spec's `DiagramGraph` (no `order_index`, no parsed label annotations). |
| FR-8.4 | ✅ | P0 | Five phases, visible, explained, forward-only for students, settable by the interviewer. Nudges: 90 s with no numbers in Estimate, the scale event on entering Scale, the two weakest components named on entering Failures. All dismissible banners; tested with an injected clock. |
| FR-8.5 | ✅ | P0 | 38 rules, each with a firing and a quiet test case (`rules-catalog.test.ts`). |
| FR-8.6 | ✅ | P0 | Every rule is gated; `afterPhase` for "nothing by the end of X". |
| FR-8.7 | 🟡 | P0 | The rules choose the probe; a model (Anthropic or OpenAI, same keys as grading) puts it in natural words and, after a first reply, asks one follow-up or stops. Guardrails: one short question, no advice, no reference solution sent, student text fenced as data, 8 s timeout, 6 follow-ups a session, fallback to rule wording. **Tested only against a scripted fake model; never run against a real one.** |
| FR-8.8 | 🟡 | P1 | "From a photo" in the header: the image is scaled and contrast-stretched in the browser, read by a vision model (Anthropic or OpenAI, same keys) into a **draft** kept apart from the session's design, drawn on our canvas next to editable forms, with guesses flagged and unreadable parts listed. Only **Confirm** writes it. No key, a failure, or a bad reply says "draw it on the canvas". The photo is not stored. **Never run against a real model, only a scripted reader.** No deskew. |
| FR-8.9 | ✅ | P1 | Parsed from the estimation section; produces the `arithmetic_wrong` probe. |
| FR-8.10 | 🟡 | P0 | Rubric grading weights written reasoning (LLM or keyword). Findings cite node ids; scores do not cite transcript spans. |
| FR-8.11 | ✅ | P0 | Yjs document per session over a WebSocket (`/sync/<id>`, standard y-protocols, so y-websocket's client works), kept in IndexedDB in the browser. The server validates the document, saves it through the same path as the REST route, rolls back an illegal one, and snapshots the design when each phase ends (`GET /api/sessions/:id/snapshots`). If the socket cannot open within 4 s the page falls back to the old HTTP autosave. Read-only viewers receive live edits. |
| FR-8.12 | ✅ | P1 | `POST /drill` copies the design into a new practice session at the failures phase. |
| FR-8.13 | ✅ | P2 | JSON from the server, PNG drawn in the browser. |
| FR-8.14 | 🟡 | P0 | Edits go straight into the Yjs document and out over the socket (the 700 ms timer is only the REST autosave), so there is no client-side wait. Measured on localhost only. `npm run check-latency -w @sdc/api -- <deployed-url>` measures a change reaching a second client through a real network and exits 1 above 200 ms p95; it has not been run against a deployment. |
| FR-8.15 | ✅ | P0 | Under 900 px wide the start dialog says to use a larger screen and disables Start; opening a session link shows a "needs a bigger screen" page instead of the workspace. It follows the window live, so widening or rotating unblocks it. The interviewer's embedded and read-only views are not blocked. Width only: a large touch tablet is allowed. Checked in the browser; there is no web unit-test setup. |

---

## 3. Acceptance gates

Spec §13. A **[GATE]** is release-blocking; the rest are tracked.

| AC | | Target | Note |
|---|---|---|---|
| AC-8.1 **[GATE]** | ✅ | Vision parses are never scored without confirmation | A draft lives in its own table; only `POST .../confirm` (with the graph the student checked, validated like any save) writes the design. Tested: with a pending draft, grading, the report, the export and the interviewer's design text contain nothing from it. Photo text that addresses the model is only transcribed into a note. |
| AC-8.2 **[GATE]** | ✅ | No rule fires before its phase | `rules.test.ts` checks every phase against a design that breaks every rule; `phases.test.ts` checks it over HTTP. |
| AC-8.3 | 🟡 | Rule probe precision ≥ 0.80 vs a human | 15 designs in `packages/core/eval`: precision 0.93, recall 1.00 against lists **written by an AI**. Becomes ✅ when a human reviewer has checked or replaced every list. |
| AC-8.4 | 🟡 | Sync latency ≤ 200 ms p95 | Asserted in `sync.test.ts`: client to server to second client, localhost, p50 2.5 ms, p95 4.1 ms over 60 edits. That bounds the server's cost, not a real network. Rule evaluation on 60 nodes is separately asserted under 40 ms. |
| AC-8.5 | ⬜ | Vision F1 ≥ 0.75 | Not measured: needs 25 real photos and a key. `npm run check-vision -w @sdc/api -- <folder>` scores a folder of photos against `name.json` truths (node and edge F1) and exits 1 below 0.75. The F1 function itself is tested. |
| AC-8.6 | ⬜ | Students who state ≥ 1 trade-off | Not tracked. |
| AC-8.7 | ⬜ | Completion rate ≥ 75% | Not tracked. |

---

## 4. Edge cases

Spec §12.

| EC | | Expected behaviour | Note |
|---|---|---|---|
| EC-8.1 | ✅ | Empty canvas: noted, not penalised | `/report` returns `usedCanvas: false`; the Score tab says so. |
| EC-8.2 | ✅ | 60 nodes: probe the top 3 | `planProbes`. |
| EC-8.3 | 🟡 | Nonsense drawing: no judgement mid-round | The report states the specific issue; nothing is judged mid-round. No dedicated nonsense detector. |
| EC-8.4 | ✅ | Low-confidence vision parse | Below 0.7 the confirm screen says it is not confident and to check carefully; below 0.5 it says to check everything or discard, and that nothing is used unless confirmed. Many guessed boxes cap the confidence at 0.6. Unconfirmed means canvas only. |
| EC-8.5 | ✅ | "box1" labels | `unlabelled_components` asks "what is box1?". |
| EC-8.6 | ✅ | Wrong arithmetic is a probe | `arithmetic_wrong`, severity minor, never scored. The response to the probe is not scored yet. |
| EC-8.7 | ✅ | Disconnect mid-design | Edits made offline are kept in the browser and merge on reconnect; shown as "Offline: changes kept on this device". Tested in code (an offline edit plus a REST save in the meantime merge) and by hand: stopped the server, edited, reopened the tab, the edit returned and reached the server and a second tab. |
| EC-8.8 | ✅ | Finishes in 8 minutes: escalate | The first evaluation inside eight minutes adds one generic new requirement as a banner. |
| EC-8.9 | ✅ | "Right answer" only post-round | The reference unlocks after the first evaluation. |
| EC-8.10 | 🟡 | Structured text mode | Outline view (Canvas / Outline switch in the header, remembered): components and connections as labelled forms, same store actions so undo, autosave, findings and scoring still work, focus moves to a new component's name, changes are announced. Checked by hand in a browser only; no automated test and no screen-reader pass. |
| EC-8.11 | ✅ | Two rules on one node: highest wins | `planProbes`; the loser is "Also noticed". |
| EC-8.12 | ✅ | Addressed proactively is marked | Findings opening and closing are logged as the student edits. The report lists each closed gap as fixed before anyone asked, after a question, or on their own in time. |

---

## 5. Data model

The spec's six Pydantic types do not exist as such. The app's equivalents live in `packages/core/src/schema.ts` and `rules.ts`:

| Spec type | | Equivalent |
|---|---|---|
| `DiagramNode` | 🟡 | `DesignNode` (id, type, label, replicas, notes, position). No `parsed` annotations, `created_at_ms` or `order_index`. |
| `NodeAnnotations` | ⬜ | Only `replicas` is a field; technology, sharding key and consistency are read from label text by the rules. |
| `DiagramEdge` | ✅ | `DesignEdge` (label, async, arrow, line, route). |
| `DesignNote` | ⬜ | Sections of free text; quantities are parsed on demand (`Quantity`). |
| `DiagramGraph` | 🟡 | `Design`, plus the event log and `phaseTimeline`. No `source` or vision fields. |
| `DesignFinding` | ✅ | `DesignFinding` in `rules.ts` (without the `addressed` flag: addressed findings simply stop firing). |

---

## 6. What is left, in the order the spec's build plan would take it

1. **Human review of the eval** (AC-8.3): someone who has interviewed for system design reads each of the 15 designs and edits its `expected` list. Disputed false positives to rule on: `nosql_tradeoff` (good-chat, mediocre-feed), `no_read_write_ratio` (good-chat, mediocre-feed, mediocre-video), `consistency_unstated` (mediocre-url), `lb_no_health_checks` (mediocre-tickets), `no_load_balancer` (bad-payments). Then grow the set toward the spec's 25 real photos/designs.
2. **Phase mechanics, remaining**: the nudges are advisory banners; nothing yet scores proactive versus prompted into the grade, and the scale event is a prompt, not a simulation of traffic growth. The escalation text is generic (three stock requirements), not tailored to the problem.
3. **Outline mode, remaining**: a real screen-reader pass (NVDA/VoiceOver), an automated e2e for it, and the web app has no unit-test setup at all.
4. **LLM probe wording, remaining**: run it once with a real key and read what comes back (the guardrails are tuned by reasoning, not by data), decide whether follow-ups should wait for the interviewer in interview mode, and show "phrased by" in the console.
5. **Sync, remaining**: concurrent edits to the *same* component are last-writer-wins (different components and the same write-up text merge); no presence cursors; the sync socket trusts the session id the way the REST routes do; the 200 ms figure needs a measurement over a real network.
8. **Mock interview integration (M06), remaining**: M06 scores design rounds as unscored until M13 has a system-design rubric (then set `INTERVIEW_RUBRIC_ROUND_TYPE`); M08's own evaluation (`handoff?score=1`) is not yet written into M06's report; the problem level is a fixed default (`M08_DESIGN_LEVEL`, 2) rather than the candidate's; M02 must price a `design` round for one to appear in a plan. The coding side of M06 has the same gap (its engine never serves a coding question yet).
6. **Vision, remaining**: run it on real photos with a key (AC-8.5 needs 25 of them with ground truth), tune the prompt and synonyms from what it gets wrong, and decide whether to add deskew. Confirmed designs log `agreementWithDraft`, which is a free signal on reader quality once students use it.
7. **Latency, remaining**: run `check-latency` against a real deployment from a remote machine (AC-8.4 and FR-8.14 are only measured on localhost).

Items 5 and 6 are the two that are not extensions of what exists.

### What the first eval run found (2026-12-17)

Precision started at 0.85 and rose to 0.93 after fixing real defects the eval exposed: the arithmetic checker flagged correct sums (double conversion; a per-day total compared with a per-second rate), the sync-hop rule counted load balancers and gateways, `no_id_strategy` keyed on the word "ticket", rate-limit and auth rules could not see a client wired straight to a database, a bare "retry" satisfied the external-dependency rule, and per-day storage did not count toward growth. Several rules also missed everyday wording ("standby", "celebrities", "mostly reads", "running it twice is harmless"). Expectation lists were not edited after seeing results.

## 7. Deferred — inter-module

Not gaps in this module. The spec names **M12, M13, M17, M19**. This repo runs standalone, so anything that needs them (communication scoring from M12/M17, the M13 rubric hand-off, the M19 plan entry) is blocked rather than unstarted.

---

> The old "First moves" list (manifest, router-level identity, contract gates) assumed the platform's Python backend. It does not apply to this standalone build; it applies when the module is wired into the platform.
