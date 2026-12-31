# System Design Canvas

A practice platform for system design interviews. Students pick one of 35 problems (four difficulty levels), draw the architecture on a canvas, write their reasoning, and get graded against a verified reference answer. Beginners get free progressive clues on every step.

The same platform runs live interviews. An interviewer (a person using the built-in console, or an agent over the API) watches the candidate's canvas, pushes questions to their screen and reads their answers. See [docs/integration.md](docs/integration.md).

## Run

Needs Node 22+ (or the Node in `.tools/node`).

```bash
./start.sh
```

This serves the API and web UI on http://127.0.0.1:8108, installs dependencies and builds the UI on first run, and prints the interviewer key. For hot reload during development, use `npm run dev` (UI on :5173, proxying the API).

Settings live in `.env` at the repo root (gitignored). `.env.example` documents every option. Without an `OPENAI_API_KEY`, written answers are graded by approximate keyword matching. To check an LLM grader before relying on it, run `npm run check-grader -w @sdc/api`.

## Using it

**Students** open the app, pick a problem, choose Practice (hints and clues) or Timed (countdown, no help), and build.

**Interviewers** open `#/interview`, unlock with the `INTERVIEWER_TOKEN` from `.env`, pick a problem and send the candidate their link. The console shows their canvas, lets you push prepared follow-ups or your own questions (optionally pinned to a component), shows their answers and activity, and scores follow-ups and the design.

### Canvas

| Action | How |
|---|---|
| Add a component | Drag from the palette, or click it. Text boxes, sticky notes and group frames are there too (not graded) |
| Draw an arrow | Drag from a dot on one component to another |
| Style an arrow | Click it: direction, solid, dashed or dotted, straight, curved or elbow, thickness, colour, asynchronous, label |
| Move, resize | Drag; drag a corner to resize. Guides snap to other items |
| Select several | Drag a box on empty canvas, or Shift-click |
| Edit text | Double-click, or press Enter |
| Pan and zoom | Scroll to pan, Ctrl+scroll or pinch to zoom, Space+drag to pan |
| Shortcuts | Ctrl+Z and Ctrl+Shift+Z, Ctrl+C and V, Ctrl+D, Ctrl+A, arrow keys nudge (Shift = 10px), Delete, Esc |

There is no rotation (it has no meaning in an architecture diagram) and no move-with-contents for frames.

### Phases, findings and the drill

A round has five phases, shown in the header: Clarify, Estimate, Design, Scale, Failures. Click one for a one-line explanation. Students can step forward with **Next**, never back; an interviewer can set any phase from the Findings tab.

Design **findings** come from 45 deterministic rules over the drawn graph and the written text, for example "no replica on the database", "cache with no invalidation story", "a single point of failure", "sharded but no key named", and a check of the arithmetic in the estimation section. A rule never fires before its phase, so a half-drawn diagram is not judged as finished. Per component only the most severe finding is asked about; the rest appear as "Also noticed". A wrong sum is never scored: it becomes a question ("Let me check that with you…").

- **Interviewers** see the findings for the current phase (or preview a later one) and push any of them to the candidate with **Ask this**, pinned to the component.
- **Students** get "Your design, reviewed" in the Score tab after the first evaluation, plus **Save as JSON** and **Save as PNG**.
- **Round nudges**: after 90 seconds in Estimate with no numbers written, a banner asks for them; entering Scale posts the scale event ("traffic just grew tenfold"); entering Failures names the two most exposed components; a first evaluation inside eight minutes adds a new requirement. Banners can be dismissed.
- **Proactive or prompted**: as a student edits, gaps opening and closing are logged. The report lists each closed gap as fixed before anyone asked, after a question, or on their own in time.
- **Failure drill**: from that report, *Practise: failure-mode drill* starts a new practice session with the same design at the Failures phase and two questions about the most exposed components. The original round and its score are untouched.

### Start from a photo

**From a photo** in the header takes a picture of a whiteboard or page. It is made smaller and sharper on your device, read once by a vision model, and not stored. You then see what was read, drawn on the canvas next to editable forms, with guesses marked and anything unreadable listed. **Nothing from the photo is used, graded or reported until you press Confirm**; discard it and your own drawing is untouched. If the reader is unsure the screen asks you to check more carefully, and with no API key or on any failure it says to draw on the canvas instead. `VISION=off` disables it; `VISION_MODEL` picks the model, and with `OPENAI_BASE_URL` set (Groq, for example) photo reading stays off until it names a model that can see pictures. `npm run check-vision -w @sdc/api -- <folder>` measures accuracy on a folder of photos with `name.json` ground truths.

### History

**History** (candidate workspace and interviewer console) steps through the design as it stood at the end of each phase, with a read-only canvas for each point and a plain list of what changed since the one before: components added or removed, arrows drawn, write-up sections written or edited. It reads the phase snapshots already saved, so it cannot alter a session.

### Inside the Mock Interview Engine

M06 asks system-design questions on this canvas (reserved ports: API 8108, M06 8106). See `docs/integration.md`, section "The Mock Interview Engine (M06)", for the endpoints, and note that an embedded interview-mode session hides the photo, History and Evaluate buttons.

### Deleting

The **×** beside a problem under *Continue* deletes that practice from the server (`DELETE /api/sessions/:id`) and from the browser. Rooms opened by a host system for one student are deleted with `DELETE /api/agent/candidates/:candidateId` (interviewer key); M06 calls it when a student deletes everything.

### Small screens and latency

