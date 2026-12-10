import { readFileSync } from "node:fs";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";

const TOKEN = process.env.INTERVIEWER_TOKEN ?? "e2e-token";
const auth = { Authorization: `Bearer ${TOKEN}` };

/* ------------------------------------------------------------------ helpers */

const seedDesign = {
  nodes: [
    { id: "a", type: "client", label: "Client", x: 150, y: 150 },
    { id: "b", type: "load_balancer", label: "Load Balancer", x: 450, y: 150 },
    { id: "c", type: "app_service", label: "App", x: 750, y: 150 },
    { id: "d", type: "cache", label: "Cache", x: 750, y: 350 },
    { id: "e", type: "nosql_db", label: "Store", x: 210, y: 350 },
  ],
  edges: [
    { id: "e1", from: "a", to: "b" },
    { id: "e2", from: "b", to: "c" },
    { id: "e3", from: "c", to: "d" },
  ],
  sections: {},
};

async function newSession(request: APIRequestContext, problemId = "url-shortener", mode = "practice", design?: object) {
  const s = await (await request.post("/api/sessions", { data: { problemId, mode } })).json();
  if (design) expect((await request.put(`/api/sessions/${s.id}/design`, { data: design })).status()).toBe(200);
  return s.id as string;
}
const getSession = async (request: APIRequestContext, id: string) => (await request.get(`/api/sessions/${id}`)).json();
const node = (page: Page, id: string) => page.locator(`.react-flow__node[data-id="${id}"]`);

async function openSeeded(page: Page, request: APIRequestContext, design: object = seedDesign) {
  const id = await newSession(request, "url-shortener", "practice", design);
  await page.goto(`/#/s/${id}`);
  await page.reload();
  await expect(page.locator(".react-flow__node")).toHaveCount((design as typeof seedDesign).nodes.length);
  await page.waitForTimeout(500); // let fit-view settle
  return id;
}
async function savedSession(page: Page, request: APIRequestContext, id: string) {
  await expect(page.locator(".savestate")).toHaveText("Saved", { timeout: 6000 });
  return getSession(request, id);
}
async function centre(page: Page, id: string) {
  const b = (await node(page, id).boundingBox())!;
  return { x: b.x + b.width / 2, y: b.y + b.height / 2, b };
}
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error" && !/fonts\.(googleapis|gstatic)|net::ERR_/.test(m.text())) errors.push(`console: ${m.text()}`);
  });
  return errors;
}

/* ------------------------------------------------------------------ Canva-style canvas */

test("selecting a component shows corner resize handles and a floating toolbar; resizing is saved", async ({ page, request }) => {
  const errors = watchErrors(page);
  const id = await openSeeded(page, request);
  await node(page, "c").click();
  await expect(page.getByRole("toolbar", { name: "Component tools" })).toBeVisible();
  await expect(node(page, "c").locator(".react-flow__resize-control.handle")).toHaveCount(4);

  const before = (await node(page, "c").boundingBox())!;
  const corner = (await node(page, "c").locator(".react-flow__resize-control.bottom.right").boundingBox())!;
  await page.mouse.move(corner.x + corner.width / 2, corner.y + corner.height / 2);
  await page.mouse.down();
  await page.mouse.move(corner.x + 40, corner.y + 20, { steps: 5 });
  await page.mouse.move(corner.x + 80, corner.y + 40, { steps: 5 });
  await page.mouse.up();
  const after = (await node(page, "c").boundingBox())!;
  expect(after.width).toBeGreaterThan(before.width + 50);
  expect(after.height).toBeGreaterThan(before.height + 20);

  const s = await savedSession(page, request, id);
  const c = s.design.nodes.find((n: any) => n.id === "c");
  expect(c.w).toBeGreaterThan(200);
  expect(c.h).toBeGreaterThan(60);
  expect(errors).toEqual([]);
});

