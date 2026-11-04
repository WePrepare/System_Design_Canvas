#!/usr/bin/env python3
"""Validate the System Design Canvas problem bank.

Checks, per problem file:
  1. JSON Schema conformance
  2. id matches filename; folder L<n> matches difficulty
  3. concepts / component types exist; components are unlocked at the problem's level
  4. edges and dataModel stores reference real component ids
  5. rubric ids unique, weights sum to 100
  6. every *deterministic* rubric check passes on the problem's own reference graph
  7. capacity estimate formulas evaluate to the stated value (1% tolerance)

Usage: python3 tools/validate.py [problem.json ...]   (default: all problems)
Exit code 1 if any problem fails.
"""
import ast
import json
import operator
import sys
from pathlib import Path

from jsonschema import Draft202012Validator

ROOT = Path(__file__).resolve().parent.parent
SCHEMA = json.loads((ROOT / "packages/schema/problem.schema.json").read_text())
CONCEPTS = {c["id"]: c for c in json.loads((ROOT / "packages/problems/concepts.json").read_text())["concepts"]}
COMPONENTS = {c["type"]: c for c in json.loads((ROOT / "packages/problems/components.json").read_text())["components"]}

_OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv,
        ast.Pow: operator.pow, ast.USub: operator.neg}


def safe_eval(expr, env):
    def ev(n):
        if isinstance(n, ast.Expression):
            return ev(n.body)
        if isinstance(n, ast.Constant) and isinstance(n.value, (int, float)):
            return n.value
        if isinstance(n, ast.Name):
            if n.id not in env:
                raise ValueError(f"unknown name '{n.id}'")
            return env[n.id]
        if isinstance(n, ast.BinOp) and type(n.op) in _OPS:
            return _OPS[type(n.op)](ev(n.left), ev(n.right))
        if isinstance(n, ast.UnaryOp) and type(n.op) in _OPS:
            return _OPS[type(n.op)](ev(n.operand))
        raise ValueError(f"disallowed expression node {type(n).__name__}")
    return ev(ast.parse(expr, mode="eval"))


def build_graph(sol):
    nodes = {c["id"]: c for c in sol["components"]}
    adj = {i: [] for i in nodes}
    for e in sol["edges"]:
        if e["from"] in adj and e["to"] in nodes:
            adj[e["from"]].append(e["to"])
    return nodes, adj


def reachable_types(nodes, adj, start_ids, via_type=None):
    """Return set of node ids reachable from start_ids, optionally tracking whether path passed through via_type."""
    seen = set()
    stack = [(s, nodes[s]["type"] == via_type) for s in start_ids]
    while stack:
        nid, passed = stack.pop()
        if (nid, passed) in seen:
            continue
        seen.add((nid, passed))
        for nxt in adj[nid]:
            stack.append((nxt, passed or nodes[nxt]["type"] == via_type))
    return seen


def run_check(chk, sol):
    nodes, adj = build_graph(sol)
    by_type = lambda t: [i for i, n in nodes.items() if n["type"] == t]
    op = chk["op"]
    if op == "hasType":
        return len(by_type(chk["type"])) >= chk.get("min", 1)
    if op == "connected":
        return any(nodes[b]["type"] == chk["to"] for a in by_type(chk["from"]) for b in adj[a])
    if op == "pathThrough":
        seen = reachable_types(nodes, adj, by_type(chk["from"]), chk["through"])
        return any(passed and nodes[nid]["type"] == chk["to"] for nid, passed in seen)
    if op == "replicated":
        ns = [nodes[i] for i in by_type(chk["type"])]
        return len(ns) >= chk.get("min", 2) or any(n.get("replicas", 1) >= chk.get("min", 2) for n in ns)
    if op == "asyncEdgeTo":
        return any(e.get("async") and nodes[e["to"]]["type"] == chk["to"] for e in sol["edges"] if e["to"] in nodes)
    raise ValueError(f"unknown op {op}")


CLUE_KEYS = ["components", "requirements", "estimation", "api", "dataModel", "tradeoffs", "notes"]