Practice needs room for the canvas and panels, so under 900 px wide the start dialog and session links ask for a larger screen (the interviewer's embedded and read-only views are exempt). To measure live-sync latency end to end, `npm run check-latency -w @sdc/api -- [url]` times a change from one client to a second and exits 1 above 200 ms p95; with no URL it measures only a local server.

### Live sync and offline

The design is a Yjs document shared over a WebSocket at `/sync/<session id>` and kept in the browser's IndexedDB. Two tabs or devices on one session see each other's changes at once; an interviewer's read-only view is live too. Edits to different components, and typing in different parts of the write-up, merge; two people changing the *same* component at once resolve last-writer-wins. If the connection drops the header says "Offline: changes kept on this device" and everything merges when it returns, even after a closed tab. The server checks the design the same way as a normal save and puts the last good one back if it is illegal. The design at the end of each phase is kept: `GET /api/sessions/:id/snapshots`. If the socket cannot open (some proxies block it), the page saves over HTTP as before. In development the Vite proxy forwards `/sync`.

### Probe wording

With `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` set, an interviewer's **Ask this** is phrased in natural words by a small model, and a thin first reply gets at most one follow-up (six per session). The rules still decide what is asked and the model never sees the reference solution. If there is no key, the model errs, takes over 8 seconds, or breaks the guardrails (one short question, no "you should…"), the rule's own wording is used. `PROBE_LLM=off` disables it; `PROBE_MODEL` picks the model.

### Outline mode

The **Outline** button in the header swaps the canvas for plain forms: each component has a name, type, copies and note; each connection is a "From calls To" row with an asynchronous box. It edits the same design as the canvas (switch back and forth freely), so autosave, undo, findings and scoring are unchanged. It is meant for keyboard and screen-reader use and for people who think in lists. "Read the whole design as text" shows what an interviewer agent would read.

### Beginner clues

Every Level 1 problem has 3 progressive clues for each of 7 steps (components, requirements, estimation, API, data model, trade-offs, failures and scaling): a nudge, a stronger clue, then almost the answer. They are free in Practice mode and logged, so a teacher can see how much help was used. They are off in Timed and Interview modes.

## Contents

| Path | What it is |
|---|---|
| `packages/problems/` | The 35 problems as JSON, the component palette and the concept taxonomy |
| `packages/schema/` | JSON Schema for a problem |
| `packages/core/` | Pure TypeScript: schemas, rubric checks, formula evaluator, grader, redaction, layout, phase rules, quantity parser |
| `apps/api/` | Hono API on Node's built-in SQLite: sessions, event log, evaluation, interviewer endpoints |
| `apps/web/` | React and React Flow canvas, write-up, scoring, review and interviewer screens |
| `e2e/` | Playwright browser tests |
| `tools/` | Python validator for the problem bank and authoring helpers |
| `scripts/panel-demo.mjs` | A scripted interview panel that uses only the HTTP API |

## Test

```bash
npm test
npm run validate
```

`npm test` runs the core and API tests. `npm run validate` checks all 35 problems: schema, rubric totals, capacity estimates re-derived from their formulas, and reference designs earning full structural points. The browser tests in `e2e/` run against a separate instance so they never spend grader tokens.

Tests also check that the student view never contains the reference answer, rubric, follow-ups or hints, both per problem and over HTTP.

## Problem bank

Levels: L1 Foundations (7), L2 Intermediate (10), L3 Advanced (11), L4 Expert (7). Each problem has a statement with the interviewer's canned answers, a scale model with machine-checked formulas, a reference design, a weighted rubric, tiered follow-ups, red flags and sources.

All problems are `reviewStatus: "draft"`: structure and math are machine-checked, but the design advice has not been reviewed by a human expert.

Five of them are AI system design (tag `ai`, the **AI systems** filter on the home page): a company knowledge chatbot (RAG), a text-to-SQL assistant, a support agent that takes actions, an LLM gateway and a document processing pipeline. The palette's AI group (LLM, LLM gateway, embedding model, vector database, reranker, guardrails) unlocks at level 2, and seven of the rules comment only on designs that use it. Their traffic and price figures are assumptions for the exercise, not vendor facts.

To add a problem:

1. Copy a problem of the same level.
2. Write assumptions and formulas with `"value": 0` and put `{v}` in each explanation where the result goes.
3. Run `python3 tools/fill_estimates.py <file>` then `python3 tools/validate.py`.
4. Have a subject expert review it and set `reviewStatus` to `human-reviewed`.

## Eval

`packages/core/eval/designs.ts` holds 15 hand-built designs (5 good, 5 mediocre, 5 bad) with the rule ids a reviewer would raise on each. `npm run eval -w @sdc/core` prints precision, recall and the false positives and misses per rule; `npm test` fails if precision or recall drops below 0.80 (spec AC-8.3).

**The reviewer lists were written by an AI assistant, not a human expert.** They were written before the rules were run, and several designs use ordinary student wording on purpose. Treat the numbers as a regression guard until a person has checked or replaced every list.

## Known limitations

- `plan_in_depth/M08_System_Design_Canvas_TODO.md` lists what is left.
- No user accounts. A session id is the candidate's capability link, so put it behind your own auth before exposing it.
- Keyword grading (no API key) is approximate. The OpenAI grader has run against the live API. The Anthropic grader is tested only against a fake client.
- The default OpenAI model is `gpt-5.4-mini`, chosen by comparing output tokens and latency on one problem. Prices were not checked.
- Questions, notes and answers travel by polling (every 2.5 s during an interview, 5 s otherwise).
- One interviewer per session with a shared key. No per-interviewer accounts.
