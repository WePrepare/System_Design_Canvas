# Integrating with the mock interview system

There are two ways to run an interview: a person uses the built-in console (open `#/interview`, unlock with the interviewer key, pick a problem, send the candidate their link), or your agent panel drives the same thing through the HTTP API below. Both use the same sessions, so they can be mixed (an agent asks, a human watches the console).

The canvas is built so an agentic interview panel can run the interview through plain HTTP, while the candidate works in the embedded canvas. Nothing here needs the web UI: every action the UI takes is an API call.

```
Mock interview system ──creates session──▶  POST /api/sessions {mode:"interview"}
        │                                          │
        │  iframe: /#/s/<id>?embed=1               ▼
        ├──────────────▶ Candidate canvas ──autosave──▶ PUT /api/sessions/<id>/design
        │                                          │            (diffs become events)
        ▼                                          ▼
   Agent panel  ◀── GET /api/agent/sessions/<id>/design/text, /events, /next-followup
        │
        └──▶ POST /api/agent/sessions/<id>/annotations   (shows up live on the candidate's canvas)
             POST .../followups, .../followups/<n>/score
             GET  .../score                              (rubric score so far + follow-up average)
```

## Auth model (read this before deploying)

| Caller | Credential | Can do |
|---|---|---|
| Candidate (browser) | The session id (a random UUID acts as a capability link) | Their own session: save design, ask clarifying questions, evaluate. Never receives the reference answer, rubric, follow-ups or hints (except hints one at a time in practice mode). |
| Interviewer / agent | `Authorization: Bearer $INTERVIEWER_TOKEN` | Everything under `/api/agent/*`, plus `GET /api/problems/:id?audience=interviewer`. |

