# S6E03 reel: "Two people edit at once" (Figma's multiplayer conflict resolution)

Draft: `plan_in_depth/Episodes/S6E03_Figma_Multiplayer_Conflict_Resolution_DRAFT.md` (draft v0, 2026-12-17).
Source line: Evan Wallace, "How Figma's multiplayer technology works", Figma Blog. As of: 16 Oct 2019 (draft §10).
The draft's framing rule is followed: Figma is **CRDT-inspired, not a pure CRDT**; the server defines the order
(said in the voice, and a NOT A PURE CRDT tag on screen).
Voice: Kokoro af_heart, speed 1.05. 16 lines, 218 caption words, voice 85.9 s.

## Order

Hook: you drag a button left while your teammate turns it blue; a second later both screens agree, and nobody
locked the file (§1). The interviewer asks how; you give the naive answer, "send the whole file, last save wins"
(§3). Where it slips: their save lands last, so your move is lost, and a lock just means taking turns (§4,
**[ours]**, tagged OUR EXAMPLE). The textbook answer for text, operational transforms as in Google Docs, which
Figma found "unnecessarily complex" (§4). Figma's answer: CRDT-inspired, keep every change small, one server
decides the order (§5, framing rule). How it works (§2, §6): one process per document, every editor connected
over WebSockets; every change is (object, property, value); different properties never conflict; same
property, the last value the server receives wins, no timestamp needed; your own edits show instantly and
clashing server updates are ignored until yours are acknowledged. The cost: concurrent text doesn't merge
("AB" or "BC", never "ABC"), and Figma's "design tool, not a text editor" (§7). Then the interview checklist (§8)
and a practice question; the Next card points at S6E04 "Why writes can be fast".

## Shot list (line id -> what is on screen)