test("every arrow option works and persists: direction, line, routing, thickness, colour, async, label, reverse", async ({ page, request }) => {
  const errors = watchErrors(page);
  const id = await openSeeded(page, request);
  await node(page, "a").click(); // a component is already selected: one click on an arrow must still select the arrow
  const c1 = await centre(page, "c");
  const d1 = await centre(page, "d");
  await page.mouse.click(c1.x, (c1.b.y + c1.b.height + d1.b.y) / 2); // middle of the arrow from App down to Cache
  const bar = page.getByRole("toolbar", { name: "Arrow tools" });
  await expect(bar).toBeVisible();
  const path = page.locator('.react-flow__edge[data-id="e3"] path.react-flow__edge-path');

  await expect(path).toHaveAttribute("marker-end", /sdc-arrow-ink/); // default: arrowhead at the end
  await expect(path).not.toHaveAttribute("marker-start", /.+/);

  await bar.getByRole("button", { name: "Arrows at both ends" }).click();
  await expect(path).toHaveAttribute("marker-start", /sdc-arrow/);
  await expect(path).toHaveAttribute("marker-end", /sdc-arrow/);
  await bar.getByRole("button", { name: "No arrowheads" }).click();
  await expect(path).not.toHaveAttribute("marker-end", /.+/);
  await bar.getByRole("button", { name: "Arrow at start" }).click();
  await expect(path).toHaveAttribute("marker-start", /sdc-arrow/);
  await bar.getByRole("button", { name: "Arrows at both ends" }).click();

  await bar.getByRole("button", { name: "Dashed line" }).click();
  await expect(path).toHaveCSS("stroke-dasharray", /8/);
  await bar.getByRole("button", { name: "Dotted line" }).click();
  await expect(path).toHaveCSS("stroke-dasharray", /1\.5/);
  await bar.getByRole("button", { name: "Dashed line" }).click();

  const straight = await path.getAttribute("d");
  await bar.getByRole("button", { name: "Elbow connector" }).click();
  const elbow = await path.getAttribute("d");
  expect(elbow).not.toBe(straight);
  await bar.getByRole("button", { name: "Curve connector" }).click();
  expect(await path.getAttribute("d")).toMatch(/C/);
  await bar.getByRole("button", { name: "Elbow connector" }).click();

  await bar.getByRole("button", { name: "Thick" }).click();
  await expect(path).toHaveCSS("stroke-width", "4px");
  await bar.getByRole("button", { name: "Colour red" }).click();
  await expect(path).toHaveAttribute("marker-end", /sdc-arrow-red/);
  await bar.getByRole("button", { name: "Asynchronous (queue / event)" }).click();
  await bar.getByPlaceholder(/Label this arrow/).fill("cache lookup");

  let s = await savedSession(page, request, id);
  expect(s.design.edges.find((e: any) => e.id === "e3")).toMatchObject({ arrow: "both", line: "dashed", route: "elbow", width: 4, color: "red", async: true, label: "cache lookup" });

  await bar.getByRole("button", { name: "Reverse direction" }).click();
  await expect.poll(async () => (await getSession(request, id)).design.edges.find((e: any) => e.id === "e3")?.from, { timeout: 8000 }).toBe("d");
  s = await getSession(request, id);
  expect(s.design.edges.find((e: any) => e.id === "e3")).toMatchObject({ from: "d", to: "c" });

  await page.reload(); // style survives a reload
  await expect(page.locator('.react-flow__edge[data-id="e3"] path.react-flow__edge-path')).toHaveCSS("stroke-width", "4px");
  expect(errors).toEqual([]);
});

