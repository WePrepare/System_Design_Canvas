"""Render one reel: reels/SxEyy/index.html -> reels/SxEyy/out/SxEyy.mp4 (1080x1920, 30 fps, voice mixed in).

    python reels/kit/render.py reels/S5E05 stills 1.0 7.5 20     # PNGs of those moments -> out/still_*.png
    python reels/kit/render.py reels/S5E05 sheet                 # out/sheet.png: one frame every 2.5 s
    python reels/kit/render.py reels/S5E05 video                 # out/<code>.mp4 + out/<code>_poster.jpg + out/sheet.png
    python reels/kit/render.py reels/S5E05 video --half          # quick check at 540x960, 15 fps

One output name per episode, overwritten each round (no v2 copies). If the file is open in a player and
locked, close the player; don't render to a new name.

The page must define renderAt(t) and window.TOTAL, and set window.ready to a promise (reel.js does).
Optional bed.wav (music or ambience) in the episode folder is mixed under the voice at -24 dB.
"""
import subprocess
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

FPS = 30


def open_page(p, ep, scale=1.0):
    browser = p.chromium.launch(channel="msedge")
    page = browser.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=scale)
    page.on("console", lambda m: print("[page]", m.text) if m.type in ("error", "warning") else None)
    page.on("pageerror", lambda e: print("[page error]", e))
    page.goto((ep / "index.html").as_uri())
    page.evaluate("window.ready")
    return browser, page


def code_of(page):
    return page.evaluate("window.EPISODE && window.EPISODE.code") or "reel"


def stills(ep, times):
    out = ep / "out"
    out.mkdir(exist_ok=True)
    with sync_playwright() as p:
        browser, page = open_page(p, ep)
        for t in times:
            page.evaluate(f"renderAt({t})")
            path = out / f"still_{t:06.2f}.png"
            page.screenshot(path=str(path))
            print(path)
        browser.close()


def sheet(ep, every=2.5, src=None):
    out = ep / "out"
    out.mkdir(exist_ok=True)
    if src is None:
        with sync_playwright() as p:
            browser, page = open_page(p, ep, scale=0.25)
            total = page.evaluate("window.TOTAL")
            frames = []
            t = 0.5
            i = 0
            while t < total:
                page.evaluate(f"renderAt({t})")
                f = out / f"_sheet_{i:03d}.png"
                page.screenshot(path=str(f))
                frames.append(f)
                t += every
                i += 1
            browser.close()
        cols = 8
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", "1", "-i", str(out / "_sheet_%03d.png"),
                        "-vf", f"tile={cols}x{(len(frames) + cols - 1) // cols}", "-frames:v", "1",
                        str(out / "sheet.png")], check=True)
        for f in frames:
            f.unlink()
    else:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-vf",
                        f"fps=1/{every},scale=270:-1,tile=8x6", "-frames:v", "1", str(out / "sheet.png")], check=True)
    print(out / "sheet.png")


def video(ep, half=False):
    out = ep / "out"
    out.mkdir(exist_ok=True)
    voice = ep / "voice.wav"
    bed = ep / "bed.wav"
    fps = 15 if half else FPS
    with sync_playwright() as p:
        browser, page = open_page(p, ep, scale=0.5 if half else 1.0)
        total = page.evaluate("window.TOTAL")
        code = code_of(page)
        name = out / (f"{code}_half.mp4" if half else f"{code}.mp4")
        tmp = out / "_render.mp4"
        inputs = ["-i", str(voice)] if voice.exists() else ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo"]
        if bed.exists():
            inputs += ["-stream_loop", "-1", "-i", str(bed)]
            mix = ["-filter_complex",
                   "[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0[v];[2:a]aresample=48000,volume=-24dB[b];"
                   "[v][b]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=11[a]",
                   "-map", "0:v", "-map", "[a]"]
        else:
            mix = ["-filter_complex", "[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0,loudnorm=I=-15:TP=-1.5:LRA=11[a]",
                   "-map", "0:v", "-map", "[a]"]
        ff = subprocess.Popen(
            ["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(fps), "-i", "-", *inputs, *mix,
             "-t", f"{total:.3f}", "-c:v", "libx264", "-preset", "medium" if half else "slow",
             "-crf", "23" if half else "18", "-pix_fmt", "yuv420p", "-r", str(fps),
             "-movflags", "+faststart", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", str(tmp)],
            stdin=subprocess.PIPE)
        n = round(total * fps)
        for i in range(n):
            page.evaluate(f"renderAt({i / fps})")
            ff.stdin.write(page.screenshot(type="jpeg", quality=95))
            if i % (fps * 10) == 0:
                print(f"  {i / fps:5.1f} / {total:.1f} s", flush=True)
        ff.stdin.close()
        rc = ff.wait()
        poster_t = page.evaluate("window.EPISODE && window.EPISODE.poster") or 1.0
        if not half:
            page.evaluate(f"renderAt({poster_t})")
            page.screenshot(path=str(out / f"{code}_poster.jpg"), type="jpeg", quality=88)
        browser.close()
    if rc != 0:
        raise SystemExit(f"ffmpeg failed ({rc}); {name} left as it was")
    tmp.replace(name)
    print(name, f"{n} frames")
    if not half:
        sheet(ep, src=name)


if __name__ == "__main__":
    ep = Path(sys.argv[1]).resolve()
    cmd = sys.argv[2]
    if cmd == "stills":
        stills(ep, [float(x) for x in sys.argv[3:]])
    else:
        from heavy import heavy
        with heavy(f"{cmd} {ep.name}"):
            if cmd == "sheet":
                sheet(ep)
            else:
                video(ep, half="--half" in sys.argv)
