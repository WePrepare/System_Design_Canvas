"""Voice for one reel: script.json -> voice.wav + voice.js (line and word timings).

    python reels/kit/voice.py reels/S5E05            # all lines
    python reels/kit/voice.py reels/S5E05 --check    # also print what Whisper hears, line by line

script.json:
    {
      "voice": "af_heart",          # a Kokoro voice (English only: af_*, am_*, bf_*, bm_*)
      "speed": 1.0,
      "lead_in": 0.4,               # silence before the first line (s)
      "tail": 1.2,                  # silence after the last line (s)
      "lines": [
        {"id": "hook1", "text": "India needs runs.", "pause": 0.25},
        {"id": "boot",  "text": "A new server takes about a minute to boot.",
                        "say": "A new server takes about a minute to boot."}   # optional: what the TTS reads
      ]
    }

`text` is what the captions show, `say` (optional) is what the voice reads, for pronunciation fixes
("25.3 million" -> "twenty-five point three million"). `pause` is silence after the line (default 0.2 s).

Word timings come from Whisper (faster-whisper small, CPU) run on each line's own audio, then matched to
the caption words; words Whisper missed are spread between their matched neighbours.
"""
import difflib
import json
import re
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

TTS_DIR = Path(r"F:/AMRITA ALL SEMESTER/projects/The Unfiltered Zoo/.cache/tts")
SR = 24000


def norm(w):
    w = w.lower().replace("\u2019", "'")
    w = re.sub(r"[^a-z0-9.%']", "", w)
    return w.strip(".'")


def spoken_numbers(w):
    """A digit token Whisper may print differently from the script ("1M+" vs "1 million"): keep digits only."""
    return re.sub(r"[^0-9]", "", w) or w


def align(caption_words, heard, start, end):
    """Give every caption word a (start, end) from Whisper's words `heard` [(word, s, e)]."""
    a = [spoken_numbers(norm(w)) for w in caption_words]
    b = [spoken_numbers(norm(w)) for w, _, _ in heard]
    times = [None] * len(a)
    for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(blk.size):
            _, s, e = heard[blk.b + k]
            times[blk.a + k] = (s, e)
    # fill gaps: spread unmatched words between known neighbours, by character length
    i = 0
    n = len(a)
    while i < n:
        if times[i] is not None:
            i += 1
            continue
        j = i
        while j < n and times[j] is None:
            j += 1
        left = times[i - 1][1] if i > 0 else start
        right = times[j][0] if j < n else end
        if right < left:
            right = left
        weights = [max(len(caption_words[k]), 2) for k in range(i, j)]
        total = sum(weights)
        t = left
        for k, wgt in zip(range(i, j), weights):
            d = (right - left) * wgt / total
            times[k] = (t, t + d)
            t += d
        i = j
    # keep words monotonic and non-overlapping
    out = []
    last = start
    for s, e in times:
        s = max(s, last)
        e = max(e, s + 0.05)
        out.append((s, e))
        last = s
    return out


def main(ep_dir, check=False):
    ep = Path(ep_dir).resolve()
    script = json.loads((ep / "script.json").read_text(encoding="utf-8"))
    from kokoro_onnx import Kokoro
    from faster_whisper import WhisperModel

    kok = Kokoro(str(TTS_DIR / "kokoro-v1.0.onnx"), str(TTS_DIR / "voices-v1.0.bin"))
    whisper = WhisperModel("small", device="cpu", compute_type="int8")
    voice = script.get("voice", "af_heart")
    speed = float(script.get("speed", 1.0))
    lang = "en-gb" if voice[0] == "b" else "en-us"

    chunks = [np.zeros(int(SR * float(script.get("lead_in", 0.4))), dtype=np.float32)]
    t = len(chunks[0]) / SR
    lines_out, words_out = [], []
    tmp = ep / "out"
    tmp.mkdir(exist_ok=True)
    for ln in script["lines"]:
        say = ln.get("say", ln["text"])
        audio, sr = kok.create(say, voice=ln.get("voice", voice), speed=float(ln.get("speed", speed)), lang=lang)
        assert sr == SR, sr
        audio = audio.astype(np.float32)
        # trim Kokoro's own leading/trailing near-silence so pauses are ours
        nz = np.where(np.abs(audio) > 0.01)[0]
        if len(nz):
            audio = audio[max(nz[0] - int(0.03 * SR), 0): nz[-1] + int(0.08 * SR)]
        dur = len(audio) / SR
        sf.write(tmp / "_line.wav", audio, SR)
        segs, _ = whisper.transcribe(str(tmp / "_line.wav"), language="en", word_timestamps=True,
                                     initial_prompt=ln["text"])
        heard = [(w.word.strip(), t + w.start, t + w.end) for s in segs for w in (s.words or [])]
        if check:
            print(f"{ln['id']:>12} | {' '.join(w for w, _, _ in heard)}")
        caption_words = ln["text"].split()
        times = align(caption_words, heard, t, t + dur)
        lines_out.append({"id": ln["id"], "start": round(t, 3), "end": round(t + dur, 3), "text": ln["text"]})
        for w, (s, e) in zip(caption_words, times):
            words_out.append({"w": w, "s": round(s, 3), "e": round(e, 3), "line": ln["id"]})
        chunks.append(audio)
        gap = float(ln.get("pause", 0.2))
        chunks.append(np.zeros(int(SR * gap), dtype=np.float32))
        t += dur + gap
    chunks.append(np.zeros(int(SR * float(script.get("tail", 1.2))), dtype=np.float32))
    full = np.concatenate(chunks)
    sf.write(ep / "voice.wav", full, SR)
    (tmp / "_line.wav").unlink(missing_ok=True)
    total = round(len(full) / SR, 3)
    data = {"total": total, "voice": voice, "lines": lines_out, "words": words_out}
    (ep / "voice.js").write_text("window.VOICE = " + json.dumps(data, indent=1) + ";\n", encoding="utf-8")
    print(f"voice.wav {total:.1f} s, {len(lines_out)} lines, {len(words_out)} words -> voice.js")


if __name__ == "__main__":
    from heavy import heavy
    with heavy("voice " + Path(sys.argv[1]).name):
        main(sys.argv[1], check="--check" in sys.argv)
