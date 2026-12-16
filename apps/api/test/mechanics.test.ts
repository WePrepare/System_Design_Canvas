import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { HeuristicGrader, type Design } from "@sdc/core";
import { createApp } from "../src/app";
import { loadBank } from "../src/bank";
import { Store } from "../src/db";

const here = fileURLToPath(new URL(".", import.meta.url));
const bank = loadBank(resolve(here, "../../../packages/problems"));
const TOKEN = "test-interviewer-token";
const auth = { Authorization: `Bearer ${TOKEN}` };

function makeApp() {
  let offset = 0;
  const store = new Store(":memory:");
  const app = createApp({ bank, store, grader: new HeuristicGrader(), interviewerToken: TOKEN, now: () => Date.now() + offset });
  const call = async (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) => {
    const res = await app.request(path, { method, headers: { "content-type": "application/json", ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
    const text = await res.text();
    let data: any = text;
    try { data = JSON.parse(text); } catch { /* plain */ }
    return { status: res.status, data };
  };
  const start = async () => (await call("POST", "/api/sessions", { problemId: "url-shortener", mode: "practice" })).data.id as string;
  return { call, start, wait: (ms: number) => { offset += ms; } };
}

const sections = { requirements: "", estimation: "", api: "", dataModel: "", tradeoffs: "", notes: "" };
const nodes = [
  { id: "c", type: "client", label: "Client" },
  { id: "lb", type: "load_balancer", label: "LB" },
  { id: "a", type: "app_service", label: "Shortener" },
  { id: "d", type: "sql_db", label: "Postgres" },
];
const edges = [{ id: "e1", from: "c", to: "lb" }, { id: "e2", from: "lb", to: "a" }, { id: "e3", from: "a", to: "d" }];
const thin: Design = { nodes, edges, sections };
const kinds = async (call: any, id: string) => (await call("GET", `/api/sessions/${id}`)).data.nudges.map((n: any) => n.kind);

describe("estimate nudge (90 s with no numbers)", () => {
  it("fires only after 90 s in the estimate phase, and only once", async () => {
    const { call, start, wait } = makeApp();
    const id = await start();
    await call("POST", `/api/sessions/${id}/phase`, { phase: "estimate" });
    expect(await kinds(call, id)).toEqual([]);
    wait(89_000);
    expect(await kinds(call, id)).toEqual([]);
    wait(2_000);
    expect(await kinds(call, id)).toEqual(["estimate_quantities"]);
    wait(60_000);
    expect(await kinds(call, id)).toEqual(["estimate_quantities"]);
  });

  it("stays quiet once the student has written numbers", async () => {
    const { call, start, wait } = makeApp();
    const id = await start();
    await call("POST", `/api/sessions/${id}/phase`, { phase: "estimate" });
    await call("PUT", `/api/sessions/${id}/design`, { ...thin, sections: { ...sections, estimation: "100M / 86400 = 1157 QPS" } });
    wait(120_000);
    expect(await kinds(call, id)).toEqual([]);
  });

  it("does not fire in other phases", async () => {
    const { call, start, wait } = makeApp();
    const id = await start();
    wait(300_000);
    expect(await kinds(call, id)).toEqual([]);
  });
});

describe("scale event and failure targets", () => {
  it("entering scale posts the scale event; entering failures names the weakest components", async () => {
    const { call, start } = makeApp();
    const id = await start();
    await call("PUT", `/api/sessions/${id}/design`, thin);
    await call("POST", `/api/sessions/${id}/phase`, { phase: "scale" });
    const n = (await call("GET", `/api/sessions/${id}`)).data.nudges;
    expect(n.map((x: any) => x.kind)).toEqual(["scale_event"]);
    expect(n[0].text).toMatch(/tenfold/);
    await call("POST", `/api/sessions/${id}/phase`, { phase: "failures" });
    const f = (await call("GET", `/api/sessions/${id}`)).data.nudges.find((x: any) => x.kind === "failure_targets");
    expect(f.text).toMatch(/dies/);
  });

  it("the interviewer jumping to scale also triggers it, and a repeat does not duplicate", async () => {
    const { call, start } = makeApp();
    const id = await start();
    await call("POST", `/api/agent/sessions/${id}/phase`, { phase: "scale" }, auth);
    await call("POST", `/api/agent/sessions/${id}/phase`, { phase: "scale" }, auth);
    expect(await kinds(call, id)).toEqual(["scale_event"]);
  });
});

describe("early finish escalation (EC-8.8)", () => {
  it("evaluating inside eight minutes adds a requirement", async () => {
    const { call, start } = makeApp();
    const id = await start();
    await call("PUT", `/api/sessions/${id}/design`, thin);
    await call("POST", `/api/sessions/${id}/evaluate`);
    const e = (await call("GET", `/api/sessions/${id}`)).data.nudges.find((x: any) => x.kind === "escalation");
    expect(e.text).toMatch(/New requirement/);
  });

  it("evaluating after eight minutes does not", async () => {
    const { call, start, wait } = makeApp();
    const id = await start();
    await call("PUT", `/api/sessions/${id}/design`, thin);
    wait(9 * 60_000);
    await call("POST", `/api/sessions/${id}/evaluate`);
    expect(await kinds(call, id)).not.toContain("escalation");
  });

  it("a second evaluation does not add another", async () => {
    const { call, start } = makeApp();
    const id = await start();
    await call("PUT", `/api/sessions/${id}/design`, thin);
    await call("POST", `/api/sessions/${id}/evaluate`);
    await call("POST", `/api/sessions/${id}/evaluate`);
    expect((await kinds(call, id)).filter((k: string) => k === "escalation")).toHaveLength(1);
  });
});

describe("proactive vs prompted (EC-8.12)", () => {
  // monitoring is locked at this problem's level, so the fix is a written trade-off
  const withTradeoff = (): Design => ({ nodes, edges, sections: { ...sections, tradeoffs: "Chose Postgres instead of NoSQL: gave up easy horizontal writes for transactions." } });

  it("a gap fixed before anyone asked is reported as proactive", async () => {
    const { call, start } = makeApp();
    const id = await start();
    await call("PUT", `/api/sessions/${id}/design`, thin);
    await call("PUT", `/api/sessions/${id}/design`, withTradeoff());
    await call("POST", `/api/sessions/${id}/evaluate`);
    const r = (await call("GET", `/api/sessions/${id}/report`)).data;
    const a = r.addressed.find((x: any) => x.ruleId === "no_tradeoffs_stated");
    expect(a.status).toBe("proactive");
  });

  it("a gap fixed after the interviewer probed it is reported as prompted", async () => {
    const { call, start } = makeApp();
    const id = await start();
    await call("PUT", `/api/sessions/${id}/design`, thin);
    await call("POST", `/api/agent/sessions/${id}/phase`, { phase: "failures" }, auth);
    await call("POST", `/api/agent/sessions/${id}/probe`, { ruleId: "no_tradeoffs_stated" }, auth);
    await call("PUT", `/api/sessions/${id}/design`, withTradeoff());
    await call("POST", `/api/sessions/${id}/evaluate`);
    const r = (await call("GET", `/api/sessions/${id}/report`)).data;
    expect(r.addressed.find((x: any) => x.ruleId === "no_tradeoffs_stated").status).toBe("prompted");
  });

  it("an unfixed gap is not in the addressed list", async () => {
    const { call, start } = makeApp();
    const id = await start();
    await call("PUT", `/api/sessions/${id}/design`, thin);
    await call("POST", `/api/sessions/${id}/evaluate`);
    const r = (await call("GET", `/api/sessions/${id}/report`)).data;
    expect(r.addressed.find((x: any) => x.ruleId === "no_tradeoffs_stated")).toBeUndefined();
  });

  it("drill sessions record nothing", async () => {
    const { call, start } = makeApp();
    const id = await start();
    await call("PUT", `/api/sessions/${id}/design`, thin);
    await call("POST", `/api/sessions/${id}/evaluate`);
    const d = (await call("POST", `/api/sessions/${id}/drill`)).data;
    await call("PUT", `/api/sessions/${d.id}/design`, withTradeoff());
    expect(await kinds(call, d.id)).toEqual([]);
  });
});