test("keyboard: nudge, duplicate, undo/redo, copy/paste", async ({ page, request }) => {
  const id = await openSeeded(page, request);
  await node(page, "e").click();
  for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Shift+ArrowDown");
  let s = await savedSession(page, request, id);
  let e = s.design.nodes.find((n: any) => n.id === "e");
  expect([e.x, e.y]).toEqual([213, 360]); // 3 x 1px right, 10px down

  await page.keyboard.press("Control+d");
  await expect(page.locator(".react-flow__node")).toHaveCount(6);
  await page.keyboard.press("Control+z");
  await expect(page.locator(".react-flow__node")).toHaveCount(5);
  await page.keyboard.press("Control+Shift+z");
  await expect(page.locator(".react-flow__node")).toHaveCount(6);

  await node(page, "e").click(); // undo/redo clears the selection, so pick the item again
  await page.keyboard.press("Control+c");
  await page.keyboard.press("Control+v");
  await expect(page.locator(".react-flow__node")).toHaveCount(7);
  await page.keyboard.press("Control+z");
  await page.keyboard.press("Control+z");
  // the paste and the duplicate are undone; the nudges (merged into one step) are still applied
  await expect(page.locator(".react-flow__node")).toHaveCount(5);
  s = await savedSession(page, request, id);
  expect(s.design.nodes).toHaveLength(5);
  e = s.design.nodes.find((n: any) => n.id === "e");
  expect([e.x, e.y]).toEqual([213, 360]);
  await page.getByRole("button", { name: "Undo (Ctrl+Z)" }).click(); // the toolbar button works too
  s = await savedSession(page, request, id);
  expect(s.design.nodes.find((n: any) => n.id === "e")).toMatchObject({ x: 210, y: 350 });
});

test("marquee-select several items, align them, then delete them together", async ({ page, request }) => {
  const id = await openSeeded(page, request);
  const a = (await centre(page, "a")).b;
  const e = (await centre(page, "e")).b;
  const canvas = (await page.locator(".canvas").boundingBox())!;
  const x1 = Math.max(canvas.x + 8, Math.min(a.x, e.x) - 30);
  const y1 = a.y - 28;
  await page.mouse.move(x1, y1);
  await page.mouse.down();
  await page.mouse.move(Math.max(a.x + a.width, e.x + e.width) + 30, e.y + e.height + 25, { steps: 10 });
  await page.mouse.up();

  const bar = page.getByRole("toolbar", { name: "Selection tools" });
  await expect(bar).toBeVisible();
  await expect(bar).toContainText("2 selected");
  await bar.getByRole("button", { name: "Align left" }).click();
  let s = await savedSession(page, request, id);
  const xs = ["a", "e"].map((n) => s.design.nodes.find((x: any) => x.id === n).x);
  expect(xs[0]).toBe(xs[1]);

  await bar.getByRole("button", { name: "Colour blue" }).click();
  s = await savedSession(page, request, id);
  expect(["a", "e"].map((n) => s.design.nodes.find((x: any) => x.id === n).color)).toEqual(["blue", "blue"]);

  await page.keyboard.press("Delete");
  await expect(page.locator(".react-flow__node")).toHaveCount(3);
  s = await savedSession(page, request, id);
  expect(s.design.edges.map((x: any) => x.id)).toEqual(["e2", "e3"]); // the arrow attached to a was removed with it
});

test("alignment guides show while dragging past another item and disappear after the drop", async ({ page, request }) => {
  await openSeeded(page, request);
  const a = await centre(page, "a");
  const e = await centre(page, "e");
  await page.mouse.move(e.x, e.y);
  await page.mouse.down();
  let seen = false;
  const steps = 40;
  for (let i = 1; i <= steps && !seen; i++) {
    // drift up toward the row of the Client item; React Flow follows a frame behind, so keep moving and watching
    await page.mouse.move(e.x + 5, e.y + ((a.y - e.y + 3) * i) / steps);
    await page.waitForTimeout(25);
    seen = (await page.locator(".guides line").count()) > 0;
  }
  expect(seen).toBe(true);
  await page.mouse.up();
  await expect(page.locator(".guides line")).toHaveCount(0);
});

