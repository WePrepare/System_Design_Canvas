# AI design track

Approved in chat on 2026-12-31 ("Do the AI track").

## Intent
All 30 problems are classic system design. Students preparing for AI roles need to draw and defend LLM
systems on the same canvas, with the same grading and interview mode.

## Goals
- Six palette parts: LLM, LLM gateway, embedding model, vector database, reranker, guardrails.
- Five problems, written for this bank, marked `draft`: company knowledge chatbot (L2), text-to-SQL (L2),
  support agent that takes actions (L3), LLM gateway (L3), document processing pipeline (L3).
- Review comments for AI mistakes: no guardrail, no model fallback, no quality evaluation, no cost
  control, vectors with no embedder, retrieval with no access control, actions with no limit or approval.
- An "AI" filter on the home page.

## Non-goals
Load or cost simulation, guided walkthroughs, copying any third party's scenarios or wording.

## Approaches
1. AI track on the existing canvas (picked): smallest, reuses grading and interview mode.
2. Load test on the student's design: needs capacity and price figures per part that we can defend.
3. Guided walkthroughs: mostly writing, overlaps the video series.

## Constraints
- AI rules fire only when an AI part is on the canvas, so classic problems are judged as before.
- AI parts unlock at level 2.
- Prices and throughput in problems are stated assumptions, not vendor facts.

## Build order
Parts, then problems, then rules (tests first), then the filter, then tests and a browser check.
