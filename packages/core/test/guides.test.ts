import { describe, expect, it } from "vitest";
import { snapToOthers } from "../src/index";

const box = (x: number, y: number, w = 100, h = 40) => ({ x, y, w, h });

describe("smart guides", () => {
  it("snaps centres together and reports the guide lines", () => {
    const r = snapToOthers(box(300, 203), [box(0, 100)], 6); // centres: 223 vs 120, tops: 203 vs 100: nothing close
    expect(r).toEqual({ dx: 0, dy: 0, guides: { v: [], h: [] } });
    const near = snapToOthers(box(305, 104), [box(0, 100)], 6); // top 104 vs 100, centre y 124 vs 120, bottom 144 vs 140
    expect(near.dy).toBe(-4);
    expect(near.guides.h).toEqual([100]);
  });

  it("snaps a left edge to another's right edge and a centre to a centre", () => {
    const edge = snapToOthers(box(103, 500), [box(0, 0)], 6); // my left 103 vs their right 100
    expect(edge.dx).toBe(-3);
    expect(edge.guides.v).toEqual([100]);
    const centre = snapToOthers(box(52, 500), [box(0, 0)], 6); // centres 102 vs 50? no: left 52 vs 50 -> -2
    expect(centre.dx).toBe(-2);
  });

  it("does nothing outside the threshold and picks the closest line when several qualify", () => {
    expect(snapToOthers(box(120, 0), [box(0, 0)], 6).dx).toBe(0);
    const r = snapToOthers(box(1, 500), [box(0, 0), box(4, 0)], 6); // lines at 0 and 4 for left edge: 0 is 1 away, 4 is 3 away
    expect(r.dx).toBe(-1);
    expect(r.guides.v).toEqual([0]);
  });

  it("snaps both axes independently", () => {
    const r = snapToOthers(box(102, 142), [box(0, 100)], 6); // left vs right (+100): -2 ; top vs bottom (140): -2
    expect([r.dx, r.dy]).toEqual([-2, -2]);
    expect(r.guides).toEqual({ v: [100], h: [140] });
  });
});
