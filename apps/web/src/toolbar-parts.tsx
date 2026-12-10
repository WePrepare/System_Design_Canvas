import type { ReactNode } from "react";
import { ARROW_MODES, COLOR_KEYS, LINE_STYLES, ROUTES, type DesignEdge } from "@sdc/core";
import { ArrowGlyph, LineGlyph, RouteGlyph, WidthGlyph } from "./icons";
import { useStore } from "./store";

const G: Record<string, ReactNode> = {
  copy: (<><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></>),
  trash: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />,
  forward: (<><rect x="8" y="3" width="13" height="13" rx="2" /><path d="M3 8v11a2 2 0 0 0 2 2h11" /></>),
  backward: (<><rect x="3" y="8" width="13" height="13" rx="2" /><path d="M21 16V5a2 2 0 0 0-2-2H8" /></>),
  front: <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5" />,
  back: <path d="M12 21l9-5-9-5-9 5zM3 11l9-5 9 5M3 7l9-5 9 5" />,
  pencil: <path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3" />,
  swap: <path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7" />,
  undo: <path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3" />,
  redo: <path d="M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  fit: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  alignLeft: <path d="M4 3v18M8 7h12M8 14h8" />,
  alignCenter: <path d="M12 3v18M5 7h14M8 14h8" />,
  alignRight: <path d="M20 3v18M4 7h12M8 14h8" />,
  alignTop: <path d="M3 4h18M7 8v12M14 8v8" />,
  alignMiddle: <path d="M3 12h18M7 5v14M14 8v8" />,
  alignBottom: <path d="M3 20h18M7 4v12M14 8v8" />,
  distX: <path d="M4 3v18M20 3v18M10 8h4v8h-4z" />,
  distY: <path d="M3 4h18M3 20h18M8 10v4h8v-4z" />,
  palette: (<><circle cx="12" cy="12" r="9" /><circle cx="8" cy="11" r="1" /><circle cx="12" cy="7.5" r="1" /><circle cx="16" cy="11" r="1" /></>),
};

export function Glyph({ name, size = 18 }: { name: keyof typeof G | string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {G[name]}
    </svg>
  );
}

export function ToolButton({
  title,
  onClick,
  active,
  disabled,
  danger,
  children,
}: {
  title: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  danger?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={`tool${active ? " on" : ""}${danger ? " danger" : ""}`}
      title={title}
      aria-label={title}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()} // keep focus (and the selection) where it is
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export const Sep = () => <span className="tsep" />;

export function Swatches({ value, onPick }: { value?: string; onPick: (k: (typeof COLOR_KEYS)[number]) => void }) {
  return (
    <span className="swatches" role="group" aria-label="Colour">
      {COLOR_KEYS.map((k) => (
        <button
          key={k}
          type="button"
          className={`sw-btn${value === k ? " on" : ""}`}
          style={{ background: `var(--ed-${k})` }}
          title={k}
          aria-label={`Colour ${k}`}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onPick(k)}
        />
      ))}
    </span>
  );
}

/** Arrow options, Canva style: direction, line style, routing, thickness, colour. Works for one or many arrows. */
export function EdgeStyleControls({ ids, edge }: { ids: string[]; edge: DesignEdge }) {
  const update = useStore((s) => s.updateEdges);
  const reverse = useStore((s) => s.reverseEdges);
  const remove = useStore((s) => s.removeEdges);
  const patch = (p: Partial<DesignEdge>) => update(ids, p);
  const arrow = edge.arrow ?? "end";
  const line = edge.line ?? (edge.async ? "dashed" : "solid");
  const route = edge.route ?? "straight";
  const width = edge.width ?? 2;
  const names: Record<string, string> = { end: "Arrow at end", start: "Arrow at start", both: "Arrows at both ends", none: "No arrowheads" };
  return (
    <>
      <span className="tgroup" role="group" aria-label="Arrowheads">
        {ARROW_MODES.map((m) => (
          <ToolButton key={m} title={names[m]} active={arrow === m} onClick={() => patch({ arrow: m })}>
            <ArrowGlyph mode={m} />
          </ToolButton>
        ))}
      </span>
      <Sep />
      <span className="tgroup" role="group" aria-label="Line style">
        {LINE_STYLES.map((l) => (
          <ToolButton key={l} title={`${l[0].toUpperCase()}${l.slice(1)} line`} active={line === l} onClick={() => patch({ line: l })}>
            <LineGlyph style={l} />
          </ToolButton>
        ))}
      </span>
      <Sep />
      <span className="tgroup" role="group" aria-label="Routing">
        {ROUTES.map((r) => (
          <ToolButton key={r} title={`${r[0].toUpperCase()}${r.slice(1)} connector`} active={route === r} onClick={() => patch({ route: r })}>
            <RouteGlyph route={r} />
          </ToolButton>
        ))}
      </span>
      <Sep />
      <span className="tgroup" role="group" aria-label="Thickness">
        {[1, 2, 4].map((w) => (
          <ToolButton key={w} title={w === 1 ? "Thin" : w === 2 ? "Medium" : "Thick"} active={width === w} onClick={() => patch({ width: w })}>
            <WidthGlyph width={w} />
          </ToolButton>
        ))}
      </span>
      <Sep />
      <Swatches value={edge.color} onPick={(k) => patch({ color: k })} />
      <Sep />
      <ToolButton title="Asynchronous (queue / event)" active={!!edge.async} onClick={() => patch({ async: !edge.async })}>
        <span className="tlabel">async</span>
      </ToolButton>
      {ids.length === 1 && (
        <ToolButton title="Reverse direction" onClick={() => reverse(ids)}>
          <Glyph name="swap" />
        </ToolButton>
      )}
      <ToolButton title="Delete arrow" danger onClick={() => remove(ids)}>
        <Glyph name="trash" />
      </ToolButton>
    </>
  );
}
