import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import vm from "node:vm";

test("partner application page stays closed until the protected endpoint is configured", async () => {
  const html = await readFile(new URL("../web/partner-apply.html", import.meta.url), "utf8");
  const js = await readFile(new URL("../web/partner-apply.js", import.meta.url), "utf8");
  assert.match(html, /application-panel/);
  assert.match(html, /Submit application/);
  assert.match(js, /tadaa-partner-apply/);
  assert.match(js, /data\.available/);
  assert.match(js, /turnstileToken/);
  assert.match(js, /nickname/);
  assert.match(js, /turnstile\.render/);
  assert.doesNotThrow(() => new vm.Script(js));
});

test("partner intake uses a private table and server-side anti-abuse controls", async () => {
  const fn = await readFile(new URL("../supabase/functions/tadaa-partner-apply/index.ts", import.meta.url), "utf8");
  const migration = await readFile(new URL("../supabase/migrations/20261217190000_tadaa_partner_applications.sql", import.meta.url), "utf8");
  const worker = await readFile(new URL("../worker/index.js", import.meta.url), "utf8");
  const staticHtml = await readFile(new URL("../docs/partner-apply.html", import.meta.url), "utf8");
  const staticJs = await readFile(new URL("../docs/partner-apply.js", import.meta.url), "utf8");
  assert.match(fn, /TURNSTILE_SECRET_KEY/);
  assert.match(fn, /SUPABASE_SERVICE_ROLE_KEY/);
  assert.match(fn, /siteverify/);
  assert.match(fn, /cf-connecting-ip/);
  assert.match(migration, /create schema if not exists tadaa_private/);
  assert.match(migration, /revoke all on tadaa_private\.partner_applications from public, anon, authenticated, service_role/);
  assert.match(migration, /grant execute on function public\.submit_tadaa_partner_application[\s\S]*to service_role/);
  assert.match(worker, /\/partner-apply\.html/);
  assert.match(worker, /\/partner-apply\.js/);
  assert.match(staticHtml, /application-panel/);
  assert.match(staticJs, /tadaa-partner-apply/);
  assert.doesNotThrow(() => new vm.Script(fn.replace(/^import .*;\s*/m, "").replace(/Deno\.serve\([\s\S]*$/, "")));
});
