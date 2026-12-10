#!/usr/bin/env python3
"""Authoring helper: compute each estimate's `value` from its formula and fill `{v}` placeholders.

Authors write `"value": 0` and put `{v}` in the explanation where the human-readable result goes.
Run on specific files (default: all problems). Idempotent for values; `{v}` is replaced once.
Values are rounded to 4 significant digits and chained (later formulas use earlier rounded values),
exactly as tools/validate.py does.
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from validate import safe_eval, ROOT  # noqa: E402


def sig(x, n=4):
    if x == 0:
        return 0
    from math import floor, log10
    d = n - int(floor(log10(abs(x)))) - 1
    r = round(x, d)
    return int(r) if r == int(r) else r


def human(v, unit):
    if unit.startswith("bytes"):
        suf = unit[5:]
        u = ["B", "KB", "MB", "GB", "TB", "PB"]
        i, x = 0, float(v)
        while x >= 1000 and i < 5:
            x /= 1000
            i += 1
        return f"{x:.2f}".rstrip("0").rstrip(".") + f" {u[i]}{suf}"
    if v >= 1e12:
        s = f"{v/1e12:.3g}T"
    elif v >= 1e9:
        s = f"{v/1e9:.3g}B"
    elif v >= 1e6:
        s = f"{v/1e6:.3g}M"
    elif v >= 1e4:
        s = f"{v/1e3:.3g}K"
    elif v >= 100:
        s = f"{v:,.0f}"
    else:
        s = f"{v:.3g}"
    return f"{s} {unit}"


def process(path):
    raw = path.read_text()
    p = json.loads(raw)
    env = dict(p["scale"]["assumptions"])
    for est in p["scale"]["estimates"]:
        val = sig(safe_eval(est["formula"], env))
        env[est["name"]] = val
        pat = re.compile(r'(\{\s*"name":\s*"%s".*?"value":\s*)[-0-9.eE+]+(.*?"explanation":\s*"[^"]*"\s*\})' % re.escape(est["name"]), re.S)
        m = pat.search(raw)
        if not m:
            print(f"  could not locate estimate {est['name']} in {path.name}")
            continue
        obj = m.group(1) + json.dumps(val) + m.group(2)
        obj = obj.replace("{v}", human(val, est["unit"]))
        obj = re.sub(r"\b(\w+) \1\b", r"\1", obj)
        raw = raw[:m.start()] + obj + raw[m.end():]
    path.write_text(raw)
    json.loads(raw)  # sanity: still valid JSON


if __name__ == "__main__":
    files = [Path(a) for a in sys.argv[1:]] or sorted((ROOT / "packages/problems/data").glob("L*/*.json"))
    for f in files:
        process(f)
        print("filled", f.name)
