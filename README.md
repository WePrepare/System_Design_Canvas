# System Design Canvas

A practice platform for system design interviews. Students pick one of 30 problems (four difficulty levels), draw the architecture on a Canva-style canvas, write their reasoning, and get graded against a verified reference answer. Beginners get free progressive clues on every step. The same platform runs live interviews: an interviewer (a person using the built-in console, or an agent over the API) watches the candidate's canvas, pushes questions to their screen and reads their answers (see [docs/integration.md](docs/integration.md)).

## Run it

```bash
./start.sh                        # http://127.0.0.1:8787  (API + web UI on one port)
```

Settings live in **`.env`** at the repo root (gitignored; `.env.example` documents every option). Paste your key after `OPENAI_API_KEY=`, save, and restart. Variables set in your shell override the file. Without a key, written answers are graded by approximate keyword matching.

Before relying on an LLM grader, run one real round-trip. It lists the models your key can use, grades a strong and a weak answer, and reports scores, tokens and whether it silently fell back to keywords:

```bash
npm run check-grader -w @sdc/api                      # uses the key and model from .env
OPENAI_MODEL=<other model> npm run check-grader -w @sdc/api   # try another model without editing .env
```

`start.sh` uses the Node in `.tools/node` if present, installs dependencies and builds the UI on first run, and prints the interviewer key. Needs Node 22+ otherwise.

Development with hot reload (two processes, UI on :5173 proxying the API on :8787):

```bash
npm run dev
```

Configuration is by environment variable; see `.env.example`.

## Using it

**Students:** open the app, pick a problem, choose Practice (hints and clues available) or Timed (countdown, no help), and build.

**Interviewers:** open `#/interview` (the "Interviewer" link on the home page), unlock with the `INTERVIEWER_TOKEN` from `.env`, pick a problem, and send the candidate their link. The live console shows their canvas, lets you push prepared follow-ups or your own questions (optionally pinned to a component), shows their answers, tracks their activity, and scores follow-ups and the design.

### The canvas

Built to feel like a design tool:

