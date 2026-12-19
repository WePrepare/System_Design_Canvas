// node --experimental-strip-types --test channel.test.mjs
import assert from "node:assert/strict";
import test from "node:test";

test("use an installed browser only when explicitly requested", async () => {
  const original = process.env.PLAYWRIGHT_CHANNEL;
  try {
    delete process.env.PLAYWRIGHT_CHANNEL;
    const bundled = await import("./playwright.config.ts?bundled");
    assert.equal(bundled.default.use.channel, undefined);
    process.env.PLAYWRIGHT_CHANNEL = "msedge";
    const installed = await import("./playwright.config.ts?installed");
    assert.equal(installed.default.use.channel, "msedge");
  } finally {
    if (original === undefined) delete process.env.PLAYWRIGHT_CHANNEL;
    else process.env.PLAYWRIGHT_CHANNEL = original;
  }
});