test("text boxes, sticky notes and group frames can be drawn, edited inline, and never affect the score", async ({ page, request }) => {
  const id = await newSession(request, "url-shortener", "practice");
  await page.goto(`/#/s/${id}`);
  await page.reload();
  await page.locator(".pbtn", { hasText: "Text box" }).click();
  await expect(page.locator(".rf-text textarea")).toBeFocused();
  await page.keyboard.type("Hot read path");
  await page.keyboard.press("Enter");
  await expect(page.locator(".rf-text")).toContainText("Hot read path");

  await page.locator(".pbtn", { hasText: "Sticky note" }).click();
  await page.keyboard.type("TODO pick TTL");
  await page.keyboard.press("Enter");
  await expect(page.locator(".rf-note")).toContainText("TODO pick TTL");

  await page.locator(".pbtn", { hasText: "Group frame" }).click();
  await page.keyboard.type("Region A");
  await page.keyboard.press("Enter");
  await expect(page.locator(".rf-frame")).toContainText("Region A");

  const s = await savedSession(page, request, id);
  expect(s.design.nodes.map((n: any) => n.type).sort()).toEqual(["frame", "note", "text"]);
  const ev = await (await request.post(`/api/sessions/${id}/evaluate`)).json();
  expect(ev.deterministic.earned).toBe(0); // drawing aids are not components
});

test("every palette item has an icon", async ({ page, request }) => {
  const id = await newSession(request, "pastebin");
  await page.goto(`/#/s/${id}`);
  await page.reload();
  const buttons = page.locator(".pbtn");
  await expect(buttons.first()).toBeVisible();
  const n = await buttons.count();
  expect(n).toBeGreaterThan(25);
  for (let i = 0; i < n; i++) await expect(buttons.nth(i).locator(".pico svg")).toHaveCount(1);
});

/* ------------------------------------------------------------------ beginner clues */

test("beginner clues: each step reveals up to three progressive clues, free, and they persist", async ({ page, request }) => {
  const id = await newSession(request, "url-shortener", "practice");
  await page.goto(`/#/s/${id}`);
  await page.reload();

  // diagram clues live in the Brief tab
  const comp = page.locator('.clues[data-step="components"]');
  await comp.getByRole("button", { name: /Need a clue/ }).click();
  await expect(comp.locator(".clue")).toHaveCount(1);
  await expect(comp.locator(".clue-tag")).toHaveText("Nudge");

  await page.getByRole("tab", { name: "Write-up" }).click();
  const est = page.locator('.clues[data-step="estimation"]');
  await est.getByRole("button", { name: /Need a clue/ }).click();
  await est.getByRole("button", { name: /Another clue/ }).click();
  await est.getByRole("button", { name: /Another clue/ }).click();
  await expect(est.locator(".clue")).toHaveCount(3);
  await expect(est.locator(".clue-tag").nth(2)).toHaveText("Almost the answer");
  await expect(est.locator(".clue-btn")).toHaveCount(0); // none left
  await expect(est).toContainText("182.5 billion records"); // the last clue is close to the answer

  await page.reload();
  await page.getByRole("tab", { name: "Write-up" }).click();
  await expect(page.locator('.clues[data-step="estimation"] .clue')).toHaveCount(3);
  const s = await getSession(request, id);
  expect(s.clues.estimation).toHaveLength(3);
  expect(s.hintsUsed).toBe(0); // clues are free: no score penalty
});

test("no clues in timed mode or on problems without them", async ({ page, request }) => {
  const timed = await newSession(request, "url-shortener", "timed");
  await page.goto(`/#/s/${timed}`);
  await page.reload();
  await page.getByRole("tab", { name: "Write-up" }).click();
  await expect(page.locator(".clue-btn")).toHaveCount(0);

  const l2 = await newSession(request, "news-feed", "practice");
  await page.goto(`/#/s/${l2}`);
  await page.reload();
  await page.getByRole("tab", { name: "Write-up" }).click();
  await expect(page.locator(".clue-btn")).toHaveCount(0);
});

/* ------------------------------------------------------------------ live interview */

