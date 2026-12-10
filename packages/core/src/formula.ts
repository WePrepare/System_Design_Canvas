/**
 * Safe arithmetic evaluator (no eval). Supports + - * / ** ( ), unary minus, numbers and identifiers.
 * Used by the estimation calculator and by tests that cross-check the problem bank.
 */
type Tok = { t: "num"; v: number } | { t: "id"; v: string } | { t: "op"; v: string };

function tokenize(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) {
      i++;
    } else if (/[0-9.]/.test(c)) {
      const m = /^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(src.slice(i));
      if (!m) throw new Error(`bad number at ${i}`);
      out.push({ t: "num", v: parseFloat(m[0]) });
      i += m[0].length;
    } else if (/[A-Za-z_]/.test(c)) {
      const m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(src.slice(i))!;
      out.push({ t: "id", v: m[0] });
      i += m[0].length;
    } else if (src.startsWith("**", i)) {
      out.push({ t: "op", v: "**" });
      i += 2;
    } else if ("+-*/()^".includes(c)) {
      out.push({ t: "op", v: c === "^" ? "**" : c });
      i++;
    } else {
      throw new Error(`unexpected '${c}'`);
    }
  }
  return out;
}

export function evalFormula(expr: string, env: Record<string, number> = {}): number {
  const toks = tokenize(expr);
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v: string) => peek()?.t === "op" && (peek() as { v: string }).v === v;

  function primary(): number {
    const tk = toks[p++];
    if (!tk) throw new Error("unexpected end");
    if (tk.t === "num") return tk.v;
    if (tk.t === "id") {
      if (!(tk.v in env)) throw new Error(`unknown name '${tk.v}'`);
      return env[tk.v];
    }
    if (tk.v === "(") {
      const v = addSub();
      if (!isOp(")")) throw new Error("missing )");
      p++;
      return v;
    }
    if (tk.v === "-") return -unary();
    if (tk.v === "+") return unary();
    throw new Error(`unexpected '${tk.v}'`);
  }
  function unary(): number {
    return power();
  }
  function power(): number {
    const base = primary();
    if (isOp("**")) {
      p++;
      return Math.pow(base, unaryRight());
    }
    return base;
  }
  function unaryRight(): number {
    if (isOp("-")) {
      p++;
      return -unaryRight();
    }
    return power();
  }
  function mulDiv(): number {
    let v = unary();
    while (isOp("*") || isOp("/")) {
      const op = (toks[p++] as { v: string }).v;
      const r = unary();
      v = op === "*" ? v * r : v / r;
    }
    return v;
  }
  function addSub(): number {
    let v = mulDiv();
    while (isOp("+") || isOp("-")) {
      const op = (toks[p++] as { v: string }).v;
      const r = mulDiv();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }

  const result = addSub();
  if (p !== toks.length) throw new Error("trailing input");
  return result;
}

/** Evaluate a list of {name, formula} in order, chaining results. Returns per-name values or errors. */
export function evalChain(
  assumptions: Record<string, number>,
  lines: Array<{ name: string; formula: string }>,
): Array<{ name: string; value?: number; error?: string }> {
  const env = { ...assumptions };
  return lines.map((l) => {
    try {
      const value = evalFormula(l.formula, env);
      env[l.name] = value;
      return { name: l.name, value };
    } catch (e) {
      return { name: l.name, error: (e as Error).message };
    }
  });
}
