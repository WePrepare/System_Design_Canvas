# System Design Canvas

A practice platform for system design interviews. Students pick one of 30 problems (four difficulty levels), draw the architecture on a canvas, write their reasoning, and get graded against a verified reference answer. Beginners get free progressive clues on every step.

The same platform runs live interviews. An interviewer (a person using the built-in console, or an agent over the API) watches the candidate's canvas, pushes questions to their screen and reads their answers. See [docs/integration.md](docs/integration.md).

## Run

Needs Node 22+ (or the Node in `.tools/node`).

```bash
./start.sh
```

This serves the API and web UI on http://127.0.0.1:8787, installs dependencies and builds the UI on first run, and prints the interviewer key. For hot reload during development, use `npm run dev` (UI on :5173, proxying the API).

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

### Beginner clues

Every Level 1 problem has 3 progressive clues for each of 7 steps (components, requirements, estimation, API, data model, trade-offs, failures and scaling): a nudge, a stronger clue, then almost the answer. They are free in Practice mode and logged, so a teacher can see how much help was used. They are off in Timed and Interview modes.

## Contents

| Path | What it is |
|---|---|
| `packages/problems/` | The 30 problems as JSON, the component palette and the concept taxonomy |
| `packages/schema/` | JSON Schema for a problem |
| `packages/core/` | Pure TypeScript: schemas, rubric checks, formula evaluator, grader, redaction, layout |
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

`npm test` runs the core and API tests. `npm run validate` checks all 30 problems: schema, rubric totals, capacity estimates re-derived from their formulas, and reference designs earning full structural points. The browser tests in `e2e/` run against a separate instance so they never spend grader tokens.

Tests also check that the student view never contains the reference answer, rubric, follow-ups or hints, both per problem and over HTTP.

## Problem bank

Levels: L1 Foundations (7), L2 Intermediate (8), L3 Advanced (8), L4 Expert (7). Each problem has a statement with the interviewer's canned answers, a scale model with machine-checked formulas, a reference design, a weighted rubric, tiered follow-ups, red flags and sources.

All problems are `reviewStatus: "draft"`: structure and math are machine-checked, but the design advice has not been reviewed by a human expert.

To add a problem:

1. Copy a problem of the same level.
2. Write assumptions and formulas with `"value": 0` and put `{v}` in each explanation where the result goes.
3. Run `python3 tools/fill_estimates.py <file>` then `python3 tools/validate.py`.
4. Have a subject expert review it and set `reviewStatus` to `human-reviewed`.

## Known limitations

- No user accounts. A session id is the candidate's capability link, so put it behind your own auth before exposing it.
- Keyword grading (no API key) is approximate. The OpenAI grader has run against the live API. The Anthropic grader is tested only against a fake client.
- The default OpenAI model is `gpt-5.4-mini`, chosen by comparing output tokens and latency on one problem. Prices were not checked.
- Questions, notes and answers travel by polling (every 2.5 s during an interview, 5 s otherwise).
- One interviewer per session with a shared key. No per-interviewer accounts.
