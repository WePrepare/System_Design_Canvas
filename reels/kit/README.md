# System Design IRL: making a reel

Every episode in `plan_in_depth/Episodes/` already has a full written draft. A reel is a **60–90 second
vertical video (1080x1920, 30 fps, English voice-over, word-by-word captions)** of one episode, in the same look
as the reels already landed in `reels/S1/S1E01/`, `reels/S2/S2E07/`, `reels/S5/S5E04/` and `reels/S5/S5E05/`.

**Layout: `reels/S<season>/S<season>E<nn>/`**, e.g. `reels/S1/S1E02/`. One folder per episode holding
`script.json`, `index.html` (it loads the kit as `../../kit/reel.css` and `../../kit/reel.js`), `voice.wav` +
`voice.js` (made by the kit), `NOTES.md`, the working renders in `out/` (ignored by git), and, once landed, the
tracked `S1E02.mp4` + `S1E02_poster.jpg`. `reels/_sample/` is a 12-second working example of every piece
(one level up, so it loads `../kit/`).

Build in series order: finish a season before starting the next.

## The pipeline

```
python reels/kit/voice.py  reels/S1/S1Eyy --check        # script.json -> voice.wav + voice.js; prints what Whisper hears
python reels/kit/render.py reels/S1/S1Eyy stills 3 12.5  # PNGs of chosen moments, to look at
python reels/kit/render.py reels/S1/S1Eyy sheet          # out/sheet.png, one frame every 2.5 s
python reels/kit/render.py reels/S1/S1Eyy video --half   # quick 540x960 check
python reels/kit/render.py reels/S1/S1Eyy video          # the deliverable: out/S1Eyy.mp4 (+ poster + sheet)
python reels/kit/land.py   reels/S1/S1Eyy                # coordinator only, after the checks: S1Eyy.mp4 (~9 MB) + poster, tracked
```

Run from the repo root. Needs Python 3.11 (kokoro-onnx, faster-whisper, playwright), Microsoft Edge, ffmpeg.
Set `PYTHONIOENCODING=utf-8` in Git Bash. A browser preview also works: open `reels/S1/S1Eyy/index.html?t=12.5`
or `?play`.

- `reel.css` is the look; `reel.js` is the engine (`renderAt(t)`, header + progress bar, captions, mood glows,
  helpers). **Read both before writing a page.** Don't edit `kit/` (other episodes are being made from it at the
  same time): put episode-only CSS in the page's own `<style>`, and write kit ideas in your `NOTES.md`.
- Everything on screen is a pure function of `t`. No CSS animations, transitions, timers or unseeded randomness
  (`R.rand(seed)` is seeded).
- **Anchor every beat to the voice**: `R.t("lineId")`, `R.t("lineId","end")`, `R.w("lineId","word")`, and
  scene `from`/`to` take line ids. Then re-voicing never puts picture and sound out of step.
