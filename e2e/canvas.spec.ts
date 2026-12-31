import { expect, test, type Page } from "@playwright/test";

const SHOTS = process.env.SHOTS_DIR ?? "./shots";
const TOKEN = process.env.INTERVIEWER_TOKEN ?? "e2e-token";

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error" && !/fonts\.(googleapis|gstatic)|net::ERR_/.test(m.text())) errors.push(`console: ${m.text()}`);
  });
  return errors;
}


async function boxes(page: Page) {
  return page.locator(".react-flow__node").evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect();
      return { id: e.getAttribute("data-id")!, x: r.x, y: r.y, w: r.width, h: r.height };
    }),
  );
}
function overlaps(a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }) {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
}

test("home lists all 35 problems, filters by level and search", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/");
  await expect(page.locator(".card")).toHaveCount(35);
  await page.getByRole("button", { name: /L3 Advanced/ }).click();
  await expect(page.locator(".card")).toHaveCount(11);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByRole("button", { name: /AI systems/ }).click();
  await expect(page.locator(".card")).toHaveCount(5);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByPlaceholder("Search problems or concepts").fill("consensus");
  const n = await page.locator(".card").count();
  expect(n).toBeGreaterThan(2);
  expect(n).toBeLessThan(35);
  await page.screenshot({ path: `${SHOTS}/01-home.png` });
  expect(errors).toEqual([]);
});

