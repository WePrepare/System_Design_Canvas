import type { ReactNode } from "react";

/** Line icons on a 24x24 grid, one per component type. Stroke uses currentColor. */
const PATHS: Record<string, ReactNode> = {
  client: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  dns: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  cdn: <path d="M6.5 18a4 4 0 0 1-.4-7.98 5.5 5.5 0 0 1 10.6-1.2A4.6 4.6 0 0 1 17.5 18z" />,
  load_balancer: <path d="M3 12h6M9 12l6-6h6M9 12l6 6h6M18 3l3 3-3 3M18 15l3 3-3 3" />,
  api_gateway: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  rate_limiter: (
    <>
      <path d="M4 17a8 8 0 1 1 16 0" />
      <path d="M12 17l4-6" />
      <circle cx="12" cy="17" r="1" />
    </>
  ),
  app_service: (
    <>
      <rect x="3" y="4" width="18" height="6" rx="1.5" />
      <rect x="3" y="14" width="18" height="6" rx="1.5" />
      <path d="M7 7h.01M7 17h.01" />
    </>
  ),
  worker: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </>
  ),
  stream_processor: <path d="M3 6c3-3 6 3 9 0s6 3 9 0M3 12c3-3 6 3 9 0s6 3 9 0M3 18c3-3 6 3 9 0s6 3 9 0" />,
  scheduler: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  cache: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  sql_db: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  nosql_db: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M9 12h6M9 16h6" />
    </>
  ),
  graph_db: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="7" r="2.5" />
      <circle cx="12" cy="18" r="2.5" />
      <path d="M8.5 6.3l7 .5M7.4 8.3l3.4 7.4M16.8 9.3l-3.6 6.6" />
    </>
  ),
  timeseries_db: (
    <>
      <path d="M3 3v18h18" />
      <path d="M7 15l4-5 3 3 5-7" />
    </>
  ),
  object_store: (
    <>
      <path d="M3 7l9-4 9 4-9 4z" />
      <path d="M3 7v10l9 4 9-4V7M12 11v10" />
    </>
  ),
  search_index: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21" />
    </>
  ),
  message_queue: (
    <>
      <path d="M3 6h12M3 12h12M3 18h12" />
      <path d="M18 8l3 4-3 4" />
    </>
  ),
  event_stream: <path d="M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4" />,
  pubsub: (
    <>
      <circle cx="12" cy="12" r="2" />
      <path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2" />
    </>
  ),
  notification_service: (
    <>
      <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" />
      <path d="M10 21h4" />
    </>
  ),
  websocket_gateway: <path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4" />,
  id_generator: <path d="M9 4L7 20M17 4l-2 16M4 9h16M3 15h16" />,
  coordination_service: (
    <>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="5" cy="19" r="2.5" />
      <circle cx="19" cy="19" r="2.5" />
      <path d="M11 7.3L6 16.7M13 7.3l5 9.4M7.5 19h9" />
    </>
  ),
  metrics_monitoring: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  external_service: (
    <>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </>
  ),
  llm: <path d="M12 3l2 5.5L19.5 10.5 14 12.5 12 18l-2-5.5L4.5 10.5 10 8.5zM18 16l1 2.5 2.5 1-2.5 1L18 23l-1-2.5-2.5-1 2.5-1z" />,
  llm_gateway: (
    <>
      <path d="M3 6h5l4 6-4 6H3M21 12h-9" />
      <path d="M17 8l4 4-4 4" />
    </>
  ),
  embedding_model: <path d="M5 4H3v16h2M19 4h2v16h-2M8 12h.01M12 12h.01M16 12h.01" />,
  vector_db: (
    <>
      <path d="M4 4v16h16" />
      <path d="M4 20l7-9M4 20l13-5" />
      <circle cx="12.5" cy="9" r="2" />
      <circle cx="19" cy="14" r="2" />
    </>
  ),
  reranker: <path d="M4 6h16M4 12h11M4 18h6M19 11v9M16 17l3 3 3-3" />,
  guardrails: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M12 8v5M12 16h.01" />
    </>
  ),
  text: <path d="M5 6V4h14v2M12 4v16M9 20h6" />,
  note: (
    <>
      <path d="M5 4h14v11l-5 5H5z" />
      <path d="M14 20v-5h5" />
    </>
  ),
  frame: <rect x="3" y="4" width="18" height="16" rx="2" strokeDasharray="3 3" />,
};

export function Icon({ type, size = 18 }: { type: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[type] ?? <rect x="4" y="4" width="16" height="16" rx="3" />}
    </svg>
  );
}

/** Small glyphs for the arrow toolbar: arrow direction, line style, routing, thickness. */
export function ArrowGlyph({ mode }: { mode: "end" | "start" | "both" | "none" }) {
  const head = (x: number, dir: 1 | -1) => <path d={`M${x - 4 * dir} 7L${x} 12l${-4 * dir} 5`} />;
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h16" />
      {(mode === "end" || mode === "both") && head(20, 1)}
      {(mode === "start" || mode === "both") && head(4, -1)}
    </svg>
  );
}

export function LineGlyph({ style }: { style: "solid" | "dashed" | "dotted" }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M3 12h18" strokeDasharray={style === "solid" ? undefined : style === "dashed" ? "5 3" : "0.5 4"} />
    </svg>
  );
}

export function RouteGlyph({ route }: { route: "straight" | "curve" | "elbow" }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {route === "straight" && <path d="M4 19L20 5" />}
      {route === "curve" && <path d="M4 19C4 8 20 16 20 5" />}
      {route === "elbow" && <path d="M4 19h8V5h8" />}
    </svg>
  );
}

export function WidthGlyph({ width }: { width: number }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
      <path d="M4 12h16" strokeWidth={width} />
    </svg>
  );
}
