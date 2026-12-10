/** Smart alignment guides (like Canva): snap a moving box to the edges and centres of other boxes. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Guides {
  /** x positions of vertical guide lines */
  v: number[];
  /** y positions of horizontal guide lines */
  h: number[];
}

/**
 * Returns how far to shift `m` so that its left/centre/right (and top/middle/bottom) line up with the nearest
 * matching line of any box in `others`, if one is within `thr`, plus the guide lines to draw.
 */
export function snapToOthers(m: Box, others: Box[], thr: number): { dx: number; dy: number; guides: Guides } {
  const xs = [m.x, m.x + m.w / 2, m.x + m.w];
  const ys = [m.y, m.y + m.h / 2, m.y + m.h];
  let bestX: { d: number; line: number } | null = null;
  let bestY: { d: number; line: number } | null = null;
  for (const o of others) {
    for (const ox of [o.x, o.x + o.w / 2, o.x + o.w]) {
      for (const mx of xs) {
        const d = ox - mx;
        if (Math.abs(d) <= thr && (!bestX || Math.abs(d) < Math.abs(bestX.d))) bestX = { d, line: ox };
      }
    }
    for (const oy of [o.y, o.y + o.h / 2, o.y + o.h]) {
      for (const my of ys) {
        const d = oy - my;
        if (Math.abs(d) <= thr && (!bestY || Math.abs(d) < Math.abs(bestY.d))) bestY = { d, line: oy };
      }
    }
  }
  return { dx: bestX?.d ?? 0, dy: bestY?.d ?? 0, guides: { v: bestX ? [bestX.line] : [], h: bestY ? [bestY.line] : [] } };
}
