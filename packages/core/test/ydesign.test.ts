import { describe, expect, it } from "vitest";
import * as Y from "yjs";
import { applyDesign, emptyDesign, isEmptyDoc, readDesign, sameDesign, type Design } from "../src/index";

const d = (over: Partial<Design> = {}): Design => ({ ...emptyDesign(), ...over });
const node = (id: string, label = id, extra = {}) => ({ id, type: "app_service", label, x: 10, y: 20, ...extra });
const sync = (a: Y.Doc, b: Y.Doc) => {
  Y.applyUpdate(b, Y.encodeStateAsUpdate(a, Y.encodeStateVector(b)));
  Y.applyUpdate(a, Y.encodeStateAsUpdate(b, Y.encodeStateVector(a)));
};

describe("ydesign codec", () => {
  it("round-trips a design, including order, edges and sections", () => {
    const doc = new Y.Doc();
    const design = d({ nodes: [node("b"), node("a"), node("c", "C", { replicas: 3, notes: "n" })], edges: [{ id: "e1", from: "a", to: "b", async: true }], sections: { ...emptyDesign().sections, notes: "hello" } });
    expect(isEmptyDoc(doc)).toBe(true);
    expect(applyDesign(doc, design)).toBe(true);
    expect(sameDesign(readDesign(doc), design)).toBe(true);
    expect(readDesign(doc).nodes.map((n) => n.id)).toEqual(["b", "a", "c"]);
    expect(isEmptyDoc(doc)).toBe(false);
  });

  it("applying the same design again changes nothing", () => {
    const doc = new Y.Doc();
    const design = d({ nodes: [node("a")], sections: { ...emptyDesign().sections, api: "GET /x" } });
    applyDesign(doc, design);
    expect(applyDesign(doc, design)).toBe(false);
  });

  it("tracks removals, reorders and appends", () => {
    const doc = new Y.Doc();
    applyDesign(doc, d({ nodes: [node("a"), node("b"), node("c")] }));
    applyDesign(doc, d({ nodes: [node("a"), node("c")] }));
    expect(readDesign(doc).nodes.map((n) => n.id)).toEqual(["a", "c"]);
    applyDesign(doc, d({ nodes: [node("c"), node("a")] }));
    expect(readDesign(doc).nodes.map((n) => n.id)).toEqual(["c", "a"]);
    applyDesign(doc, d({ nodes: [node("c"), node("a"), node("z")] }));
    expect(readDesign(doc).nodes.map((n) => n.id)).toEqual(["c", "a", "z"]);
  });

  it("edits to different components on two devices both survive", () => {
    const a = new Y.Doc();
    applyDesign(a, d({ nodes: [node("x"), node("y")] }));
    const b = new Y.Doc();
    sync(a, b);
    applyDesign(a, d({ nodes: [node("x", "X renamed"), node("y")] }));
    applyDesign(b, d({ nodes: [node("x"), node("y", "Y renamed")] }));
    sync(a, b);
    const r = readDesign(a);
    expect(r.nodes.map((n) => n.label)).toEqual(["X renamed", "Y renamed"]);
    expect(sameDesign(readDesign(a), readDesign(b))).toBe(true);
  });

  it("typing in different parts of one write-up merges instead of overwriting", () => {
    const a = new Y.Doc();
    applyDesign(a, d({ sections: { ...emptyDesign().sections, notes: "Read heavy. Cache it." } }));
    const b = new Y.Doc();
    sync(a, b);
    applyDesign(a, d({ sections: { ...emptyDesign().sections, notes: "Read heavy, 100:1. Cache it." } }));
    applyDesign(b, d({ sections: { ...emptyDesign().sections, notes: "Read heavy. Cache it with a 1h TTL." } }));
    sync(a, b);
    expect(readDesign(a).sections.notes).toBe("Read heavy, 100:1. Cache it with a 1h TTL.");
    expect(readDesign(b).sections.notes).toBe(readDesign(a).sections.notes);
  });

  it("a delete on one device and an edit elsewhere converge to the same design", () => {
    const a = new Y.Doc();
    applyDesign(a, d({ nodes: [node("x"), node("y")] }));
    const b = new Y.Doc();
    sync(a, b);
    applyDesign(a, d({ nodes: [node("y")] }));
    applyDesign(b, d({ nodes: [node("x"), node("y", "Y2")] }));
    sync(a, b);
    expect(sameDesign(readDesign(a), readDesign(b))).toBe(true);
  });

  it("offline work from two devices on a shared start merges after reconnecting", () => {
    const a = new Y.Doc();
    applyDesign(a, d({ nodes: [node("lb")] }));
    const b = new Y.Doc();
    sync(a, b);
    // both go offline and keep drawing
    applyDesign(a, d({ nodes: [node("lb"), node("db1")] }));
    applyDesign(b, d({ nodes: [node("lb"), node("cache1")], edges: [{ id: "e", from: "lb", to: "cache1" }] }));
    sync(a, b);
    expect(readDesign(a).nodes.map((n) => n.id).sort()).toEqual(["cache1", "db1", "lb"]);
    expect(readDesign(a).edges).toHaveLength(1);
  });
});
