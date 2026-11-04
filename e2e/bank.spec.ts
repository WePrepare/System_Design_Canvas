import { expect, test, type Page } from "@playwright/test";

const SHOTS = process.env.SHOTS_DIR ?? "./shots";

test.setTimeout(240_000);

test("every one of the 30 reference answers renders fully, fits the canvas and does not overlap", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error" && !/fonts\.(googleapis|gstatic)|net::ERR_/.test(m.text())) errors.push(`console: ${m.text()}`);
  });

  const list = (await (await request.get("/api/problems")).json()) as Array<{ id: string }>;
  expect(list).toHaveLength(30);
  const bigOnes = new Set(["notification-system", "collaborative-docs", "payment-system", "stock-exchange", "global-cdn"]);

  for (const { id } of list) {
    const iv = await (await request.get(`/api/problems/${id}?audience=interviewer`, { headers: { Authorization: `Bearer ${process.env.INTERVIEWER_TOKEN ?? "e2e-token"}` } })).json();
    const expected = iv.referenceSolution.components.length as number;

    const s = await (await request.post("/api/sessions", { data: { problemId: id } })).json();
    expect((await request.post(`/api/sessions/${s.id}/evaluate`)).status()).toBe(200); // unlocks the reference

    await page.goto(`/#/s/${s.id}`);
    await page.reload(); // hash-only navigation does not remount; reload for a clean page per problem
    await page.getByRole("tab", { name: "Reference" }).click();
    await page.getByRole("button", { name: "Show reference on canvas" }).click();
    await expect(page.locator(".react-flow__node"), id).toHaveCount(expected);
    await expect(page.locator(".react-flow__edge"), id).toHaveCount(iv.referenceSolution.edges.length);
    await page.waitForTimeout(500);

    const canvas = (await page.locator(".canvas").boundingBox())!;
    const boxes = await page.locator(".react-flow__node").evaluateAll((els) =>
      els.map((e) => {
        const r = e.getBoundingClientRect();
        return { id: e.getAttribute("data-id")!, x: r.x, y: r.y, w: r.width, h: r.height };
      }),
    );
    for (const b of boxes) {
      expect(b.x, `${id}:${b.id} left`).toBeGreaterThanOrEqual(canvas.x - 2);
      expect(b.y, `${id}:${b.id} top`).toBeGreaterThanOrEqual(canvas.y - 2);
      expect(b.x + b.w, `${id}:${b.id} right`).toBeLessThanOrEqual(canvas.x + canvas.width + 2);
      expect(b.y + b.h, `${id}:${b.id} bottom`).toBeLessThanOrEqual(canvas.y + canvas.height + 2);
    }
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i], c = boxes[j];
        expect(a.x < c.x + c.w && c.x < a.x + a.w && a.y < c.y + c.h && c.y < a.y + a.h, `${id}: ${a.id} overlaps ${c.id}`).toBe(false);
      }
    }
    if (bigOnes.has(id)) {
      await page.locator(".check-inline input").check();
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${SHOTS}/ref-${id}.png` });
    }
  }
  expect(errors).toEqual([]);
});