| Action | How |
|---|---|
| Add a component | Drag from the palette, or click it. Every component has an icon; text boxes, sticky notes and group frames are there too (not graded) |
| Draw an arrow | Drag from a dot on a component to another one |
| Style an arrow | Click it: direction (none / start / end / both), solid / dashed / dotted, straight / curved / elbow, thickness, colour, asynchronous, reverse, label |
| Move, resize | Drag; drag a corner handle to resize. Alignment guides snap to other items |
| Select several | Drag a box on empty canvas, or Shift-click. A bar appears to align, distribute, colour, reorder, duplicate or style them together |
| Edit text | Double-click, or press Enter |
| Pan and zoom | Scroll to pan, Ctrl+scroll or pinch to zoom, hold Space and drag (or middle mouse) to pan, `+` / `-` keys, minimap |
| Shortcuts | Ctrl+Z / Ctrl+Shift+Z undo and redo, Ctrl+C / V copy and paste, Ctrl+D duplicate, Ctrl+A select all, arrow keys nudge (Shift = 10px), Ctrl+] / [ order, Delete, Esc |

Not included: rotation (it has no meaning in an architecture diagram) and grouped move-with-contents for frames.

### Beginner clues

Every Level 1 problem has 3 progressive clues for each of 7 steps (which components, requirements, estimation, API, data model, trade-offs, failures and scaling): a nudge, a stronger clue, then almost the answer. They are free in Practice mode and recorded in the activity log so an interviewer or teacher can see how much help was used. They are off in Timed and Interview modes. The validator requires them for every Level 1 problem.

## What is in the box

| Path | What it is |
|---|---|
| `packages/problems/` | The problem bank: 30 problems as JSON, the component palette, the concept taxonomy |
| `packages/schema/problem.schema.json` | JSON Schema for a problem |
| `packages/core/` | Pure TypeScript: Zod schemas, rubric checks, formula evaluator, grader and prompt builder, audience redaction, layout |
| `apps/api/` | Hono API on Node's built-in SQLite: sessions, event log, evaluation, interviewer/agent endpoints, serves the built UI |
| `apps/web/` | React + React Flow canvas, write-up, scoring and review screens, interviewer launcher and live console |
| `e2e/` | Playwright browser tests |
| `tools/` | Python validator for the problem bank, authoring helpers, the standalone demo builder |
| `scripts/panel-demo.mjs` | A scripted "interview panel" that uses only the HTTP API |

## Tests

```bash
npm test                 # core (24) and API (38) unit/integration tests
npm run validate         # Python validator over all 30 problems (schema, math, rubric, reference graphs)
# browser tests (15) run against a separate instance so they never spend grader tokens:
GRADER=heuristic PORT=8790 DB_PATH=/tmp/sdc-e2e.db INTERVIEWER_TOKEN=e2e-token ./start.sh &
cd e2e && PLAYWRIGHT_BROWSERS_PATH=../.tools/browsers npx playwright test
```

What the tests cover:
- Every problem parses, its rubric sums to 100, every capacity estimate re-derives from its formula (in both Python and TypeScript), and every reference design earns 100% of the structural points.
- The student view never contains the reference answer, rubric, follow-ups, hints or canned answers (checked per problem and over HTTP).
- Session flow, level gating of components, hint penalties, evaluation caps, interviewer auth, annotations and follow-up sequencing.
- The Claude grader request shape, and fallback to keyword grading on refusal, malformed output or network errors.
- Session flow, clues (sequence, limits, modes, no leakage), the interview question/answer channel and its isolation between sessions, and validation of the new arrow, size and drawing-element fields.
- The snapping math behind alignment guides (unit tests in core).
- In a real browser: drag-and-drop, connecting, resizing, every arrow option and that it survives a reload, marquee select with align and delete, keyboard shortcuts and undo/redo, text/note/frame elements, icons on every palette item, clues, a full two-window interview (interviewer pushes a question, candidate answers, interviewer scores it), autosave and reload, evaluation, reference comparison, embed and read-only modes, and all 30 reference answers rendering without overlap.

## Problem bank

Levels: L1 Foundations (7), L2 Intermediate (8), L3 Advanced (8), L4 Expert (7). Each problem has a statement with the interviewer's canned answers, a scale model with machine-checked formulas, a reference design, a weighted rubric, tiered follow-ups, red flags and sources.

All problems are `reviewStatus: "draft"`. The structure and math are machine-checked; the design advice has not been reviewed by a human expert yet. See `tools/validate.py` for exactly what is checked, and the authoring steps in the section below.

### Authoring a problem

1. Copy a problem of the same level.
2. Write assumptions and formulas with `"value": 0`, and put `{v}` in each explanation where the result belongs.
3. `python3 tools/fill_estimates.py <file>` then `python3 tools/validate.py`.
4. Have a subject expert review it, then set `reviewStatus` to `human-reviewed`.

## Known limitations

- No user accounts; a session id is the candidate's capability link. Put it behind your own auth before exposing it.
- Keyword grading (no API key) is approximate. The OpenAI grader has been run against the live API (`check-grader` and a real evaluation) and tested against fakes and a mock server (request shape, retries, failure fallbacks, key redaction). The Anthropic grader is tested only against a fake client.
- The default OpenAI model is `gpt-5.4-mini`, picked by comparing it with `gpt-5-mini` and `gpt-5.4-nano` on one problem using a real key (output tokens and latency, not price: prices were not checked). Re-run `check-grader` if you want to compare other models.
- Questions, notes and answers travel by polling (every 2.5 seconds during an interview, 5 seconds otherwise) rather than WebSockets or server-sent events.
- The interviewer console is one interviewer per session with a shared key; there are no per-interviewer accounts.
- Light and dark themes are supported; the canvas uses the light React Flow palette with theme-colored nodes.
