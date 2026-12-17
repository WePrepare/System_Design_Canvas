import { useEffect, useRef, useState } from "react";
import { isAnnotation, type Design, type DesignEdge, type DesignNode } from "@sdc/core";
import { api, type VisionDraftView } from "./api";
import { Canvas } from "./Canvas";
import { OutlineEditor, type OutlineActions } from "./Outline";
import { preparePhoto } from "./photo";
import { useStore } from "./store";

const uid = () => Math.random().toString(36).slice(2, 9);

const ASK = {
  normal: { cls: "", text: "Here's what I read. Fix anything that's wrong, then confirm." },
  check: { cls: "part", text: "I'm not confident I read this correctly. Please check every box and arrow carefully." },
  strong: { cls: "miss", text: "I could not read this well. Check everything, or discard it and draw on the canvas. Nothing from the photo is used unless you confirm it." },
} as const;

/**
 * Photo to design. A photo is read into a DRAFT that lives only in this dialog and on the server's
 * draft shelf; it becomes the student's design only when they press Confirm (AC-8.1).
 */
export function PhotoDialog({ onClose }: { onClose: () => void }) {
  const session = useStore((s) => s.session)!;
  const problem = useStore((s) => s.problem)!;
  const current = useStore((s) => s.design);
  const refreshDesign = useStore((s) => s.refreshDesign);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [step, setStep] = useState<"pick" | "reading" | "review">("pick");
  const [err, setErr] = useState<string | null>(null);
  const [draft, setDraft] = useState<VisionDraftView | null>(null);
  const [design, setDesign] = useState<Design | null>(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const backRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api.visionAvailable().then((r) => setAvailable(r.available)).catch(() => setAvailable(false));
  }, []);
  useEffect(() => {
    const on = (e: KeyboardEvent) => e.key === "Escape" && !busy && void close();
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  });

  const close = async () => {
    // closing a draft discards it, so nothing half-read is left waiting
    if (draft && draft.status === "pending") await api.discardPhoto(session.id, draft.draftId).catch(() => {});
    onClose();
  };

  const pick = async (file: File | undefined) => {
    if (!file) return;
    setErr(null);
    setStep("reading");
    try {
      const image = await preparePhoto(file);
      const d = await api.readPhoto(session.id, image);
      setDraft(d);
      setDesign(d.design);
      setStep("review");
    } catch (e) {
      setErr((e as Error).message);
      setStep("pick");
    }
  };

  const edit: OutlineActions = {
    addNode(type, label) {
      const id = `n${uid()}`;
      setDesign((d) => {
        if (!d) return d;
        const i = d.nodes.length;
        const node: DesignNode = { id, type, label, x: 110 + (i % 5) * 190, y: 90 + Math.floor(i / 5) * 110 };
        return { ...d, nodes: [...d.nodes, node] };
      });
      return id;
    },
    updateNode: (id, patch) => setDesign((d) => d && { ...d, nodes: d.nodes.map((n) => (n.id === id ? { ...n, ...patch } : n)) }),
    removeNodes: (ids) => setDesign((d) => d && { ...d, nodes: d.nodes.filter((n) => !ids.includes(n.id)), edges: d.edges.filter((e) => !ids.includes(e.from) && !ids.includes(e.to)) }),
    addEdge: (from, to) =>
      setDesign((d) => (d && from !== to && !d.edges.some((e) => e.from === from && e.to === to) ? { ...d, edges: [...d.edges, { id: `e${uid()}`, from, to }] } : d)),
    updateEdges: (ids, patch: Partial<DesignEdge>) => setDesign((d) => d && { ...d, edges: d.edges.map((e) => (ids.includes(e.id) ? { ...e, ...patch } : e)) }),
    removeEdges: (ids) => setDesign((d) => d && { ...d, edges: d.edges.filter((e) => !ids.includes(e.id)) }),
  };

  const confirm = async () => {
    if (!draft || !design) return;
    setBusy(true);
    setErr(null);
    try {
      await api.confirmPhoto(session.id, draft.draftId, design);
      await refreshDesign();
      setDraft({ ...draft, status: "confirmed" });
      onClose();
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const drawn = current.nodes.filter((n) => !isAnnotation(n.type)).length;
  const comps = design?.nodes.filter((n) => !isAnnotation(n.type)).length ?? 0;
  const ask = draft ? ASK[draft.confirmation] : ASK.normal;

  return (
    <div className="modal-back" ref={backRef} onMouseDown={(e) => e.target === backRef.current && !busy && void close()}>
      <div className="modal box photo" role="dialog" aria-modal="true" aria-labelledby="photo-h">
        <h2 id="photo-h">Start from a photo</h2>

        {step !== "review" && (
          <>
            {available === false && <p className="note">Reading photos is not set up on this server. Draw the design on the canvas, or use the Outline view.</p>}
            <p className="muted small">
              Take a clear photo of a whiteboard or page. It is made smaller and sharper on this device, read once, and <b>not stored</b>. You will see what was read and can fix it before anything is used.
            </p>
            {err && <p className="error small" role="alert">{err}</p>}
            {step === "reading" ? (
              <p role="status">Reading your diagram…</p>
            ) : (
              <div className="row">
                <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={(e) => void pick(e.target.files?.[0])} />
                <button type="button" className="btn" disabled={available === false} onClick={() => fileRef.current?.click()}>
                  Choose a photo
                </button>
                <button type="button" className="link" onClick={() => void close()}>
                  Cancel
                </button>
              </div>
            )}
          </>
        )}

        {step === "review" && draft && design && (
          <>
            <div className={`note photo-ask ${ask.cls}`} role="alert">
              {ask.text}
            </div>
            {draft.issues.length > 0 && (
              <ul className="photo-issues small">
                {draft.issues.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            )}
            <div className="photo-body">
              <div className="photo-canvas" aria-label="Preview of what was read">
                <Canvas design={design} readOnly />
              </div>
              <div className="photo-forms">
                <OutlineEditor design={design} readOnly={false} level={problem.difficulty} edit={edit} flagged={draft.uncertainNodeIds} />
              </div>
            </div>
            {err && <p className="error small" role="alert">{err}</p>}
            <p className="muted small">
              {drawn > 0 ? `This replaces the ${drawn} component${drawn === 1 ? "" : "s"} you have drawn. ` : ""}Your write-up is kept.
            </p>
            <div className="row">
              <button type="button" className="btn" disabled={busy || comps === 0} onClick={() => void confirm()}>
                {busy ? "Saving…" : "Confirm and use this design"}
              </button>
              <button type="button" className="link" disabled={busy} onClick={() => void close()}>
                Discard
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