- Voice: Kokoro **`af_heart` at speed 1.05 for every episode** (one narrator for the whole series). English only.
  Use `say` in `script.json` for pronunciation ("2019" -> "twenty nineteen", "25.3M" -> "twenty-five point
  three million", "ASG" -> "A S G" or say "auto scaling group"). `--check` prints what Whisper hears per line:
  fix every line that comes back wrong.
- One output file per episode, overwritten every round. Never save v2 copies.
- `voice.py`, `render.py sheet` and `render.py video` take a machine-wide lock (`kit/heavy.py`), so several agents
  can work at once without running out of memory: a job prints "waits its turn" and starts when the other ends.
  `stills` don't take it. Don't start a second heavy job just because one is waiting.

## The look (fixed for the series)

Near-black navy, faint grid, soft glows; mono header "SYSTEM DESIGN IRL" + episode code + progress bar (the kit
draws it); the source line at the bottom (the kit draws it from `EPISODE.source` and `EPISODE.asof`); captions
in the band at y 1480–1670 with the spoken word in a pill (the kit). **Your scenes live in the band y 230–1410**
(`.scene` already sits there). Inter for text, JetBrains Mono for kickers, tags, code and numbers in diagrams.

Moods change the glow and the caption pill: `neutral` (cyan), `problem` (red) while the naive design breaks,
`fix` (green) once the concept is named, `amber` for the interviewer or a warning. Set them in
`EPISODE.moods = [["lineId","problem"], ...]`.

Building blocks in `reel.css`: `.kicker` (+ `.problem` `.fix` `.amber`), `.h1` `.h2` `.body`, `.card`
(+ `.hot` `.bad` `.good`), `.stat .num .lbl`, `.bubble.them` / `.bubble.you` with `.who`, `.code` (spans `.k`
`.s` `.n` `.c`), `.tag`, `.node` (+ `.hot` `.bad` `.good`, `.ico`, `.sub`), `svg.links`, `.pkt` (a dot moving
along a link; place it with `R.along(path, p)`).

## What the reference reels teach (sys_design_reel_reference/, three reels the user picked)

Take their structure and energy, never their content or look:

1. **Open on the interview.** An amber INTERVIEWER bubble types the question. Then a cyan YOU bubble gives the
   obvious answer, and it looks fine.
2. **Make the scale physical.** A real stat card with a kicker like `HOTSTAR · 2019`, numbers counting up, a
   multiplier ("x 1,000,000") hitting the naive design.
3. **Break it on screen, in red.** The naive design visibly strains: a queue piling up, a node turning red,
   a timeout tag, the YOU bubble struck through. Short mono tags name each failure (`BOOT ~1 MIN`).
4. **Name the concept like a reveal.** Green mood, a card "THIS IS CALLED" + the name, then show it working:
   the same picture as the break, now coping.
5. **Before -> after numbers** with the old one struck through (`thousands` -> `a few hundred`).
6. **The cost / the twist.** One beat on what it costs, or what could still go wrong.
7. **Close for the interview.** "IN YOUR INTERVIEW" checklist (3 short points) and a YOUR TURN question to
   answer in the comments. No "like and subscribe".
8. **Something moves every moment** (typing, counting, a dot travelling, a bar filling), and the picture
   changes every 2–4 seconds. One idea per shot. A viewer must get it with the sound off.

**The narration voice** (from transcribing them): second person, like a senior explaining it to a junior,
never a lecture. "The interviewer asks… You say: just turn on autoscaling. Sounds right. Here's where the round
slips away." Open on a relatable moment (the reference: "10 AM, Tatkal opens, you search five times before you
book"). About 2.7–3 spoken words a second, short sentences. End on a twist question that tests the concept,
asked straight to the viewer, then "Tell me in the comments." Don't give its answer.

## Lessons from the first wave (S1E01, S2E07, S5E05)

- Give episode-only classes a prefix (e.g. `s4-dot`), so they can't restyle the kit's header, captions or cards.
- Never let a counter sit at 0 (or "~0") before the voice reaches it: start it with its line, or hide it till then.
- If Whisper drops or mangles a word in `--check`, reword the line (e.g. "A cache took" was heard as "ook";
  "answered" fixed it). Don't rely on `say` respellings for real words.
- A tag that implies a fact the draft doesn't state (a "same week" label) is a claim: remove it.
- Labels covered by moving dots, strike-throughs that miss wrapped text, and footers longer than two lines were
  the common layout faults. Check for them in stills.
- After the final render, run Whisper on the mp4 with no hint
  (`python -c "from faster_whisper import WhisperModel as W; m=W('small',compute_type='int8'); print(' '.join(s.text for s in m.transcribe('out/S1Eyy.mp4',language='en')[0]))"`)
  and compare it with the script.
- `video --half` is optional when the machine is shared; stills of every beat matter more.
- A counter that rolls between two values shows false sums when paused (S1E05 showed "147,000,000 ÷ 150 ≈
  1,728,257" on its way to 980,000). Under an equation or OUR ARITHMETIC tag, show the result as it is said.
- A "Next episode" card names the next episode a student can actually watch: skip backlog episodes (not yet
  in the series) and use the next one's draft title.

## Rules from the series (plan_in_depth/Series_System_Design_IRL.md §3): not optional

- **Every number on screen or in the voice comes from the draft's source-backed claims.** Our own arithmetic is
  allowed only if the draft marks it **[ours]**, and then the screen says so (`OUR ARITHMETIC` tag). Never invent
  a number, a date, a quote, or a detail the draft does not support. Keep the draft's own hedges ("about",
  "as publicly described").
- Say exactly what the source says. If the draft flags a correction (e.g. "25.3M was the World Cup, not IPL"),
  the reel must follow it.
- **No logos, no copied images, no copied text.** Company names in plain type only; our own diagrams.
- `EPISODE.source` = short source line (author, title, venue, date), `EPISODE.asof` = the draft's "as of".
- WePrepare is independent: never mention Amrita, a college, or a "final-year project".

## Steps

1. Read the episode draft and the two reels already out (`ffmpeg -i ... -vf "fps=1/3,scale=240:-1,tile=8x4"`
   makes a contact sheet; Read the PNG).
2. Write `script.json`: 150–220 words, short spoken sentences, 10–18 lines, in this order: interview hook ->
   the real stat(s) -> naive approach -> where it breaks -> the concept named -> how the company did it -> the
   cost -> in your interview -> your turn. Read it aloud in your head: it must sound like a person talking.
3. Write `NOTES.md`: a shot list (line id -> what is on screen) and, for **every number and claim**, the
   draft section it comes from.
4. `voice.py --check`, fix mishearings, repeat until clean.
5. Build `index.html`. Look at stills of every beat **before** rendering video; fix overlaps, text running past
   the 70 px margins, anything off the scene band, captions covered.
6. `video --half`, watch the contact sheet; then `video`. Check: duration, captions in step with the voice,
   no blank or frozen stretch longer than ~1.5 s, poster frame reads well on its own (set `EPISODE.poster`).
7. Measure loudness: `ffmpeg -i out/S1Eyy.mp4 -af ebur128 -f null - 2>&1 | tail -12` (aim about -15 LUFS).
8. Record in `NOTES.md`: final duration, every check done, anything unsure.
