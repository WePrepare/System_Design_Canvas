import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Background,
  BaseEdge,
  ConnectionMode,
  Controls,
  EdgeLabelRenderer,
  Handle,
  MiniMap,
  NodeResizeControl,
  NodeToolbar,
  Panel,
  Position,
  ReactFlow,
  SelectionMode,
  ViewportPortal,
  applyNodeChanges,
  getBezierPath,
  getSmoothStepPath,
  getStraightPath,
  useInternalNode,
  useNodesInitialized,
  useOnSelectionChange,
  useReactFlow,
  useStore as useFlowStore,
  useViewport,
  type Edge,
  type EdgeProps,
  type InternalNode,
  type Node,
  type NodeChange,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { COLOR_KEYS, isAnnotation, snapToOthers, type Design, type Guides } from "@sdc/core";
import { Icon } from "./icons";
import { minSizeOf, sizeOf, useStore } from "./store";
import { EdgeStyleControls, Glyph, Sep, Swatches, ToolButton } from "./toolbar-parts";

interface CompData extends Record<string, unknown> {
  type: string;
  label: string;
  typeLabel: string;
  category: string;
  replicas: number;
  color?: string;
  flags: Array<{ severity: string; text: string }>;
  readOnly: boolean;
  multi: boolean;
}
type CompNode = Node<CompData, "comp">;

/* ------------------------------------------------------------------ arrowheads (one marker per colour) */