There are no user accounts. Put the server behind your own authentication (reverse proxy or the host system's gateway), and treat the interviewer token as a server-side secret: never send it to a browser. Mint sessions from your backend and hand only the session id to the candidate.

## Embedding the candidate canvas

```html
<iframe src="https://canvas.example.com/#/s/SESSION_ID?embed=1" allow="clipboard-write"></iframe>
```

Add `&readOnly=1` for an observer view. `embed=1` hides the back link. Set `CORS_ORIGIN` if the host calls the API from a browser on another origin.

The canvas posts messages to `window.parent`:

| `data.type` | When | Extra fields |
|---|---|---|
| `ready` | Session loaded | `sessionId`, `problemId` |
| `design-saved` | Autosave succeeded | `sessionId`, `nodes`, `edges` |
| `evaluated` | Candidate pressed Evaluate | `sessionId`, `total` |

All messages carry `source: "sdc"`. Check `event.origin` on your side.

In an embedded **interview-mode** session the header drops the photo upload, History and Evaluate buttons: the round belongs to the host, and a candidate pressing Evaluate would see the review and its reference answer mid-interview. Practice and timed embeds keep them.

## Session lifecycle

1. `POST /api/sessions` with `{ problemId, mode: "interview", candidateId }`. Modes: `practice` (hints allowed), `timed` (countdown, no hints), `interview` (no hints; the panel drives).
2. The candidate works. Every design save is diffed server-side into readable events (`node_added`, `edge_added`, `replicas_changed`, `section_edited`, ...).
3. The panel reads and reacts (below).
4. Final score: `GET /api/agent/sessions/:id/score` (not persisted) or the candidate's own `POST /api/sessions/:id/evaluate` (persisted).

## Asking the candidate questions during the interview

`POST /api/agent/sessions/:id/questions` puts a question on the candidate's screen: it appears in their Interview tab (with a count badge, and the tab opens by itself in interview mode) together with a box to type an answer.

- `{ "followUpIndex": 2 }` asks one of the prepared follow-ups (the text defaults to the problem's question, and it is marked as asked so `next-followup` moves on).
- `{ "text": "Why Redis here?", "nodeId": "<component id>" }` asks anything, optionally pinned to a component; the candidate sees "about: <component name>".
- Read what they typed with `GET /api/agent/sessions/:id/answers?after=<last answer id>` (poll), or `GET .../questions` for everything with answers attached.
- Score an answer with `POST .../followups/:index/score` (0 to 1).

The candidate never receives expected points, the follow-up index, or the reference. Candidates can answer a question more than once (up to 20 times), and cannot answer another session's question.

`POST /api/agent/sessions` `{ problemId, candidateId? }` creates an interview session and returns `candidateUrl`, `embedUrl` and `interviewerUrl` (the live console). Set `PUBLIC_URL` if the server sits behind a proxy and links should use its public address.

## Agent endpoints

`GET /api/agent/tools` returns these as machine-readable tool definitions (name, description, JSON-schema input, method and path) that you can hand to an LLM with tool use.

| Tool | Endpoint | Purpose |
|---|---|---|
| `get_problem` | `GET /api/agent/problems/:id` | Full problem: statement, canned answers to clarifying questions, reference solution, rubric with expected points, tiered follow-ups, red flags |
| `read_design` | `GET /api/agent/sessions/:id/design/text` | Canvas as plain text: components, connections, written answers |
| `read_events` | `GET /api/agent/sessions/:id/events?after=&type=&limit=` | Activity log; poll with `after=<last id>` |
| `annotate_design` | `POST /api/agent/sessions/:id/annotations` | `{nodeId?, text, severity: info|question|warning}`; appears on the candidate's canvas within about 4 seconds |
| `next_followup` | `GET /api/agent/sessions/:id/next-followup` | Next un-asked follow-up, lowest tier first, with `expectedPoints` |
| `mark_followup_asked` | `POST /api/agent/sessions/:id/followups` | `{index}` |
| `ask_question` | `POST /api/agent/sessions/:id/questions` | Push a question (prepared or free text, optionally pinned to a component) to the candidate's screen |
| `read_answers` | `GET /api/agent/sessions/:id/answers?after=` | The candidate's typed answers, with the question each answers |
| `create_interview_session` | `POST /api/agent/sessions` | New interview with candidate, embed and console links |
| `score_followup` | `POST /api/agent/sessions/:id/followups/:index/score` | `{score: 0..1, notes}` |
| `score_so_far` | `GET /api/agent/sessions/:id/score` | Rubric evaluation of the current design plus follow-up average |

Other useful reads: `GET /api/agent/sessions` (recent sessions), `GET /api/agent/sessions/:id` (full session including design, annotations and evaluation).

Run `INTERVIEWER_TOKEN=... node scripts/panel-demo.mjs [problemId]` against a running server to see the whole flow without any LLM.

## Event types

`session_started`, `question_asked`, `answer_submitted`, `clue_used`, `node_added`, `node_removed`, `node_renamed`, `replicas_changed`, `node_notes_changed`, `edge_added`, `edge_removed`, `edge_labeled`, `edge_async_toggled`, `section_edited` (`{section, chars, delta}`), `clarify_revealed`, `hint_used`, `evaluated`, `reference_opened`, `annotation_added`, `followup_asked`, `followup_scored`, and client-reported `tab_changed`, `focus_lost`, `focus_gained`, `timer_expired`. Design-position moves are intentionally not logged.

## Grading

Each problem has a 100-point rubric. About a fifth of the points are structural checks on the diagram (for example "app tier reads through a cache", "an asynchronous edge feeds a worker"), computed exactly. The rest cover requirements, estimation, deep dive, data/API, trade-offs and reliability, graded from the candidate's written answers:

- **LLM grading** (when `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` is set; `GRADER_PROVIDER` forces one): the rubric criteria, expected points and a reference design go to the model in one request (about 2.7K input tokens typically, a few hundred of JSON back); the response is schema-constrained where the provider supports it, then validated and clamped. OpenAI defaults to `gpt-5.4-mini` at `reasoning_effort: low` (`OPENAI_MODEL`, `OPENAI_REASONING_EFFORT`, `OPENAI_MAX_TOKENS`); Anthropic to `claude-opus-5-5` (`ANTHROPIC_MODEL`, `GRADER_EFFORT`). The candidate's text is wrapped as untrusted data in the prompt. If the model refuses, errors, runs out of tokens or returns malformed output, the server falls back to keyword grading and says so in the result (`llm.mode`, `llm.note`). The provider's error text goes to the server log only, with keys redacted, never to the candidate.
- **Keyword grading** (no key): approximate coverage of the expected points. It cannot judge correctness, and copying the reference text would score well. Use it for offline practice, not for assessment.

Hints cost 2 points each (capped at 6). Evaluations are capped at 30 per session.

## What is not built yet

- User accounts, per-tenant isolation and rate limiting beyond the per-session evaluation cap.
- WebSocket or SSE push for questions, answers and annotations (everything polls every 2.5 to 5 seconds).
- An MCP server wrapper for the agent tools (they are plain HTTP today).
- Calibration answers (strong / medium / weak) per problem for tuning the Claude grader.


## The Mock Interview Engine (M06)

M06 asks system-design questions on this canvas the way it asks coding questions on M07's: the panel asks a problem, the canvas opens beside it and stays for the follow-ups, and the student's answer carries the design as text. M06 talks to this service with the endpoints above plus two made for it. Reserved ports: this API **8108**, M06 8106 (`PORT` overrides).

| Endpoint (interviewer key) | What M06 uses it for |
|---|---|
| `GET /api/problems?level=N` (open) | The bank to choose from. M06 picks one deterministically from its session id, skipping problems already used in that interview. |
| `GET /api/agent/problems/:id/interview-item` | The problem as M06's own question shape (`Item`): the prompt, one follow-up per rung from the problem's own tiers with what a good answer contains, the rubric as key points, hints, reference answer, time budget. `rubric_round_type` is null (M06 records the turn without scoring it) until `INTERVIEW_RUBRIC_ROUND_TYPE` names a type M13 can score. |
| `POST /api/agent/sessions` | Opens the room: `{problemId, candidateId, mode:"interview"}` returns `embedUrl`. Set `PUBLIC_URL` so the link is one the student's browser can reach. |
| `GET /api/agent/sessions/:id/handoff[?score=1]` | The design as text, the write-up, how it grew phase by phase (`evolution`), what changed since the last phase, and with `score=1` the evaluation. Scoring may call the grader, so it is opt-in. |

When a student deletes everything, M06 also calls `DELETE /api/agent/candidates/:candidateId`, which removes every room opened for them.

M06 holds the interviewer key (`M08_INTERVIEWER_TOKEN` on its side) and never sends it to a browser: the student's browser asks M06 for `/v1/interviews/{id}/design`, and M06 asks this service. A design round is kept in M06's plan only while M08 answers its health check; if M08 goes down mid-interview that round is skipped with a sentence and the interview continues.

Not done: M06 does not score the design round yet (no rubric type exists for it in M13), and M08's own evaluation is available through `handoff?score=1` but is not written into M06's report.
