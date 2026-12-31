import { Icon } from "./icons";
import { useStore } from "./store";

const CATEGORY_TITLES: Record<string, string> = { ai: "AI", annotation: "Draw (not graded)" };
const short = (label: string) => label.replace(/\s*\(.*?\)\s*/g, " ").trim();

export function Palette({ level, disabled }: { level: number; disabled: boolean }) {
  const meta = useStore((s) => s.meta)!;
  const addNode = useStore((s) => s.addNode);
  const cats = new Map<string, typeof meta.components>();
  for (const c of meta.components) cats.set(c.category, [...(cats.get(c.category) ?? []), c]);
  const names: Record<number, string> = { 1: "Foundations", 2: "Intermediate", 3: "Advanced", 4: "Expert" };

  return (
    <aside className="box palette" aria-label="Component palette">
      <div>
        <div className="eyebrow">
          Level {level} · {names[level]}
        </div>
        <p className="muted small">Drag onto the canvas or click to add. Components unlock as problems get harder.</p>
        <p className="muted small tip">
          <b>Arrows:</b> drag from a dot on a component to another one, then click the arrow to change its style.
        </p>
      </div>
      {[...cats.entries()].map(([cat, list]) => (
        <div className="grp" key={cat}>
          <div className="eyebrow">{CATEGORY_TITLES[cat] ?? cat}</div>
          {list.map((c) => {
            const locked = c.unlockLevel > level;
            return (
              <button
                key={c.type}
                type="button"
                className={`pbtn cat-${cat}`}
                disabled={locked || disabled}
                draggable={!locked && !disabled}
                onDragStart={(e) => {
                  e.dataTransfer.setData("application/sdc-component", JSON.stringify({ type: c.type, label: short(c.label) }));
                  e.dataTransfer.effectAllowed = "copy";
                }}
                onClick={() => addNode(c.type, short(c.label))}
                title={locked ? `Unlocks at level ${c.unlockLevel}` : c.label}
              >
                <span className="pico">
                  <Icon type={c.type} size={16} />
                </span>
                <span>{c.label}</span>
                {locked && <span className="lock">L{c.unlockLevel}</span>}
              </button>
            );
          })}
        </div>
      ))}
    </aside>
  );
}
