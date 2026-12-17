import { useEffect, useState } from "react";
import { Home } from "./Home";
import { InterviewLauncher, InterviewerConsole } from "./Interviewer";
import { SmallScreenNotice } from "./SmallScreen";
import { useSmallScreen } from "./util";
import { Workspace } from "./Workspace";

function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query = ""] = raw.split("?");
  const params = new URLSearchParams(query);
  const m = /^\/s\/([A-Za-z0-9-]+)$/.exec(path);
  const c = /^\/interviewer\/([A-Za-z0-9-]+)$/.exec(path);
  return {
    sessionId: m?.[1] ?? null,
    consoleId: c?.[1] ?? null,
    launcher: path === "/interview",
    embed: params.get("embed") === "1",
    readOnly: params.get("readOnly") === "1",
  };
}

/** Routes: #/ (problems), #/s/<id>[?embed=1&readOnly=1] (candidate workspace), #/interview (start an interview), #/interviewer/<id> (console). */
export function App() {
  const [route, setRoute] = useState(parseHash);
  const small = useSmallScreen();
  useEffect(() => {
    const on = () => setRoute(parseHash());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  // FR-8.15: a candidate workspace needs a real screen. Embedded and read-only views (the interviewer's) stay open.
  if (route.sessionId && small && !route.embed && !route.readOnly) return <SmallScreenNotice />;
  if (route.consoleId) return <InterviewerConsole id={route.consoleId} />;
  if (route.launcher) return <InterviewLauncher />;
  return route.sessionId ? <Workspace id={route.sessionId} embed={route.embed} readOnlyParam={route.readOnly} /> : <Home />;
}
