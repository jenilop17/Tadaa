import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import vm from "node:vm";

test("merchant studio is clearly identified as a non-live preview", async () => {
  const html = await readFile(new URL("../web/partner-demo.html", import.meta.url), "utf8");
  assert.match(html, /Interactive preview only/);
  assert.match(html, /not connected to a restaurant or accepting real orders/);
  assert.match(html, /partner-demo\.css/);
  assert.match(html, /partner-demo\.js/);
  assert.match(html, /Partner applications opening soon/);
});

test("merchant preview controls are valid JavaScript and contain no network calls", async () => {
  const source = await readFile(new URL("../web/partner-demo.js", import.meta.url), "utf8");
  assert.doesNotThrow(() => new vm.Script(source));
  assert.doesNotMatch(source, /fetch\s*\(|XMLHttpRequest|localStorage/);
  assert.match(source, /data-order/);
  assert.match(source, /data-dish/);
});

test("both worker and static builds include the merchant preview", async () => {
  const worker = await readFile(new URL("../worker/index.js", import.meta.url), "utf8");
  const html = await readFile(new URL("../docs/partner-demo.html", import.meta.url), "utf8");
  const css = await readFile(new URL("../docs/partner-demo.css", import.meta.url), "utf8");
  const js = await readFile(new URL("../docs/partner-demo.js", import.meta.url), "utf8");
  assert.match(worker, /\/partner-demo\.html/);
  assert.match(worker, /\/partner-demo\.css/);
  assert.match(worker, /\/partner-demo\.js/);
  assert.match(html, /Tadaa restaurant partner studio/);
  assert.match(css, /\.metrics/);
  assert.match(js, /renderOrders/);
});