function ArrowDefs() {
  return (
    <svg className="sdc-defs" width="0" height="0" aria-hidden="true">
      <defs>
        {COLOR_KEYS.map((k) => (
          <marker key={k} id={`sdc-arrow-${k}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" style={{ fill: `var(--ed-${k})` }} />
          </marker>
        ))}
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------------ nodes */

function NodeBar({ id, data }: { id: string; data: CompData }) {
  const { updateNode, updateNodes, duplicateSelection, removeSelected, reorder, setEditing } = useStore.getState();
  const [palette, setPalette] = useState(false);
  const isComponent = !isAnnotation(data.type);
  return (
    <div className="floating-bar nodrag nopan" role="toolbar" aria-label="Component tools">
      <ToolButton title="Edit text" onClick={() => setEditing(id)}>
        <Glyph name="pencil" />
      </ToolButton>
      {isComponent && (
        <span className="stepper">
          <ToolButton title="Fewer replicas" onClick={() => updateNode(id, { replicas: Math.max(1, data.replicas - 1) })}>
            <Glyph name="minus" size={14} />
          </ToolButton>
          <span className="stepper-n" title="Replicas">
            ×{data.replicas}
          </span>
          <ToolButton title="More replicas" onClick={() => updateNode(id, { replicas: Math.min(99, data.replicas + 1) })}>
            <Glyph name="plus" size={14} />
          </ToolButton>
        </span>
      )}
      <Sep />
      <ToolButton title="Colour" active={palette} onClick={() => setPalette((v) => !v)}>
        <span className="dot" style={{ background: `var(--ed-${data.color ?? "ink"})` }} />
      </ToolButton>
      {palette && <Swatches value={data.color} onPick={(k) => updateNodes([id], { color: k })} />}
      <Sep />
      <ToolButton title="Bring forward (Ctrl+])" onClick={() => reorder("forward")}>
        <Glyph name="forward" />
      </ToolButton>
      <ToolButton title="Send backward (Ctrl+[)" onClick={() => reorder("backward")}>
        <Glyph name="backward" />
      </ToolButton>
      <Sep />
      <ToolButton title="Duplicate (Ctrl+D)" onClick={duplicateSelection}>
        <Glyph name="copy" />
      </ToolButton>
      <ToolButton title="Delete (Del)" danger onClick={removeSelected}>
        <Glyph name="trash" />
      </ToolButton>
    </div>
  );
}

function InlineEditor({ id, value, multiline }: { id: string; value: string; multiline: boolean }) {
  const { updateNode, setEditing } = useStore.getState();
  // Own the text while editing: the node's value arrives a frame late, which would drop fast keystrokes.
  const [text, setText] = useState(value);
  const common = {
    className: "inline-edit nodrag nowheel nopan",
    autoFocus: true,
    value: text,
    onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => e.currentTarget.select(),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const v = e.target.value.slice(0, 600);
      setText(v);
      updateNode(id, { label: v });
    },
    onBlur: () => setEditing(null),
    onKeyDown: (e: React.KeyboardEvent) => {
      e.stopPropagation(); // typing must not trigger canvas shortcuts
      if (e.key === "Escape" || (e.key === "Enter" && !(multiline && e.shiftKey))) setEditing(null);
    },
  };
  return multiline ? <textarea {...common} rows={2} /> : <input {...common} type="text" maxLength={80} />;
}

const CORNERS = ["top-left", "top-right", "bottom-left", "bottom-right"] as const;

function CompNodeView({ id, data, selected }: NodeProps<CompNode>) {
  const editing = useStore((s) => s.editing === id);
  const setEditing = useStore.getState().setEditing;
  const { w: minW, h: minH } = minSizeOf(data.type);
  const showBar = selected && !data.multi && !data.readOnly;
  const kind = data.type;
  const colorClass = data.color ? ` col-${data.color}` : "";

  const chrome = (
    <>
      {selected && !data.multi && !data.readOnly &&
        CORNERS.map((c) => <NodeResizeControl key={c} position={c} minWidth={minW} minHeight={minH} className="rz-corner" style={{ pointerEvents: "auto" }} />)}
      {showBar && (
        <NodeToolbar isVisible position={Position.Top} offset={14}>
          <NodeBar id={id} data={data} />
        </NodeToolbar>
      )}
      {(["t", "r", "b", "l"] as const).map((h) => (
        <Handle key={h} type="source" id={h} className="h" style={{ pointerEvents: "auto" }}
          position={{ t: Position.Top, r: Position.Right, b: Position.Bottom, l: Position.Left }[h]} />
      ))}
    </>
  );

  if (kind === "frame") {
    return (
      <div className={`rf-frame${selected ? " sel" : ""}${colorClass}`}>
        {chrome}
        <div className="frame-edge top frame-grab" onDoubleClick={() => !data.readOnly && setEditing(id)}>
          {editing ? <InlineEditor id={id} value={data.label} multiline={false} /> : <span className="frame-title">{data.label}</span>}
        </div>
        <div className="frame-edge left frame-grab" />
        <div className="frame-edge right frame-grab" />
        <div className="frame-edge bottom frame-grab" />
      </div>
    );
  }

  if (kind === "text" || kind === "note") {
    return (
      <div className={`rf-${kind}${selected ? " sel" : ""}${colorClass}`} onDoubleClick={() => !data.readOnly && setEditing(id)}>
        {chrome}
        {editing ? <InlineEditor id={id} value={data.label} multiline /> : <div className="free-text">{data.label}</div>}
      </div>
    );
  }

  return (
    <div className={`rfnode cat-${data.category}${colorClass}${selected ? " sel" : ""}`} onDoubleClick={() => !data.readOnly && setEditing(id)}>
      {chrome}
      <span className="ico">
        <Icon type={kind} size={18} />
      </span>
      <div className="txt">
        {editing ? <InlineEditor id={id} value={data.label} multiline={false} /> : <div className="ttl" title={data.label}>{data.label}</div>}
        <div className="sub">{data.typeLabel}</div>
      </div>
      {data.replicas > 1 && <span className="rep">×{data.replicas}</span>}
      {data.flags.length > 0 && (
        <span className={`flag ${data.flags[0].severity}`} title={data.flags.map((f) => f.text).join("\n")}>
          {data.flags.length > 1 ? data.flags.length : "?"}
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ edges */

type Side = "l" | "r" | "t" | "b";
const SIDE_POS: Record<Side, Position> = { l: Position.Left, r: Position.Right, t: Position.Top, b: Position.Bottom };

function rect(n: InternalNode) {
  const w = n.measured.width ?? 156;
  const h = n.measured.height ?? 46;
  const p = n.internals.positionAbsolute;
  return { x: p.x, y: p.y, w, h, cx: p.x + w / 2, cy: p.y + h / 2 };
}
function sidePoint(r: ReturnType<typeof rect>, s: Side) {
  return s === "l" ? { x: r.x, y: r.cy } : s === "r" ? { x: r.x + r.w, y: r.cy } : s === "t" ? { x: r.cx, y: r.y } : { x: r.cx, y: r.y + r.h };
}
/** Where a line from the centre of `a` toward `b` leaves a's rectangle. */
function borderPoint(a: ReturnType<typeof rect>, b: ReturnType<typeof rect>) {
  const w = a.w / 2;
  const h = a.h / 2;
  const xx1 = (b.cx - a.cx) / (2 * w) - (b.cy - a.cy) / (2 * h);
  const yy1 = (b.cx - a.cx) / (2 * w) + (b.cy - a.cy) / (2 * h);
  const k = 1 / (Math.abs(xx1) + Math.abs(yy1) || 1);
  return { x: w * (k * xx1 + k * yy1) + a.cx, y: h * (-k * xx1 + k * yy1) + a.cy };
}

interface EdgeData extends Record<string, unknown> {
  label?: string;
  async: boolean;
  reverse: boolean;
  arrow: "end" | "start" | "both" | "none";
  line: "solid" | "dashed" | "dotted";
  route: "straight" | "curve" | "elbow";
  width: number;
  color: string;
  readOnly: boolean;
  showLabel: boolean;
}

function EdgeBar({ id, edge }: { id: string; edge: Parameters<typeof EdgeStyleControls>[0]["edge"] }) {
  const updateEdges = useStore.getState().updateEdges;
  return (
    <div className="floating-bar edge-bar nodrag nopan" role="toolbar" aria-label="Arrow tools">
      <div className="bar-row">
        <EdgeStyleControls ids={[id]} edge={edge} />
      </div>
      <div className="bar-row">
        <input
          className="bar-input"
          type="text"
          placeholder="Label this arrow (what flows here?)"
          value={edge.label ?? ""}
          maxLength={120}
          onChange={(e) => updateEdges([id], { label: e.target.value })}
          onKeyDown={(e) => e.stopPropagation()}
        />
      </div>
    </div>
  );
}

function FloatingEdge({ id, source, target, data, selected }: EdgeProps) {
  const s = useInternalNode(source);
  const t = useInternalNode(target);
  const design = useStore((st) => st.design);
  const multi = useStore((st) => st.selNodes.length + st.selEdges.length > 1);
  const { x: vx, y: vy, zoom } = useViewport();
  const canvasW = useFlowStore((st) => st.width);
  if (!s || !t || !s.measured.width || !t.measured.width) return null;
  const d = data as EdgeData;
  const a = rect(s);
  const b = rect(t);

  let path: string;
  let lx: number;
  let ly: number;
  if (d.route === "straight") {
    const p1 = borderPoint(a, b);
    const p2 = borderPoint(b, a);
    const len = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
    const ox = d.reverse ? (-(p2.y - p1.y) / len) * 7 : 0;
    const oy = d.reverse ? ((p2.x - p1.x) / len) * 7 : 0;
    [path, lx, ly] = getStraightPath({ sourceX: p1.x + ox, sourceY: p1.y + oy, targetX: p2.x + ox, targetY: p2.y + oy });
  } else {
    const dx = b.cx - a.cx;
    const dy = b.cy - a.cy;
    const horizontal = Math.abs(dx) >= Math.abs(dy);
    const ss: Side = horizontal ? (dx >= 0 ? "r" : "l") : dy >= 0 ? "b" : "t";
    const ts: Side = horizontal ? (dx >= 0 ? "l" : "r") : dy >= 0 ? "t" : "b";
    const off = d.reverse ? 8 : 0;
    const p1 = sidePoint(a, ss);
    const p2 = sidePoint(b, ts);
    const args = {
      sourceX: p1.x + (horizontal ? 0 : off),
      sourceY: p1.y + (horizontal ? off : 0),
      sourcePosition: SIDE_POS[ss],
      targetX: p2.x + (horizontal ? 0 : off),
      targetY: p2.y + (horizontal ? off : 0),
      targetPosition: SIDE_POS[ts],
    };
    [path, lx, ly] = d.route === "curve" ? getBezierPath({ ...args, curvature: 0.3 }) : getSmoothStepPath({ ...args, borderRadius: 10 });
  }

  const dash = d.line === "dashed" ? "8 6" : d.line === "dotted" ? "1.5 6" : undefined;
  const marker = `url(#sdc-arrow-${d.color})`;
  const edge = design.edges.find((e) => e.id === id);
  const showBar = selected && !multi && !d.readOnly && edge;
  const showLabel = d.label && (d.showLabel || selected);

  return (
    <>
      {selected && <path d={path} className="edge-halo" style={{ strokeWidth: d.width + 8 }} />}
      <BaseEdge
        id={id}
        path={path}
        interactionWidth={24}
        markerEnd={d.arrow === "end" || d.arrow === "both" ? marker : undefined}
        markerStart={d.arrow === "start" || d.arrow === "both" ? marker : undefined}
        style={{ stroke: `var(--ed-${d.color})`, strokeWidth: d.width, strokeDasharray: dash, strokeLinecap: d.line === "dotted" ? "round" : "butt", fill: "none" }}
      />
      <EdgeLabelRenderer>
        {showLabel && (
          <div className="elabel" style={{ transform: `translate(-50%, -50%) translate(${lx}px, ${ly}px)` }}>
            {d.label}
          </div>
        )}
        {showBar && (() => {
          // The label layer is scaled with the canvas; counter-scale so the toolbar stays a constant, readable size,
          // keep it inside the canvas horizontally, and flip it below the arrow when there is no room above.
          const BAR_W = 356;
          const half = BAR_W / 2 + 8;
          const sx = lx * zoom + vx;
          const cx = canvasW > BAR_W + 16 ? Math.min(Math.max(sx, half), canvasW - half) : canvasW / 2;
          const X = lx + (cx - sx) / zoom;
          const above = Math.min(a.y, b.y) - 14;
          const flip = above * zoom + vy < 150;
          const Y = flip ? Math.max(a.y + a.h, b.y + b.h) + 14 : above;
          return (
            <div
              className="edge-bar-anchor nodrag nopan"
              style={{ transform: `translate(${X}px, ${Y}px) scale(${1 / zoom}) translate(-50%, ${flip ? "0%" : "-100%"})` }}
            >
              <EdgeBar id={id} edge={edge} />
            </div>
          );
        })()}
      </EdgeLabelRenderer>
    </>
  );
}

const nodeTypes = { comp: CompNodeView };
const edgeTypes = { floating: FloatingEdge };

/* ------------------------------------------------------------------ multi-selection bar */

function SelectionBar() {
  const selNodes = useStore((s) => s.selNodes);
  const selEdges = useStore((s) => s.selEdges);
  const design = useStore((s) => s.design);
  const st = useStore.getState();
  const readOnly = useStore((s) => s.readOnly || s.viewReference);
  if (readOnly || selNodes.length + selEdges.length < 2) return null;

  const firstEdge = design.edges.find((e) => selEdges.includes(e.id));
  return (
    <Panel position="top-center">
      <div className="floating-bar selection-bar" role="toolbar" aria-label="Selection tools">
        <span className="sel-count">{selNodes.length + selEdges.length} selected</span>
        {selNodes.length >= 2 && (
          <>
            <Sep />
            {(["left", "center", "right", "top", "middle", "bottom"] as const).map((m) => (
              <ToolButton key={m} title={`Align ${m}`} onClick={() => st.align(m)}>
                <Glyph name={`align${m[0].toUpperCase()}${m.slice(1)}`} />
              </ToolButton>
            ))}
            <ToolButton title="Distribute horizontally" disabled={selNodes.length < 3} onClick={() => st.distribute("x")}>
              <Glyph name="distX" />
            </ToolButton>
            <ToolButton title="Distribute vertically" disabled={selNodes.length < 3} onClick={() => st.distribute("y")}>
              <Glyph name="distY" />
            </ToolButton>
          </>
        )}
        {selNodes.length >= 1 && (
          <>
            <Sep />
            <Swatches onPick={(k) => st.updateNodes(selNodes, { color: k })} />
            <Sep />
            <ToolButton title="Bring to front" onClick={() => st.reorder("front")}>
              <Glyph name="front" />
            </ToolButton>
            <ToolButton title="Send to back" onClick={() => st.reorder("back")}>
              <Glyph name="back" />
            </ToolButton>
            <ToolButton title="Duplicate (Ctrl+D)" onClick={st.duplicateSelection}>
              <Glyph name="copy" />
            </ToolButton>
          </>
        )}
        {selEdges.length >= 1 && firstEdge && (
          <>
            <Sep />
            <EdgeStyleControls ids={selEdges} edge={firstEdge} />
          </>
        )}
        {selEdges.length === 0 && (
          <ToolButton title="Delete (Del)" danger onClick={st.removeSelected}>
            <Glyph name="trash" />
          </ToolButton>
        )}
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ smart guides */

const EMPTY: Guides = { v: [], h: [] };

/* ------------------------------------------------------------------ the canvas */

export function Canvas({ design, readOnly }: { design: Design; readOnly: boolean }) {
  const meta = useStore((s) => s.meta)!;
  const selNodes = useStore((s) => s.selNodes);
  const selEdges = useStore((s) => s.selEdges);
  const annotations = useStore((s) => s.annotations);
  const viewReference = useStore((s) => s.viewReference);
  const showLabels = useStore((s) => s.showLabels);
  const st = useStore.getState();
  const { screenToFlowPosition, fitView, getZoom, zoomIn, zoomOut } = useReactFlow();
  const byType = useMemo(() => new Map(meta.components.map((c) => [c.type, c])), [meta]);

  const [rfNodes, setRfNodes] = useState<CompNode[]>([]);
  const nodesRef = useRef<CompNode[]>([]);
  nodesRef.current = rfNodes;
  const [guides, setGuides] = useState<Guides>(EMPTY);

  // React Flow reports node and edge selection through two separate callbacks, in no fixed order. Collect both and
  // apply them to the store together, otherwise one overwrites the other (e.g. clicking an arrow while a box is selected).
  const pendingSel = useRef({ nodes: new Map<string, boolean>(), edges: new Map<string, boolean>(), queued: false });
  const queueSelection = useCallback((kind: "nodes" | "edges", id: string, selected: boolean) => {
    const p = pendingSel.current;
    p[kind].set(id, selected);
    if (p.queued) return;
    p.queued = true;
    queueMicrotask(() => {
      const now = useStore.getState();
      const n = new Set(now.selNodes);
      const e = new Set(now.selEdges);
      p.nodes.forEach((v, id) => (v ? n.add(id) : n.delete(id)));
      p.edges.forEach((v, id) => (v ? e.add(id) : e.delete(id)));
      p.nodes.clear();
      p.edges.clear();
      p.queued = false;
      now.setSelection([...n], [...e]);
    });
  }, []);

  // Rebuild React Flow nodes from the design, keeping measured sizes between renders.
  useEffect(() => {
    setRfNodes((prev) => {
      const old = new Map(prev.map((n) => [n.id, n]));
      const multi = selNodes.length + selEdges.length > 1;
      return design.nodes.map((n): CompNode => {
        const def = byType.get(n.type);
        const { w, h } = sizeOf(n);
        const frame = n.type === "frame";
        return {
          ...old.get(n.id),
          id: n.id,
          type: "comp",
          position: { x: (n.x ?? 100) - w / 2, y: (n.y ?? 100) - h / 2 },
          width: w,
          height: h,
          zIndex: frame ? 0 : 1,
          selected: !viewReference && selNodes.includes(n.id),
          draggable: !readOnly,
          deletable: !readOnly,
          // frames only react on their border and title (see .is-frame), so you can marquee-select what is inside them
          className: frame ? "is-frame" : undefined,
          dragHandle: frame ? ".frame-grab" : undefined,
          data: {
            type: n.type,
            label: n.label,
            typeLabel: def?.label ?? n.type,
            category: def?.category ?? "compute",
            replicas: n.replicas ?? 1,
            color: n.color,
            flags: viewReference ? [] : annotations.filter((a) => a.nodeId === n.id).map((a) => ({ severity: a.severity, text: a.text })),
            readOnly,
            multi,
          },
        };
      });
    });
  }, [design.nodes, selNodes, selEdges, annotations, byType, readOnly, viewReference]);

  const rfEdges = useMemo<Edge[]>(() => {
    const pairs = new Set(design.edges.map((e) => `${e.from}>${e.to}`));
    return design.edges.map((e) => ({
      id: e.id,
      source: e.from,
      target: e.to,
      type: "floating",
      selected: !viewReference && selEdges.includes(e.id),
      deletable: !readOnly,
      data: {
        label: e.label,
        async: !!e.async,
        reverse: pairs.has(`${e.to}>${e.from}`),
        arrow: e.arrow ?? "end",
        line: e.line ?? (e.async ? "dashed" : "solid"),
        route: e.route ?? "straight",
        width: e.width ?? 2,
        color: e.color ?? "ink",
        readOnly,
        showLabel: showLabels,
      } satisfies EdgeData,
    }));
  }, [design.edges, selEdges, readOnly, viewReference, showLabels]);

  const onNodesChange = useCallback(
    (changes: NodeChange<CompNode>[]) => {
      const prev = nodesRef.current;
      let out = changes;

      // smart guides: snap a single dragged node to the others, including on the final drop
      const moves = changes.filter((c) => c.type === "position" && c.position && c.dragging !== undefined);
      if (moves.length === 1 && useStore.getState().selNodes.length <= 1) {
        const c = moves[0] as Extract<NodeChange<CompNode>, { type: "position" }>;
        const me = prev.find((n) => n.id === c.id);
        if (me) {
          const w = me.width ?? me.measured?.width ?? 156;
          const h = me.height ?? me.measured?.height ?? 46;
          const others = prev.filter((n) => n.id !== c.id && n.type === "comp").map((n) => ({ x: n.position.x, y: n.position.y, w: n.width ?? n.measured?.width ?? 156, h: n.height ?? n.measured?.height ?? 46 }));
          const snap = snapToOthers({ x: c.position!.x, y: c.position!.y, w, h }, others, 6 / getZoom());
          out = changes.map((x) => (x === c ? { ...c, position: { x: c.position!.x + snap.dx, y: c.position!.y + snap.dy } } : x));
          setGuides(c.dragging ? snap.guides : EMPTY);
        }
      } else if (!changes.some((c) => c.type === "position" && c.dragging)) {
        setGuides((g) => (g.v.length || g.h.length ? EMPTY : g));
      }

      const next = applyNodeChanges(out, prev);
      setRfNodes(next);

      // Selection is owned by the store (see queueSelection).
      for (const c of out) if (c.type === "select") queueSelection("nodes", c.id, c.selected);

      // persist moves and resizes
      const touched = new Map<string, { size: boolean }>();
      let active = false;
      const removed: string[] = [];
      for (const c of out) {
        if (c.type === "remove") removed.push(c.id);
        else if (c.type === "position" && c.position) {
          touched.set(c.id, { size: touched.get(c.id)?.size ?? false });
          if (c.dragging) active = true;
        } else if (c.type === "dimensions" && c.resizing !== undefined) {
          touched.set(c.id, { size: true });
          if (c.resizing) active = true;
        }
      }
      if (touched.size) {
        const boxes = [...touched.entries()].flatMap(([id, t]) => {
          const n = next.find((x) => x.id === id);
          if (!n) return [];
          const w = n.width ?? n.measured?.width ?? 156;
          const h = n.height ?? n.measured?.height ?? 46;
          return [{ id, x: n.position.x + w / 2, y: n.position.y + h / 2, ...(t.size ? { w, h } : {}) }];
        });
        st.setBoxes(boxes, !active);
      }
      if (removed.length) st.removeNodes(removed);
    },
    [st, getZoom, queueSelection],
  );

  useOnSelectionChange({ onChange: ({ nodes, edges }) => st.setSelection(nodes.map((n) => n.id), edges.map((e) => e.id)) });

  // Fit on first load (if there is something to show) and when switching between my design and the reference.
  const initialized = useNodesInitialized();
  const pendingFit = useRef(design.nodes.length > 0);
  const prevView = useRef(viewReference);
  useEffect(() => {
    if (prevView.current !== viewReference) {
      prevView.current = viewReference;
      pendingFit.current = true;
    }
  }, [viewReference]);
  useEffect(() => {
    if (!pendingFit.current || !initialized) return;
    if (rfNodes.length !== design.nodes.length || !design.nodes.every((n) => rfNodes.some((r) => r.id === n.id))) return;
    pendingFit.current = false;
    void fitView({ padding: 0.18, duration: 200, maxZoom: 1.1 });
  }, [initialized, rfNodes, design.nodes, viewReference, fitView]);

  // Keyboard, the way design tools behave.
  useEffect(() => {
    if (readOnly) return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el?.closest("input, textarea, select, [contenteditable='true']")) return;
      const mod = e.metaKey || e.ctrlKey;
      const k = e.key.toLowerCase();
      const s = useStore.getState();
      if (mod && k === "z") (e.preventDefault(), e.shiftKey ? s.redo() : s.undo());
      else if (mod && k === "y") (e.preventDefault(), s.redo());
      else if (mod && k === "c") s.copySelection();
      else if (mod && k === "x") (s.copySelection(), s.removeSelected());
      else if (mod && k === "v") (e.preventDefault(), s.paste());
      else if (mod && k === "d") (e.preventDefault(), s.duplicateSelection());
      else if (mod && k === "a") (e.preventDefault(), s.selectAll());
      else if (mod && e.key === "]") (e.preventDefault(), s.reorder(e.shiftKey ? "front" : "forward"));
      else if (mod && e.key === "[") (e.preventDefault(), s.reorder(e.shiftKey ? "back" : "backward"));
      else if (!mod && e.key.startsWith("Arrow") && s.selNodes.length) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 1;
        s.nudge(e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0, e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0);
      } else if (!mod && e.key === "Enter" && s.selNodes.length === 1) s.setEditing(s.selNodes[0]);
      else if (!mod && (e.key === "+" || e.key === "=")) void zoomIn({ duration: 120 });
      else if (!mod && e.key === "-") void zoomOut({ duration: 120 });
      else if (e.key === "Escape") s.clearSelection();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [readOnly, zoomIn, zoomOut]);

  return (
    <div
      className="canvas"
      onDragOver={(e) => {
        if (e.dataTransfer.types.includes("application/sdc-component")) e.preventDefault();
      }}
      onDrop={(e) => {
        const raw = e.dataTransfer.getData("application/sdc-component");
        if (!raw || readOnly) return;
        e.preventDefault();
        const { type, label } = JSON.parse(raw) as { type: string; label: string };
        st.addNode(type, label, screenToFlowPosition({ x: e.clientX, y: e.clientY }));
      }}
    >
      <ArrowDefs />
      <ReactFlow
        nodes={rfNodes}
        edges={rfEdges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={(changes) => {
          const gone = changes.filter((c) => c.type === "remove").map((c) => c.id);
          if (gone.length) st.removeEdges(gone);
          // edges are controlled by our store, so selection changes are applied here
          for (const c of changes) if (c.type === "select") queueSelection("edges", c.id, c.selected);
        }}
        onConnect={(c) => c.source && c.target && st.addEdge(c.source, c.target)}
        onNodeDoubleClick={(_, n) => !readOnly && st.setEditing(n.id)}
        nodesConnectable={!readOnly}
        nodesDraggable={!readOnly}
        connectionMode={ConnectionMode.Loose}
        deleteKeyCode={readOnly ? null : ["Backspace", "Delete"]}
        selectionOnDrag
        selectionMode={SelectionMode.Partial}
        panOnDrag={[1, 2]}
        panOnScroll
        panActivationKeyCode="Space"
        multiSelectionKeyCode={["Shift", "Meta", "Control"]}
        zoomOnDoubleClick={false}
        disableKeyboardA11y
        minZoom={0.2}
        maxZoom={2}
        colorMode="light"
      >
        <Background gap={24} size={1.2} />
        <Controls showInteractive={false} />
        <MiniMap pannable zoomable className="minimap" nodeColor="#7f948c" nodeStrokeColor="#7f948c" nodeStrokeWidth={2} maskColor="rgba(100, 120, 114, 0.16)" />
        <SelectionBar />
        <ViewportPortal>
          <svg className="guides" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }} width="1" height="1">
            {guides.v.map((x) => (
              <line key={`v${x}`} x1={x} x2={x} y1={-5000} y2={5000} />
            ))}
            {guides.h.map((y) => (
              <line key={`h${y}`} y1={y} y2={y} x1={-5000} x2={5000} />
            ))}
          </svg>
        </ViewportPortal>
      </ReactFlow>
      {design.nodes.length === 0 && (
        <div className="empty-canvas">
          <b>Empty canvas</b>
          <span>Drag a component from the left, or click one to drop it in. Drag from the dots on a component to draw an arrow to another.</span>
        </div>
      )}
    </div>
  );
}
