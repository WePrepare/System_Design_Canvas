import { SMALL_SCREEN_PX } from "./util";

/** Shown instead of the workspace on a small screen (FR-8.15). Draws nothing and saves nothing. */
export function SmallScreenNotice() {
  return (
    <main className="home" style={{ maxWidth: 520, margin: "10vh auto", padding: 20 }}>
      <h1>This needs a bigger screen</h1>
      <p>
        System design practice means drawing on a canvas with a palette and panels beside it, and that does not fit in under {SMALL_SCREEN_PX}px. Your session is kept: open this same link on a laptop or desktop, or widen the window, and carry on.
      </p>
      <p>
        <a className="btn" href="#/">
          Browse problems
        </a>
      </p>
    </main>
  );
}
