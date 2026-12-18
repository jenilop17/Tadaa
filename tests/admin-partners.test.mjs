import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import vm from "node:vm";

test("admin review UI never embeds a privileged key and requires an authorised server session", async () => {
  const html=await readFile(new URL("../web/admin-partners.html",import.meta.url),"utf8");
  const js=await readFile(new URL("../web/admin-partners.js",import.meta.url),"utf8");
  const fn=await readFile(new URL("../supabase/functions/tadaa-admin-partners/index.ts",import.meta.url),"utf8");
  const migration=await readFile(new URL("../supabase/migrations/20261217200000_tadaa_admin_partner_review.sql",import.meta.url),"utf8");
  assert.match(html,/PRIVATE ADMIN/);
  assert.match(js,/tadaa-admin-partners/);
  assert.match(js,/auth\/v1\/user/);
  assert.match(js,/sessionStorage/);
  assert.doesNotMatch(js,/service_role|sb_secret_/i);
  assert.match(fn,/TADAA_ADMIN_USER_ID/);
  assert.match(fn,/user\.id!==adminUserId/);
  assert.match(fn,/SUPABASE_SERVICE_ROLE_KEY/);
  assert.match(migration,/tadaa_admin_list_partner_applications/);
  assert.match(migration,/revoke all on function public\.tadaa_admin_list_partner_applications\(\) from public, anon, authenticated/);
  assert.match(migration,/grant execute on function public\.tadaa_admin_list_partner_applications\(\) to service_role/);
  assert.doesNotThrow(()=>new vm.Script(js));
});
