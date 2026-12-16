import { isAnnotation, type Design } from "@sdc/core";
import { sizeOf } from "./store";

/** Save a blob under a file name (the student keeps their design, spec FR-8.13). */
export function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const css = (name: string, fallback: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

/**
 * Draw the design onto a 2D canvas and return a PNG. No library: boxes, labels and arrows are all the
 * diagram has. Colours follow the current theme so the picture matches what the student sees.
 */
export function designToPng(design: Design, title: string, scale = 2): Promise<Blob> {
  const items = design.nodes.filter((n) => !isAnnotation(n.type) || n.type === "text" || n.type === "note");
  const boxes = items.map((n) => {
    const { w, h } = sizeOf(n);
    return { n, x: (n.x ?? 0) - w / 2, y: (n.y ?? 0) - h / 2, w, h };
  });
  const pad = 40;
  const minX = Math.min(...boxes.map((b) => b.x), 0) - pad;
  const minY = Math.min(...boxes.map((b) => b.y), 0) - pad - 24;
  const maxX = Math.max(...boxes.map((b) => b.x + b.w), minX + 360) + pad;
  const maxY = Math.max(...boxes.map((b) => b.y + b.h), minY + 160) + pad;
  const W = Math.ceil(maxX - minX);
  const H = Math.ceil(maxY - minY);

  const canvas = document.createElement("canvas");
  canvas.width = W * scale;
  canvas.height = H * scale;
  const g = canvas.getContext("2d")!;
  g.scale(scale, scale);
  g.translate(-minX, -minY);

  const ink = css("--ink", "#14201d");
  const line = css("--muted", "#55665f");
  const panel = css("--panel", "#f7f9f8");
  g.fillStyle = css("--bg", "#ffffff");
  g.fillRect(minX, minY, W, H);
  g.font = "600 14px system-ui, sans-serif";
  g.fillStyle = ink;
  g.fillText(title, minX + 16, minY + 26);

  const byId = new Map(boxes.map((b) => [b.n.id, b]));
  const edge = (a: (typeof boxes)[number], b: (typeof boxes)[number]) => {
    const ax = a.x + a.w / 2, ay = a.y + a.h / 2, bx = b.x + b.w / 2, by = b.y + b.h / 2;
    const clip = (box: typeof a, tx: number, ty: number, fx: number, fy: number) => {
      const dx = tx - fx, dy = ty - fy;
      const k = Math.min(dx ? box.w / 2 / Math.abs(dx) : Infinity, dy ? box.h / 2 / Math.abs(dy) : Infinity);
      return [fx + dx * k, fy + dy * k] as const;
    };
    return { from: clip(a, bx, by, ax, ay), to: clip(b, ax, ay, bx, by) };
  };
  g.lineWidth = 1.6;
  for (const e of design.edges) {
    const a = byId.get(e.from), b = byId.get(e.to);
    if (!a || !b) continue;
    const { from, to } = edge(a, b);
    g.strokeStyle = line;
    g.fillStyle = line;
    g.setLineDash(e.async || e.line === "dashed" ? [6, 4] : e.line === "dotted" ? [2, 4] : []);
    g.beginPath();
    g.moveTo(from[0], from[1]);
    g.lineTo(to[0], to[1]);
    g.stroke();
    g.setLineDash([]);
    const ang = Math.atan2(to[1] - from[1], to[0] - from[0]);
    const head = (x: number, y: number, a2: number) => {
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x - 9 * Math.cos(a2 - 0.4), y - 9 * Math.sin(a2 - 0.4));
      g.lineTo(x - 9 * Math.cos(a2 + 0.4), y - 9 * Math.sin(a2 + 0.4));
      g.closePath();
      g.fill();
    };
    if (e.arrow !== "none" && e.arrow !== "start") head(to[0], to[1], ang);
    if (e.arrow === "start" || e.arrow === "both") head(from[0], from[1], ang + Math.PI);
    if (e.label) {
      g.font = "11px system-ui, sans-serif";
      g.fillStyle = ink;
      g.fillText(e.label, (from[0] + to[0]) / 2 + 4, (from[1] + to[1]) / 2 - 4);
    }
  }

  for (const { n, x, y, w, h } of boxes) {
    g.setLineDash([]);
    g.fillStyle = panel;
    g.strokeStyle = n.type === "note" ? css("--ed-amber", "#b8860b") : ink;
    g.lineWidth = 1.4;
    g.beginPath();
    g.roundRect(x, y, w, h, 6);
    g.fill();
    if (n.type !== "text") g.stroke();
    g.fillStyle = ink;
    g.font = "600 12px system-ui, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    const text = n.label || n.type.replace(/_/g, " ");
    g.fillText(text.length > 28 ? `${text.slice(0, 27)}…` : text, x + w / 2, y + h / 2 - (n.replicas && n.replicas > 1 ? 6 : 0), w - 10);
    if (n.replicas && n.replicas > 1) {
      g.font = "10.5px system-ui, sans-serif";
      g.fillStyle = line;
      g.fillText(`x${n.replicas}`, x + w / 2, y + h / 2 + 10);
    }
    g.textAlign = "start";
    g.textBaseline = "alphabetic";
  }

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("could not draw the image"))), "image/png"));
}