def validate_problem(path):
    errs = []
    try:
        p = json.loads(path.read_text())
    except json.JSONDecodeError as e:
        return [f"invalid JSON: {e}"]

    for e in sorted(Draft202012Validator(SCHEMA).iter_errors(p), key=lambda e: list(e.path)):
        errs.append(f"schema: {'/'.join(map(str, e.path)) or '<root>'}: {e.message[:160]}")
    if errs:
        return errs

    if p["id"] != path.stem:
        errs.append(f"id '{p['id']}' != filename '{path.stem}'")
    if path.parent.name != f"L{p['difficulty']}":
        errs.append(f"folder {path.parent.name} does not match difficulty {p['difficulty']}")

    for c in p["concepts"]:
        if c not in CONCEPTS:
            errs.append(f"unknown concept '{c}'")

    sol = p["referenceSolution"]
    ids = [c["id"] for c in sol["components"]]
    if len(set(ids)) != len(ids):
        errs.append("duplicate component ids")
    for c in sol["components"]:
        if c["type"] not in COMPONENTS:
            errs.append(f"unknown component type '{c['type']}'")
        elif COMPONENTS[c["type"]]["unlockLevel"] > p["difficulty"]:
            errs.append(f"component '{c['id']}' ({c['type']}) unlocks at L{COMPONENTS[c['type']]['unlockLevel']} > problem L{p['difficulty']}")
    for e in sol["edges"]:
        for end in ("from", "to"):
            if e[end] not in ids:
                errs.append(f"edge references unknown component '{e[end]}'")
    for d in sol["dataModel"]:
        if d["store"] not in ids:
            errs.append(f"dataModel '{d['entity']}' store '{d['store']}' not a component")

    rids = [r["id"] for r in p["rubric"]]
    if len(set(rids)) != len(rids):
        errs.append("duplicate rubric ids")
    total = sum(r["weight"] for r in p["rubric"])
    if abs(total - 100) > 1e-6:
        errs.append(f"rubric weights sum to {total}, expected 100")
    cats = {r["category"] for r in p["rubric"]}
    for needed in ("requirements", "estimation", "high-level-design", "tradeoffs"):
        if needed not in cats:
            errs.append(f"rubric missing category '{needed}'")
    for r in p["rubric"]:
        if r["check"]["kind"] == "deterministic":
            try:
                if not run_check(r["check"], sol):
                    errs.append(f"rubric '{r['id']}': deterministic check FAILS on reference solution")
            except Exception as ex:
                errs.append(f"rubric '{r['id']}': check error {ex}")

    env = dict(p["scale"]["assumptions"])
    for est in p["scale"]["estimates"]:
        try:
            got = safe_eval(est["formula"], env)
        except Exception as ex:
            errs.append(f"estimate '{est['name']}': {ex}")
            continue
        want = est["value"]
        if abs(got - want) > 0.01 * max(abs(want), 1e-9):
            errs.append(f"estimate '{est['name']}': formula gives {got:.6g}, stated {want}")
        env[est["name"]] = want  # chain on stated value so one error doesn't cascade

    clues = p.get("clues", {})
    if p["difficulty"] == 1:
        for k in CLUE_KEYS:
            if len(clues.get(k, [])) < 3:
                errs.append(f"level-1 problem needs at least 3 progressive clues for '{k}' (has {len(clues.get(k, []))})")
    for k, v in clues.items():
        if len(set(v)) != len(v):
            errs.append(f"clues '{k}' contain duplicates")

    tiers = {f["tier"] for f in p["followUps"]}
    if not {1, 2, 3} <= tiers:
        errs.append("followUps must cover tiers 1, 2 and 3")
    return errs


def main():
    files = [Path(a).resolve() for a in sys.argv[1:]] or sorted((ROOT / "packages/problems/data").glob("L*/*.json"))
    bad = 0
    for f in files:
        errs = validate_problem(f)
        rel = f.relative_to(ROOT)
        if errs:
            bad += 1
            print(f"FAIL {rel}")
            for e in errs:
                print(f"   - {e}")
        else:
            print(f"ok   {rel}")
    print(f"\n{len(files) - bad}/{len(files)} problems valid")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