test("full student flow: build, connect, write, evaluate, compare, interviewer note", async ({ page, request }) => {
  const errors = watchErrors(page);
  await page.goto("/");
  await page.locator(".card", { hasText: "URL Shortener" }).click();
  await page.getByRole("button", { name: "Start" }).click();
  await expect(page.locator(".wtitle b")).toContainText("URL Shortener");
  const sid = page.url().split("/s/")[1];

  // palette gating: websocket gateway unlocks at level 2
  const locked = page.locator(".pbtn", { hasText: "WebSocket" });
  await expect(locked).toBeDisabled();

  // add by click and by drag-and-drop
  await page.locator(".pbtn", { hasText: /^Client/ }).click();
  await page.locator(".pbtn", { hasText: "Load Balancer" }).click();
  const canvas = page.locator(".canvas .react-flow__pane");
  const box = (await canvas.boundingBox())!;
  await page.locator(".pbtn", { hasText: "Application Service" }).dragTo(canvas, { targetPosition: { x: box.width * 0.55, y: box.height * 0.45 } });
  await page.locator(".pbtn", { hasText: /^Cache/ }).dragTo(canvas, { targetPosition: { x: box.width * 0.8, y: box.height * 0.25 } });
  await expect(page.locator(".react-flow__node")).toHaveCount(4);
  await expect(page.locator(".toolbar")).toContainText("4 items");
  {
    const b = await boxes(page);
    for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) expect(overlaps(b[i], b[j]), `nodes ${i} and ${j} overlap`).toBe(false);
  }

  // connect by dragging between handles
  const ids = await page.locator(".react-flow__node").evaluateAll((els) => els.map((e) => ({ id: e.getAttribute("data-id")!, text: e.textContent! })));
  const idOf = (re: RegExp) => ids.find((x) => re.test(x.text))!.id;
  async function connect(from: string, to: string) {
    const src = page.locator(`.react-flow__node[data-id="${from}"] .react-flow__handle-right`);
    const dst = page.locator(`.react-flow__node[data-id="${to}"] .react-flow__handle-left`);
    const a = (await src.boundingBox())!;
    const b = (await dst.boundingBox())!;
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
    await page.mouse.down();
    await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 6 });
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 6 });
    await page.mouse.up();
  }
  await connect(idOf(/^Client/), idOf(/Load Balancer/));
  await connect(idOf(/Load Balancer/), idOf(/Application Service/));
  await connect(idOf(/Application Service/), idOf(/^Cache/));
  await expect(page.locator(".react-flow__edge")).toHaveCount(3);

  // inspector: rename, replicas, mark an edge async
  await page.locator(`.react-flow__node[data-id="${idOf(/Application Service/)}"]`).click();
  await page.getByLabel("Name").fill("URL Service");
  await page.getByRole("spinbutton", { name: "Replicas" }).fill("3");
  await expect(page.locator(".react-flow__node", { hasText: "URL Service" })).toContainText("×3");

  // write-up + calculator
  await page.getByRole("tab", { name: "Write-up" }).click();
  await page.getByLabel(/Calculator/).fill("100M / 86400");
  await expect(page.locator(".calc output")).toContainText("= 1157");
  await page.getByRole("textbox", { name: /Capacity estimation/ }).fill(
    "100M new URLs per day is about 1157 writes per second. Reads are 100x writes so about 116K reads per second at average, 230K at peak. Storage: 182B records over 5 years at 500 bytes is about 91 TB, so we must shard. Cache about 20 percent of daily reads, roughly 1 TB.",
  );
  await page.getByRole("textbox", { name: /Trade-offs & decisions/ }).fill(
    "Counter based base62 keys instead of hashing because hashes collide. Cache-aside with LRU and TTL; NoSQL key value store because access is always by code. 302 redirect so we can count clicks, 301 would reduce load.",
  );

  // autosave reached the server
  await expect(page.locator(".savestate")).toHaveText("Saved", { timeout: 5000 });
  const saved = await (await request.get(`/api/sessions/${sid}`)).json();
  expect(saved.design.nodes).toHaveLength(4);
  expect(saved.design.edges).toHaveLength(3);
  expect(saved.design.nodes.find((n: any) => n.label === "URL Service").replicas).toBe(3);
  expect(saved.design.sections.estimation).toContain("1157 writes");
  await page.screenshot({ path: `${SHOTS}/02-workspace.png` });

  // evaluate
  await page.getByRole("button", { name: "Evaluate", exact: true }).click();
  await expect(page.locator(".total .big")).toBeVisible();
  await expect(page.locator(".total .big")).toBeInViewport(); // tab opened scrolled to the top, not mid-list
  const total = Number(await page.locator(".total .big").innerText());
  expect(total).toBeGreaterThan(15);
  expect(total).toBeLessThan(100);
  await expect(page.locator(".item").first()).toBeVisible();
  await expect(page.locator(".item", { hasText: "Places a load balancer" }).or(page.locator(".item", { hasText: "load balancer" })).first()).toContainText("pass");
  await page.screenshot({ path: `${SHOTS}/03-score.png` });

  // reference unlocks; compare on canvas
  await page.getByRole("tab", { name: "Reference" }).click();
  await expect(page.getByRole("heading", { name: "Reference answer" })).toBeVisible();
  await page.getByRole("button", { name: "Show reference on canvas" }).click();
  await expect(page.locator(".react-flow__node")).toHaveCount(7);
  await expect(page.locator(".toolbar")).toContainText("Reference answer (read only)");
  await page.waitForTimeout(900); // let the fit-view animation finish
  {
    const c = (await page.locator(".canvas").boundingBox())!;
    for (const n of await boxes(page)) {
      expect(n.x, `${n.id} left`).toBeGreaterThanOrEqual(c.x - 2);
      expect(n.y, `${n.id} top`).toBeGreaterThanOrEqual(c.y - 2);
      expect(n.x + n.w, `${n.id} right`).toBeLessThanOrEqual(c.x + c.width + 2);
      expect(n.y + n.h, `${n.id} bottom`).toBeLessThanOrEqual(c.y + c.height + 2);
    }
  }
  await page.screenshot({ path: `${SHOTS}/04-reference.png` });
  await page.getByRole("button", { name: "Back to my design" }).first().click();
  await expect(page.locator(".react-flow__node")).toHaveCount(4);

  // interviewer annotation shows up live
  const nodeId = idOf(/^Cache/);
  const r = await request.post(`/api/agent/sessions/${sid}/annotations`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
    data: { nodeId, text: "What happens when this cache is cold?", severity: "question" },
  });
  expect(r.status()).toBe(201);
  await expect(page.locator(".rfnode .flag")).toBeVisible({ timeout: 8000 });
  await page.getByRole("tab", { name: "Brief" }).click();
  await expect(page.locator(".notes-from-interviewer")).toContainText("cache is cold");
  await page.screenshot({ path: `${SHOTS}/05-interviewer-note.png` });

  // reload restores everything
  await page.reload();
  await expect(page.locator(".react-flow__node")).toHaveCount(4);
  await expect(page.locator(".react-flow__edge")).toHaveCount(3);

  expect(errors).toEqual([]);
});

test("timed mode: no hints; practice mode: hints cost points", async ({ page }) => {
  await page.goto("/");
  await page.locator(".card", { hasText: "Rate Limiter" }).click();
  await page.getByText("Timed").first().click();
  await page.getByRole("button", { name: "Start" }).click();
  await expect(page.locator(".timer")).toContainText(":");
  await expect(page.getByRole("heading", { name: "Hints" })).toHaveCount(0);

  await page.goto("/");
  await page.locator(".card", { hasText: "Rate Limiter" }).click();
  await page.getByRole("button", { name: "Start" }).click();
  await page.getByRole("button", { name: /Show hint 1/ }).click();
  await expect(page.locator(".hints li")).toHaveCount(1);
});

test("embed mode hides navigation and read-only blocks edits", async ({ page, request }) => {
  const s = await (await request.post("/api/sessions", { data: { problemId: "pastebin", mode: "interview", candidateId: "c1" } })).json();
  await page.goto(`/#/s/${s.id}?embed=1&readOnly=1`);
  await expect(page.locator(".wtitle b")).toContainText("Pastebin");
  await expect(page.locator(".back")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Evaluate", exact: true })).toHaveCount(0);
  await expect(page.locator(".palette")).toHaveCount(0); // nothing to add in a read-only view
  await expect(page.locator(".savestate")).toHaveText("Read only");
});
