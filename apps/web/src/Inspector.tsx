import { isAnnotation } from "@sdc/core";
import { useStore } from "./store";

/** Precise text fields for the one selected item. Styling lives in the floating toolbar on the canvas. */
export function Inspector({ readOnly }: { readOnly: boolean }) {
  const design = useStore((s) => s.design);
  const selNodes = useStore((s) => s.selNodes);
  const selEdges = useStore((s) => s.selEdges);
  const meta = useStore((s) => s.meta)!;
  const annotations = useStore((s) => s.annotations);
  const { updateNode, removeNodes, updateEdges, removeEdges } = useStore.getState();

  const hint = (
    <div className="box inspector muted">
      Click a component or arrow to edit it. Shift-click or drag a box to select several. Double-click to rename, Delete to remove, Ctrl+Z to undo.
    </div>
  );
  const total = selNodes.length + selEdges.length;
  if (total > 1) {
    return <div className="box inspector muted">{total} items selected. Use the bar at the top of the canvas to align, colour, style or delete them.</div>;
  }

  if (selNodes.length === 1) {
    const n = design.nodes.find((x) => x.id === selNodes[0]);
    if (!n) return hint;
    const typeLabel = meta.components.find((c) => c.type === n.type)?.label ?? n.type;
    const notes = annotations.filter((a) => a.nodeId === n.id);
    if (isAnnotation(n.type)) {
      return (
        <div className="box inspector">
          <span className="eyebrow">{typeLabel}</span>
          <label className="grow">
            {n.type === "frame" ? "Title" : "Text"}
            <input type="text" value={n.label} disabled={readOnly} maxLength={600} onChange={(e) => updateNode(n.id, { label: e.target.value })} />
          </label>
          <span className="muted small">Drawing aids are not graded. Written reasoning belongs in the Write-up tab.</span>
          {!readOnly && (
            <button type="button" className="danger" onClick={() => removeNodes([n.id])}>
              Delete
            </button>
          )}
        </div>
      );
    }
    return (
      <div className="box inspector">
        <span className="eyebrow">{typeLabel}</span>
        <label>
          Name
          <input type="text" value={n.label} disabled={readOnly} maxLength={60} onChange={(e) => updateNode(n.id, { label: e.target.value })} />
        </label>
        <label>
          Replicas
          <input
            type="number"
            min={1}
            max={999}
            value={n.replicas ?? 1}
            disabled={readOnly}
            onChange={(e) => updateNode(n.id, { replicas: Math.max(1, Math.min(999, parseInt(e.target.value) || 1)) })}
          />
        </label>
        <label className="grow">
          Why is it here?
          <input
            type="text"
            value={n.notes ?? ""}
            disabled={readOnly}
            maxLength={400}
            placeholder="One line on its job and any choice you made (e.g. LRU eviction, 1h TTL)"
            onChange={(e) => updateNode(n.id, { notes: e.target.value })}
          />
        </label>
        {!readOnly && (
          <button type="button" className="danger" onClick={() => removeNodes([n.id])}>
            Delete
          </button>
        )}
        {notes.map((a) => (
          <div key={a.id} className={`ann ${a.severity}`}>
            Interviewer: {a.text}
          </div>
        ))}
      </div>
    );
  }

  if (selEdges.length === 1) {
    const e = design.edges.find((x) => x.id === selEdges[0]);
    if (!e) return hint;
    const from = design.nodes.find((n) => n.id === e.from)?.label ?? "?";
    const to = design.nodes.find((n) => n.id === e.to)?.label ?? "?";
    return (
      <div className="box inspector">
        <span className="eyebrow">
          Arrow: {from} → {to}
        </span>
        <label className="grow">
          Label
          <input
            type="text"
            value={e.label ?? ""}
            disabled={readOnly}
            maxLength={120}
            placeholder="What flows here? e.g. cache lookup, enqueue job"
            onChange={(ev) => updateEdges([e.id], { label: ev.target.value })}
          />
        </label>
        <label className="check">
          <input type="checkbox" checked={!!e.async} disabled={readOnly} onChange={(ev) => updateEdges([e.id], { async: ev.target.checked })} />
          Asynchronous (queue / event)
        </label>
        {!readOnly && (
          <button type="button" className="danger" onClick={() => removeEdges([e.id])}>
            Delete
          </button>
        )}
      </div>
    );
  }

  return hint;
}