| line | screen |
|---|---|
| hook | TWO PEOPLE · ONE DESIGN. Two plain design canvases of our own (dotted grid, one "Button"): YOUR SCREEN (cyan cursor "You") and TEAMMATE'S SCREEN (violet cursor "Teammate", three colour swatches), a small "server" pill between them. On "drag" your cursor grabs the button and drags it left; on "teammate" their cursor selects the same button, moves to the blue swatch and clicks on "blue": their button turns blue. |
| hook2 | On "second" a cyan dot (your move) and a violet dot (their colour) cross through the server pill. Your button turns blue; theirs slides left. On "agree" both canvases go green with "✓ blue · moved left"; tag BOTH SCREENS AGREE · NOBODY LOCKED THE FILE. |
| ask | Amber INTERVIEWER bubble types "Nobody locked the file. How does that work?" (amber mood). You, Teammate (laptops, EDITS A COPY), Server (KEEPS ONE FILE) and an empty SAVED FILE slot pop in. |
| you | YOU bubble types "Send the whole file. Last save wins."; two whole-file thumbnails appear (YOUR COPY: grey button moved left; THEIR COPY: blue button, not moved). Yours flies through the server into the slot first, theirs lands on top: SAVED LAST · WINS. |
| slip | "✓ sounds simple"; on "slips" it dims and the mood turns red; OUR EXAMPLE tag. |
| brk | Their copy glows (saved last); on "lost" a red dashed ghost of your moved button pulses in the saved file, You node shakes red, tag YOUR MOVE · LOST. On "Locks" a padlock pops on the server (LOCKED BY YOU), You "EDITING", Teammate dims "WAITING…" with a spinner; tag LOCKS: TAKE TURNS. |
| ot | THE TEXTBOOK ANSWER FOR TEXT, "Operational transforms", "OT · as in Google Docs" (amber mood). Our sketch: three "your edit" and three "their edits, at once" chips; nine amber lines draw in, one per pair, "TRANSFORM EACH EDIT AGAINST EVERY CONCURRENT ONE" (tag OUR SKETCH). Quote card "OTs were unnecessarily complex for our problem space" (Figma's post), "unnecessarily complex" lights amber; under it, the survey's "very complicated and error-prone". |
| name | FIGMA'S ANSWER, "CRDT-inspired" (green mood), tag NOT A PURE CRDT. Card 1 "Keep every change small": a WHOLE FILE block dims and position / colour / text chips fly out, "one property at a time". Card 2 "One server decides the order": edit chips from both sides enter a server and come out numbered 1-6 in a row, ORDER. Footer: "CRDT · copies can update independently, without coordinating, and still converge. Figma borrows the ideas; one server sets the order." |
| arch | HOW FIGMA DID IT, "as the post describes". Stat card "1 process per document / everyone editing it connects there" (the 1 pops on "one"). Server process · DOCUMENT A in the middle; Document B and Document C dim, each ITS OWN PROCESS. You, Teammate, Editor 3 connect on "editor"; WEBSOCKETS tag; dots flow both ways; "on open: download the file, then sync both ways". |
| prop | CONFLICTS, PER PROPERTY. "(ObjectID, Property, Value)", each part lighting on its word; You and Teammate; the server process holds the document as a table (Map<ObjectID, Map<Property, Value>>): Button: position centre, colour grey, text "Button". The chips build word by word: "Button · position · left" and "Button · colour · blue". On "Position" yours flies into the position row (centre → left), on "colour" theirs lands on the colour row (grey → blue); both rows flash green; on "zero" the card "0 conflicts · different properties of the same object" pops. **Poster frame** (0.2 s before the line ends). |
| same | New chips: "Button · colour · pink" (you) and "Button · colour · orange" (teammate); the colour row turns amber, BOTH WANT COLOUR. Theirs reaches the server first (badge 1, row → orange), yours second (badge 2, row → pink, green). Card "Last value to reach the server wins"; on "timestamp" a timestamp chip is struck through, "→ not needed", and "“the server can define the order of events” · like a last-writer-wins register, minus the timestamp". |
| flick | INSTANT, WITHOUT FLICKER. Your screen: your cursor clicks pink, the button turns pink at once, tag INSTANT, "⏳ unacknowledged"; your change dot goes up to the server process. An older "colour · orange" update comes down, is struck through and bounces away: IGNORED · CLASHES WITH YOUR UNACKNOWLEDGED EDIT. A green "✓ ack" arrives on "confirmed": "✓ acknowledged". Strip WHAT YOU SEE, MOMENT BY MOMENT (OUR SKETCH): "Ignore clashing updates" pink, pink, pink, STEADY; "Apply everything" pink, orange, pink, FLICKER: AN OLDER VALUE. |
| cost | WHAT IT COST (amber mood). "The text is B"; YOU TYPE "AB" (A typed in front), TEAMMATE TYPES "BC" (C after); chips "text · AB" / "text · BC" go in; card SAME PROPERTY · ONE VALUE WINS: "AB" on its word, "or", "BC" on its word, then they flicker in turn; "NEVER ABC" struck through in red. |
| cost2 | Quote card "That's ok with us because Figma is a design tool, not a text editor." (Figma's post), the last part lights amber; "also: one central server per document, not peer-to-peer". |
| intv | IN YOUR INTERVIEW, "“Build Figma” or “build Google Docs”:", rows tick on their words: Pick the unit of conflict (a character · a property · an object) / Pick OT, CRDTs or server order (text · no central server · simple, central) / Say what users lose (e.g. merging text typed at once). |
| turn | YOUR TURN, PRACTICE QUESTION. A sentence card "Ship the draft today": a cyan caret types "final " in the middle while a violet caret types " by noon" at the end, both at once. "Is last-writer-wins still enough?"; YES? / NO? flicker (no answer chosen); TELL ME IN THE COMMENTS; NEXT EPISODE · S6E04 "Why writes can be fast" (amber mood). |

## Every number and claim, and where it comes from in the draft

| on screen / in the voice | draft section |
|---|---|
| You drag a button left; at the same instant your teammate recolours it blue; a second later both screens agree: blue, moved left; nobody locked the file | §1 Hook |
| Naive answer: send the whole file (copies back and forth), last save wins; a lock on the file | §3 |
| Their save lands last, so your move is lost; locks make you take turns | §4, **[ours]** ("Last save wins throws away the other person's work", "Locks make collaboration take turns"); tagged OUR EXAMPLE |
| Operational transforms (OT), as in Google Docs, the standard answer for text | §4 |
| "OTs were unnecessarily complex for our problem space" (voice: "Figma found them unnecessarily complex") | §4 (quoted) |
| A survey the post quotes: formal proofs for OT are "very complicated and error-prone" | §4 (quoted) |
| OT = transform each incoming edit against concurrent ones (the 3×3 lines are our sketch) | §5 three families, **[ours, summary]**; tagged OUR SKETCH |
| Figma's answer is CRDT-inspired, not a pure CRDT; the server is the central authority on order | header framing rule, §5, §9 Q1 |
| Keep every change small; one server decides the order | §5 title ("agree on the order, and keep changes small"), §5 Figma's choice |
| CRDT: replicas "can update … independently, concurrently and without coordinating" and "eventually converge" (screen: "copies can update independently, without coordinating, and still converge") | §5 |
| One process per multiplayer document; everyone editing it connects there | §2, §6 |
| WebSockets; on open the client downloads the file, then syncs both ways | §6 |
| Every change is (ObjectID, Property, Value); the document as Map<ObjectID, Map<Property, Value>> | §2, §6 |
| The server keeps the latest value per (object, property) (the table rows) | §6 |
| Position and colour as two properties of one object | §5 visual note ("one changes 'position', one changes 'colour'") |
| Different properties of the same object: 0 conflicts | §2, §6 |
| Same property, same object: the last value the server receives wins (voice: "the last value to reach the server") | §6 ("the last value that was sent to the server"), §9 Q2 ("the last value the server received") |
| No timestamp needed: "the server can define the order of events"; like a last-writer-wins register | §6 (quoted), §5 (last-writer-wins register) |
| Local edits show instantly; incoming server changes that clash with your unacknowledged changes are discarded (voice: "ignored until yours are confirmed") | §6, §9 recap ("ignore conflicting server updates until yours are acknowledged") |
| Without it, an older value briefly overwrites a newer one (the flicker strip) | §6 ("so older values don't briefly overwrite newer ones"); the strip is our sketch, tagged |
| Text is "B"; one types "AB", the other "BC"; the result is "AB" or "BC", never "ABC" | §2, §7 |
| Same property, one value wins (why text doesn't merge) | §9 Q3 ("changes are atomic per property value") |
| "That's ok with us because Figma is a design tool, not a text editor." | §7 (quoted) |
| One central server per document, not peer-to-peer | §7 point 2 |
| Interview: pick the unit of conflict (character, property, object); pick OT (text), CRDTs (no central server), or server order (central, simple); say what users lose (concurrent text merging) | §8 points 1, 2, 4 |
| Your turn: two people type in one sentence, Google Docs style; is last-writer-wins still enough? | **[ours]** practice question built on §7 and §8 point 2; tagged PRACTICE QUESTION; answer not shown |
| Next episode · S6E04 "Why writes can be fast" | S6E04 draft title (per the brief) |

Generic labels that are ours and carry no claim: the two canvases, cursors, swatches and "Button"; the values
centre/left, grey/blue/pink/orange; "Editor 3", Documents B and C (the draft gives no client or document count:
"three clients" is the draft's own visual note); the six numbered order chips; "your edit 1-3"; the sentence
"Ship the draft today".

Left out on purpose: object creation/removal as a last-writer-wins set, offline editing, Postgres for comments
and teams, the prototype playground (§6, §7 point 3): no room in 90 s, and each is a separate idea. The moderator
analogy (§5, [ours]) is not voiced; the "one server decides the order" card shows the same idea.

## Checks (23 Dec 2026)

- **Final:** `out/S6E03.mp4`: 1080x1920, 30 fps, h264 + aac, **85.9 s** (2,577 frames), no page errors.
  Poster `out/S6E03_poster.jpg` = 0.2 s before the end of "prop": the property table with position → left and
  colour → blue, and the "0 conflicts" card.
- **Voice:** 218 words, 85.9 s. First pass: every line heard as written except "never ABC", heard as "never BC"
  (a spaced "A B C" in `say` turns the A into the article "a"). A variant test (plain "ABC", "ay bee see", "A-B-C",
  "A.B.C.") showed plain and hyphenated letters come out right; `say` now uses "A-B", "B-C", "A-B-C". Second pass:
  primed check clean on every line; unprompted line-by-line pass heard every letter, but heard "text" once as "tax"
  in the cost line (left as is: captions show "text", and the whole-file pass below hears "text").
- **Unprompted read-back** (faster-whisper small on the final mp4, no prompt, under the kit lock): the whole script
  word for word, apart from the spellings "color", "A-B"/"B-C"/"A-B-C" and "O-T".
- **Loudness:** ebur128 on the mp4: integrated -15.1 LUFS, LRA 1.9 LU.
- **Stills before video:** 32 page stills (two per line) across every beat, then 19 of changed or mid-animation
  beats. Fixed: the teammate cursor label cut off at the canvas edge (swatches moved left); LOCKS: TAKE TURNS
  wrapping; the waiting spinner over "Teammate"; Document B/C sub-labels overflowing their boxes; dots running
  over the websockets label (now a tag clear of the links); the STEADY tag sitting on a frame; order chips covering
  "server" (they now pass behind it); in the flicker beat the incoming "orange" and "✓ ack" chips landing on the
  swatches and cursor, and an IGNORED tag long enough to run past the right margin (shortened to "ignored ·
  clashes with yours", placed under INSTANT, held until the ack lands).
- **After the first render:** the mp4 sheet (every 2.5 s) showed a different picture in every tile, nothing past the
  70 px margins or out of the y 230-1410 band, captions never covered. Two near-frozen stretches: the interviewer
  bubble sat empty ~1 s before typing began (typing now starts with the bubble), and "CRDT-inspired" stood alone
  ~1.7 s before card 1 (the CRDT definition and card 1 now come in right after the title). Re-rendered to the
  same file; the audio is unchanged, so the read-back above stands.

## Unsure / for a person

- The interviewer's line "Nobody locked the file. How does that work?" is ours, built from the hook's own words (§1).
- The voice says "the last value to reach the server wins"; the post's words (per §6) are "the last value that was
  sent to the server". §9 answers "the last value the server received", which is what the voice follows.
- "Ignored until yours are confirmed" follows the draft's recap (§9) wording; §6 says such server changes are
  discarded while your own change is unacknowledged.
- "Figma's answer is CRDT-inspired" sits right after the OT line; the draft says OT was rejected "for our problem
  space", and the reel does not claim OT is wrong in general.
- The draft is v0: its checklist (re-trace every claim to the post) is not ticked yet.

## Kit ideas (not applied: kit/ is shared)

- Spoken letters: a `say` of "A B C" (spaced) loses the A, which is read as the article "a" ("never BC"). Plain
  "ABC" or hyphenated "A-B-C" are spelled out letter by letter; the hyphenated form gives Whisper tokens that
  match the caption words, so the word timings line up. Worth a line in the README's lessons.
