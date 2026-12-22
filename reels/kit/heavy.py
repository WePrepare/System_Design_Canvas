"""One heavy reel job at a time across every process on this machine.

voice.py (Kokoro + Whisper) and render.py (video, sheet) take this lock, so agents working on different
episodes at once queue instead of running out of memory. The OS releases the lock when the holding process
exits, even if it crashes, so a dead job never leaves it stuck.

    from heavy import heavy
    with heavy("voice S5E01"):
        ...
"""
import contextlib
import os
import sys
import time
from pathlib import Path

LOCK = Path(__file__).resolve().parent.parent / ".heavy.lock"


@contextlib.contextmanager
def heavy(what):
    fd = os.open(str(LOCK), os.O_RDWR | os.O_CREAT)
    waited = 0.0
    try:
        while True:
            try:
                if sys.platform == "win32":
                    import msvcrt
                    os.lseek(fd, 0, os.SEEK_SET)
                    msvcrt.locking(fd, msvcrt.LK_NBLCK, 1)
                else:
                    import fcntl
                    fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
                break
            except OSError:
                if waited == 0:
                    print(f"[heavy] another reel job is running; {what} waits its turn", flush=True)
                time.sleep(3)
                waited += 3
        if waited:
            print(f"[heavy] {what} starts after waiting {waited:.0f} s", flush=True)
        yield
    finally:
        try:
            if sys.platform == "win32":
                import msvcrt
                os.lseek(fd, 0, os.SEEK_SET)
                msvcrt.locking(fd, msvcrt.LK_UNLCK, 1)
        except OSError:
            pass
        os.close(fd)
