#!/usr/bin/env python3
"""Build docs/demo.html: a single-file canvas prototype with the real problem bank embedded."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
problems = [json.loads(p.read_text()) for p in sorted((ROOT / "packages/problems/data").glob("L*/*.json"))]
components = json.loads((ROOT / "packages/problems/components.json").read_text())["components"]
data = json.dumps({"problems": problems, "components": components}, separators=(",", ":")).replace("</", "<\\/")
tpl = (ROOT / "tools/demo_template.html").read_text()
out = ROOT / "docs/demo.html"
out.write_text(tpl.replace("/*__DATA__*/null", data))
print(f"wrote {out} ({out.stat().st_size // 1024} KB, {len(problems)} problems)")
