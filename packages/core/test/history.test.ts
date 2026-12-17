import { describe, expect, it } from "vitest";
import { compareDesigns, describeChange, emptyDesign, type Design } from "../src";

const n = (id: string, type = "app_service", label = id) => ({ id, type, label, x: 0, y: 0 });
const d = (nodes: ReturnType<typeof n>[], edges: Array<[string, string]> = [], sections: Partial<Design["sections"]> = {}): Design => ({
  nodes,
  edges: edges.map(([from, to], i) => ({ id: `e${i}`, from, to })),
  sections: { ...emptyDesign().sections, ...sections },
});

describe("compareDesigns", () => {
  it("treats the start as an empty design", () => {
    const c = compareDesigns(null, d([n("c", "client", "Client"), n("s", "app_service", "Service")], [["c", "s"]]));
    expect(c.addedNodes).toEqual(["Client", "Service"]);
    expect(c.addedEdges).toEqual(["Client → Service"]);
    expect(c.empty).toBe(false);
  });

  it("reports removals, renames and arrows by their ends", () => {
    const a = d([n("a", "client", "Client"), n("b", "app_service", "API"), n("c", "sql_db", "DB")], [["a", "b"], ["b", "c"]]);
    // delete and redraw one arrow with a new id (no change), drop the DB, rename API
    const b: Design = { ...a, nodes: [n("a", "client", "Client"), n("b", "app_service", "Shortener")], edges: [{ id: "new", from: "a", to: "b" }] };
    const c = compareDesigns(a, b);
    expect(c.removedNodes).toEqual(["DB"]);
    expect(c.renamed).toEqual([{ from: "API", to: "Shortener" }]);
    expect(c.addedEdges).toEqual(["Client → Shortener"]);
    expect(c.removedEdges).toContain("API → DB");
  });

  it("ignores pure moves, annotations and identical designs", () => {
    const a = d([n("a"), { id: "t", type: "text", label: "note to self", x: 0, y: 0 }]);
    const moved = { ...a, nodes: [{ ...a.nodes[0], x: 500, y: 90 }, { ...a.nodes[1], label: "changed note" }] };
    expect(compareDesigns(a, moved).empty).toBe(true);
    expect(compareDesigns(a, a).empty).toBe(true);
  });

  it("notices write-up sections and says what happened", () => {
    const a = d([n("a")], [], { requirements: "100 chars of text".padEnd(100, ".") });
    const b = d([n("a")], [], { requirements: "x", estimation: "2k QPS" });
    const c = compareDesigns(a, b);
    expect(c.sections.map((s) => s.key)).toEqual(["requirements", "estimation"]);
    const text = describeChange(c);
    expect(text).toContain("Edited Requirements (100 to 1 characters)");
    expect(text).toContain("Wrote Estimation (6 characters)");
  });

  it("summarises long lists", () => {
    const many = Array.from({ length: 7 }, (_, i) => n(`n${i}`));
    expect(describeChange(compareDesigns(null, d(many)))[0]).toMatch(/Added 7 components: n0, n1, n2, n3 and 3 more/);
  });
});
