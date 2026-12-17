import { useEffect, useRef, useState } from "react";
import { designToText, isAnnotation, type Design, type DesignEdge, type DesignNode } from "@sdc/core";
import { useStore } from "./store";

const short = (label: string) => label.replace(/\s*\(.*?\)\s*/g, " ").trim();

/**
 * The same design as the canvas, as plain forms: components, then connections. For keyboard and
 * screen-reader users, and anyone who thinks better in lists (spec EC-8.10). It edits the same
 * `Design` through the same store actions, so undo, autosave, findings and scoring all still work.
 */
/** The edits the forms make. By default they go to the store; the photo review passes its own, on a draft. */
export interface OutlineActions {
  addNode(type: string, label: string): string | null;
  updateNode(id: string, patch: Partial<DesignNode>): void;
  removeNodes(ids: string[]): void;
  addEdge(from: string, to: string): void;
  updateEdges(ids: string[], patch: Partial<DesignEdge>): void;
  removeEdges(ids: string[]): void;
}

export function OutlineEditor({ design, readOnly, level, edit, flagged = [] }: { design: Design; readOnly: boolean; level: number; edit?: OutlineActions; flagged?: string[] }) {
  const meta = useStore((s) => s.meta)!;
  const st = useStore();
  const { addNode, updateNode, removeNodes, addEdge, updateEdges, removeEdges }: OutlineActions = edit ?? st;

  const comps = design.nodes.filter((n) => !isAnnotation(n.type));
  const hidden = design.nodes.length - comps.length;
  const defs = meta.components.filter((c) => c.category !== "annotation");
  const typeName = (t: string) => defs.find((c) => c.type === t)?.label ?? t;
  const nameOf = (id: string) => design.nodes.find((n) => n.id === id)?.label || typeName(design.nodes.find((n) => n.id === id)?.type ?? "") || id;

  const [newType, setNewType] = useState(defs.find((c) => c.unlockLevel <= level)?.type ?? "app_service");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [say, setSay] = useState("");
  const focusNext = useRef<string | null>(null);

  // after adding a component, move focus to its name so the next thing typed names it
  useEffect(() => {
    if (!focusNext.current) return;
    const el = document.getElementById(`ol-label-${focusNext.current}`);
    if (el) {
      (el as HTMLInputElement).focus();
      (el as HTMLInputElement).select();
      focusNext.current = null;
    }
  }, [design.nodes.length]);

  const connections = design.edges.filter((e) => comps.some((n) => n.id === e.from) && comps.some((n) => n.id === e.to));
  const canConnect = from && to && from !== to && !design.edges.some((e) => e.from === from && e.to === to);

  const add = () => {
    const def = defs.find((c) => c.type === newType);
    if (!def) return;
    const id = addNode(def.type, short(def.label));
    if (id) {
      focusNext.current = id;
      setSay(`Added ${short(def.label)}. ${comps.length + 1} components.`);
    }
  };

  return (
    <section className="outline" aria-label="Design outline">
      <p className="muted small">
        {edit ? "Fix anything that was read wrongly: names, types, arrows." : "The same design as the canvas, as a list. Changes here appear on the canvas and the other way round."} {readOnly && "Read only."}
      </p>
      <div className="sr-only" role="status" aria-live="polite">
        {say}
      </div>

      <h3 id="ol-comps">Components ({comps.length})</h3>
      {comps.length === 0 && <p className="muted small">None yet. Pick a type below and add one.</p>}
      <ul className="ol-list" aria-labelledby="ol-comps">
        {comps.map((n) => (
          <li key={n.id} className={`ol-row${flagged.includes(n.id) ? " flagged" : ""}`}>
            {flagged.includes(n.id) && <span className="chip part ol-flag">Check this one</span>}
            <label className="ol-f">
              <span>Name</span>
              <input id={`ol-label-${n.id}`} value={n.label} disabled={readOnly} maxLength={80} onChange={(e) => updateNode(n.id, { label: e.target.value })} />
            </label>
            <label className="ol-f">
              <span>Type</span>
              <select value={n.type} disabled={readOnly} onChange={(e) => updateNode(n.id, { type: e.target.value })}>
                {defs.map((c) => (
                  <option key={c.type} value={c.type} disabled={c.unlockLevel > level && c.type !== n.type}>
                    {c.label}
                    {c.unlockLevel > level ? ` (unlocks at level ${c.unlockLevel})` : ""}
                  </option>
                ))}
              </select>
            </label>
            <label className="ol-f ol-n">
              <span>Copies</span>
              <input type="number" min={1} max={999} value={n.replicas ?? 1} disabled={readOnly} onChange={(e) => updateNode(n.id, { replicas: Math.max(1, Math.min(999, Number(e.target.value) || 1)) })} />
            </label>
            <label className="ol-f ol-wide">
              <span>Note</span>
              <input value={n.notes ?? ""} disabled={readOnly} placeholder="Optional: what it does here" onChange={(e) => updateNode(n.id, { notes: e.target.value })} />
            </label>
            {!readOnly && (
              <button
                type="button"
                className="btn danger"
                onClick={() => {
                  removeNodes([n.id]);
                  setSay(`Removed ${n.label || typeName(n.type)} and its connections.`);
                }}
              >
                Remove<span className="sr-only"> {n.label || typeName(n.type)}</span>
              </button>
            )}
          </li>
        ))}
      </ul>
      {!readOnly && (
        <div className="ol-add">
          <label className="ol-f">
            <span>Add a component</span>
            <select value={newType} onChange={(e) => setNewType(e.target.value)}>
              {defs.map((c) => (
                <option key={c.type} value={c.type} disabled={c.unlockLevel > level}>
                  {c.label}
                  {c.unlockLevel > level ? ` (unlocks at level ${c.unlockLevel})` : ""}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className="btn" onClick={add}>
            Add
          </button>
        </div>
      )}
      {hidden > 0 && <p className="muted small">{hidden} drawn note{hidden === 1 ? "" : "s"} or group{hidden === 1 ? "" : "s"} are only on the canvas and are not graded.</p>}

      <h3 id="ol-conns">Connections ({connections.length})</h3>
      {connections.length === 0 && <p className="muted small">None yet. A connection means the first component calls the second.</p>}
      <ul className="ol-list" aria-labelledby="ol-conns">
        {connections.map((e) => (
          <li key={e.id} className="ol-row ol-conn">
            <span className="ol-sentence">
              {nameOf(e.from)} <span aria-label="calls">→</span> {nameOf(e.to)}
            </span>
            <label className="ol-check">
              <input type="checkbox" checked={!!e.async} disabled={readOnly} onChange={(ev) => updateEdges([e.id], { async: ev.target.checked })} />
              <span>
                Asynchronous<span className="sr-only"> ({nameOf(e.from)} to {nameOf(e.to)})</span>
              </span>
            </label>
            <label className="ol-f ol-wide">
              <span>Label</span>
              <input value={e.label ?? ""} disabled={readOnly} placeholder="Optional: what flows, e.g. writes" onChange={(ev) => updateEdges([e.id], { label: ev.target.value })} />
            </label>
            {!readOnly && (
              <button
                type="button"
                className="btn danger"
                onClick={() => {
                  removeEdges([e.id]);
                  setSay(`Removed connection from ${nameOf(e.from)} to ${nameOf(e.to)}.`);
                }}
              >
                Remove<span className="sr-only"> connection {nameOf(e.from)} to {nameOf(e.to)}</span>
              </button>
            )}
          </li>
        ))}
      </ul>
      {!readOnly && comps.length >= 2 && (
        <div className="ol-add">
          <label className="ol-f">
            <span>From</span>
            <select value={from} onChange={(e) => setFrom(e.target.value)}>
              <option value="">Choose…</option>
              {comps.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.label || typeName(n.type)}
                </option>
              ))}
            </select>
          </label>
          <label className="ol-f">
            <span>To</span>
            <select value={to} onChange={(e) => setTo(e.target.value)}>
              <option value="">Choose…</option>
              {comps.filter((n) => n.id !== from).map((n) => (
                <option key={n.id} value={n.id}>
                  {n.label || typeName(n.type)}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="btn"
            disabled={!canConnect}
            onClick={() => {
              addEdge(from, to);
              setSay(`Connected ${nameOf(from)} to ${nameOf(to)}.`);
              setTo("");
            }}
          >
            Connect
          </button>
        </div>
      )}

      <details className="ol-read">
        <summary>Read the whole design as text</summary>
        <pre>{designToText(design, (t) => typeName(t ?? ""))}</pre>
      </details>
    </section>
  );
}