test("interviewer launches an interview, pushes questions to the candidate's screen and reads their answers", async ({ page, browser, request }) => {
  const consoleErrors = watchErrors(page);

  // 1. interviewer: unlock, pick a problem, create the interview
  await page.goto("/#/interview");
  await page.getByPlaceholder("Interviewer key").fill("wrong-key");
  await page.getByRole("button", { name: "Unlock" }).click();
  await expect(page.getByText(/not valid/)).toBeVisible();
  consoleErrors.length = 0; // the browser logs the deliberate 401 above; anything after this point is a real problem
  await page.getByPlaceholder("Interviewer key").fill(TOKEN);
  await page.getByRole("button", { name: "Unlock" }).click();
  await expect(page.getByRole("heading", { name: "Start an interview" })).toBeVisible();
  await page.getByRole("button", { name: /L2 Intermediate/ }).click();
  await page.locator(".card", { hasText: "Notification System" }).click();
  await page.getByLabel(/Candidate name/).fill("casey");
  await page.getByRole("button", { name: "Create interview" }).click();
  const candidateUrl = await page.locator("[data-created] input[readonly]").first().inputValue();
  expect(candidateUrl).toMatch(/#\/s\/[0-9a-f-]{36}$/);
  const sid = candidateUrl.split("/s/")[1];
  await page.getByRole("link", { name: "Open interviewer console" }).click();
  await expect(page.locator(".wtitle b")).toContainText("Notification System");

  // 2. candidate opens their link in another window and starts building
  const candidate = await (await browser.newContext()).newPage();
  const candErrors = watchErrors(candidate);
  await candidate.goto(candidateUrl);
  await expect(candidate.getByRole("tab", { name: /Interview/ })).toBeVisible();
  await expect(candidate.getByText("No questions yet")).toBeVisible();
  await candidate.locator(".pbtn", { hasText: "Message Queue" }).click(); // the candidate builds something

  // 3. the console shows the candidate's canvas live
  await expect(page.locator(".react-flow__node")).toHaveCount(1, { timeout: 8000 });

  // 4. interviewer asks a prepared follow-up -> it appears on the candidate's screen
  await page.getByRole("button", { name: "Ask", exact: true }).first().click();
  await expect(candidate.locator(".iq").first()).toBeVisible({ timeout: 8000 });
  await expect(candidate.getByRole("tab", { name: /Interview/ }).locator(".badge")).toHaveText("1");
  const asked = await candidate.locator(".iq-q").first().innerText();
  expect(asked.length).toBeGreaterThan(20);

  // 5. candidate answers; interviewer sees it and scores it
  await candidate.getByPlaceholder("Type your answer…").fill("Separate queues per channel so a slow SMS provider cannot block push.");
  await candidate.getByRole("button", { name: "Send answer" }).click();
  await expect(candidate.locator(".iq-a")).toContainText("Separate queues per channel");
  await page.getByRole("tab", { name: /Answers/ }).click();
  await expect(page.locator(".iq-a").first()).toContainText("Separate queues per channel", { timeout: 8000 });
  await page.getByRole("group", { name: "Score this answer" }).getByRole("button", { name: "0.75" }).click();
  await expect(page.getByRole("button", { name: "0.75" })).toHaveAttribute("aria-pressed", "true");

  // 6. interviewer clicks a component and asks about it specifically
  await page.locator(".react-flow__node").first().click();
  await expect(page.locator("[data-selected-bar]")).toContainText("Message Queue");
  await page.locator("[data-selected-bar] input").fill("What happens to messages if this queue loses a broker?");
  await page.getByRole("button", { name: "Ask about this" }).click();
  await expect(candidate.locator(".iq-q", { hasText: "loses a broker" })).toBeVisible({ timeout: 8000 });
  await expect(candidate.locator(".iq-q", { hasText: "loses a broker" }).getByRole("button", { name: /about: Message Queue/ })).toBeVisible();

  // 7. the interview left a full trail for scoring
  const sc = await (await request.get(`/api/agent/sessions/${sid}/score`, { headers: auth })).json();
  expect(sc.followUps).toEqual({ scored: 1, average: 0.75 });
  const types = (await (await request.get(`/api/agent/sessions/${sid}/events`, { headers: auth })).json()).map((e: any) => e.type);
  expect(types).toEqual(expect.arrayContaining(["question_asked", "followup_asked", "answer_submitted", "followup_scored"]));

  // 8. candidate tab: the candidate never sees expected points
  expect(await candidate.locator("body").innerText()).not.toMatch(/What a good answer covers/);
  expect(consoleErrors).toEqual([]);
  expect(candErrors).toEqual([]);
});
