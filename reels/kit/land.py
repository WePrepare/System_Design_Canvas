"""Land a finished reel into the series layout: reels/S<n>/S<n>E<nn>/.

    python reels/kit/land.py reels/S1E02          # a flat working folder: moved into reels/S1/S1E02/
    python reels/kit/land.py reels/S1/S1E02       # already in place: refresh the landed files

What it does:
1. Moves a flat episode folder (reels/S1E02) to reels/S1/S1E02 and fixes its links to the kit
   (../kit/ -> ../../kit/). Tracked files move with `git mv`, so history follows them.
2. Writes the landed copies next to the sources, tracked in git:
   S1E02.mp4 (re-encoded from out/S1E02.mp4: x264 CRF 24, tune animation, about 9 MB for 85 s,
   visually the same as the CRF 18 master) and S1E02_poster.jpg (720 px wide).
3. Copies both into the shell's public/media (if the Platform_Shell__reels worktree is there),
   which is what the System design page plays.

The master render stays in out/ (ignored by git). Run land.py only after the reel has passed its checks.
"""
import re
import shutil
import subprocess
import sys
from pathlib import Path

REELS = Path(__file__).resolve().parent.parent
SHELL_MEDIA = REELS.parents[2] / "Platform_Shell__reels" / "public" / "media"


def run(*cmd, cwd=None):
    subprocess.run(cmd, check=True, cwd=cwd)


def main(arg):
    src = Path(arg).resolve()
    code = src.name
    m = re.fullmatch(r"S(\d+)E\d+", code)
    if not m:
        raise SystemExit(f"{code}: not an episode folder name like S1E02")
    dest = REELS / f"S{m.group(1)}" / code
    if src != dest:
        if dest.exists():
            raise SystemExit(f"{dest} already exists; land from there")
        dest.parent.mkdir(exist_ok=True)
        tracked = subprocess.run(["git", "ls-files", "--error-unmatch", str(src)], cwd=REELS,
                                 capture_output=True).returncode == 0
        if tracked:
            run("git", "mv", str(src), str(dest), cwd=REELS)
            # untracked leftovers (out/, voice.wav) stay behind after git mv: bring them along
            if src.exists():
                for p in list(src.iterdir()):
                    shutil.move(str(p), str(dest / p.name))
                src.rmdir()
        else:
            shutil.move(str(src), str(dest))
        page = dest / "index.html"
        html = page.read_text(encoding="utf-8")
        html2 = html.replace('"../kit/', '"../../kit/').replace("'../kit/", "'../../kit/")
        if html2 != html:
            page.write_text(html2, encoding="utf-8")
        print(f"moved {code} -> {dest.relative_to(REELS)}")
    master = dest / "out" / f"{code}.mp4"
    poster = dest / "out" / f"{code}_poster.jpg"
    if not master.exists():
        raise SystemExit(f"{master} missing: render the video first")
    run("ffmpeg", "-v", "error", "-y", "-i", str(master), "-c:v", "libx264", "-preset", "slow", "-crf", "24",
        "-tune", "animation", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart",
        str(dest / f"{code}.mp4"))
    run("ffmpeg", "-v", "error", "-y", "-i", str(poster), "-vf", "scale=720:-1", "-q:v", "5",
        str(dest / f"{code}_poster.jpg"))
    size = (dest / f"{code}.mp4").stat().st_size / 1e6
    print(f"landed {dest.relative_to(REELS)}/{code}.mp4 ({size:.1f} MB) + poster")
    if SHELL_MEDIA.is_dir():
        for name in (f"{code}.mp4", f"{code}_poster.jpg"):
            shutil.copy2(dest / name, SHELL_MEDIA / name)
        print(f"copied to {SHELL_MEDIA}")


if __name__ == "__main__":
    main(sys.argv[1])
